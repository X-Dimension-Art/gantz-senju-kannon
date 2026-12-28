export const trails=`
uniform vec3 uGravity;
vec3 liquid;
float fresh, tears, fibres, grit;
void film(float dx, float along, float lengthMm, float width, float speed, float age, float seed, float size) {
  if (abs(dx)>width*5. || along< -2. || along>lengthMm+4.) return;
  float tip=min(lengthMm,max(0.,age)*speed);
  float drop=1.-smoothstep(.17,3.7,abs(tip-along));
  float thinned=smoothstep(.22,1.,along/lengthMm);
  float pressure=(.96+.16*sin(.24*along+seed)+.33*fibres)*(1.-.26*thinned);
  float radius=width*(pressure+.31*drop);
  float a=smoothstep(-2.,1.,along)*smoothstep(-2.5,.3,tip-along+.56+grit)*size;
  float r=(dx+.6*fibres+.35*grit)/max(.16,radius);
  float core=smoothstep(1.32,.14,abs(r))*(.92+.22*grit+.29*fibres);
  float stain=smoothstep(3.6,.04,abs(r+.86*grit+.24*fibres));
  float bead=smoothstep(.56,.04,abs(r+.31))*drop;
  liquid=max(liquid,vec3(stain,core,.31*bead)*a);
}
vec3 streams(vec3 c, vec3 p, float eyeK, inout float rough) {
  liquid = vec3(0.);
  fresh = tears = 0.;
  float x = p.x, ax = abs(x), y = p.y;
  if (p.z < 31. || y > 1697. || y < 1532. || ax > 69. || eyeK > .85) return c;
  float age = uFlow.y, rain = uWater.x;
  float n = bN(p*.33) - .5, grain = bN(p*1.5) - .5;
  fibres=n; grit=grain;
  float damage = smoothstep(0.,.36,uFlow.x);
  if (damage > .001) {
    float jitter = .72*n + .18*grain;
    float a = 1608.9-y;
    float path = 9.1 + .06*a + 1.53*sin(a*.13) + 1.24*smoothstep(7.,18.,a)*sign(x);
    film(ax - path + jitter, a, x < 0. ? 28. : 14.3, x < 0. ? 2.27 : 1.11, 69., age, 5., x < 0. ? 1. : .54);
    float b = 1584.-y;
    film(x + 12.1 + .23*b - .009*b*b + 1.38*sin(b*.22) + jitter, b, 42., 2.32, 56., age-.07, 1., 1.);
    film(x + 20.3 - .16*b - .67*sin(b*.22) + jitter, b, 16.2, 1.63, 27., age-.12, 2., .62);
    film(x - 18.4 + .20*b - .9*sin(.21*b) + jitter, b, 23., 1.6, 31., age-.12, 4., .64);
    float lip = smoothstep(25.,13.,ax) * smoothstep(6.2,1.,abs(b-2.+jitter));
    liquid.xy = max(liquid.xy, lip*vec2(.83,.18+.34*abs(sin(x*.19))) * smoothstep(.02,.24,age));
    float cut = 1669. - y, cheek = 1638. - y;
    float hurt = smoothstep(.3,1.,uFlow.x);
    if (x > 0.) {
      float gash = length(vec2((x-46.)*.22,(cut+(x-46.)*.26)*.82)) + .55*jitter;
      liquid.xy = max(liquid.xy,vec2(1.-smoothstep(.8,3.,gash),1.-smoothstep(.46,1.35,gash)));
      film(x-47.4-6.8*smoothstep(0.,15.,cut)+.079*cut+.0036*cut*cut + sin(.19*cut) + jitter,cut,29.+27.*hurt,1.77,24.,age,1.,.78);
      film(x-56.4+.13*cheek+1.4*sin(cheek*.15)+jitter,cheek,37.,.92,17.,age-.79,3.,hurt);
    } else {
      float patchX=x+47.;
      vec2 p0=vec2(patchX,cheek-.26*patchX+.016*patchX*patchX);
      float graze=length(p0/vec2(11.,4.3))+.27*n+.21*grain;
      float blur=(1.-smoothstep(.13,1.7,graze))*hurt;
      float fleck=smoothstep(.026,.38,.67*n+.64*grain);
      float scrape=smoothstep(1.14,.1,graze)*(.37+.87*fleck)*hurt;
      c*=1.-blur*vec3(.16,.38,.29);
      liquid.xy=max(liquid.xy,vec2(scrape,.66*scrape*fleck));
      film(x+45.-.094*cheek+.74*sin(.31*cheek)+jitter,cheek,12.4,.98,21.,age-.02,4.,hurt*.47);
    }
    if (ax>11. && ax<64. && y>1540. && y<1627.) {
      vec2 offset=vec2(ax-19.,y-1581.);
      float line=offset.y-.61*offset.x;
      float reach=smoothstep(1.05,.06,length(vec2(offset.x/39.,line/12.))+n*.22);
      float points=bN(vec3(.51*ax,.94*line,3.7*sign(x)));
      float spots=smoothstep(.61,.86,points+.29*grain);
      float spray=smoothstep(.46,.91,points+.25*n+.21*grain);
      float ink=reach*(.15+.23*spray+.54*spots)*smoothstep(0.,.29,age);
      liquid.xy=max(liquid.xy,vec2(ink,.53*spots*reach));
    }
    if (uWater.w > .01) {
      vec2 g = normalize(uGravity.xy + vec2(.0001,0.));
      vec2 across = vec2(-g.y,g.x);
      vec2 fromNose = p.xy - vec2(-8.9,1608.);
      vec2 fromLip = p.xy - vec2(-12.1,1581.8);
      float s1 = dot(g,fromNose), s2 = dot(g,fromLip);
      float runoff = smoothstep(.12,.65,rain);
      film(dot(across,fromNose) + 1.75*sin(s1*.22)+jitter,s1,53.,1.25,49.,runoff,3.,.85);
      film(dot(across,fromLip)-1.94*sin(s2*.18)+jitter,s2,36.,1.13,43.,runoff,4.,.68);
    }
    liquid = clamp(liquid,vec3(0.),vec3(1.));
    liquid *= damage * smoothstep(0.,.12,age) * smoothstep(39.,57.,p.z) * (1.-eyeK);
    float wet = 1.-smoothstep(.2,10.,uFlow.z);
    float wash=clamp(1.-rain*(.91+.33*n),.09,1.);
    float density=wash*liquid.x;
    float core=wash*liquid.y;
    vec3 through=mix(vec3(.29,.065,.081),vec3(.43,.038,.043),wet);
    c*=mix(vec3(1.),vec3(.82,.29,.25),density);
    c*=mix(vec3(1.),through,core);
    c+=vec3(.022,.001,.002)*core;
    fresh=core*(.63+.37*wet);
    liquid.z*=wash*(.19+.63*wet+.18*rain);
    rough = mix(rough,.17,clamp(fresh,0.,1.));
  }
  if (uFlow.w > .001) {
    float right=step(0.,x), d=1656.25+1.5*(1.-min(1.,uEye.z)*(1.-right*uEye.w))-y;
    float x0 = 28.3 + 8.6*right + 4.2*smoothstep(2.,24.,d)
      - (.0010+.00055*right)*d*d + 1.47*sin(d*.113+right*2.);
    x0 += right*(2.83*smoothstep(8.,19.,d)-3.73*smoothstep(24.,46.,d));
    float trail = ax-x0 + .62*n + .07*grain;
    float lengthMm = (86.-19.*right)*uFlow.w;
    float thin = smoothstep(1.7,-.7,d-lengthMm)*smoothstep(-.13,1.1,d);
    float bias = mix(.15+.85*right,1.,smoothstep(0.,.6,uEye.w));
    float running = bias*thin*smoothstep(0.,.14,uFlow.w)*smoothstep(42.,64.,p.z)*(1.-.89*rain);
    float width=2.24+.56*sin(.20*d)+.71*n+1.02*smoothstep(11.,26.,d);
    float sheet=(1.-smoothstep(.18,width+.57,abs(trail)))*(.85+.31*n);
    float pool = 1.-smoothstep(.09,1.,length(vec2((trail+.4)/3.1,(d-1.)/1.35)));
    float moving = min(lengthMm,mod(uWater.y*41.+right*33.,100.));
    float dropY=d-moving;
    float bead=smoothstep(2.31,.16,length(vec2(trail*.99,dropY*.52)));
    float second=d-(25.+13.*right+6.5*sin(uWater.y*1.03+right*1.5));
    float gather=smoothstep(1.96,.12,length(vec2(trail+.31,second*.64)));
    bead=max(bead,gather*.79);
    float glint = 1.-smoothstep(.11,.68,length(vec2(trail+.56,(d-moving-.54)*.84)));
    glint=max(glint,.58*smoothstep(.71,.09,length(vec2(trail+.8,.91*(second-.53)))));
    float fleck = smoothstep(.06,.42,bN(p*.61)-.35) * smoothstep(.8,.04,abs(trail+.77));
    tears = running*max(max(sheet,pool),bead);
    vec3 clean=c*vec3(.69,.78,.86)*(1.-.22*bead);
    clean+=vec3(.006,.008,.012)*(.41+.59*bead);
    c = mix(c,clean,tears);
    c = mix(c,vec3(.188,.030,.021),fresh*tears*.50);
    float breakUp = smoothstep(.25,.67,bN(p*vec3(.46,.15,.33)+3.));
    tears *= .57+.43*max(max(pool,bead),breakUp);
    liquid.z=max(liquid.z,running*(.57*glint+.068*bead+.037*fleck+.096*pool));
    rough = mix(rough,.255,tears);
  }
  return c;
}
`;
