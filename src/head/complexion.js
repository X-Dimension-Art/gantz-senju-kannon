export const surface=`
float skinHeight, oil, thinSkin, pores;
vec3 pigment(vec3 c, vec3 p, float skin, inout float rough) {
  skinHeight = oil = thinSkin = pores = 0.;
  if (vViewPosition.z>4.4 || p.y<1530. || p.z < -50.) return c;
  float x=abs(p.x), y=p.y, z=p.z;
  vec2 a=vec2(x,y);
  float cheek=1.-smoothstep(.1,1.13,length((a-vec2(46.,1625.))/vec2(30.,29.)));
  float nose=1.-smoothstep(.3,1.1,length((a-vec2(4.,1616.))/vec2(18.,22.)));
  float lip=1.-smoothstep(.43,1.,length((a-vec2(.0,1582.))/vec2(27.,10.)));
  float ear=smoothstep(69.,84.,x)*smoothstep(29.,3.,z)*smoothstep(1589.,1618.,y)*smoothstep(1685.,1661.,y);
  float under=1.-smoothstep(.04,1.,length((a-vec2(34.,1647.))/vec2(24.,11.)));
  float brow=smoothstep(1675.,1690.,y)*smoothstep(1742.,1716.,y)*smoothstep(63.,35.,x);
  float alive=skin*smoothstep(-19.,30.,z+ear*58.)*smoothstep(1530.,1558.,y);
  float grains=bN(p*.27+5.)-.5, islands=bN(p*.087+3.)-.5;
  float blush=.59*cheek+.78*nose+ear+.21*brow;
  float pressure=.18*uFlow.x+.14*uBrow.w+.09*uWater.z;
  float peach=smoothstep(1596.,1621.,y)*smoothstep(1670.,1652.,y);
  float pigment=.18*grains+.24*islands;
  vec3 mottled=vec3(.092,-.054,-.077)*blush*(.56+1.28*islands+.71*grains+pressure);
  mottled+=vec3(.022,-.034,-.036)*peach*(1.+pressure+pigment);
  mottled+=vec3(.085,.14,.16)*grains+vec3(.042,.086,.061)*islands;
  mottled-=vec3(.11,.18,.07)*under;
  c*=1.+alive*mottled;
  thinSkin=clamp(ear*1.25+nose*.58+lip*.64,0.,1.)*alive;
  float runoff=.53*bN(p*vec3(.36,.073,.25))+.25*bN(p*.156+8.)+.22*bN(p*.68);
  float damp=.35+.48*brow+.42*cheek+.58*under+.4*nose+.16*lip;
  oil=alive*clamp((smoothstep(.34,.64,runoff)*damp+.09+uWater.x*.31)*(.66+.34*uSweat),0.,1.);
  vec2 uv=vec2(atan(p.x,z+19.)*109.,y)*vec2(.91,1.06);
  uv+=vec2(.52*islands+.74*grains,.24*sin(uv.x*.42)+.54*grains);
  uv += vec2(.22*sin(uv.y*1.5),.19*cos(uv.x*1.93));
  float detail=(1.-smoothstep(1.12,2.4,length(fwidth(p))))*alive;
  vec2 cell=floor(uv), q=fract(uv)-.5;
  vec3 key=vec3(cell,.7);
  q+=vec2(bH(key)-.5,bH(key+3.3)-.5)*.73;
  float rnd=bH(key+9.8);
  float radius=.092+.137*rnd;
  float pit=1.-smoothstep(.01,radius+.18,length(q*vec2(1.,1.22)));
  pores=detail*pit*smoothstep(.16,.51,rnd)*(.74+.39*nose+.15*cheek);
  skinHeight=detail*(.000073*grains+.000115*runoff)-.000057*pores;
  c*=1.-.13*pores;
  rough=mix(rough,clamp(.64-.39*oil+.084*pores+.087*grains,.27,.78),alive);
  return c;
}
`,scatter=`
  vec3 V = normalize(vViewPosition);
  float glancing = 1.-clamp(dot(V,normal),0.,1.);
  vec3 key = normalize(vec3(-.78,.53,.38)), reflected = reflect(-V,normal);
  float rim = smoothstep(-.32,.94,dot(normal,key))*.55+.45*glancing;
  outgoingLight += thinSkin * (.075+.62*rim*rim) * vec3(.36,.109,.066) * (1.-.75*fresh);
  float spark = smoothstep(.91,.997,dot(reflected,key));
  float wick = smoothstep(.92,.99,dot(reflected,normalize(vec3(.70,.62,.42))));
  outgoingLight += (.14*vec3(.66,.83,.99)*spark+.18*vec3(.96,.67,.41)*wick)
    * oil*oil * (1.-.7*pores);
  outgoingLight *= 1.-.055*pores;
  if (vViewPosition.z<3.7 && vInside<.01) {
    float flesh=(1.-hairK)*(1.-eyeK)*smoothstep(.005,.094,diffuseColor.r);
    float rimKey=smoothstep(.21,.94,dot(normal,normalize(vec3(-.81,.42,-.22))));
    float warmEdge=smoothstep(.08,.85,dot(normal,normalize(vec3(.85,.12,-.41))));
    vec3 light=vec3(.045,.092,.147)*rimKey*(.26+glancing);
    light+=vec3(.10,.034,.012)*warmEdge;
    outgoingLight+=light*flesh*(.54+.75*oil);
    vec3 h=reflected;
    float sky=smoothstep(.64,.97,dot(h,normalize(vec3(-.64,.68,-.31))));
    float lantern=smoothstep(.84,.992,dot(h,normalize(vec3(.48,.86,-.14))));
    vec3 wet=vec3(.19,.25,.29)*sky*sky+vec3(.21,.134,.082)*lantern*lantern;
    float films=oil*oil*(1.-.69*pores);
    outgoingLight+=wet*flesh*films*(.84+.41*glancing);
    float glare=smoothstep(.85,.982,dot(h,normalize(vec3(.28,.83,.61))));
    float fleck=smoothstep(.52,.90,bN(vRP*1330.+2.1));
    outgoingLight+=vec3(.28,.31,.33)*flesh*films*(.13+.87*fleck)*glare;
    vec3 n=normalize(mix(normal,nonPerturbedNormal,.38));
    float turn=dot(n,normalize(vec3(-.78,.59,.17)));
    float side=smoothstep(-.58,.83,turn);
    outgoingLight*=mix(vec3(1.),mix(vec3(.78,.74,.71),vec3(.96,1.02,1.05),side),flesh*.76*(1.-uWater.w));
  }
`;
