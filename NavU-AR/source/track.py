"""Track physical paving markers in IMG_8229. Pixel annotations at half resolution, y origin 400."""
import cv2 as cv
import numpy as np
from scipy.optimize import least_squares
from scipy.ndimage import gaussian_filter1d
from pathlib import Path

cv.setNumThreads(4)
HERE = Path(__file__).resolve().parent
WORK = HERE.parents[1] / 'tmp' / 'navu'
# frame -> (first plaque index, observed top and bottom horizontal edges).
# Each entry contains top-left x, top-right x, top y, bottom-left x, bottom-right x, bottom y.
DATA = {
 0:(0,[(446,650,673,476,722,785),(411,561,541,425,597,599),(389,511,464,398,532,499),
       (376,473,413,382,490,437),(365,448,378,371,463,395),(358,430,351,362,441,364),
       (353,419,331,357,424,341),(349,409,314,352,414,323),(346,402,301,348,406,309),(344,392,290,346,398,296)]),
 40:(1,[(446,632,646,462,688,739),(422,563,530,432,595,581),(407,520,460,413,541,492),
        (398,494,412,403,508,433),(393,474,379,396,485,395),(389,462,354,392,466,368),
        (385,448,335,387,455,345),(382,439,320,385,445,328),(380,433,307,382,438,314)]),
 80:(2,[(442,635,669,460,694,765),(415,560,548,427,590,600),(405,520,477,411,537,509),
        (393,488,429,398,503,450),(385,466,395,389,477,411),(381,453,370,385,461,382),
        (377,443,349,380,450,359),(373,431,334,375,437,343),(370,424,321,373,431,329),(368,418,310,370,423,316)]),
 120:(3,[(418,621,713,438,688,824),(396,551,582,405,579,638),(379,506,504,386,520,537),
         (372,468,453,378,482,477),(365,449,417,369,458,434),(360,432,391,364,442,404),
         (356,419,371,358,427,381),(352,413,354,354,417,363),(351,404,341,352,411,348),(348,398,330,350,404,337)]),
 160:(4,[(421,636,730,440,708,855),(397,552,582,405,588,644),(384,505,500,389,526,539),
         (375,480,446,379,488,470),(367,452,409,371,466,427),(363,438,382,367,446,395),
         (361,427,361,363,434,372),(356,418,343,358,425,352),(354,412,330,357,417,339),(353,404,319,356,410,327)]),
 200:(5,[(455,680,755,473,747,894),(429,590,599,439,626,666),(413,538,509,418,561,548),
          (404,506,454,408,521,480),(397,486,416,400,494,434),(391,468,386,396,474,400),
          (386,454,364,390,461,376),(381,443,348,385,449,358),(379,434,333,383,440,341)])
}
def project(h, p):
    a = np.asarray(p)
    b = a@h[:,:2].T + h[:,2]
    return b[...,:2]/b[...,2,None]

def calibrate():
    # A projective fit to the same landmarks at each keyframe. Coordinates in
    # plaque widths across and plaque pitches along the walk. No GPS assumptions.
    hs=[]
    for _, (k,marks) in DATA.items():
        src=[];dst=[]
        for j,(a,b,c,d,e,f) in enumerate(marks):
            src.extend([[-.5,j+.25],[.5,j+.25],[-.5,j-.25],[.5,j-.25]])
            dst.extend([[a,c],[b,c],[d,f],[e,f]])
        h=cv.findHomography(np.array(src), np.array(dst))[0]
        hs.append(h.ravel()[:8])
    def unpack(q):
        return [np.r_[k,1.].reshape((3,3)) for k in q[1:].reshape((-1,8))]
    def errors(q):
        err = []
        for h,(_,marks) in zip(unpack(q),DATA.values()):
            n = len(marks)
            source = np.tile([[-.5,q[0]],[.5,q[0]],[-.5,-q[0]],[.5,-q[0]]],(n,1,1))
            source[:,:,1]+=np.arange(n)[:,None]
            u = project(h,source)
            a,b,c,d,e,f=np.array(marks).T
            xs = u[:,:,0]-np.stack([a,b,d,e],1)
            ys = (u[:,:,1].reshape(n,2,2).mean(2)-np.stack([c,f],1))
            err.extend(xs.ravel()*.55)
            err.extend(ys.ravel())
            # Transverse edges in the source are close to horizontal.
            err.extend((u[:3,0,1]-u[:3,1,1])/4)
            err.append(h[2,0]/.012)
        return np.array(err)
    fit=least_squares(errors,np.r_[.25,np.array(hs).ravel()],loss='soft_l1',f_scale=2,max_nfev=75)
    print('plaque/pitch',fit.x[0]*2, 'rms',round(np.mean(errors(fit.x)**2)**.5,2))
    keys = {}
    for h,(t,(k,marks)) in zip(unpack(fit.x),DATA.items()):
        keys[t]=h@np.array([[1.,0,0],[0,1,-k],[0,0,1]])
        print(t,'horizon',np.round(h[:2,1]/h[2,1],1),'near',project(h,[-1.25,1]).round(1), 'far',project(h,[-1.25,6]).round(1))
    return keys

