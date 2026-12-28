import*as o from"three";export const K={smoke:0,spark:1,glow:2,drop:3,flame:4,bubble:5,leaf:6,streak:7,ring:8,rain:9,matter:10,sheet:11,shock:12,slit:13,nick:14};const b=`
attribute vec4 aP, aV, aS, aC, aB; uniform float uT, uImpactShot; uniform vec4 uKw; varying vec2 vU; varying vec4 vC; varying vec3 vK; varying vec3 vH;
void main(){
  float age = uT - aP.w, life = aV.w, k = age / life; vU = position.xy * 2.0; vC = aC; vK = vec3(aB.x, k, aB.y);
  if (k < 0.0 || k >= 1.0 || (uImpactShot>.5 && (aB.x<.5 || (aB.x>6.5 && aB.x<8.5) || (aB.x>10.5 && aB.x<11.5)))) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  float drag = aS.w, e = drag > 0.001 ? (1.0 - exp(-drag * age)) / drag : age;
  vec3 p, v;
  if (aB.w > 0.5) {                       
    float q = 1.0 - k * k, a = k * k * 5.0, c = cos(a), s = sin(a); vec3 o = aV.xyz * q; p = aP.xyz + vec3(o.x * c - o.z * s, o.y, o.x * s + o.z * c); v = -aV.xyz * 1.5 + vec3(-o.z, 0.0, o.x) * 6.0;
  } else { p = aP.xyz + aV.xyz * e; p.y -= 0.5 * aS.z * age * age; v = aV.xyz * exp(-drag * age); v.y -= aS.z * age; if (aB.x > 5.5 && aB.x < 6.5) p.xz += vec2(sin(age * 2.1 + aB.y * 9.0), cos(age * 1.7 + aB.y * 7.0)) * 0.35; }
  if (aB.x > 12.5) { p = aP.xyz; v = aV.xyz; }      
  if (p.y < aB.z) { p.y = aB.z; v = vec3(0.0); }
  float size = mix(aS.x, aS.y, 1.0 - (1.0 - k) * (1.0 - k)); vec4 m = viewMatrix * vec4(p, 1.0); if ((aB.x > 2.5 && aB.x < 3.5) || (aB.x > 9.5 && aB.x < 11.5)) size *= mix(0.32, 1.0, smoothstep(5.0, 18.0, -m.z)); vec2 q2 = position.xy;
  bool down = p.y <= aB.z + 1e-4 && (aB.x > 2.5 && aB.x < 3.5 || aB.x > 9.5 && aB.x < 10.5);      
  vec3 fl = aB.x > 7.5 && aB.x < 8.5 ? (viewMatrix * vec4(position.x * size, 0.0, -position.y * size, 0.0)).xyz : vec3(0.0);
  if (uImpactShot > .5 && aB.x > 11.5 && (aB.x < 12.5 || aB.x > 13.5)) {
    vK.x = 2.;
    size *= .36;
    vC.a *= .36;
  }
  if (uImpactShot>.5 && aB.x>9.5 && aB.x<10.5)
    size=min(size,.024*max(.0,-m.z)/projectionMatrix[1][1]);
  if (aB.x > 9.5) {
    vec2 d = (viewMatrix * vec4(v, 0.0)).xy; float l = length(d); d = l > 0.05 ? d / l : vec2(0.0, 1.0); vec2 n = vec2(d.y, -d.x);
    if (aB.x < 10.5) q2 = (d * position.y * (1.5 + min(l * 0.34, 2.4)) + n * position.x * 0.20) * size;      
    else if (aB.x < 11.5) q2 = (d * position.y * (1.0 + min(l * 1.7, 6.5)) + n * position.x) * size;      
    else if (aB.x < 12.5) { float a = aB.y * 6.283; q2 = mat2(cos(a), sin(a), -sin(a), cos(a)) * position.xy * size; }
    else if (aB.x < 13.5) q2 = (d * position.y + n * position.x * 0.17) * size;
    else q2 = position.xy * size;
  } else if (aB.x > 8.5) { vec3 d = normalize((viewMatrix * vec4(v, 0.0)).xyz + vec3(0.0, -1e-4, 0.0)); m.xyz += d * position.y * size; vec2 e = d.xy * -m.z + m.xy * d.z; e = length(e) > 1e-4 ? normalize(e) : vec2(0.0, 1.0); fl.z = 0.0; q2 = vec2(e.y, -e.x) * position.x * mix(0.0052, 0.0075, abs(d.z)) * -m.z / projectionMatrix[1][1]; }      
  else if (aB.x > 7.5) q2 = fl.xy;      
  else if ((aB.x > 0.5 && aB.x < 1.5) || aB.x > 6.5 || (aB.x > 2.5 && aB.x < 3.5)) {      
    vec2 d = (viewMatrix * vec4(v, 0.0)).xy; float l = length(d); d = l > 0.05 ? d / l : vec2(0.0, 1.0);
    bool drop = aB.x>2.5 && aB.x<3.5;
    float close = drop ? 1.0-smoothstep(2.1,4.7,-m.z) : 0.0;
    size *= 1.0-close*(.34+.17*aB.y);
    float st = aB.x > 6.5 ? 40.0 : aB.x > 2.0 ? (l > 0.05 ? 1.0 + min(l * 0.62, 5.5) : 0.62) : 1.0 + min(l * 0.9, 9.0); st = mix(st,1.14+min(1.48,l*.22),close); q2 = (d * position.y * st + vec2(d.y, -d.x) * position.x * (aB.x > 2.0 && aB.x < 5.0 ? 0.62 : 1.0)) * size;
  } else { float a = aB.y * 6.283 + age * (aB.y - 0.5) * (aB.x > 5.5 ? 7.0 : 1.2), c = cos(a), s = sin(a); if (aB.x > 3.5 && aB.x < 4.5) { c = 1.0; s = 0.0; } q2 = mat2(c, s, -s, c) * position.xy * size; if (aB.x > 3.5 && aB.x < 4.5) q2 = vec2(q2.x * 0.72, q2.y * 1.55 + 0.25 * size); }
  if (down) { vec2 h = normalize(aV.xz + 1e-4), o = (h * position.y * (0.95 + 0.6 * aB.y) + vec2(h.y, -h.x) * position.x * 0.95) * min(size, 0.10) * 1.5; fl = (viewMatrix * vec4(o.x, 0.0, o.y, 0.0)).xyz; q2 = fl.xy; }
  m.xy += q2; { vec4 km = viewMatrix * vec4(uKw.xyz, 1.0); vH = vec3((m.xy / -m.z - km.xy / -km.z) * -km.z, uKw.w * step(-m.z, -km.z + 0.6) * step(-.5,aB.w)); } if (down) vH = vec3(0.0, 0.0, 2.0); m.z += down ? fl.z + 0.03 : aB.x > 7.5 && aB.x < 9.5 ? fl.z : size * 0.3; gl_Position = projectionMatrix * m;
  if (aB.x > 1.5 && aB.x < 2.5) { vec4 n = projectionMatrix * vec4(m.xy, min(m.z + size, -0.2), 1.0); gl_Position.z = n.z / n.w * gl_Position.w; }      
}`,k=`
uniform sampler2D uN; uniform float uT; varying vec2 vU; varying vec4 vC; varying vec3 vK; varying vec3 vH;
void main(){
  float r = length(vU), k = vK.y, a = 0.0, add = 0.0; vec3 c = vC.rgb; float fade = smoothstep(0.0, 0.08, k) * (1.0 - smoothstep(0.35, 1.0, k));
  if (vH.z > 1.5) { float n = texture2D(uN, vU * vec2(0.5, 0.22) + vK.z * 7.0).r, f = 0.78 - r + (n - 0.5) * 1.1; a = smoothstep(0.0, 0.10, f) * 0.85 * (1.0 - smoothstep(0.6, 1.0, k)); c = c * 0.8 + (c + 0.05) * (1.0 - smoothstep(0.08, 0.26, f)) * smoothstep(0.45, 0.6, n); }
  else if (vK.x > 9.5) {
    if (vK.x < 10.5) {      
      float y = vU.y * 0.5 + 0.5, n = texture2D(uN, vec2(vK.z * 7.0, y * 0.30 + vK.z)).r, m = texture2D(uN, vec2(vK.z * 3.0, y * 0.85 + k * 0.15)).r, x = vU.x - (n - 0.5) * 1.1 * (1.0 - y * 0.5), w = (0.10 + 0.34 * smoothstep(0.35, 0.8, m) + 0.16 * y) * smoothstep(0.0, 0.18, y) * (1.0 - smoothstep(0.90, 1.0, y)) - 0.22 * k * (1.0 - smoothstep(0.35, 0.65, m)); float px = fwidth(x) + 0.01;
      a = smoothstep(0.0, px * 1.5, w - abs(x)) * (1.0 - smoothstep(0.8, 1.0, k)); c = c * (0.7 + 0.8 * m) + (c * 1.4 + vec3(0.022, 0.024, 0.028)) * (1.0 - smoothstep(0.0, 0.25, abs(x + w * 0.4) / max(w, 0.02))) * smoothstep(0.4, 0.6, m); }
    else if (vK.x < 11.5) {      
      float y = vU.y * 0.5 + 0.5, x = abs(vU.x), w = mix(0.25, 0.85, y * y) * (1.0 - smoothstep(0.93, 1.0, y)) + 0.01; a = (1.0 - smoothstep(w * 0.4, w, x)) * mix(0.10, 0.95, y * y * y) * (1.0 - smoothstep(0.96, 1.0, y)) * smoothstep(0.0, 0.25, y) * (1.0 - smoothstep(0.55, 1.0, k)); c *= 0.6 + 1.7 * y * y; add = 0.5; }
    else if (vK.x < 12.5) {      
      float q = (atan(vU.x, vU.y) / 6.2832 + 0.5) * 8.0 + vK.z * 8.0, id = mod(floor(q), 8.0), h = fract(sin(id * 12.99 + vK.z * 78.2) * 437.5), h2 = fract(h * 57.3), o = 0.22 + 0.78 * h * h, u = r / o, x = abs(fract(q) - 0.25 - 0.5 * h2) * r * 0.785, px = fwidth(vU.x), w = (0.012 + 0.030 * h2) * (1.0 - u) + 0.002;
      float ray = step(0.38, h) * (1.0 - smoothstep(w, w + px * 1.3, x)) * pow(max(0.0, 1.0 - u), 1.4) * smoothstep(k * 0.9 - 0.05, k * 0.9 + 0.15, u) * (1.0 - k), e = max(0.0, 1.0 - k * 2.2), core = exp(-r * r * 130.0) * e; a = min(1.0, ray + core); c *= 1.0 + 0.8 * core; add = 0.9; }
    else if (vK.x > 13.5) {      
      float q = (atan(vU.x, vU.y) / 6.2832 + 0.5) * 9.0 + vK.z * 9.0, id = mod(floor(q), 9.0), h = fract(sin(id * 12.99 + vK.z * 78.2) * 437.5), h2 = fract(h * 57.3), x = abs(fract(q) - 0.3 - 0.4 * h2) * r, i = 0.36 + 0.20 * h2 + 0.2 * k, o = i + 0.18 + 0.36 * h * h, w = 0.020 * (1.0 - smoothstep(i, o, r)), px = fwidth(vU.x) * 1.5; a = step(0.3, h) * step(i, r) * (1.0 - smoothstep(w, w + px + 0.004, x)) * step(r, min(o, 1.0)) * (1.0 - 0.8 * k); add = 0.7; }
    else {      
      float L = max(0.0, 1.0 - vU.y * vU.y), o = c.r > 1.0 ? 0.0 : smoothstep(0.22, 0.6, k), w = L * mix(0.16, 0.42, o), x = abs(vU.x); float in_ = 1.0 - smoothstep(w - 0.10, w, x), li = (1.0 - smoothstep(0.0, c.r > 1.0 ? 0.15 * L * (1.0 - k) + 0.01 : 0.13, abs(x - w * o))) * step(0.02, L); a = max(in_ * o, li * (1.0 - 0.75 * o)) * (1.0 - smoothstep(0.7, 1.0, k)); c = mix(c * (0.5 + 0.8 * x / max(w, 0.01)), c.r > 1.0 ? c * (1.0 - 0.8 * k) : vec3(3.4, 3.0, 2.6), li * (1.0 - o)); add = 0.8 * (1.0 - o); }
  }
  else if (vK.x < 0.5) { float n = texture2D(uN, vU * 0.24 + vK.z).r, n2 = texture2D(uN, vU.yx * 0.5 + vK.z * 5.0 + k * 0.12).r; a = (1.0 - smoothstep(0.05, 1.0, r + (n - 0.5) * 0.9)) * fade * smoothstep(0.30, 0.85, n * 0.6 + n2 * 0.5) * 1.2; c *= 0.45 + 1.0 * n2 + 0.35 * vU.y; a *= 1.0 - vH.z * (1.0 - smoothstep(0.8, 1.8, length(vH.xy * vec2(1.25, 0.9)))); }      
  else if (vK.x < 1.5) { a = (1.0 - smoothstep(0.0, 1.0, abs(vU.x))) * (1.0 - smoothstep(0.3, 1.0, abs(vU.y))) * (1.0 - k * k); add = 0.45; c = mix(c, c * vec3(1.0, 0.35, 0.12), k); }
  else if (vK.x < 2.5) { a = pow(max(0.0, 1.0 - r), 2.2) * (1.0 - k); add = 1.0; }
  else if (vK.x < 3.5) {
    float clear = smoothstep(.25,.86,c.b/max(.001,c.r));
    float wide = .74+.22*vK.z;
    vec2 q = vec2(vU.x/wide,(vU.y-.41)*2.34);
    float d = length(q);
    float ly = .5+.5*vU.y, mid = vU.x + (vK.z-.5)*.28*(1.-ly);
    float streak = abs(mid)/(max(.06,.18+.22*vK.z)*(.38+ly*ly));
    float bead = 1.-smoothstep(.66,1.03,d);
    float wake = (1.-smoothstep(.04,1.06,streak))*smoothstep(.0,.53,ly)*smoothstep(.75,.48,ly);
    float glint = 1.-smoothstep(.04,.39,length(q-vec2(-.32,.42)));
    float edge = smoothstep(.46,.96,d)*bead;
    float bounce = smoothstep(-.36,-.85,q.y)*bead;
    c *= mix(.63+.31*edge+.47*bounce,.12+.49*edge+.42*bounce,clear);
    c += vec3(.86,.90,1.) * (glint*(.29+.59*clear) + .15*bounce);
    a = max(bead*mix(.98,.63+.34*glint,clear),wake*mix(.76,.46,clear))*(1.-smoothstep(.58,1.,k));
  }
  else if (vK.x < 4.5) { float n = texture2D(uN, vec2(vU.x * 0.3 + vK.z, vU.y * 0.25 - uT * 0.9 + vK.z * 3.0)).r; float w = r + (n - 0.45) * 1.5 + max(0.0, vU.y) * 0.45 + abs(vU.x) * max(0.0, vU.y) * 0.8 + k * 0.7; a = 1.0 - smoothstep(0.42, 0.62, w); add = 0.55; c = mix(c * vec3(0.12, 0.30, 0.25), c, 1.0 - smoothstep(0.10, 0.55, w)); c = mix(c, vec3(max(max(c.r, c.g), c.b)) * vec3(0.75, 1.25, 0.30), 1.0 - smoothstep(-0.35, 0.05, w)); a *= (1.0 - smoothstep(0.6, 1.0, k)) * (1.0 - smoothstep(0.8, 1.0, r)); }
  else if (vK.x < 5.5) { float e = (1.0 - smoothstep(0.86, 1.0, r)) * smoothstep(0.45, 0.9, r); a = (e + 0.18 * step(r, 0.9) + 1.0 - smoothstep(0.0, 0.25, length(vU - vec2(-0.35, 0.4)))) * smoothstep(0.0, 0.2, k) * step(k, 0.93); add = 0.4; }
  else if (vK.x < 6.5) { a = step(abs(vU.x) * 2.0 + vU.y * vU.y, 0.85) * (1.0 - smoothstep(0.85, 1.0, k)); c *= 0.75 + 0.5 * step(0.0, vU.x); }
  else if (vK.x > 7.5 && vK.x < 8.5) {
    float d = r + .022*sin(dot(vU,vec2(17.,24.))+vK.z*6.);
    float lit = smoothstep(.17,.87,abs(dot(vU,vec2(.63,.78))));
    float crest = 1.-smoothstep(.012,.101,abs(d-.89));
    float inside = 1.-smoothstep(.012,.19,abs(d-.62));
    a = (crest*.79+inside*.23)*(1.-k)*(1.-k)*(.22+.78*lit);
    add = .44;
  }
  else { a = (1.0 - smoothstep(0.0, 1.0, abs(vU.x))) * (1.0 - smoothstep(0.0, 1.0, abs(vU.y))); add = 0.6; }
  a = min(a, 1.0) * vC.a; if (a < 0.004) discard; gl_FragColor = vec4(c, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  gl_FragColor = vec4(gl_FragColor.rgb * a, a * (1.0 - add));
}`;export function noiseTex(l=128){const i=new Uint8Array(l*l*4);let a=7;const v=()=>(a=a*16807%2147483647)/2147483647,n=[4,8,16,32].map(s=>({f:s,v:Array.from({length:s*s},v)})),m=s=>s*s*(3-2*s);for(let s=0;s<l;s++)for(let d=0;d<l;d++){let u=0,g=.5;for(const{f:h,v:f}of n){const w=d/l*h,z=s/l*h,y=w|0,p=z|0,e=m(w-y),c=m(z-p),t=(y+1)%h,B=(p+1)%h;u+=g*((f[p*h+y]*(1-e)+f[p*h+t]*e)*(1-c)+(f[B*h+y]*(1-e)+f[B*h+t]*e)*c),g*=.55}const x=(s*l+d)*4;i[x]=i[x+1]=i[x+2]=Math.max(0,Math.min(255,(u/1.03-.5)*1.6*255+128)),i[x+3]=255}const r=new o.DataTexture(i,l,l);return r.wrapS=r.wrapT=o.RepeatWrapping,r.minFilter=o.LinearMipmapLinearFilter,r.magFilter=o.LinearFilter,r.generateMipmaps=!0,r.needsUpdate=!0,r}export class Particles{constructor(i,a,v){this.max=a,this.i=0,this.t=0,this.dirty=0,this.start=0,this.last=0;const n=this.g=new o.InstancedBufferGeometry,m=new o.PlaneGeometry(1,1);n.index=m.index,n.setAttribute("position",m.attributes.position),n.instanceCount=a,this.at={};for(const r of["aP","aV","aS","aC","aB"]){const s=new o.InstancedBufferAttribute(new Float32Array(a*4),4);s.setUsage(o.DynamicDrawUsage),n.setAttribute(r,s),this.at[r]=s}this.list=Object.values(this.at),this.kill(),this.mat=new o.ShaderMaterial({vertexShader:b,fragmentShader:k,uniforms:{uT:{value:0},uImpactShot:{value:0},uKw:{value:new o.Vector4(0,-99,0,0)},uN:{value:v}},transparent:!0,depthWrite:!1,blending:o.CustomBlending,blendSrc:o.OneFactor,blendDst:o.OneMinusSrcAlphaFactor,blendEquation:o.AddEquation}),this.mesh=new o.Mesh(n,this.mat),this.mesh.frustumCulled=!1,this.mesh.renderOrder=20,i.add(this.mesh)}add(i,a,v,n,m,r,s,d,u,g,x,h=1,f=0,w=0,z=-9,y=0,p=0){const e=this.i*4,c=this.at;let t=c.aP.array;t[e]=a,t[e+1]=v,t[e+2]=n,t[e+3]=this.t+p,t=c.aV.array,t[e]=m,t[e+1]=r,t[e+2]=s,t[e+3]=d,t=c.aS.array,t[e]=u,t[e+1]=g,t[e+2]=f,t[e+3]=w,t=c.aC.array,t[e]=x[0],t[e+1]=x[1],t[e+2]=x[2],t[e+3]=h,t=c.aB.array,t[e]=i,t[e+1]=Math.random(),t[e+2]=z,t[e+3]=y,this.i=(this.i+1)%this.max,this.dirty++,this.last=Math.max(this.last,this.t+p+d)}update(i){if(this.t+=i,this.mat.uniforms.uT.value=this.t,this.mesh.visible=this.t<this.last,this.dirty&&this.mesh.visible){const a=this.dirty,v=a>=this.max||this.start+a>this.max;for(const n of this.list)v?n.clearUpdateRanges():n.addUpdateRange(this.start*4,a*4),n.needsUpdate=!0;this.dirty=0,this.start=this.i}}kill(){const i=this.at.aP.array;for(let a=3;a<i.length;a+=4)i[a]=-1e6;for(const a of this.list)a.clearUpdateRanges(),a.needsUpdate=!0;this.dirty=this.max,this.start=0,this.last=0}}
