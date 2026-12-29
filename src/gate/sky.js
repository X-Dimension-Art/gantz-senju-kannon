import*as i from"three";import{U as V,rng as G}from"./build.js?v=bb669d36";export function skyline(T=5){const e=G(T),q=G(819),B=[],g=[],W=[],N=[],C=[],F=[],P=[],S=(t,o,l,n)=>{const a=g.length/3;for(let r=0;r<4;r++)g.push(...t[r]),W.push(...o),N.push(...l[r]),C.push(...n);F.push(a,a+1,a+2,a,a+2,a+3)},u=(t,o,l,n,a,r,m,d)=>{const b=Math.cos(m),w=Math.sin(m),_=e(),I=d===2?0:.16+e()*.42,v=(f,y,h)=>[t+f*b+h*w,y,o-f*w+h*b],c=n/2,s=a/2,H=[_,I,d===2?1:d?.5:0],R=f=>Math.max(1,Math.round(f/(d===1?2.72:1.63+.75*_))),k=Math.max(1,Math.round(r/(d===1?2.97:3.3)));for(const[f,y,h,E]of[[[-c,s],[c,s],[0,1],n],[[c,s],[c,-s],[1,0],a],[[c,-s],[-c,-s],[0,-1],n],[[-c,-s],[-c,s],[-1,0],a]])S([v(f[0],l,f[1]),v(y[0],l,y[1]),v(y[0],l+r,y[1]),v(f[0],l+r,f[1])],[h[0]*b+h[1]*w,0,-h[0]*w+h[1]*b],[[0,0],[R(E),0],[R(E),k],[0,k]],H);d!==2&&Math.abs(t)<62&&o>20&&B.push([t,o,l+r,n,a,m]),S([v(-c,l+r,s),v(c,l+r,s),v(c,l+r,-s),v(-c,l+r,-s)],[0,1,0],[[0,0],[n,0],[n,a],[0,a]],[_,0,1])},p=(t,o,l,n,a,r,m)=>{u(t,o,-2,l,n,a+2,r,m),u(t+(e()-.5)*l*.3,o,a,l*(.3+e()*.35),n*.5,2.5+e()*4,r,2),e()<.6&&u(t,o,a,l*.94,n*.94,1.2,r,2),a>62&&P.push([t-l*.4,a+1.5,o+n*.4],[t+l*.4,a+1.5,o+n*.4])};for(let t=0;t<26;t++){const o=-1.75+2.75*(t+e()*.6)/26,l=150+e()*90,n=52+e()*e()*95;p(Math.sin(o)*l,10-Math.cos(o)*l,16+e()*18,16+e()*14,n,e()*.5-.25-o*.4,e()<.3?1:0)}for(let t=0;t<30;t++){const o=-1.85+3*(t+e()*.7)/30,l=82+e()*46,n=18+e()*30;p(Math.sin(o)*l,10-Math.cos(o)*l,11+e()*12,10+e()*10,n,e()*.4-.2-o*.5,e()<.6?1:0)}for(let t=0;t<22;t++){const o=-1.9+3.1*(t+e()*.7)/22,l=56+e()*20;p(Math.sin(o)*l,8-Math.cos(o)*l,8+e()*8,8+e()*7,6+e()*9,e()*.5-.25,1)}for(let t=0;t<14;t++)p(-90+t*14+e()*5,96+e()*40,11+e()*8,12,12+e()*34,e()*.3,e()<.5?1:0);for(const t of[-1,1]){for(let o=0;o<7;o++){const l=t*(36+o*12+e()*4);p(l,74+e()*9,8+e()*5,10+e()*6,8+e()*16,e()*.19-.08,1),p(l,34-e()*14,10+e()*7,11+e()*6,11+e()*23,e()*.18-.09,e()>.56?1:0)}for(let o=0;o<4;o++)p(t*(91+e()*24),45+o*10,17,12,24+e()*32,e()*.39,0)}for(const[t,o,l,n,a,r]of B){u(t,o,l-.116,n+.35,a+.35,.23,r,2);const m=q()>.5?1:-1;u(t+m*.362*n,o,l,1.51,1.86,1.26,r,2),q()>.5&&u(t-m*.315*n,o+.214*a,l,.107,.107,3.89,r,2)}const x=new i.BufferGeometry;x.setAttribute("position",new i.Float32BufferAttribute(g,3)),x.setAttribute("normal",new i.Float32BufferAttribute(W,3)),x.setAttribute("uv",new i.Float32BufferAttribute(N.map(t=>t/64),2)),x.setAttribute("color",new i.Float32BufferAttribute(C,3)),x.setIndex(F);const M=new i.MeshBasicMaterial({vertexColors:!0,fog:!1});M.defines={USE_UV:""},M.onBeforeCompile=t=>{t.uniforms.uN=V.noise,t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW; varying vec3 vNn;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW = (modelMatrix * vec4(position, 1.0)).xyz; vNn = normal;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW; varying vec3 vNn; uniform sampler2D uN;
float hs(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }`).replace("#include <color_fragment>",`
 float id = vColor.r * 97.0, D = length(vW - cameraPosition); vec3 nn = normalize(vNn); float moon = 0.5 + 0.5 * dot(nn, normalize(vec3(-0.6, 0.3, 0.6)));
 vec3 wall = mix(vec3(0.010, 0.015, 0.028), vec3(0.030, 0.038, 0.058), fract(id * 7.13)) * (0.35 + 1.0 * moon) * (0.7 + 0.5 * texture2D(uN, vW.xy * 0.02 + vW.z * 0.013).r), col = wall;
 if (vColor.b < 0.9) {
   bool fl_ = vColor.b > 0.25;
   vec2 q=vUv*64.,cell=floor(q),f=fract(q),w=max(fwidth(q),vec2(1e-4));
   float strip=step(.55,fract(id*5.1))*(fl_?0.:1.);
   vec4 rc = fl_ ? vec4(0.14, 0.86, 0.22, 0.80) : mix(vec4(0.12, 0.88, 0.30, 0.82), vec4(0.03, 0.97, 0.34, 0.78), strip); vec2 e = min(w, vec2(0.45)); float win = smoothstep(rc.x - e.x, rc.x + e.x, f.x) * (1.0 - smoothstep(rc.y - e.x, rc.y + e.x, f.x)) * smoothstep(rc.z - e.y, rc.z + e.y, f.y) * (1.0 - smoothstep(rc.w - e.y, rc.w + e.y, f.y));
   float face_ = floor(nn.x * 2.0 + 2.5) + 5.0 * floor(nn.z * 2.0 + 2.5), fl = hs(vec2(cell.y, floor(id) + face_)), on = step(1.0 - vColor.g * (fl_ ? 1.0 : (fl > 0.72 ? 2.2 : 0.45)), hs(cell + floor(id) * 13.0 + face_)), t = hs(cell * 1.7 + floor(id)); vec3 lc = fl_ ? mix(vec3(1.0, 0.62, 0.30), vec3(0.85, 0.95, 1.0), step(0.55, t)) : mix(vec3(0.78, 0.92, 1.0), vec3(1.0, 0.84, 0.58), step(0.78, fract(id * 11.3) * 0.6 + t * 0.4));
   float detail=1.-smoothstep(.042,.21,w.x);
   vec3 ray=normalize(vW-cameraPosition);
   vec2 shift = vec2(dot(ray.xz,vec2(nn.z,-nn.x)),ray.y)/max(.42,-dot(nn,ray));
   vec2 inner=f+shift*mix(.064,.139,t);
   float edge=min(min(inner.x-rc.x,rc.y-inner.x),min(inner.y-rc.z,rc.w-inner.y));
   float reveal=mix(1.,.18+.82*smoothstep(-.019,.044,edge),detail);
   float frame=(1.-smoothstep(.009,.025+w.x,abs(f.x-.50)))*detail;
   float blind=smoothstep(.22,.36,fract(t*7.1))*smoothstep(.29+.36*t,.31+.36*t+w.y,f.y);
   float glow=1./(1.+dot((inner-vec2(.33+.38*t,.68))*vec2(4.,6.),(inner-vec2(.33+.38*t,.68))*vec2(4.,6.)));
   float tube=1.-smoothstep(.01,.042+w.y,abs(inner.y-.67));
   float lamp=fl_?glow:.47*glow+.53*tube;
   float level=(.153+.43*t*t+.46*lamp)*(.47+.61*smoothstep(.22,.63,inner.y));
   vec3 dark=vec3(.011,.023,.043)*(.66+1.3*moon);
   vec3 pane=mix(dark*(.28+.48*f.y),lc*level,on);
   col=mix(col,pane*reveal*(1.-.74*frame)*(1.-.59*blind),win);
   float rim=1.-smoothstep(.0,.025+w.y,abs(f.y-rc.z));
   col+=vec3(.018,.028,.035)*rim*moon;
   col*=.61+.39*smoothstep(.0,.19,f.y);
   if(fl_){
     float railing=detail*(1.-smoothstep(.017,.041+w.y,abs(f.y-.38)));
     float post=1.-smoothstep(.01,.044+w.x,abs(f.x-.855));
     float balcony=smoothstep(.008,.072,f.y)*(1.-smoothstep(.24,.28+w.y,f.y));
     col=mix(col,wall*(.38+.88*f.y),balcony);
     col=mix(col,wall*1.94,clamp(railing+post*step(f.y,.38)*detail,0.,1.));
   }else{
     float fin=(1.-smoothstep(.014,.038+w.x,abs(f.x-.07)))*detail;
     col=mix(col,wall*(.51+.67*moon),fin);
   }
 }
 float hz = 1.0 - exp(-max(D - 40.0, 0.0) * 0.0065); vec3 haze = mix(vec3(0.045, 0.062, 0.105), vec3(0.014, 0.022, 0.046), smoothstep(0.0, 0.42, normalize(vW - cameraPosition).y)); col = mix(col, haze, hz * 0.5); diffuseColor.rgb = col;`)};const z=new i.Group,A=new i.Mesh(x,M);A.matrixAutoUpdate=!1,z.add(A);const U=new i.BufferGeometry;U.setAttribute("position",new i.Float32BufferAttribute(P.flat(),3));const D=new i.PointsMaterial({color:16720916,size:3.2,sizeAttenuation:!1,fog:!1,transparent:!0,depthWrite:!1});return z.add(new i.Points(U,D)),{root:z,mesh:A,update(t){D.opacity=.25+.75*Math.pow(.5+.5*Math.sin(t*2.2),2)}}}
