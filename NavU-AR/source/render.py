"""Offline NavAR concept render. Source footage and local floor transforms stay separate from screen-space UI."""
from pathlib import Path
import json, sys, math, subprocess
import cv2 as cv
import numpy as np
from track import HERE, WORK, project

OUT = HERE.parent
H = np.load(HERE/'floor.npy')
FACES = json.loads((HERE/'faces.json').read_text())
assert len(H)==len(FACES)==203
# Along-track distances use the spacing of the actual plaques as the unit.
LANE = -1.19
PITCH = 1.22
OFFSET = .04
SIZE = .96

def ease(v):
    v=max(0.,min(1.,v))
    return v*v*(3.-2.*v)

def roundpath(points,ratio):
    p = np.asarray(points)
    u = np.linspace(0,1,6)[:,None]
    r=[]
    for i,b in enumerate(p):
        a,c=p[i-1],p[(i+1)%len(p)]
        a=b+(a-b)*ratio
        c=b+(c-b)*ratio
        r.extend(a*(1-u)**2 + 2*b*u*(1-u) + c*u*u)
    return np.array(r)
shape=roundpath([(0,.355),(.5,-.075),(.5,-.36),(0,-.02),(-.5,-.36),(-.5,-.075)],.13)
# Project an elevated arrow, an extruded edge and a soft ground contact shadow.
def arrow(frame,h,z,k,t):
    pt=project(h,[LANE,z])
    if not (302<pt[1]<955 and 0<pt[0]<720):return
    endpoint=project(h,[LANE+1,z])
    sc=np.linalg.norm(endpoint-pt)*2
    # The near chevron dissolves before it reaches the route buttons.
    weight=ease((sc-109)/63)*ease((641-pt[1])/99)
    if weight<.005:return
    pulse=np.exp(-((k-t/7.0+.5+3.0)%6.0-3.0)**2/.56)
    lift=(.052+.012*pulse)*sc
    local=project(h,shape*SIZE+[LANE,z])*2+[0,800]
    x0,y0=np.maximum([0,0],np.floor(local.min(0)-sc*.24).astype(int))
    x1,y1=np.minimum([1440,2560],np.ceil(local.max(0)+sc*.24).astype(int))
    if x0>=x1 or y0>=y1:return
    roi=frame[y0:y1,x0:x1]
    Y,X=roi.shape[:2]
    local=local-[x0,y0]
    def mask(points):
        result=np.zeros((Y,X),np.uint8)
        cv.fillPoly(result,[np.rint(points*16).astype(np.int32)],255,lineType=cv.LINE_AA,shift=4)
        return result
    def blur(m,sigma):
        # Work on a smaller buffer for diffuse light.
        small=cv.resize(m,((X+2)//3,(Y+2)//3),interpolation=cv.INTER_AREA)
        return cv.resize(cv.GaussianBlur(small,(0,0),sigma/3),(X,Y),interpolation=cv.INTER_LINEAR)
    face=local-[0,lift+.032*sc]
    center=project(h,[LANE,z])*2+[0,800]-[x0,y0+lift+.032*sc]
    floor=mask(local+[.018*sc,.006*sc])
    ground=blur(floor,sc*.055)
    soft=blur(floor,sc*.018)
    src=roi.astype(np.float32)
    contact=(.35*ground+.17*soft)[:,:,None]/255
    work=src*(1-contact)+np.array([51,22,14],np.float32)*contact
    outer=mask(face)
    edge=np.zeros_like(outer)
    for j in range(1,1+int(np.ceil(sc*.04))):
        cv.max(edge,mask(face+[0,j]),edge)
    def layer(base,color,alpha):
        a=alpha[:,:,None].astype(np.float32)/255.
        return base*(1-a)+np.asarray(color,np.float32)*a
    # Colors here are BGR.
    work=layer(work,[144,54,39],edge)
    bright=np.clip((np.arange(Y)-face[:,1].min())/np.ptp(face[:,1]),0,1).astype(np.float32)[:,None,None]
    color=np.array([255,144,84],np.float32)*(1-bright)+np.array([219,65,44],np.float32)*bright
    work=layer(work,color+np.array([0,25,12],np.float32)*pulse,outer)
    rim=np.zeros_like(outer)
    cv.polylines(rim,[np.rint(face*16).astype(np.int32)],True,225,max(1,round(sc*.012)),cv.LINE_AA,4)
    work=layer(work,[255,239,215],rim)
    stripe=mask((face-center)*[.79,.68]+center-[0,.002*sc])
    work=layer(work,[255,250,246],stripe)
    glow=blur(stripe,max(2,sc*.056))[:,:,None].astype(np.float32)/255
    work+=glow*np.array([35,24,12],np.float32)*(1+pulse*1.8)
    # Very slight luminance modulation keeps shadows consistent with the pavement.
    roi[:]=np.clip(src+(work-src)*weight,0,255).astype(np.uint8)

def obscure(frame,ellipses):
    for x,y,rx,ry in ellipses:
        l,r=max(0,int(x-rx*1.23)),min(1440,int(x+rx*1.23))
        top,bot=max(0,int(y-ry*1.23)),min(2560,int(y+ry*1.23))
        if l>=r or bot<=top:continue
        roi=frame[top:bot,l:r]
        m=np.zeros(roi.shape[:2],np.uint8)
        cv.ellipse(m,(round(x)-l,round(y)-top),(round(rx),round(ry)),0,0,360,255,-1,cv.LINE_AA)
        m=cv.GaussianBlur(m,(0,0),max(1,rx*.092)).astype(np.float32)[:,:,None]/255
        blurred=cv.resize(cv.GaussianBlur(cv.resize(roi,(8,9),interpolation=cv.INTER_AREA),(5,5),1.15),(r-l,bot-top),interpolation=cv.INTER_CUBIC)
        roi[:]=(roi*(1-m)+blurred*m).astype(np.uint8)

def composite(fr,t):
    obscure(fr,FACES[t])
    for k in reversed(range(15)):
        z=OFFSET+PITCH*k
        if z<t*.025-1.05:continue
        arrow(fr,H[t],z,k,t)
    # Center crop to the NavU prototype. No scaling of one axis alone.
    frame=cv.resize(fr[:,128:1312],(1170,2532),interpolation=cv.INTER_AREA)
    shown=cv.add(cv.multiply(frame,alpha,scale=1/255),paint)
    return frame,shown

def writer(path,crf):
    return subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','bgr24','-s','1170x2532','-r','30','-i','pipe:0','-an','-vf','scale=out_color_matrix=bt709,format=yuv420p','-c:v','libx264','-color_primaries','bt709','-color_trc','bt709','-colorspace','bt709','-preset','fast','-threads','5','-crf',str(crf),'-movflags','+faststart',str(path)],stdin=subprocess.PIPE)
if __name__=='__main__':
    ov=cv.imread(str(OUT/'NavAR-controls.png'),cv.IMREAD_UNCHANGED)
    assert ov.shape==(2532,1170,4)
    alpha=np.repeat((255-ov[:,:,3:]),3,2)
    paint=cv.multiply(ov[:,:,:3],255-alpha,scale=1/255)
    cap=cv.VideoCapture(str(WORK/'walk.mp4'))
    preview='--preview' in sys.argv
    if not preview:
        reference=writer(OUT/'NavAR-floor.mp4',16)
        final=writer(OUT/'NavAR-complete.mp4',19)
    selected=[0,18,45,70,85,99,120,146,174,202]
    samples=[]
    for i in range(len(H)):
        ok=cap.grab()
        if preview and i not in selected:continue
        assert ok
        ok,raw=cap.retrieve()
        assert ok
        ref,frame=composite(raw,i)
        if i in selected:
            samples.append(cv.resize(frame,(320,693),interpolation=cv.INTER_AREA))
            if i in (18,85,146):
                cv.imwrite(str(WORK/('sample%d.jpg'%i)),cv.resize(frame,(540,1169),interpolation=cv.INTER_AREA))
        if not preview:
            reference.stdin.write(ref.tobytes())
            final.stdin.write(frame.tobytes())
    if not preview:
        for proc in [reference,final]:
            proc.stdin.close()
            assert proc.wait()==0
    cap.release()
    cv.imwrite(str(WORK/'samples.jpg'),np.vstack([np.hstack(samples[:5]),np.hstack(samples[5:])]))

