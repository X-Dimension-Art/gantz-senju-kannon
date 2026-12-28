export const controls=`
uniform vec4 uEye, uBrow, uLip, uAct, uFlow, uWater;
varying float vInside;
varying vec3 vSN;
vec4 margins(vec2 e, float side, float swollen) {
  float r=e.x/15.85;
  float fan=max(0.,1.-r*r);
  float open=uEye.z*(1.+.036*side)*(1.-smoothstep(.16,.97,swollen));
  float close=uBrow.w*(1.-min(1.,open));
  float shut=-2.37*fan+1.1*r+close*(3.71*fan-.54*side*fan-1.86*r+.31*r*r);
  shut+=close*(.25*sin(4.61*r+1.22*side)-.24*r*r);
  float tilt=1.05*r+1.35*uBrow.z*r+.31*side*uAct.x;
  float axis=mix(shut,tilt-.51+.27*uEye.y,min(1.,open));
  float width=open*sqrt(fan)*(.76+.24*fan);
  float top=axis+width*(4.09+.58*r-.32*uBrow.w);
  float bottom=axis-width*(3.53-.35*r-.72*uBrow.w);
  return vec4(top,bottom,open,fan);
}
`,faceShift=`
vec3 moveSkin(vec3 p, float lower, float rimIndex) {
  float x = p.x, ax = abs(x), y = p.y, side = sign(x);
  float front = smoothstep(19.0, 68.0, p.z), t = uAct.x;
  vec3 d = vec3(0.);
  if (y > 1600.) {
    float inner = 1.0 - smoothstep(10.0,50.0,ax);
    float brow = smoothstep(1660., 1677., y) * (1.-smoothstep(1689.,1716.,y)) * (1.-smoothstep(48.,60.,ax));
    float pinch = uBrow.z * smoothstep(1.,15.,ax) * (1.-smoothstep(25.,56.,ax));
    float bruise = uEye.w * step(0., x);
    float bridge=smoothstep(.0,11.,ax);
    d.y+=brow*(.46+.54*bridge)*(mix(uBrow.y,uBrow.x,inner)-.9*side*t-.66*inner*uAct.y);
    d.z += brow*(1.55*inner*uBrow.w+1.4*uAct.y);
    d.x-=side*brow*bridge*(2.38*pinch+.36*uBrow.w);
    d.z += brow * (1.65*pinch + 0.8*bruise);
    vec2 e = vec2(ax-33.3, y-1658.7);
    if (abs(e.x)<27. && abs(e.y)<22.) {
      vec4 lids=margins(e,side,bruise);
      float edge=smoothstep(18.5,9.,abs(e.x));
      float orbit=smoothstep(1.,.12,length(e/vec2(25.,20.)));
      float squint=uBrow.w;
      float cornea=98.37-.23*e.x-.026*e.x*e.x-.044*e.y*e.y;
      float ball=smoothstep(1.05,.42,length(e/vec2(17.,10.)));
      float top=e.y-lids.x, bottom=e.y-lids.y;
      float upper=smoothstep(3.3,.02,abs(top-1.88));
      float lowerRoll=smoothstep(4.1,.1,abs(bottom+2.81));
      float fold=smoothstep(2.6,.1,abs(top-4.76));
      float crease=smoothstep(1.41,.06,abs(top));
      d.z+=(cornea-p.z)*ball*.78;
      d.z+=edge*(.99*upper+1.88*lowerRoll-.61*fold-.72*crease);
      d.z+=bruise*(5.72*orbit+1.25*ball);
      d.z+=squint*orbit*(1.07+.5*upper);
      d.y+=(.76*lowerRoll-.23*upper)*squint*edge;
      d.x-=side*1.43*squint*orbit;
    }
    float cheek = (1.-smoothstep(0.15,1.10,length((e+vec2(-5.,20.)) / vec2(29.,23.))));
    d.y += cheek * uBrow.w * (4.2+1.56*uAct.y);
    d.z += cheek * (uBrow.w*3.4 + bruise*2.0);
    float flare = (1.-smoothstep(.12,1.1,length(vec2(ax-14.,y-1612.)/vec2(10.,14.))));
    d.x += side*(1.54+1.31*uAct.y)*flare*uBrow.z;
    d.y += flare * uLip.y * .28;
  }
  if (y < 1646.) {
    float j=uLip.x, lift=uLip.y, open=smoothstep(2.,22.,j+.46*lift);
    float angle=j/118., sine=sin(angle), cosine=cos(angle)-1.;
    vec2 jaw=vec2(y-1634.,p.z+6.);
    vec2 travel=vec2(cosine*jaw.x-sine*jaw.y,sine*jaw.x+cosine*jaw.y);
    float lip=y-1582.6+.001*x*x;
    float lipBand=1.-smoothstep(2.,24.,abs(lip));
    float centre=1.-smoothstep(16.,32.,ax);
    float span=max(0.,1.-pow(ax/25.3,2.26));
    float opening=span*smoothstep(.0,.068,span);
    float nearLip=lipBand*(1.-smoothstep(24.,45.,ax));
    float mandible=smoothstep(1498.,1540.,y)*smoothstep(1613.,1557.,y)
                   *smoothstep(75.,32.,ax)*smoothstep(14.,66.,p.z);
    mandible*=1.-(1.-lower)*centre;
    float corner=(1.-opening)*smoothstep(43.,24.,ax);
    float follow=mix(mandible,.42*corner+lower*opening,nearLip);
    d.yz+=travel*follow;
    float anchor=lip+.56*(ax-23.);
    float pull=1.-smoothstep(.0,1.,length(vec2(ax-24.,anchor)/vec2(32.,24.)));
    float cornerDimple=1.-smoothstep(.08,1.,length(vec2(ax-26.,lip)/vec2(7.,6.)));
    float cheek=1.-smoothstep(.0,1.,length(vec2(ax-40.,y-1594.)/vec2(24.,31.)));
    float liftPad=1.-smoothstep(.04,1.,length(vec2(ax-35.,y-1617.)/vec2(19.,22.)));
    float skew=.65*side*uAct.y+1.14*t*side;
    float strain=.57*open+.43*uBrow.w;
    d.x+=side*pull*(uLip.w+.103*j+.64*skew)+t*3.25*mandible;
    d.x+=side*(liftPad*1.6-cheek*1.7)*strain;
    d.y+=(-.72*uLip.z+2.72*skew)*corner*lipBand;
    d.y+=(3.87*liftPad+2.11*cheek)*strain;
    d.z-=(pull*.62*uLip.w+1.36*cornerDimple*open+2.96*cheek*strain);
    d.z+=liftPad*strain*3.65;
    float na=1608.-y;
    float groove=ax-16.2-.57*na+.006*na*na;
    float crease=smoothstep(1579.,1590.,y)*smoothstep(1618.,1606.,y)*strain;
    d.z+=crease*(2.38*smoothstep(8.,.14,abs(groove-4.7))-
      1.65*smoothstep(3.12,.12,abs(groove)));
    d.y+=crease*1.53*smoothstep(9.,2.,abs(groove-4.));
    float bow=1.-smoothstep(.4,6.4,ax);
    float upper=lift*(.84-.14*bow+.064*skew);
    float edge=nearLip*opening;
    d.y+=edge*mix(upper,-.34*lift,lower);
    float roll=smoothstep(6.,.23,abs(abs(lip)-3.45));
    d.z+=edge*(1.02*open-.14*lift)+roll*opening*open*(1.37+.59*lower);
    d.z-=smoothstep(4.,12.,lip)*smoothstep(24.,12.,lip)*smoothstep(17.,.5,ax)*1.39;
    if (rimIndex!=0.) {
      float ring=abs(rimIndex);
      float back=ring<1.5?0.:ring<2.5?-1.22:ring<3.5?-3.35:ring<4.5?-7.9:-48.;
      float turn=ring<1.5?0.:ring<2.5?1.03:ring<3.5?1.69:ring<4.5?.34:-7.;
      d.z+=(113.42-.029*x*x-p.z+back)*opening;
      d.y+=turn*mix(-1.,1.,lower)*opening*open;
    }
  }
  return d*front;
}
`,muscles=`
vec3 muscle=vec3(0.);
vInside=.25*max(0.,abs(seam)-1.);
if(seam>6.) vInside=-1.-(seam-7.)/120.;
else if (position.z>.010) {
  vec3 p=position*1000.;
  float lower=seam==0. ? step(p.y-1582.6+.001*p.x*p.x,0.) : step(seam,0.);
  muscle=moveSkin(p,lower,seam)*.001;
  float reach=length(modelViewMatrix[3].xyz);
  if (reach<4.5 && p.z>42. && abs(p.x)<65. && p.y>1530. && p.y<1716. && abs(seam)<2.) {
    vec3 tx=normalize(cross(vec3(0.,1.,0.),objectNormal)+vec3(.0001,0.,0.))*2.35;
    vec3 ty=cross(objectNormal,tx);
    vec3 a=2.*tx + moveSkin(p+tx,lower,0.) - moveSkin(p-tx,lower,0.);
    vec3 b=2.*ty + moveSkin(p+ty,lower,0.) - moveSkin(p-ty,lower,0.);
    vec3 posed=normalize(cross(a,b)+.0001*objectNormal);
    float mouth=smoothstep(68.,95.,p.z)*smoothstep(1634.,1598.,p.y);
    float w=mix(.52,.89,mouth)*smoothstep(-.4,.34,dot(posed,objectNormal))*smoothstep(4.5,3.,reach);
    objectNormal=normalize(mix(objectNormal,posed,w));
    #ifdef USE_TANGENT
      objectTangent=normalize(objectTangent-objectNormal*dot(objectTangent,objectNormal));
    #endif
  }
}
`,eyes=`
vec3 catchLight;
float lidHeight;
vec3 eyeSkin(vec3 base, vec3 p, inout float eyeK, inout float roughness) {
  lidHeight=0.;
  float ax = abs(p.x), side = sign(p.x);
  if (p.z < 49. || ax > 64. || p.y < 1630. || p.y > 1696.) return base;
  float swollen = uEye.w * step(0.,p.x);
  vec2 e = vec2(ax-33.4, p.y-1658.8);
  float r=e.x/15.85;
  vec4 lids=margins(e,side,swollen);
  float open=lids.z, slit=min(1.,open), fan=lids.w, arc=pow(fan,.82);
  float strain=uBrow.w*(1.-slit);
  float top=lids.x, bottom=lids.y;
  float line = 1. - smoothstep(0.81,1.08,abs(r));
  float rim = 1. - smoothstep(0.96,1.,abs(r));
  float fill = 1. - smoothstep(0.73,1.10, length(e/vec2(22.3,10.5)));
  float skin = bN(p*0.68);
  float tone = .90 + .138 * skin - 0.11 * smoothstep(0.,18.,abs(e.x)) + 0.11 * smoothstep(-6.,6.,e.y);
  vec3 c = mix(base,vec3(0.331,0.171,0.129)*tone,fill);
  float socket = 1.-smoothstep(.2,1.1,length((e-vec2(-1.,2.))/vec2(24.,15.)));
  c *= 1. - socket * (.18 + .19*uBrow.z + .12*slit);
  float bruise = 1. - smoothstep(.05,1.,length((e+vec2(0.,1.7))/vec2(29.,22.)));
  float worn = swollen * bruise * (0.81 + 0.45*bN(p*0.24));
  c *= mix(vec3(1.),vec3(0.52,0.22,0.31),worn);
  float press=e.y-top;
  float fold=press-(1.43+1.92*fan+2.61*swollen+1.84*(1.-slit)*r)-.29*skin;
  float bag=e.y-bottom+1.46+2.24*arc+2.57*swollen-.89*r;
  float roll=smoothstep(4.,.1,abs(press-1.85));
  float lowerRoll=smoothstep(4.1,.12,abs(e.y-bottom+2.46));
  float upperCrease=smoothstep(2.,.14,abs(fold));
  float lowerCrease=smoothstep(1.65,.06,abs(bag));
  float edgeLight=roll*(.56+.36*skin)+lowerRoll*.48;
  c*=1.+line*edgeLight*(.3+.17*strain);
  c*=1.-line*((.31+.09*strain)*upperCrease+(.17+.1*strain)*lowerCrease);
  c*=1.-line*strain*.46*(1.-smoothstep(.05,2.11,abs(press+.37)));
  float margin = min(top-e.y,e.y-bottom);
  float visible = smoothstep(-0.42,0.42,margin) * smoothstep(0.0,0.15,open) * rim;
  if (visible > 0.) {
    float upper = smoothstep(-.5,3.9,top-e.y);
    float limbus=smoothstep(.05,.86,fan);
    vec3 white=mix(vec3(.153,.054,.042),vec3(.385,.35,.316),limbus);
    white *= .84+.16*smoothstep(.9,4.8,top-e.y);
    float vessel = smoothstep(8.,12.,abs(e.x))*(1.-smoothstep(.09,.63,abs(e.y-.15*e.x+.39*sin(.62*e.x))));
    white*=1.-vec3(.01,.21,.20)*vessel;
    float radius = 6.03 - 0.32 * smoothstep(1.03,1.59,open);
    vec2 q = vec2(e.x*side-uEye.x + side*0.45, e.y-uEye.y-0.19);
    q.x *= 1.0 + .07 * abs(uEye.x)*.2;
    float d = length(q), ring = smoothstep(2.0,4.6,d)*(1.-smoothstep(4.6,5.75,d));
    vec3 iris = vec3(.012,.007,.005) + vec3(.119,.059,.026) * ring *
      (.65-.11*q.y) * (.65 + .65*bN(vec3(normalize(q+0.001)*14.,d*.6)));
    iris = mix(vec3(0.003,0.002,0.002),iris,smoothstep(2.55,2.94,d));
    float edge=smoothstep(radius-.35,radius+.55,d);
    vec3 globe=mix(iris,white,edge)*(.19+.81*upper)*(.57+.43*smoothstep(.0,2.3,e.y-bottom));
    c = mix(c,globe,visible);
    eyeK = visible;
    vec2 glint=q+.34*uEye.xy+vec2(.72,-.33)*normalize(vSN).xy;
    float hi = (1.-smoothstep(.16,.92,length((glint-vec2(1.52,1.2))*vec2(1.17,.88)))) +
        .32*(1.-smoothstep(.10,.6,length(glint+vec2(1.4,1.8))));
    float sky = smoothstep(1.,3.6,q.y)*smoothstep(radius+.74,3.6,d);
    float crescent=smoothstep(.25,.0,abs(d-4.9))*smoothstep(-.0,-3.7,q.y);
    catchLight += vec3(.76,.89,1.)*visible*(hi*(1.-.78*uWater.w)+
      .032*sky+.014*crescent+.039*(1.-smoothstep(.06,.54,e.y-bottom))*arc);
  }
  float meniscus = (1.-smoothstep(.02,.61,abs(e.y-bottom+.82))) * line * slit;
  catchLight += vec3(.085,.114,.135)*meniscus*(.13+.82*skin);
  float rid=press-.17*(skin-.5);
  float direction=mix(1.,-.52,slit);
  float u=e.x+.43*rid*direction;
  float seed=bH(vec3(floor(u*1.38),side,1.3));
  float density=.27+.66*smoothstep(-13.,11.,e.x);
  float tip=1.-smoothstep(.07,.27,abs(fract(u*1.38)-.5+.29*(seed-.5)));
  float lash=tip*density*smoothstep(-.14,.16,-rid*direction)*
             smoothstep(1.15+seed*2.04,.06,abs(rid));
  float ink=smoothstep(.84+.54*skin+.21*r,.021,abs(rid-.16))*(.61+.39*arc);
  ink=max(ink,density*strain*.74*smoothstep(2.2,.03,abs(rid+.37)));
  float roots=max(ink,lash)*line;
  c*=1.-line*smoothstep(1.75,.1,abs(rid-.03))*(.32+.19*strain+.13*skin);
  c=mix(c,vec3(.013,.006,.005),roots);
  float red=smoothstep(.74,.11,abs(e.y-bottom+.39))*line;
  c=mix(c,vec3(.21,.061,.046),.44*slit*red);
  float wing=smoothstep(8.,16.,e.x)*smoothstep(24.,16.,e.x);
  float fanOut=max(.0,e.x-11.5);
  float v=e.y-.07*e.x+.66*(1.-slit)+.26*(skin-.5);
  float outer=smoothstep(1.39,.07,abs(v+.34*fanOut))+
              .73*smoothstep(.94,.01,abs(v-.28*fanOut))+
              .62*smoothstep(1.17,.05,abs(v+.63*fanOut+2.41));
  c*=1.-min(.67,outer*.55*wing*uBrow.w);
  float pouch=abs(e.y+7.8-3.65*r*r);
  c*=1.-.27*line*smoothstep(2.5,.14,pouch)*max(uBrow.w,swollen);
  c*=1.-.16*line*smoothstep(2.9,.13,abs(e.y+11.4-4.3*r*r))*strain;
  lidHeight=line*(.00006*roll-.00013*upperCrease-.00014*lowerCrease);
  float soft=1.-smoothstep(.1,3.04,abs(press-.12));
  c*=1.-.41*soft*strain*line;
  lidHeight-=.00021*wing*outer*uBrow.w;
  float lashes=max(roots,strain*line*smoothstep(2.3,.44,abs(press)));
  roughness=mix(roughness,.55,lashes);
  roughness=mix(roughness,.24,max(worn*.54,visible));
  return c;
}
`;
