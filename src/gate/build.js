import*as M from"three";import{fadeable as O}from"../lights.js?v=e334b93b";const _=M.Vector3,W=new _,q=new _,D=new M.Matrix3,B=new M.Color;export function rng(r){return()=>{r=r+1831565813|0;let e=Math.imul(r^r>>>15,1|r);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}export const M4=(r=0,e=0,i=0,s=0,m=0,A=0,t=1)=>new M.Matrix4().compose(new _(r,e,i),new M.Quaternion().setFromEuler(new M.Euler(m,s,A,"YXZ")),typeof t=="number"?new _(t,t,t):t),along=(r,e,i=new M.Matrix4)=>{const s=new _().subVectors(e,r),m=new M.Quaternion().setFromUnitVectors(new _(0,1,0),s.clone().normalize());return i.compose(new _().addVectors(r,e).multiplyScalar(.5),m,new _(1,1,1))};export class Bag{constructor(){this.p=[],this.n=[],this.u=[],this.c=[],this.i=[],this.m=null,this.r=rng(99),this.jit=.12}col(e){return B.set(e===void 0?16777215:e),[B.r,B.g,B.b]}v(e,i,s,m,A,t,w,x,S,l){return W.set(e,i,s),q.set(m,A,t),l&&(W.applyMatrix4(l),q.applyMatrix3(D).normalize()),this.p.push(W.x,W.y,W.z),this.n.push(q.x,q.y,q.z),this.u.push(w,x),this.c.push(S[0],S[1],S[2]),this.p.length/3-1}begin(e){e&&D.getNormalMatrix(e)}q(e,i,s,m){this.i.push(e,i,s,e,s,m)}box(e,i,s,m,A,t=.012,w={}){this.begin(m);const x=this.col(A),S=1+(this.r()-.5)*2*(w.jit??this.jit),l=x.map(a=>a*S),z=[e/2,i/2,s/2],v=this.r()*7,n=this.r()*7;t=Math.min(t,z[0]*.8,z[1]*.8,z[2]*.8);const o=[];(t<.004||w.flat)&&(t=0);for(let a=0;a<3;a++)for(const u of[1,-1]){let f=(a+1)%3,h=(a+2)%3;z[f]>z[h]&&([f,h]=[h,f]);const d=[];for(const[b,y]of[[-1,-1],[1,-1],[1,1],[-1,1]]){const g=[0,0,0],G=[0,0,0];g[a]=u*z[a],G[a]=u,g[f]=b*(z[f]-t),g[h]=y*(z[h]-t),d.push([b,y,this.v(g[0],g[1],g[2],G[0],G[1],G[2],v+g[f]+a,n+g[h],l,m)])}const p=u>0!=((f+1)%3===h);w.skip&&w.skip.includes(a*2+(u>0?0:1))||(p?this.q(d[0][2],d[3][2],d[2][2],d[1][2]):this.q(d[0][2],d[1][2],d[2][2],d[3][2])),o.push({a,s:u,u:f,v:h,f:d})}if(!t)return this;const c=(a,u,f,h,d,p)=>{const b=o.find(y=>y.a===a&&y.s===u);for(const y of b.f){const g=[0,0,0];if(g[b.u]=y[0],g[b.v]=y[1],g[f]===h&&g[d]===p)return y[2]}};for(let a=0;a<3;a++){const u=(a+1)%3,f=(a+2)%3;for(const h of[1,-1])for(const d of[1,-1]){const p=c(u,h,f,d,a,-1),b=c(u,h,f,d,a,1),y=c(f,d,u,h,a,1),g=c(f,d,u,h,a,-1);h*d>0?this.q(p,g,y,b):this.q(p,b,y,g)}}for(const a of[1,-1])for(const u of[1,-1])for(const f of[1,-1]){const h=c(0,a,1,u,2,f),d=c(1,u,0,a,2,f),p=c(2,f,0,a,1,u);a*u*f>0?this.i.push(h,d,p):this.i.push(h,p,d)}return this}lathe(e,i,s,m,A={}){this.begin(s);const t=this.col(m),w=A.a0||0;let x=0;for(let S=0;S<e.length-1;S++){const[l,z]=e[S],[v,n]=e[S+1],o=Math.hypot(v-l,n-z)||1e-5,c=(n-z)/o,a=-(v-l)/o;let u=null;for(let f=0;f<=i;f++){const h=w+f/i*Math.PI*2,d=A.facet?w+(Math.min(f,i-1)+.5)/i*Math.PI*2:h,p=Math.sin(h),b=Math.cos(h),y=Math.sin(d),g=Math.cos(d),G=h*Math.max(l,v);if(A.facet){if(f<i){const C=w+(f+1)/i*Math.PI*2,N=Math.sin(C),F=Math.cos(C),T=this.v(l*p,z,l*b,y*c,a,g*c,G,x,t,s),I=this.v(l*N,z,l*F,y*c,a,g*c,G+l*(C-h),x,t,s),L=this.v(v*N,n,v*F,y*c,a,g*c,G+l*(C-h),x+o,t,s),E=this.v(v*p,n,v*b,y*c,a,g*c,G,x+o,t,s);this.q(T,I,L,E)}}else{const C=this.v(l*p,z,l*b,p*c,a,b*c,G,x,t,s),N=this.v(v*p,n,v*b,p*c,a,b*c,G,x+o,t,s);u&&this.q(u[0],C,N,u[1]),u=[C,N]}}x+=o}return this}cyl(e,i,s,m,A=12){return this.lathe([[0,-i/2],[e*.96,-i/2],[e,-i/2+e*.06],[e,i/2-e*.06],[e*.96,i/2],[0,i/2]],A,s,m)}tube(e,i,s,m=5){const A=this.col(s);let t=null,w=0;const x=new _,S=new _,l=new _,z=new _(0,1,0);for(let v=0;v<e.length;v++){x.subVectors(e[Math.min(v+1,e.length-1)],e[Math.max(v-1,0)]).normalize(),S.crossVectors(Math.abs(x.y)>.95?q.set(1,0,0):z,x).normalize(),l.crossVectors(x,S);const n=[],o=typeof i=="function"?i(v/(e.length-1)):i,c=S.x,a=S.y,u=S.z,f=l.x,h=l.y,d=l.z;v&&(w+=e[v].distanceTo(e[v-1]));for(let p=0;p<=m;p++){const b=p/m*Math.PI*2,y=Math.cos(b),g=Math.sin(b),G=c*y+f*g,C=a*y+h*g,N=u*y+d*g;n.push(this.v(e[v].x+G*o,e[v].y+C*o,e[v].z+N*o,G,C,N,b*o,w,A))}if(t)for(let p=0;p<m;p++)this.q(t[p],t[p+1],n[p+1],n[p]);t=n}return this}grid(e,i,s,m,A,t={}){const w=[],x=[],S=this.col(A);for(let n=0;n<=e;n++)for(let o=0;o<=i;o++)w.push(s(n,o)),x.push([0,0,0]);const l=(n,o)=>n*(i+1)+o,z=t.flip?-1:1;for(let n=0;n<e;n++)for(let o=0;o<i;o++){const c=w[l(n,o)],a=w[l(n+1,o)],u=w[l(n+1,o+1)],f=w[l(n,o+1)],h=u[0]-c[0],d=u[1]-c[1],p=u[2]-c[2],b=f[0]-a[0],y=f[1]-a[1],g=f[2]-a[2],G=(d*g-p*y)*z,C=(p*b-h*g)*z,N=(h*y-d*b)*z,F=Math.hypot(G,C,N)||1;for(const T of[l(n,o),l(n+1,o),l(n+1,o+1),l(n,o+1)])x[T][0]+=G/F,x[T][1]+=C/F,x[T][2]+=N/F}this.begin(m);const v=w.map((n,o)=>{const c=Math.hypot(...x[o])||1;return this.v(n[0],n[1],n[2],x[o][0]/c,x[o][1]/c,x[o][2]/c,t.uv?t.uv(n)[0]:n[0],t.uv?t.uv(n)[1]:n[2],n[3]||S,m)});for(let n=0;n<e;n++)for(let o=0;o<i;o++){if(t.mask&&!t.mask(n,o))continue;const c=v[l(n,o)],a=v[l(n+1,o)],u=v[l(n+1,o+1)],f=v[l(n,o+1)];t.flip?this.q(c,f,u,a):this.q(c,a,u,f)}return this}add(e,i,s){this.begin(i);const m=this.p.length/3,A=this.col(s);for(let t=0;t<e.p.length/3;t++)this.v(e.p[t*3],e.p[t*3+1],e.p[t*3+2],e.n[t*3],e.n[t*3+1],e.n[t*3+2],e.u[t*2],e.u[t*2+1],[e.c[t*3]*A[0],e.c[t*3+1]*A[1],e.c[t*3+2]*A[2]],i);for(const t of e.i)this.i.push(t+m);return this}geo(){const e=new M.BufferGeometry;return e.setAttribute("position",new M.Float32BufferAttribute(this.p,3)),e.setAttribute("normal",new M.Float32BufferAttribute(this.n,3)),e.setAttribute("uv",new M.Float32BufferAttribute(this.u,2)),e.setAttribute("color",new M.Float32BufferAttribute(this.c,3)),e.setIndex(this.i.length&&this.p.length/3>65535?new M.Uint32BufferAttribute(this.i,1):new M.Uint16BufferAttribute(this.i,1)),e.computeBoundingSphere(),e.computeBoundingBox(),e}mesh(e,i=!0,s=!0){const m=new M.Mesh(this.geo(),e);return m.castShadow=i,m.receiveShadow=s,m.matrixAutoUpdate=!1,m}}export const U={time:{value:0},noise:{value:null}};const k="varying vec3 vGW; varying vec3 vGN;",j=`{ vec4 gw = vec4(transformed, 1.0); vec3 gn = objectNormal;
#ifdef USE_INSTANCING
 gw = instanceMatrix * gw; gn = mat3(instanceMatrix) * gn;
#endif
 vGW = (modelMatrix * gw).xyz; vGN = mat3(modelMatrix) * gn; }`;export function surface(r){const e=new M.MeshStandardMaterial({color:r.color??16777215,roughness:r.rough??.8,metalness:r.metal??0,vertexColors:r.vc!==!1,map:r.map||null,normalMap:r.normal||null,side:r.side??M.FrontSide,transparent:!!r.transparent,alphaTest:r.alphaTest||0,emissive:r.emissive??0,emissiveIntensity:r.glow??1,depthWrite:r.depthWrite??!0});r.normal&&e.normalScale.setScalar(r.bump??1),r.offset&&(e.polygonOffset=!0,e.polygonOffsetFactor=-r.offset,e.polygonOffsetUnits=-r.offset*4);const i={STATIC_SURFACE:1};return r.lacq&&(i.LACQ=""),r.road&&(i.ROAD=""),r.sky&&(i.FAKESKY=r.sky.toFixed(2)),r.leaf&&(i.LEAF=""),r.stain&&(i.STAIN=r.stain.toFixed(2)),r.dirt!==void 0&&(i.DIRT=r.dirt.toFixed(2)),r.glowvc&&(i.GLOWVC=""),Object.assign(e.defines||={},i),e.onBeforeCompile=s=>{s.uniforms.uN=U.noise,s.uniforms.uTime=U.time,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;
`+k).replace("#include <begin_vertex>",`#include <begin_vertex>
#ifdef LEAF
 { vec3 w0 = position; float g = sin(uTime * 1.1 + w0.x * 0.7 + w0.z * 0.5) + 0.5 * sin(uTime * 2.7 + w0.z * 2.1 + w0.x); transformed += vec3(0.035, 0.012, 0.022) * g * smoothstep(0.0, 4.0, w0.y); }
#endif`).replace("#include <project_vertex>",`#include <project_vertex>
`+j),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D uN; uniform float uTime; ${k}
float gStain; vec4 gNz;
float bandG(float x, float a, float b, float e) { return smoothstep(a - e, a + e, x) * (1.0 - smoothstep(b - e, b + e, x)); }`).replace("#include <map_fragment>",`
 bool up = abs(normalize(vGN).y) > 0.6; vec2 wuv = up ? vGW.xz : vec2(vGW.x + vGW.z, vGW.y); vec4 nzA = texture2D(uN, wuv * 0.043), nzB = texture2D(uN, wuv * 0.31 + 0.37); gNz = nzB; gStain = clamp(nzA.r * 0.62 + nzB.g * 0.62 - 0.12, 0.0, 1.0);
#ifdef LACQ
 vec4 lq = texture2D(map, vMapUv); vec3 lcol = mix(vec3(0.115, 0.082, 0.060) * (lq.r * 1.7), diffuseColor.rgb * lq.r * 1.55, smoothstep(0.35, 0.65, lq.g)); diffuseColor.rgb = lcol;
#else
#include <map_fragment>
#endif
#ifdef ROAD
 { vec2 p = vGW.xz; float e = 0.02 + fwidth(p.x) * 0.7, pn = 0.0;
   float cross = bandG(p.x, 0.4, 4.6, e) * bandG(mod(p.y - 49.3, 0.92), 0.06, 0.52, e) * bandG(p.y, 49.3, 58.0, e); float edge = bandG(abs(p.y - 53.6), 4.05, 4.2, e) * (1.0 - bandG(p.x, -0.4, 5.4, e)); float stop = bandG(p.x, -1.15, -0.75, e) * bandG(p.y, 53.8, 57.6, e) + bandG(p.x, 5.8, 6.2, e) * bandG(p.y, 49.6, 53.4, e); float mid = bandG(p.y, 53.52, 53.66, e) * step(0.5, fract(p.x * 0.1)) * (1.0 - bandG(p.x, -1.2, 6.2, e));
   float wear = smoothstep(0.30, 0.62, nzB.g * 0.6 + texture2D(uN, p * 0.9).b * 0.55 + 0.02); pn = clamp(max(cross, max(edge, max(stop, mid))), 0.0, 1.0) * wear * 0.9; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.50, 0.52, 0.52) * (0.8 + 0.3 * nzB.b), pn);
   float track = exp(-pow(abs(abs(p.y - 51.3) - 0.8) * 2.2, 2.0)) + exp(-pow(abs(abs(p.y - 55.9) - 0.8) * 2.2, 2.0)); diffuseColor.rgb *= 1.0 + 0.16 * track * (1.0 - pn); float oil = smoothstep(0.62, 0.8, nzA.g) * 0.4; diffuseColor.rgb *= 1.0 - oil * exp(-pow(abs(p.y - 51.3), 2.0) * 0.8); }
#endif`).replace("#include <color_fragment>",`#ifndef LACQ
#include <color_fragment>
#else
 diffuseColor.rgb *= vColor;
#endif
#ifdef STAIN
 diffuseColor.rgb *= mix(1.0, 0.38 + 1.12 * gStain, STAIN); if (!up) diffuseColor.rgb *= mix(1.0, 0.55 + 0.75 * texture2D(uN, vec2(vGW.x + vGW.z, vGW.y * 0.35) * 0.22).a, STAIN);
#endif
#ifdef DIRT
 { float h = vGW.y - (DIRT); if (!up) diffuseColor.rgb *= 0.42 + 0.58 * smoothstep(-0.05, 0.55 + gStain * 0.7, h); }
#endif`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
#ifdef LACQ
 roughnessFactor = mix(0.9, roughnessFactor * (0.6 + lq.b), smoothstep(0.35, 0.65, lq.g));
#endif
#ifdef STAIN
 roughnessFactor = clamp(roughnessFactor * (1.18 - 0.62 * STAIN * smoothstep(0.35, 0.85, gStain)), 0.05, 1.0);
#endif`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
#ifdef LEAF
 normal = normalize(normal + 1.3 * normalize(vViewPosition));
#endif`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
#ifdef GLOWVC
 totalEmissiveRadiance *= vColor;
#endif
#ifdef FAKESKY
 { vec3 vd = normalize(vGW - cameraPosition), r = reflect(vd, normalize(vGN)); float f = 0.05 + 0.95 * pow(1.0 - clamp(-dot(vd, normalize(vGN)), 0.0, 1.0), 4.0); float hz = exp(-abs(r.y - 0.12) * 9.0); vec3 sk = vec3(0.10, 0.17, 0.34) * (0.35 + 0.65 * smoothstep(-0.1, 0.7, r.y)) + vec3(0.30, 0.30, 0.34) * hz * (0.4 + 0.9 * step(0.45, texture2D(uN, vec2(atan(r.x, r.z) * 0.8, r.y * 1.4)).b)) + vec3(0.75, 0.9, 1.25) * pow(max(dot(r, normalize(vec3(-0.45, 0.78, -0.30))), 0.0), 60.0) * 2.0; if (r.y < -0.05) sk *= 0.25; totalEmissiveRadiance += sk * f * FAKESKY; }
#endif`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
#ifdef LEAF
 if (vGW.z > 56.) totalEmissiveRadiance += diffuseColor.rgb * vec3(.35,.235,.103) * (.48+.5*normal.y);
 { float hi = smoothstep(0.62, 0.86, texture2D(uN, vGW.xy * 1.7 + vGW.z * 1.3).b) * smoothstep(0.35, 0.8, texture2D(uN, vGW.xz * 0.37 + vGW.y * 0.3).g); reflectedLight.directSpecular = min(reflectedLight.directSpecular * 0.04, vec3(0.006)) + vec3(0.050, 0.062, 0.070) * hi * vColor.g * 12.0; reflectedLight.indirectSpecular *= 0.12; reflectedLight.directDiffuse = min(reflectedLight.directDiffuse, vec3(0.05)); }
#endif`),r.road&&(s.uniforms.parkOpacity={value:r.parkOpacity},s.vertexShader="uniform float parkOpacity["+r.parkOpacity.length+`]; attribute vec4 contact;
`+s.vertexShader.replace("#include <color_vertex>",`#include <color_vertex>
          int slot=int(floor(contact.g*255.+.5));
          vColor.rgb*=1.-contact.r*mix(.12,1.,parkOpacity[slot]);`),s.fragmentShader=s.fragmentShader.replace("#include <opaque_fragment>",`
        outgoingLight *= .13+.87*smoothstep(.02,.92,min(vColor.r,vColor.g));
        #include <opaque_fragment>`))},e.customProgramCacheKey=()=>"gate"+JSON.stringify(i),r.fade?O(e,r.fade):e}
