import*as i from"three";export const K={smoke:0,spark:1,glow:2,drop:3,flame:4,bubble:5,leaf:6,streak:7,ring:8,rain:9};const k=`
attribute vec4 aP, aV, aS, aC, aB; uniform float uT; uniform vec4 uKw; varying vec2 vU; varying vec4 vC; varying vec3 vK; varying vec3 vH;
void main(){
  float age = uT - aP.w, life = aV.w, k = age / life; vU = position.xy * 2.0; vC = aC; vK = vec3(aB.x, k, aB.y);
  if (k < 0.0 || k >= 1.0) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  float drag = aS.w, e = drag > 0.001 ? (1.0 - exp(-drag * age)) / drag : age;
  vec3 p, v;
  if (aB.w > 0.5) {                       
    float q = 1.0 - k * k, a = k * k * 5.0, c = cos(a), s = sin(a); vec3 o = aV.xyz * q; p = aP.xyz + vec3(o.x * c - o.z * s, o.y, o.x * s + o.z * c); v = -aV.xyz * 1.5 + vec3(-o.z, 0.0, o.x) * 6.0;
  } else { p = aP.xyz + aV.xyz * e; p.y -= 0.5 * aS.z * age * age; v = aV.xyz * exp(-drag * age); v.y -= aS.z * age; if (aB.x > 5.5 && aB.x < 6.5) p.xz += vec2(sin(age * 2.1 + aB.y * 9.0), cos(age * 1.7 + aB.y * 7.0)) * 0.35; }
  if (p.y < aB.z) { p.y = aB.z; v = vec3(0.0); }
  float size = mix(aS.x, aS.y, 1.0 - (1.0 - k) * (1.0 - k)); vec4 m = viewMatrix * vec4(p, 1.0); if (aB.x > 2.5 && aB.x < 3.5) size *= mix(0.32, 1.0, smoothstep(5.0, 18.0, -m.z)); vec2 q2 = position.xy;
  vec3 fl = aB.x > 7.5 && aB.x < 8.5 ? (viewMatrix * vec4(position.x * size, 0.0, -position.y * size, 0.0)).xyz : vec3(0.0);
  if (aB.x > 8.5) { vec3 d = normalize((viewMatrix * vec4(v, 0.0)).xyz + vec3(0.0, -1e-4, 0.0)); m.xyz += d * position.y * size; vec2 e = d.xy * -m.z + m.xy * d.z; e = length(e) > 1e-4 ? normalize(e) : vec2(0.0, 1.0); fl.z = 0.0; q2 = vec2(e.y, -e.x) * position.x * mix(0.0052, 0.0075, abs(d.z)) * -m.z / projectionMatrix[1][1]; }      
  else if (aB.x > 7.5) q2 = fl.xy;      
  else if ((aB.x > 0.5 && aB.x < 1.5) || aB.x > 6.5 || (aB.x > 2.5 && aB.x < 3.5)) {      
    vec2 d = (viewMatrix * vec4(v, 0.0)).xy; float l = length(d); d = l > 0.05 ? d / l : vec2(0.0, 1.0);
    float st = aB.x > 6.5 ? 40.0 : aB.x > 2.0 ? (l > 0.05 ? 1.0 + min(l * 0.62, 5.5) : 0.62) : 1.0 + min(l * 0.9, 9.0); q2 = (d * position.y * st + vec2(d.y, -d.x) * position.x * (aB.x > 2.0 && aB.x < 5.0 ? 0.62 : 1.0)) * size;
  } else { float a = aB.y * 6.283 + age * (aB.y - 0.5) * (aB.x > 5.5 ? 7.0 : 1.2), c = cos(a), s = sin(a); if (aB.x > 3.5 && aB.x < 4.5) { c = 1.0; s = 0.0; } q2 = mat2(c, s, -s, c) * position.xy * size; }
  m.xy += q2; { vec4 km = viewMatrix * vec4(uKw.xyz, 1.0); vH = vec3((m.xy / -m.z - km.xy / -km.z) * -km.z, uKw.w * step(-m.z, -km.z + 0.6)); } m.z += aB.x > 7.5 ? fl.z : size * 0.3; gl_Position = projectionMatrix * m;
  if (aB.x > 1.5 && aB.x < 2.5) { vec4 n = projectionMatrix * vec4(m.xy, min(m.z + size, -0.2), 1.0); gl_Position.z = n.z / n.w * gl_Position.w; }      
}`,U=`
uniform sampler2D uN; uniform float uT; varying vec2 vU; varying vec4 vC; varying vec3 vK; varying vec3 vH;
void main(){
  float r = length(vU), k = vK.y, a = 0.0, add = 0.0; vec3 c = vC.rgb; float fade = smoothstep(0.0, 0.08, k) * (1.0 - smoothstep(0.35, 1.0, k));
  if (vK.x < 0.5) { float n = texture2D(uN, vU * 0.32 + vK.z).r; a = (1.0 - smoothstep(0.15, 1.0, r + (n - 0.5) * 0.9)) * fade * (0.55 + n * 0.6); c *= 0.65 + 0.55 * n + 0.25 * vU.y; a *= 1.0 - vH.z * (1.0 - smoothstep(0.8, 1.8, length(vH.xy * vec2(1.25, 0.9)))); }      
  else if (vK.x < 1.5) { a = (1.0 - smoothstep(0.0, 1.0, abs(vU.x))) * (1.0 - smoothstep(0.3, 1.0, abs(vU.y))) * (1.0 - k * k); add = 0.45; c = mix(c, c * vec3(1.0, 0.35, 0.12), k); }
  else if (vK.x < 2.5) { a = pow(max(0.0, 1.0 - r), 2.2) * (1.0 - k); add = 1.0; }
  else if (vK.x < 3.5) { r = length(vec2(vU.x * (1.0 + 0.55 * max(0.0, -vU.y)), vU.y)); a = (1.0 - smoothstep(0.75, 1.0, r)) * (1.0 - smoothstep(0.8, 1.0, k)); float h = 1.0 - smoothstep(0.0, 0.45, length(vU - vec2(-0.3, 0.35))); c = c * (0.8 + 0.35 * vU.y) + h * 0.10 * (c + 0.1); }
  else if (vK.x < 4.5) { float n = texture2D(uN, vec2(vU.x * 0.3 + vK.z, vU.y * 0.25 - uT * 0.9 + vK.z * 3.0)).r; float w = r + (n - 0.45) * 1.5 + max(0.0, vU.y) * 0.25 + k * 0.7; a = 1.0 - smoothstep(0.35, 0.95, w); add = 0.4; c = mix(c, vec3(max(max(c.r, c.g), c.b)) * vec3(0.55, 1.0, 0.18), 1.0 - smoothstep(-0.2, 0.3, w)); a *= (1.0 - smoothstep(0.6, 1.0, k)) * (1.0 - smoothstep(0.8, 1.0, r)); }
  else if (vK.x < 5.5) { float e = (1.0 - smoothstep(0.86, 1.0, r)) * smoothstep(0.45, 0.9, r); a = (e + 0.18 * step(r, 0.9) + 1.0 - smoothstep(0.0, 0.25, length(vU - vec2(-0.35, 0.4)))) * smoothstep(0.0, 0.2, k) * step(k, 0.93); add = 0.4; }
  else if (vK.x < 6.5) { a = step(abs(vU.x) * 2.0 + vU.y * vU.y, 0.85) * (1.0 - smoothstep(0.85, 1.0, k)); c *= 0.75 + 0.5 * step(0.0, vU.x); }
  else if (vK.x > 7.5 && vK.x < 8.5) { a = smoothstep(0.80, 0.93, r) * (1.0 - smoothstep(0.93, 1.0, r)) * (1.0 - k) * (1.0 - k) * (0.35 + 0.65 * smoothstep(-0.9, 0.9, dot(vU, vec2(0.6, 0.8)))); add = 0.4; }      
  else { a = (1.0 - smoothstep(0.0, 1.0, abs(vU.x))) * (1.0 - smoothstep(0.0, 1.0, abs(vU.y))); add = 0.6; }
  a = min(a, 1.0) * vC.a; if (a < 0.004) discard; gl_FragColor = vec4(c, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  gl_FragColor = vec4(gl_FragColor.rgb * a, a * (1.0 - add));
}`;export function noiseTex(v=128){const o=new Uint8Array(v*v*4);let a=7;const m=()=>(a=a*16807%2147483647)/2147483647,r=[4,8,16,32].map(s=>({f:s,v:Array.from({length:s*s},m)})),x=s=>s*s*(3-2*s);for(let s=0;s<v;s++)for(let d=0;d<v;d++){let g=0,u=.5;for(const{f:l,v:f}of r){const z=d/v*l,w=s/v*l,y=z|0,p=w|0,t=x(z-y),h=x(w-p),e=(y+1)%l,B=(p+1)%l;g+=u*((f[p*l+y]*(1-t)+f[p*l+e]*t)*(1-h)+(f[B*l+y]*(1-t)+f[B*l+e]*t)*h),u*=.55}const c=(s*v+d)*4;o[c]=o[c+1]=o[c+2]=Math.max(0,Math.min(255,(g/1.03-.5)*1.6*255+128)),o[c+3]=255}const n=new i.DataTexture(o,v,v);return n.wrapS=n.wrapT=i.RepeatWrapping,n.minFilter=i.LinearMipmapLinearFilter,n.magFilter=i.LinearFilter,n.generateMipmaps=!0,n.needsUpdate=!0,n}export class Particles{constructor(o,a,m){this.max=a,this.i=0,this.t=0,this.dirty=0,this.start=0,this.last=0;const r=this.g=new i.InstancedBufferGeometry,x=new i.PlaneGeometry(1,1);r.index=x.index,r.setAttribute("position",x.attributes.position),r.instanceCount=a,this.at={};for(const n of["aP","aV","aS","aC","aB"]){const s=new i.InstancedBufferAttribute(new Float32Array(a*4),4);s.setUsage(i.DynamicDrawUsage),r.setAttribute(n,s),this.at[n]=s}this.list=Object.values(this.at),this.kill(),this.mat=new i.ShaderMaterial({vertexShader:k,fragmentShader:U,uniforms:{uT:{value:0},uKw:{value:new i.Vector4(0,-99,0,0)},uN:{value:m}},transparent:!0,depthWrite:!1,blending:i.CustomBlending,blendSrc:i.OneFactor,blendDst:i.OneMinusSrcAlphaFactor,blendEquation:i.AddEquation}),this.mesh=new i.Mesh(r,this.mat),this.mesh.frustumCulled=!1,this.mesh.renderOrder=20,o.add(this.mesh)}add(o,a,m,r,x,n,s,d,g,u,c,l=1,f=0,z=0,w=-9,y=0,p=0){const t=this.i*4,h=this.at;let e=h.aP.array;e[t]=a,e[t+1]=m,e[t+2]=r,e[t+3]=this.t+p,e=h.aV.array,e[t]=x,e[t+1]=n,e[t+2]=s,e[t+3]=d,e=h.aS.array,e[t]=g,e[t+1]=u,e[t+2]=f,e[t+3]=z,e=h.aC.array,e[t]=c[0],e[t+1]=c[1],e[t+2]=c[2],e[t+3]=l,e=h.aB.array,e[t]=o,e[t+1]=Math.random(),e[t+2]=w,e[t+3]=y,this.i=(this.i+1)%this.max,this.dirty++,this.last=Math.max(this.last,this.t+p+d)}update(o){if(this.t+=o,this.mat.uniforms.uT.value=this.t,this.mesh.visible=this.t<this.last,this.dirty&&this.mesh.visible){const a=this.dirty,m=a>=this.max||this.start+a>this.max;for(const r of this.list)m?r.clearUpdateRanges():r.addUpdateRange(this.start*4,a*4),r.needsUpdate=!0;this.dirty=0,this.start=this.i}}kill(){const o=this.at.aP.array;for(let a=3;a<o.length;a+=4)o[a]=-1e6;for(const a of this.list)a.clearUpdateRanges(),a.needsUpdate=!0;this.dirty=this.max,this.start=0,this.last=0}}
