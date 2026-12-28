import{surface as X,scatter as S}from"./complexion.js?v=e334b93b";import{trails as q}from"./trails.js?v=e334b93b";import{controls as _,faceShift as D,muscles as M,eyes as V}from"./expression.js?v=e334b93b";import*as w from"three";import{shrink as A,radius as F,C as R}from"./strands.js?v=e334b93b";const d=(f,s,a)=>{const n=Math.min(1,Math.max(0,(a-f)/(s-f)));return n*n*(3-2*n)};function E(f,s,a){const n=[0,1,2].map(()=>new w.Vector3),h=[0,1,2].map(()=>new w.Vector3),x=new w.Vector3,l=new w.Vector3,p=new w.Vector3;for(let g=0;g<a.count;g+=3){const b=[a.getX(g),a.getX(g+1),a.getX(g+2)];b.forEach((y,r)=>{n[r].fromBufferAttribute(f,y),h[r].fromBufferAttribute(s,y)}),!(n[0].y<1.55||n[0].y>1.76)&&(x.subVectors(n[1],n[0]).cross(l.subVectors(n[2],n[0])).normalize(),p.copy(h[0]).add(h[1]).add(h[2]).normalize(),!(x.dot(p)>-.05)&&(a.setX(g+1,b[2]),a.setX(g+2,b[1]),b.forEach((y,r)=>{h[r].dot(x)>.3&&s.setXYZ(y,-x.x,-x.y,-x.z)})))}}function Y(f){const s=f.attributes.position,a=f.attributes.uv,n=f.index,h=s.count,x=[],l=[],p=[],g=r=>{const c=s.getY(r),m=s.getZ(r),e=s.getX(r);return e<.0812&&e>.05&&m<-.01&&m>-.058&&c>1.592&&c<1.668},b=[];for(let r=0;r<n.count;r+=3){const c=[n.getX(r),n.getX(r+1),n.getX(r+2)];c.every(m=>s.getX(m)<-.05&&s.getX(m)>-.0825&&s.getZ(m)<-.005&&s.getZ(m)>-.063&&s.getY(m)>1.58&&s.getY(m)<1.68)&&b.push(c)}const y=(r,c)=>(s.getX(r)+s.getX(c))**2+(s.getY(r)-s.getY(c))**2+(s.getZ(r)-s.getZ(c))**2;for(let r=0;r<n.count;r+=3){const c=[n.getX(r),n.getX(r+1),n.getX(r+2)];if(!c.every(g)){p.push(...c);continue}let m=null,e=1e-5;for(const t of b){const o=c.map(u=>t.reduce((v,z)=>y(u,z)<y(u,v)?z:v)),i=c.reduce((u,v,z)=>u+y(v,o[z]),0);i<e&&new Set(o).size===3&&(e=i,m=o)}if(!m){p.push(...c);continue}c.forEach((t,o)=>{p.push(h+x.length),x.push(t),l.push([a.getX(m[o]),a.getY(m[o])])})}for(const[r,c]of Object.entries(f.attributes)){const m=c.itemSize,e=new w.BufferAttribute(new c.array.constructor((h+x.length)*m),m,c.normalized),t=(o,i)=>{for(let u=0;u<m;u++)e.setComponent(i,u,c.getComponent(o,u))};for(let o=0;o<h;o++)t(o,o);x.forEach((o,i)=>{t(o,h+i),r==="uv"&&e.setXY(h+i,...l[i])}),f.setAttribute(r,e)}return f.setIndex(p),f}export function form(f){const s=Y(f.clone()),a=s.attributes.position,n=s.attributes.normal,h=s.index;E(a,n,h);const x=new Map,l=new Int32Array(a.count),p=[],g=[];for(let e=0;e<a.count;e++){const t=a.getX(e),o=a.getY(e),i=a.getZ(e),u=Math.round(t*5e3)+","+Math.round(o*5e3)+","+Math.round(i*5e3);let v=x.get(u);v===void 0&&(x.set(u,v=p.length),p.push(new w.Vector3),g.push(0)),l[e]=v,p[v].x+=n.getX(e),p[v].y+=n.getY(e),p[v].z+=n.getZ(e);const z=d(1.2,.9,Math.hypot(t/.025,(o-1.5822)/.0115));g[v]=Math.max(g[v],d(1.25,.75,Math.hypot(t/.058,(o-1.583)/.037))*d(.03,.05,i)*d(1.616,1.606,o)*(1-z),.8*d(1.69,1.7,o))}const b=new Float32Array(p.length);for(let e=0;e<a.count;e++){const t=a.getY(e);b[l[e]]=.8*d(.019,.007,Math.abs(a.getX(e)))*d(1.65,1.659,t)*d(1.7,1.686,t)*d(.045,.06,a.getZ(e))}p.forEach((e,t)=>{e.normalize(),b[t]>0&&(e.lerp(new w.Vector3(0,.3,.954),b[t]).normalize(),g[t]=Math.max(g[t],.002))});const y=g.map(e=>e>.001?[]:null);for(let e=0;e<h.count;e+=3){const t=l[h.getX(e)],o=l[h.getX(e+1)],i=l[h.getX(e+2)];y[t]?.push(o,i),y[o]?.push(i,t),y[i]?.push(t,o)}const r=[];y.forEach((e,t)=>e&&r.push(t));const c=r.map(()=>new w.Vector3),m=new w.Vector3;for(let e=0;e<24;e++)r.forEach((t,o)=>{m.set(0,0,0);for(const i of y[t])m.add(p[i]);c[o].copy(p[t]).lerp(m.normalize(),g[t]).normalize()}),r.forEach((t,o)=>p[t].copy(c[o]));for(let e=0;e<a.count;e++){if(g[l[e]]>.001){const P=p[l[e]];n.setXYZ(e,P.x,P.y,P.z)}let t=a.getX(e),o=a.getY(e),i=a.getZ(e),u=A(t,o,i);if(u&&o<1.7&&i<.012&&i>-.07){const P=t-R[0],C=o-R[1],L=i-R[2],k=Math.hypot(P,C,L);u*=1-.9*d(5e-4,.004,k-F([P/k,C/k,L/k])-u)}if(u){const P=t-R[0],C=o-R[1],L=i-R[2],k=1-u/Math.hypot(P,C,L);t=R[0]+P*k,o=R[1]+C*k,i=R[2]+L*k}const v=d(.065,.074,Math.abs(t))*d(1.596,1.608,o)*d(1.688,1.672,o)*d(.019,.007,i)*d(-.063,-.048,i);t-=Math.sign(t)*v*Math.max(0,Math.abs(t)-.06),i+=(-.016-i)*v*.39,o+=(1.638-o)*v*.29;const z=Math.abs(t),N=d(1.53,1.552,o)*d(1.612,1.58,o)*d(.02,.046,z)*d(-.01,.02,i);a.setXYZ(e,t+Math.sign(t)*.0038*N,o-.0012*N,i)}return a.needsUpdate=n.needsUpdate=h.needsUpdate=!0,s}const K=f=>f.toFixed(5),Z=[[.036,1.718,.0019],[-.048,1.708,.0016],[-.06,1.69,.0017],[-.052,1.626,.0018],[.056,1.63,.0018],[.02,1.705,.0014],[-.02,1.72,.0013],[.05,1.598,.0016],[.044,1.642,.0012],[.01,1.712,.0011],[-.034,1.61,.0013],[.062,1.662,.0014]];export function skinLight(f,s){const a=f.onBeforeCompile,n=f.customProgramCacheKey();return f.onBeforeCompile=(h,x)=>{a(h,x),h.uniforms.uSweat=s.sweat,Object.assign(h.uniforms,{uEye:s.eye,uBrow:s.brow,uLip:s.lip,uAct:s.act,uFlow:s.flow,uWater:s.water,uGravity:s.down}),h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
attribute float seam;
`+_+D).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
`+M).replace("vRP = position;",`vRP = position;
transformed += muscle;`).replace("#include <skinnormal_vertex>",`#include <skinnormal_vertex>
        vec3 sn = normalize(vec3(position.x*1.05,(position.y-1.640)*0.62,position.z+0.015));
        #ifdef USE_SKINNING
          sn = (skinMatrix * vec4(sn,0.0)).xyz;
        #endif
        vSN = normalMatrix * sn;`);let l=h.fragmentShader.replace("void main() {",_+V+q+X+`
void main() {`);l=l.replace("#include <lights_fragment_begin>",()=>w.ShaderChunk.lights_fragment_begin.replace("moonCookie( worldOf( geometryPosition ) )","0.24").replace("gz *= gz; gz *= gz;","gz *= gz; gz *= gz; gz *= 0.08;")),l=l.replace("#include <common>",`#include <common>
uniform float uSweat; vec3 swD; float hairK, eyeK, rootsAtNape;
void swDrop(vec3 p,float x,float y,float r) {
  vec2 q=vec2(p.x-x,p.y-y)/r;
  q.x+=q.y*sign(x)*.08;
  q.y*=.74-.21*smoothstep(.1,2.1,q.y);
  float d=dot(q,q);
  float centre=1.-smoothstep(.02,1.26,d);
  float meniscus=(1.-smoothstep(.10,.91,abs(d-.81)))*smoothstep(-.18,-1.2,q.y);
  swD=max(swD,vec3(centre,centre*centre,meniscus));
}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
{ float lu = dot( diffuseColor.rgb, vec3( 0.3, 0.59, 0.11 ) ), ax = abs( vRP.x ); hairK = smoothstep( 0.055, 0.020, lu ) * max( smoothstep( 1.700, 1.712, vRP.y ), max( smoothstep( 0.058, 0.066, ax ), smoothstep( 0.045, 0.030, vRP.z ) ) ) * step( 1.56, vRP.y );
  rootsAtNape=0.;
  if (vInside>-.5 && vRP.z<.018 && ax>.041 && vRP.y>1.536 && vRP.y<1.71) {
    vec3 p=vRP*1000.;
    float coverage=smoothstep(41.,57.,abs(p.x))*smoothstep(1537.,1577.,p.y)
       *smoothstep(1708.,1667.,p.y)*smoothstep(16.,.0,p.z)*smoothstep(-101.,-67.,p.z);
    float grow=bN(vec3(p.z*1.3-p.y*.43,p.y*.15,2.1));
    float edge=p.z+20.;
    float field=p.y-1611.-.57*edge+.0087*edge*edge+.11*(abs(p.x)-63.);
    float hair=smoothstep(-9.,12.,field+10.5*(grow-.5));
    vec3 colour=mix(vec3(.239,.124,.096),vec3(.009,.007,.008),hair);
    colour*=.88+.14*bN(p*.2)+.21*grow;
    diffuseColor.rgb=mix(diffuseColor.rgb,colour,coverage);
    hairK=mix(hairK,hair,coverage);
    rootsAtNape=coverage;
  }
  if (vInside<-.5) {
    float ao=-vInside-1.;
    hairK=0.;
    diffuseColor.rgb*=mix(vec3(.13,.061,.058),vec3(.94,.92,.91),ao*ao);
  }
  eyeK = 0.0; catchLight = vec3(0.);
  float damp = max( smoothstep( 1.690, 1.715, vRP.y ) * smoothstep( 0.055, 0.03, ax ), max( smoothstep( 0.016, 0.006, ax ) * step( 1.612, vRP.y ), 0.7 * smoothstep( 0.012, 0.004, distance( vec2( ax, vRP.y ), vec2( 0.040, 1.643 ) ) ) ) ) * step( 0.05, vRP.z );
  roughnessFactor = mix( 0.56 - 0.16 * damp * ( 0.5 + 0.5 * uSweat ), 1.0, hairK ); roughnessFactor = mix( roughnessFactor, 0.16, eyeK );
  { 
    float br = smoothstep( 1.664, 1.669, vRP.y ) * smoothstep( 1.692, 1.686, vRP.y ) * smoothstep( 0.060, 0.054, ax ) * step( 0.05, vRP.z ), sk = smoothstep( 0.16, 0.03, lu ); diffuseColor.rgb = mix( diffuseColor.rgb, vec3( 0.185, 0.105, 0.072 ), br * sk * 0.30 * ( 0.7 + 0.6 * bN( vec3( vRP.x * 900.0, vRP.y * 260.0, 3.0 ) ) ) );
    float hd = max( ( ax - 0.067 ) * 0.888 + ( vRP.y - 1.711 ) * 0.46, vRP.y - 1.740 + .011*smoothstep(.027,0.,ax) ) + 0.011 * smoothstep( 0.050, 0.060, ax ) * smoothstep( 1.680, 1.700, vRP.y ) + 0.004 * ( bN( vRP * vec3( 420.0, 90.0, 420.0 ) ) - 0.5 ), hl = smoothstep( -0.022, 0.006, hd ) * smoothstep( 1.640, 1.665, vRP.y ) * step( 0.0, vRP.z ); { 
      float te = smoothstep( 0.062, 0.070, ax ), c1 = mix( vRP.x, vRP.y + 0.35 * vRP.z, te ), c2 = mix( vRP.y, vRP.z, te ), h1 = bN( vec3( c1 * 1500.0, c2 * 95.0, 3.0 ) ), h2 = bN( vec3( c1 * 900.0 + c2 * 160.0, c2 * 130.0, 9.0 ) ), rk = smoothstep( -.023, .002, hd ), fw = smoothstep( 0.0016, 0.0006, length( fwidth( vRP ) ) ); hl = max( hl * mix( 1.0, 0.92, fw ), fw * rk * smoothstep( 0.80 - 0.55 * rk, 0.95 - 0.55 * rk, max( h1, h2 ) ) * smoothstep( 1.640, 1.665, vRP.y ) * step( 0.0, vRP.z ) ); }
    diffuseColor.rgb *= mix( vec3( 1.0 ), vec3( 0.13, 0.11, 0.11 ), hl * sqrt( hl ) ); { float un = smoothstep( 0.007, 0.013, hd ) * smoothstep( 1.640, 1.665, vRP.y ) * step( 0.0, vRP.z ); diffuseColor.rgb = mix( diffuseColor.rgb, vec3( 0.006 ), un ); hairK = max( hairK, un ); }      
    if (vRP.z>.027 && vRP.y>1.656 && hd>-.022 && hd<.012) {
      float roots=smoothstep(-.022,-.003,hd)*smoothstep(.012,-.001,hd);
      float colour=bN(vec3(vRP.x*1810.+vRP.y*430.,vRP.y*127.,vRP.z*195.));
      diffuseColor.rgb=mix(diffuseColor.rgb,max(diffuseColor.rgb,
        vec3(.087,.051,.042)*(.48+.84*colour)),roots*.33);
    }
    { float nk = smoothstep( 0.070, 0.040, vRP.z ) * smoothstep( 1.590, 1.548, vRP.y ) + smoothstep( 1.545, 1.528, vRP.y ), cl_ = saturate( nk ) * ( 1.0 - 0.5 * uShut ); diffuseColor.rgb *= mix( vec3( 1.0 ), vec3( 0.42, 0.32, 0.29 ), cl_ ); }      
    float tn = bN( vRP * 60.0 ) * 0.6 + bN( vRP * 160.0 ) * 0.4; diffuseColor.rgb *= mix( vec3( 1.0 ), vec3( 0.90 + 0.18 * tn, 0.84 + 0.26 * tn, 0.82 + 0.28 * tn ), 1.0 - hairK );
    diffuseColor.rgb = mix( diffuseColor.rgb, diffuseColor.rgb * 1.45, eyeK * smoothstep( 0.10, 0.22, lu ) ); }
  { vec2 ck = vec2( ( ax - 0.052 ) - 0.55 * ( vRP.y - 1.612 ), vRP.y - 1.612 ) / vec2( 0.017, 0.022 ), lp = vec2( ax / 0.016, ( vRP.y - 1.5685 ) / 0.0045 ); float fm = 0.24 * smoothstep( 1.0, 0.0, length( ck ) ) * smoothstep( 0.0, 0.03, vRP.z ) + 0.26 * smoothstep( 1.0, 0.1, length( lp ) ) * step( 0.06, vRP.z ) * ( 1.0 - uCry ); diffuseColor.rgb *= 1.0 - fm * vec3( 0.85, 1.0, 1.05 ); }
  diffuseColor.rgb = eyeSkin(diffuseColor.rgb, vRP*1000., eyeK, roughnessFactor);
  if (vRP.z > 0.05) {
    vec2 h = vec2(ax*1000.,vRP.y*1000.);
    if (h.y>1663. && h.y<1693. && h.x<63. && vViewPosition.z<3.8) {
      float x=h.x, y=h.y, side=sign(vRP.x);
      float angle=1666.55+.214*x-.016*max(0.,x-44.)*max(0.,x-44.);
      float d=y-angle+.28*side+.27*sin(x*.36+side);
      float f=smoothstep(7.,25.,x)*smoothstep(61.,40.,x);
      float width=1.96+2.51*f;
      float turn=smoothstep(10.,29.,x);
      float vertical=bN(vec3(2.16*x-.83*d,.21*d+4.,side));
      float part=d-.14*x-.018*d*d;
      float shaft=bN(vec3(.24*x,part*1.89,14.+side));
      float crossHair=bN(vec3(.24*x,(part+.15*x+.043*d*d)*1.7,3.5));
      float hair=mix(vertical,.7*shaft+.3*crossHair,turn);
      float brow=smoothstep(7.,15.,x+3.15*hair)*smoothstep(62.,48.,x);
      float field=brow*smoothstep(width+2.12,width-1.88,abs(d)+1.97*(.5-hair));
      float faded=smoothstep(1663.,1668.,y)*smoothstep(11.2,5.61,abs(d))*smoothstep(61.,52.,x);
      vec3 root=vec3(.258,.133,.096)*(.83+.24*hair+.19*smoothstep(-2.,3.,d));
      diffuseColor.rgb=mix(diffuseColor.rgb,root,faded*.69);
      float dark=smoothstep(.23,.76,hair);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.014,.008,.008),field*(.42+.48*dark));
      lidHeight+=.00014*hair*field;
    }
    float nose = (1. - smoothstep(0.0,1.0,length((h-vec2(4.,1676.))/vec2(7.,15.))));
    float crease = abs(h.x - 2.2 - .014*(h.y-1671.)*(h.y-1671.) + .27*(bN(vRP*590.)-.5));
    diffuseColor.rgb *= 1. - nose * (1.-smoothstep(.15,1.9,crease)) * uBrow.z * .52;
    lidHeight-=.00062*nose*(1.-smoothstep(.2,2.5,crease))*uBrow.z;
    float stretch = smoothstep(1.,9.,uBrow.x)*smoothstep(46.,6.,h.x);
    float furrow = h.y-1693.4-.124*h.x-1.25*sin(.19*h.x+.17*sign(vRP.x));
    float fine = 1.-smoothstep(.15,1.5,min(abs(furrow),abs(furrow-4.7)));
    diffuseColor.rgb *= 1.-.14*stretch*fine;
    float lip = h.y-1582.6 + .001*h.x*h.x;
    float seam = smoothstep(1.4,0.,abs(lip)) * smoothstep(25.,17.,h.x);
    diffuseColor.rgb *= 1. - .45*seam*(1.-smoothstep(1.,5.,uLip.x+uLip.y));
    float pull = smoothstep(1577.,1592.,h.y) * smoothstep(1611.,1601.,h.y);
    float naso = abs(h.x - 16.4 - .62*(1607.-h.y)+.009*(1607.-h.y)*(1607.-h.y));
    diffuseColor.rgb *= 1. - pull * (1.-smoothstep(0.,5.2,naso)) * .13 * uBrow.w;
    lidHeight-=.00008*pull*(1.-smoothstep(.25,2.65,naso))*uBrow.w;
  }
  diffuseColor.rgb = pigment(diffuseColor.rgb, vRP*1000., (1.-max(eyeK,hairK)), roughnessFactor);
  diffuseColor.rgb = streams(diffuseColor.rgb, vRP*1000., eyeK, roughnessFactor);
  swD = vec3( 0.0 ); float wet_ = max( uSweat, 0.62 ); if (vViewPosition.z<3.8 && vRP.z > 0.02 && vRP.y > 1.58) { ${Z.map(([p,g,b])=>`swDrop( vRP, ${K(p)}, ${K(g)}, ${K(b)} );`).join(" ")} swD *= wet_ * smoothstep( 0.0023, 0.0010, length( fwidth( vRP ) ) ); }
  if (vRP.z>.032 && vViewPosition.z<3.5) {
    float travel=fract(uWater.y*.32+.14*sign(vRP.x));
    float level=1.700-.108*travel*travel;
    float path=.055+.003*cos(70.*level)+.003*smoothstep(1.655,1.63,level);
    float q=abs(abs(vRP.x)-path);
    float wet=1.-smoothstep(.0003,.00125,q);
    wet*=smoothstep(level-.001,level+.006,vRP.y)*smoothstep(level+.026,level+.012,vRP.y);
    swDrop(vRP,sign(vRP.x)*path,level,.0011+.00073*travel);
    swD.x=max(swD.x,.62*wet);
    swD*=1.-.6*uWater.w;
    diffuseColor.rgb*=1.-.14*wet;
  }
  roughnessFactor=mix(roughnessFactor,.23,swD.x);
  diffuseColor.rgb*=1.-.086*swD.x-.08*swD.z; }`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
normal = normalize( mix( normal, normalize( vSN ), 0.31 * step( 1.545, vRP.y ) * smoothstep( -0.03, 0.03, vRP.z ) * ( 1.0 - 0.8 * smoothstep( 0.068, 0.076, abs( vRP.x ) ) ) ) );
normal = normalize( mix( normal, nonPerturbedNormal, max( max( smoothstep( 0.014, 0.008, abs( vRP.x ) ) * smoothstep( 1.654, 1.662, vRP.y ), max( smoothstep( 1.684, 1.694, vRP.y ), smoothstep( 0.042, 0.048, abs( vRP.x ) ) * smoothstep( 1.662, 1.668, vRP.y ) ) ), smoothstep( 0.056, 0.062, abs( vRP.x ) ) * smoothstep( 1.60, 1.63, vRP.y ) * smoothstep( 0.012, 0.022, vRP.z ) ) ) );      
{ float nr = smoothstep( 0.0021, 0.0008, length( fwidth( vRP ) ) ); if ( nr > 0.0 ) { vec3 q = vRP * 1100.0; normal = normalize( normal + ( vec3( bN( q ), bN( q + 31.7 ), bN( q + 67.1 ) ) - 0.5 ) * 0.108 * nr * (1.0-eyeK) * step( vRP.y, 1.735 ) ); } }`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
{ vec3 lw = vec3( 0.2126, 0.7152, 0.0722 ), alb = max( diffuseColor.rgb, vec3( 0.004 ) ), ir = reflectedLight.directDiffuse / alb; float l = dot( ir, lw ), lo = smoothstep( 0.9, 0.0, l );
  float hot=max(0.,l-.69);
  ir*=(min(l,.69)+hot/(1.+2.27*hot))/max(.001,l);
  ir*=1.-.45*smoothstep(1.72,6.35,l);
  l=dot(ir,lw);
  ir = mix( ir, vec3( l ), 0.55 ); ir *= mix( vec3( 1.0 ), vec3( 1.17, 0.97, 0.91 ), lo ); reflectedLight.directDiffuse = ir * alb; reflectedLight.indirectDiffuse *= vec3( 1.10, 1.0, 0.97 );
  totalEmissiveRadiance += catchLight;
  float k = 1.0 - hairK; reflectedLight.directSpecular = min( reflectedLight.directSpecular * ( 0.45 + 0.45 * bN( vRP * 900.0 ) ), vec3( 0.13 + 0.9 * eyeK + 0.4 * swD.x ) ) * k; reflectedLight.indirectSpecular = min( reflectedLight.indirectSpecular * 0.55, vec3( 0.05 + 0.2 * eyeK ) ) * k; }`),l=l.replace("#include <lights_physical_fragment>",`
      if (vInside<-.5) normal=nonPerturbedNormal;
      if (rootsAtNape>0.) normal=normalize(mix(normal,normalize(vSN),.85*rootsAtNape));
      if (vViewPosition.z < 3.5) {
        float height = skinHeight + lidHeight + swD.x*.00026 + (fresh*.00023+tears*.00041) * (.73+.46*liquid.z);
        vec3 px = dFdx(-vViewPosition), py = dFdy(-vViewPosition);
        vec3 a = cross(py,normal), b = cross(normal,px);
        float det = dot(px,a);
        vec3 slope = (a*dFdx(height)+b*dFdy(height))/max(1.e-11,abs(det));
        normal = normalize(normal-sign(det)*slope);
      }
      #include <lights_physical_fragment>`),l=l.replace("diffuseColor.rgb * nl * nl * vec3( 0.80, 0.92, 1.05 ) * 0.75","diffuseColor.rgb * pow( vec3( nl ), vec3( 1.5, 2.0, 2.3 ) ) * vec3( 0.89, 0.94, 0.98 ) * 0.71").replace("* pow( rv, 9.0 ) * 0.16","* ( pow( rv, 14.0 ) * 0.07 * ( 1.0 - hairK ) + eyeK * pow( rv, 60.0 ) * 0.05 )"),l=l.replace("#include <opaque_fragment>",`{ float g = outgoingLight.g, sk = 1.0 - max( hairK, eyeK ); outgoingLight *= 1.0 - 0.60 * sk * smoothstep( -0.05, 0.35, ( outgoingLight.b - g ) / ( g + 0.01 ) ); g = outgoingLight.g; outgoingLight.b = mix( outgoingLight.b, min( outgoingLight.b, g * 0.82 ), sk ); outgoingLight.r = mix( outgoingLight.r, max( outgoingLight.r, g * 1.30 ), sk ); }
#include <opaque_fragment>`),l=l.replace("* uRim * 0.4 * pow","* vec3( 0.95, 0.86, 0.80 ) * uRim * 0.10 * ( 1.0 - hairK ) * pow"),l=l.replace("#include <opaque_fragment>",`
      ${S}
      if (uAct.y > .0) {
        float bounce = smoothstep(-.21,.96,dot(normalize(vSN),normalize(vec3(.72,.56,.23))));
        float exposure = mix(.48,.82,bounce);
        vec3 side = mix(vec3(.75,.91,1.10), vec3(1.02,.95,.87),bounce);
        outgoingLight *= mix(vec3(1.),side*exposure,uAct.y*(1.-.6*hairK));
      }
      float throat=smoothstep(1.590,1.538,vRP.y)*smoothstep(.092,.067,vRP.z);
      outgoingLight*=1.-throat*.53*uAct.y;
      if (vInside<-.5) {
        float ao=-vInside-1.;
        outgoingLight*=.51+.57*ao;
      }
      float sheen=liquid.z*(.48+.3*bN(vRP*280.));
      if (fresh+tears+swD.x > .02) {
        vec3 reflected = reflect(-normalize(vViewPosition),normal);
        float sky = smoothstep(.71,.99,dot(reflected,vec3(-.49,.68,.54)));
        float strip=smoothstep(.75,.99,dot(reflected,vec3(.72,.54,.42)));
        float rim=smoothstep(.64,.99,dot(reflected,vec3(-.79,.39,-.47)));
        float dome=sky*sky*sky+.57*strip*strip*strip+.28*rim;
        sheen+=(.16*fresh+.205*tears+.18*swD.x)*dome;
      }
      outgoingLight += sheen * vec3(.78,.90,1.) + .007 * tears * vec3(.61,.76,.89);
      if (vRP.z>.065 && vRP.y<1.595 && vRP.y>1.570 && abs(vRP.x)<.028) {
        float x=vRP.x*1000., y=1000.*vRP.y-1582.6+.001*x*x;
        float jaw=smoothstep(1.,8.,uLip.x+uLip.y);
        float width=1.-smoothstep(16.,27.,abs(x));
        float lower=1.-smoothstep(-.4,.4,y);
        float lip=1.-smoothstep(2.1,6.1+2.35*lower,abs(y));
        float wrinkle=bN(vec3(x*1.19,y*.38,1.));
        float lining=1.-smoothstep(.08,1.68,abs(y));
        float arc=smoothstep(.3,2.47,-y)*(1.-smoothstep(2.3,5.3,-y));
        vec3 tissue=outgoingLight*vec3(.82,.74,.78)+vec3(.021,.007,.006);
        tissue*=.94+.10*lower+.10*wrinkle;
        tissue*=1.-.06*lining;
        tissue+=vec3(.034,.029,.028)*arc*(.12+1.22*wrinkle);
        outgoingLight=mix(outgoingLight,tissue,lip*width*jaw*.55);
      }
      if (vInside>.0) {
        float depth=vInside;
        float edge=1.-smoothstep(.14,.78,depth);
        vec3 tissue=outgoingLight*vec3(1.,.78,.74)+vec3(.026,.006,.004);
        vec3 lining=vec3(.024,.003,.004)*(.73+.43*edge);
        outgoingLight=mix(outgoingLight,mix(lining,tissue,edge),smoothstep(.0,.49,depth));
      }
      #include <opaque_fragment>`),h.fragmentShader=l},f.customProgramCacheKey=()=>n+"skin28",f}
