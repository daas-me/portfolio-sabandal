// A sculpted glass loop. All surface, environment lighting and dispersion are procedural.
(() => {
  const canvas = document.querySelector("#optic"),
    still = matchMedia("(prefers-reduced-motion: reduce)");
  const gl = canvas.getContext("webgl2", {
    alpha: true,
    antialias: true,
    powerPreference: "low-power",
    preserveDrawingBuffer: false,
  });
  if (!gl) return;
  const vertex = `#version 300 es
precision highp float;
in vec2 uv;
uniform float time,aspect,zoom;
uniform vec2 mouse;
out vec3 nor;
out vec3 pos;
out vec2 coord;

vec3 spline(float a){
  return vec3(1.52*cos(a)+.17*sin(3.*a+.42*sin(time))+.07*cos(3.*a),
    1.25*sin(a)+.66*cos(a)+.09*sin(3.*a+.35)-.1*cos(2.*a)+.09*sin(time+.7),
    .42*sin(2.*a+.5)+.16*cos(4.*a+time));
}
vec3 surface(vec2 st){
  float a=st.x,b=st.y;
  vec3 curve=spline(a);
  vec3 along=normalize(spline(a+.002)-spline(a-.002));
  vec3 across=normalize(cross(along,vec3(0.,0.,1.)));
  vec3 up=normalize(cross(across,along));
  float twist=a*2.+1.22+.63*sin(3.*a+time*.8)+mouse.x*.25;
  float w=.49+.14*cos(4.*a+time)+.07*sin(7.*a);
  float profile=1.+.085*cos(4.*b+3.*a+time)+.045*sin(2.*b-4.*a)+.028*sin(6.*b-2.*a);
  vec2 c=mat2(cos(twist),sin(twist),-sin(twist),cos(twist))*vec2(w*cos(b),.225*sin(b))*profile;
  return curve+c.x*across+c.y*up;
}
void main(){
  vec3 p=surface(uv);pos=p;coord=uv;
  vec3 dx=surface(uv+vec2(.001,0.))-surface(uv-vec2(.001,0.));
  vec3 dy=surface(uv+vec2(0.,.001))-surface(uv-vec2(0.,.001));
  nor=normalize(cross(dx,dy));
  
  vec2 screen=p.xy*vec2(.655,1.025);
  if(aspect<1.)screen=vec2(-screen.y*1.14,screen.x*.89);
  screen+=mouse*vec2(.055,.085)*(p.z+.95);
  screen*=1.+p.z*.082+zoom*.32;
  gl_Position=vec4(screen,-p.z*.57,1.);
}`;
  const fragment = `#version 300 es
precision highp float;
in vec3 nor;
in vec3 pos;
in vec2 coord;
uniform float time,zoom;
uniform vec2 mouse;
out vec4 outColor;
float band(float x,float w){return exp(-abs(x)/w);}
vec3 env(vec3 r,vec3 p){
  float x=r.x+.28*p.y+.15*sin(time*.91),y=r.y-.29*p.x,z=r.z;
  float broad=.54+.44*sin(x*3.9+y*2.6-1.5*z+.4*sin(time));
  float rr=x*.84+y*.34+.21*sin(3.*z+time*.5)-.13;
  float cyan=y+.2*z-.48+.16*sin(4.*x);
  float strip=dot(r,normalize(vec3(-.36,.74,.45)))+.28+.13*cos(3.*p.y);
  float rim=x+.32*y+.43*z-.7;
  vec3 light=mix(vec3(.005,.01,.045),vec3(.06,.17,.93),pow(broad,3.));
  light+=vec3(.32,.12,.87)*band(rr+.27,.18);
  light+=vec3(.05,.78,1.)*band(cyan,.093);
  light+=vec3(.6,.85,1.)*band(cyan,.014);
  light+=vec3(.2,.33,.93)*band(strip,.16)+vec3(.93,.96,1.)*band(strip,.026);
  light+=vec3(.34,.65,1.)*band(rim,.052)+vec3(.93,1.,1.)*band(rim,.008);
  light+=vec3(.65,.4,1.)*band(rr+.25,.025);
  light+=vec3(.98,.98,1.)*band(rr,.012);
  return light;
}
void main(){
  vec3 N=normalize(nor);
  vec3 I=normalize(vec3(pos.xy*.12-mouse*.16,-1.));
  if(dot(I,N)>0.)N=-N;
  float f=pow(1.-clamp(dot(-I,N),0.,1.),2.);
  vec3 r=reflect(I,N);
  vec3 t=refract(I,N,.69);
  vec3 e=env(r,pos);
  vec3 c=env(normalize(t-.52*N+pos*.39),-pos);
  float j=sin(coord.x*6.-.3*time+N.y*3.+pos.z*2.)*.5+.5;
  vec3 l=mix(.086*c+.016*vec3(.38,.36,1.),e,.072+.73*f+.6*pow(j,3.));
  l+=vec3(.42,.72,1.)*pow(f,6.);
  l+=vec3(.22,.29,.9)*pow(f,1.3);
  float w=sin(coord.x*4.+N.x*3.+pos.y*.52)*.5+.5;
  l*=mix(vec3(1.25,.79,1.),vec3(.6,1.14,1.13),w);
  l+=vec3(.04,.18,.78)*band(dot(r,vec3(.4,.8,.19)),.07);
  l=1.-exp(-l*1.36)+.62*pow(max(vec3(0.),l),vec3(2.2));
  outColor=vec4(pow(l,vec3(.88)),1.);
}`;
  const program = gl.createProgram();
  for (const [type, src] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ]) {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      console.warn(gl.getShaderInfoLog(sh));
      return;
    }
    gl.attachShader(program, sh);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
  gl.useProgram(program);
  const m = 320,
    n = 90,
    V = [],
    T = [];
  for (let i = 0; i <= m; i++)
    for (let j = 0; j <= n; j++) {
      V.push((i / m) * Math.PI * 2, (j / n) * Math.PI * 2);
      const a = i * (n + 1) + j,
        b = a + n + 1;
      if (i < m && j < n) T.push(a, b, a + 1, b, b + 1, a + 1);
    }
  function buffer(type, data) {
    gl.bindBuffer(type, gl.createBuffer());
    gl.bufferData(type, data, gl.STATIC_DRAW);
  }
  buffer(gl.ARRAY_BUFFER, new Float32Array(V));
  buffer(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(T));
  const loc = gl.getAttribLocation(program, "uv");
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  gl.enable(gl.DEPTH_TEST);
  const uniforms = {};
  for (let k of ["time", "mouse", "aspect", "zoom"]) uniforms[k] = gl.getUniformLocation(program, k);
  let x = 0,
    y = 0,
    tx = 0,
    ty = 0,
    last = 0,
    t = 0,
    visible = false,
    raf = 0;
  function resize() {
    const res = Math.min(1.55, devicePixelRatio, 1900 / Math.max(1, canvas.clientWidth));
    canvas.width = Math.round(canvas.clientWidth * res);
    canvas.height = Math.round(canvas.clientHeight * res);
    gl.viewport(0, 0, canvas.width, canvas.height);
    draw();
  }
  function draw() {
    if (!canvas.width || !canvas.height) return;
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.uniform1f(uniforms.time, 1.65 * Math.sin(t * 0.52));
    gl.uniform2f(uniforms.mouse, x, y);
    gl.uniform1f(uniforms.zoom, still.matches ? 0 : Math.max(0, scrollY / innerHeight));
    gl.uniform1f(uniforms.aspect, canvas.width / canvas.height);
    gl.drawElements(gl.TRIANGLES, T.length, gl.UNSIGNED_SHORT, 0);
    canvas.classList.add("live");
  }
  function frame(now) {
    raf = 0;
    if (!visible || document.hidden || still.matches || document.body.classList.contains("paused")) return;
    if (now - last > 32) {
      t += Math.min(60, now - last) * 0.00018;
      last = now;
      x += (tx - x) * 0.12;
      y += (ty - y) * 0.12;
      draw();
    }
    raf = requestAnimationFrame(frame);
  }
  function start() {
    if (!raf) raf = requestAnimationFrame(frame);
  }
  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    start();
  }).observe(canvas);
  addEventListener(
    "pointermove",
    (e) => {
      tx = (e.clientX / innerWidth) * 2 - 1;
      ty = 1 - (2 * e.clientY) / innerHeight;
    },
    { passive: true },
  );
  document.addEventListener("visibilitychange", start);
  document.addEventListener("motionchange", start);
  still.addEventListener("change", start);
  canvas.addEventListener("webglcontextlost", () => canvas.classList.remove("live"));
})();