def track(frames,ks,start,end):
    # Track textured floor patches in both directions. Reject any mover whose
    # optical flow is inconsistent with a common perspective transform.
    h=ks[start]
    zero = DATA[start][0]
    mask=np.zeros_like(frames[start])
    for x1,x2 in [(-.55,.55),(-3.74,-2.82),(-2.82,-.56)]:
        pts = project(h,[[x1,zero-.4],[x2,zero-.4],[x2,zero+8.7],[x1,zero+8.7]])
        cv.fillConvexPoly(mask,np.int32(pts),255)
    mask[:320]=0
    seeds=cv.goodFeaturesToTrack(frames[start],1000,.0018,5,mask=mask,blockSize=5).reshape(-1,2)
    out={start:h}
    prev=seeds.copy()
    step=1 if end>start else -1
    args=dict(winSize=(19,19),maxLevel=3,criteria=(cv.TERM_CRITERIA_EPS|cv.TERM_CRITERIA_COUNT,25,.015))
    for t in range(start+step,end+step,step):
        old=frames[t-step];new=frames[t]
        now,status,err=cv.calcOpticalFlowPyrLK(old,new,prev,None,**args)
        check,status2,_=cv.calcOpticalFlowPyrLK(new,old,now,None,**args)
        ok=(status.ravel()>0)&(status2.ravel()>0)&(np.linalg.norm(check-prev,axis=1)<1.)&(err.ravel()<25)
        prev=now[ok]; seeds=seeds[ok]
        # Eliminate people and keep only the tiled walk for the homography.
        mat,good=cv.findHomography(seeds,prev,cv.RANSAC,2.1,maxIters=2500,confidence=.999)
        good=good.ravel().astype(bool)
        if good.sum()<15:raise ValueError((start,t,good.sum()))
        out[t]=mat@h
        if abs(t-start)%4==0:
            keep=np.linalg.norm(project(mat,seeds)-prev,axis=1)<4.2
            seeds=seeds[keep];prev=prev[keep]
    print('LK',start,'to',end,'surviving points',int(good.sum()))
    return out

def solve():
    keys=calibrate()
    frames=[]
    cap=cv.VideoCapture(str(WORK/'walk.mp4'))
    while True:
        ok,im=cap.read()
        if not ok:break
        grey=cv.cvtColor(cv.resize(im,(720,1280),interpolation=cv.INTER_AREA)[400:],cv.COLOR_BGR2GRAY)
        frames.append(cv.createCLAHE(clipLimit=2,tileGridSize=(8,10)).apply(grey))
    cap.release()
    hs=[]
    times=list(keys)
    for start,end in zip(times[:-1],times[1:]):
        fwd=track(frames,keys,start,end)
        back=track(frames,keys,end,start)
        diffs=[]
        for t in range(start,end):
            k=DATA[start][0]
            p=np.float32([[x,k+y] for x in [-2,-1.2,0] for y in (2,3,5,7,9)])
            pred1,pred2=project(fwd[t],p),project(back[t],p)
            s=(t-start)/(end-start)
            w=s*s*(3-2*s)
            diffs.append(np.linalg.norm((pred1-pred2).reshape(-1,2),axis=1))
            join=cv.findHomography(p,(1-w)*pred1+w*pred2)[0]
            hs.append(join)
        print('alignment median',np.median(diffs),'worst',np.max(diffs))
    hs.extend(track(frames,keys,200,len(frames)-1).values())
    # Reference points for subpixel smoothing without smoothing the projective scale itself.
    pos=np.linspace(0,5,len(hs))
    grid=np.array([[x,z] for x in (-2.,-1.3,0.) for z in (.2,1,3,6,9)])
    pred=np.array([project(h,grid+[0,z]) for h,z in zip(hs,pos)])
    smooth=gaussian_filter1d(pred,.7,axis=0,mode='nearest')
    homographies=np.array([cv.findHomography(grid+[0,z],q)[0] for z,q in zip(pos,smooth)])
    np.save(HERE/'floor.npy',homographies)
    print('frames',len(homographies))
if __name__=='__main__':solve()


