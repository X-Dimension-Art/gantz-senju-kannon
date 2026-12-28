import{Vector4 as o}from"three";export class Residue{constructor(){this.value=new o(0,0,0,0)}get visible(){return this.value.z>0}spread(e,t){this.value.set(e.x,e.z,t,0)}reset(){this.value.set(0,0,0,0)}update(e){this.visible&&(this.value.w+=e)>=21&&this.reset()}}export const seep=`
  if (uResidue.z>0. && up>.5) {
    vec2 q=(vWP.xz-uResidue.xy)*vec2(1.,1.13)/uResidue.z;
    float d2=dot(q,q);
    if (d2<1.88) {
      float age=uResidue.w;
      float radius=.89*(1.-exp(-age*1.72));
      float soak=smoothstep(3.6,17.8,age);
      float dry=1.-smoothstep(9.,21.,age);
      float l=sqrt(d2);
      float joint=1.-smoothstep(.018,.088,min(fr.x,fr.y));
      float load=radius-l+.18*joint+.22*(nA.g-.5)+.52*(nB.g-.5);
      float fine=texture2D(uNoise,vWP.xz*1.36+.17*nA.gb).r-.5;
      load+=.19*fine+.18*(nB.b-.5);
      float rimWet=load-.19*soak;
      float film=smoothstep(-.072,.077,rimWet)*(1.-.78*soak);
      float drops=smoothstep(.52,.76,nB.r+.26*fine)*smoothstep(-.29,-.05,load);
      float capillary=smoothstep(-.11,.14,load)*joint*(.53+.47*soak);
      float wet=max(max(film,drops*.6),capillary*.88)*dry*smoothstep(0.,.25,age);
      float dark=.52+.67*nB.g+.29*fine;
      vec3 stain=vec3(.084,.104,.016)*dark*(1.-.66*jt);
      diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*.31+stain,wet);
      gRough-=wet*(.25+.14*fine);
      gWet=max(gWet,wet*.65);
      float meniscus=(1.-smoothstep(.003,.027,abs(rimWet)))*smoothstep(.39,.7,nB.g+.27*fine);
      gGlow*=mix(vec3(1.),vec3(.55,.78,.22),wet);
      gGlow+=wet*(vec3(.017,.024,.0015)*dark + vec3(.25,.28,.097)*meniscus);
    }
  }`;
