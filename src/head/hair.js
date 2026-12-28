import*as h from"three";import{NS as N,locks as Q,on as X,dir as Y}from"./strands.js?v=e334b93b";function $(S){const d=Q(S),f=[],m=[],l=[],i=[],P=[],V=[];let W=5;const v=()=>(W=W*16807%2147483647)/2147483647,E=(e,r,a,t,n)=>{const s=e.length,p=f.length/3;let u=0;for(let o=0;o<s;o++){const b=e[Math.max(0,o-1)],k=e[Math.min(s-1,o+1)],z=e[o];let H=k[0]-b[0],I=k[1]-b[1],_=k[2]-b[2],M=Math.hypot(H,I,_)||1;H/=M,I/=M,_/=M,o>n.ns&&(u+=Math.hypot(z[0]-e[o-1][0],z[1]-e[o-1][1],z[2]-e[o-1][2]));let[g,w,x]=a[o];const R=g*H+w*I+x*_;g-=H*R,w-=I*R,x-=_*R,M=Math.hypot(g,w,x)||1,g/=M,w/=M,x/=M;let T=w*_-x*I,L=x*H-g*_,A=g*I-w*H;T*r[o][0]+L*r[o][1]+A*r[o][2]<0&&(T=-T,L=-L,A=-A);const K=o/(s-1),j=Math.max(0,(o-n.ns)/Math.max(1,s-1-n.ns)),U=t[o]*n.off+n.stray*j*j,G=t[o]*n.half,D=n.thin?0:G,B=n.lift+n.off*n.off*-.002;for(const c of[-1,1]){f.push(z[0]+g*(U+c*D)+T*B,z[1]+w*(U+c*D)+L*B,z[2]+x*(U+c*D)+A*B);const O=T*.92+g*c*.42,Z=L*.92+w*c*.42,J=A*.92+x*c*.42;m.push(O,Z,J),l.push(H,I,_),i.push(n.u+(c*.5+.5)*n.uw,K),P.push(u,n.thin?G*1e3:n.lit,n.tone,(n.thin?4:n.root*2)+(c+1)*.5)}if(o){const c=p+o*2;V.push(c-2,c-1,c,c-1,c+1,c)}}},q=(e,r)=>{const a=[];for(let t=0;t<e.length;t++){if(a.push(e[t]),t>=r)continue;const n=e[Math.max(0,t-1)],s=e[t],p=e[t+1],u=e[Math.min(t+2,e.length-1)];Array.isArray(s)?a.push(s.map((o,b)=>(9*(o+p[b])-n[b]-u[b])/16)):a.push((s+p)*.5)}return a};for(const e of d){if(e.burn){const a=[],t=[],n=[],s=[];for(let p=0;p<5;p++){const u=p/4,o=Y([e.a[0]+(e.b[0]-e.a[0])*u,e.a[1]+(e.b[1]-e.a[1])*u,e.a[2]+(e.b[2]-e.a[2])*u]);a.push(X(o,8e-4+(e.h||.0012)*(1-u))),t.push(o),n.push(e.side||[0,0,1]),s.push(e.w*(1-u**1.6*.96))}E(a,t,n,s,{ns:9,off:0,half:.5,stray:0,lift:0,u:v(),uw:.016,lit:e.lit??.1,tone:e.tone,root:0});continue}const r=!S&&e.n>1?N-1:0;if(r)for(const a of["p","out","s","w"])e[a]=q(e[a],r);for(let a=0;a<e.n;a++){const t=e.n>1?a/(e.n-1)-.5:0;E(e.p,e.out,e.s,e.w,{ns:e.loose??N-1+r,thin:e.thin,off:t*.72+(e.n>1?(v()-.5)*.12:0),half:e.n>2?.27:e.n>1?.36:.5,stray:(t*.5+v()-.5)*.016,lift:e.n>1?(v()-.3)*.0022:0,u:v(),uw:e.thin?.002:.042,lit:v()<.34?.55+.45*v():.12*v(),tone:e.tone,root:e.thin?0:1})}}const y=new h.BufferGeometry,C=e=>{const r=e.length/3,a=new Int8Array(r*4);for(let t=0;t<r;t++){const n=Math.hypot(e[t*3],e[t*3+1],e[t*3+2])||1;for(let s=0;s<3;s++)a[t*4+s]=Math.round(e[t*3+s]/n*127)}return new h.InterleavedBufferAttribute(new h.InterleavedBuffer(a,4),3,0,!0)};y.setAttribute("position",new h.Float32BufferAttribute(f,3)),y.setAttribute("normal",C(m)),y.setAttribute("hTan",C(l));const F=(e,r)=>new h.BufferAttribute(Uint16Array.from(e,(a,t)=>Math.round(Math.min(1,a/r[t%r.length])*65535)),r.length,!0);return y.setAttribute("uv",F(i,[2,1])),y.setAttribute("hInfo",F(P,[.4,1.3,1.6,5])),y.setIndex(new h.BufferAttribute(new Uint16Array(V),1)),y}function ee(){const d=new Uint8Array(2048);let f=9;const m=()=>(f=f*16807%2147483647)/2147483647;for(let i=0;i<512;i++)d[i*4]=255*m()**1.6,d[i*4+1]=255*m(),d[i*4+2]=255*m(),d[i*4+3]=255;const l=new h.DataTexture(d,512,1);return l.wrapS=h.RepeatWrapping,l.magFilter=h.LinearFilter,l.minFilter=h.LinearMipmapLinearFilter,l.generateMipmaps=!0,l.needsUpdate=!0,l}export function hair(S,d){const f=new h.MeshStandardMaterial({color:328966,roughness:.62,metalness:0,envMapIntensity:.25,side:h.DoubleSide});f.name="strands";const m={value:ee()};f.onBeforeCompile=i=>{i.uniforms.uHairPx=d.hairPx,i.uniforms.uGrain=m,i.uniforms.uSwing=d.swing,i.uniforms.uDown=d.down,i.uniforms.uCut=d.cut,i.uniforms.uRim=d.rim,i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 hTan; attribute vec4 hInfo; uniform float uHairPx; uniform vec4 uSwing; uniform vec3 uDown; varying vec3 vHT; varying vec4 vHI; varying vec3 vHU; varying float vWy;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vHI = hInfo * vec4(.40,1.3,1.6,5.);
float sideHair = mod(floor(vHI.w+.5),2.);
float filament=step(3.5,vHI.w); vHI.w=step(1.5,vHI.w)-filament;
vHU = vec3(uv.x*2.,uv.y,sideHair*2.-1.); vHT = normalMatrix * hTan;
if ( vHI.x > 0.0 ) { float l = vHI.x, k = smoothstep( 0.0, 0.09, l ); vec2 a = clamp( mix( uSwing.xy, uSwing.xy + uSwing.zw, k ) * k, vec2( -0.12, -0.9 ), vec2( 1.3, 0.9 ) ); transformed += l * vec3( sin( a.y ), ( 1.0 - cos( a.x ) ) + ( 1.0 - cos( a.y ) ), - sin( a.x ) ); transformed += l * k * vec3( uDown.x * 0.75, ( uDown.y + 1.0 ) * 0.45, clamp( uDown.z, -0.35, 0.10 ) ); }`).replace("#include <project_vertex>",`#include <project_vertex>
vWy=(modelMatrix * vec4(transformed,1.)).y;
float ax=abs(position.x);
float edge=position.y-1.742+.013*smoothstep(.027,0.,ax)+.054*smoothstep(.048,.085,ax);
vHI.x=smoothstep(.02,-.006,edge)*smoothstep(.021,.060,position.z)*smoothstep(1.661,1.69,position.y);
if (filament>.5) {
  vec2 axis=normalize(vec2(vHT.y,-vHT.x)+vec2(.00001));
  float halfWidth=vHI.y*.001;
  float pixel=uHairPx*gl_Position.w/projectionMatrix[1][1];
  float radius=max(halfWidth,min(.52*pixel,1.86*halfWidth));
  gl_Position.xy+=axis*vHU.z*radius*vec2(projectionMatrix[0][0],projectionMatrix[1][1]);
  vHI.y=.12+.37*vHI.y;
}`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D uGrain; uniform float uCut, uRim; varying vec3 vHT; varying vec4 vHI; varying vec3 vHU; varying float vWy;`).replace("#include <map_fragment>",`if ( vWy > uCut ) discard;
vec3 hg = texture2D( uGrain, vec2( vHU.x, 0.5 ) ).rgb; { float e = max( smoothstep( 0.80, 1.0, vHU.y ), vHI.w * smoothstep( 0.075, 0.0, vHU.y ) ); if(hg.g<e*vHI.w*.86) discard; } diffuseColor.rgb *= vHI.z * ( 0.5 + 0.9 * hg.r );`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
{ vec3 lw = vec3( 0.2126, 0.7152, 0.0722 ), T = normalize( vHT + normal * ( hg.b - 0.5 ) * 0.34 ), V = geometryViewDir, up = ( viewMatrix * vec4( 0.0, 1.0, 0.0, 0.0 ) ).xyz;
  float d = dot( reflectedLight.directDiffuse, lw ), sp = dot( reflectedLight.directSpecular, lw ), far_ = smoothstep( 2.0, 7.0, length( vViewPosition ) );
  reflectedLight.directDiffuse = mix( vec3( d ), reflectedLight.directDiffuse, 0.35 ) * 0.7; reflectedLight.indirectDiffuse *= 0.5; reflectedLight.indirectSpecular *= 0.12; reflectedLight.directSpecular = min( reflectedLight.directSpecular * 0.10, vec3( 0.012 ) );
  vec3 hn = normal * faceDirection, L1 = normalize( up * 0.80 + vec3( -0.42, 0.0, 0.46 ) ), H1 = normalize( L1 + V ); float t1 = dot( normalize( vHT + hn * ( fract( vHI.z * 7.3 ) - 0.5 ) * 0.24 * ( 1.0 - 0.6 * far_ ) ), H1 ), s1 = 1.0 - t1 * t1, on1 = smoothstep( -0.10, 0.75, dot( hn, L1 ) ), hair_ = mix( 0.45 + 0.75 * hg.r, 1.0, far_ * 0.85 ) * mix( 0.68 + 0.52 * vHI.y, 1.0, far_ * 0.5 ), end = 1.0 - 0.75 * smoothstep( 0.50, 0.72, vHU.y ) * vHI.w;
  float band = pow( s1, 19.0 ) * on1, wide = pow( s1, 5.0 ) * on1, back_ = smoothstep( 0.25, 0.95, dot( hn, V ) ) * pow( max( 0.0, 1.0 - pow( dot( normalize( vHT ), V ), 2.0 ) ), 3.0 );
  float edge = pow( 1.0 - saturate( abs( dot( hn, V ) ) ), 2.5 ), sideL = smoothstep( 0.1, 0.8, dot( hn, vec3( -0.85, 0.5, 0.0 ) ) );
  float wetBand = pow(s1, 79.) * on1 * smoothstep(.21,.89,hg.r) * (1.-far_);
  float salt = fract(vHI.z*51.47);
  float arc = 1.-smoothstep(.35,1.1,abs(vHU.z));
  float strands = .52+.48*smoothstep(.08,.81,hg.r+.12*hg.g);
  float comb = mix(1.,(.39+.61*arc)*(.61+.46*salt)*strands,1.-far_);
  float run=.47+.53*smoothstep(-.68,.34,sin(vHU.y*19.7+salt*5.));
  run*=.80+.31*smoothstep(-.6,.63,sin(vHU.y*31.+hg.g*4.3+salt*12.));
  hair_ *= mix(1.,comb*run,clamp(vHI.w+.32,0.,1.));
  totalEmissiveRadiance += vec3(.021,.024,.027)*wetBand*end*comb;
  vec3 gold = normalize(vec3(.68,.51,-.53));
  float t2 = dot(T,normalize(V+gold));
  float warm = pow(max(0.,1.-t2*t2),49.) * smoothstep(-.18,.61,dot(hn,gold));
  totalEmissiveRadiance += vec3(.133,.077,.049)*hair_*warm*end;
  float t3=dot(T,normalize(V+normalize(vec3(-.81,.51,-.39))));
  float blue=pow(max(0.,1.-t3*t3),42.)*smoothstep(-.14,.66,dot(hn,vec3(-.80,.48,-.19)));
  float fringe=1.-smoothstep(.0,.36,abs(dot(hn,V)));
  totalEmissiveRadiance += vec3(.049,.066,.085)*hair_*end*(blue+.36*fringe*sideL)*(1.-.7*far_);
  totalEmissiveRadiance += vec3(.0023,.0032,.0041)*end*strands*run*(1.-far_);
  float scalp=vHI.x*vHI.x*(.35+.88*hg.g)*(1.-far_);
  totalEmissiveRadiance+=vec3(.016,.011,.009)*scalp*(.51+.72*on1);
  float broad=smoothstep(.15,.93,dot(hn,vec3(.64,.66,-.33)));
  totalEmissiveRadiance+=vec3(.018,.012,.009)*broad*hair_*end;
  totalEmissiveRadiance += vec3( 0.88, 0.91, 1.10 ) * hair_ * end * ( ( 0.057 * band + 0.030 * wide + 0.014 * back_ ) * ( 0.45 + 0.8 * uRim ) + ( 0.02 + 0.13 * sideL * ( 0.5 + far_ ) ) * edge * uRim ); }`).replace("#include <opaque_fragment>",`outgoingLight += vec3( 2.2, 3.0, 3.6 ) * smoothstep( 0.03, 0.0, uCut - vWy );
#include <opaque_fragment>`)},f.customProgramCacheKey=()=>"strands20",f.stencilWrite=!0,f.stencilRef=1,f.stencilZPass=h.ReplaceStencilOp;const l=new h.Mesh($(S),f);return l.name="strands",l.frustumCulled=!1,l.receiveShadow=!0,l.castShadow=!1,l}
