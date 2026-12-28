const o=`
float pressure(vec3 p) {
  p.x = abs(p.x);
  float arm = smoothstep(.16,.24,p.x) * (1.-smoothstep(.46,.52,p.x));
  float torso = smoothstep(1.08,1.19,p.y) * (1.-smoothstep(1.37,1.46,p.y));
  float leg = (1.-smoothstep(.82,.99,p.y)) * smoothstep(.19,.28,p.y) * smoothstep(.012,.076,abs(p.y-.538));
  float w = max(arm,max(torso,leg));
  if (p.y > 1.11) {
    float chest = p.z < 0. ? distance(p,vec3(.117,1.340,-.139)) : distance(p,vec3(.035,1.419,.095));
    float cap = min(distance(p,vec3(.313,1.363,-.015)),distance(p,vec3(.414,1.238,-.013)));
    w *= smoothstep(.032,.069,min(chest,cap));
  }
  return w;
}
float ridges(vec3 p) {
  p.x = abs(p.x);
  vec3 q = p*vec3(55.,67.,54.) + vec3(1.,.16,2.3);
  q += .69 * sin(q.zxy * vec3(1.36,.83,.75));
  float a = dot(sin(q),cos(q.zxy));
  return 1.-smoothstep(.00,1.36,abs(a));
}`,r=`
if (uSurge > 0.003) {
  float w = pressure(vRP) * min(1., uSurge*1.8);
  float h = ridges(vRP);
  vec3 px = dFdx(-vViewPosition), py = dFdy(-vViewPosition);
  vec3 a = cross(py,normal), b = cross(normal,px);
  float det = dot(px,a);
  vec3 slope = (a*dFdx(h) + b*dFdy(h)) / max(1.e-12,abs(det));
  normal = normalize(normal - sign(det) * slope * (.0086*w));
  kCv *= 1.-.29*w*(1.-h);
}`;export const swell=`
if (uSurge > 0.003) {
  float w = pressure(position) * min(1., uSurge*1.8);
  transformed += objectNormal * ((.0065 + .011*ridges(position)) * w);
}`;const i=`
if (uBreak > 0.) {
  vec2 p = vDisk;
  float r = length(p), t = uBreak;
  float close = 1.-smoothstep(2.1,5.0,vViewPosition.z);
  float black = smoothstep(0.,.105,t);
  float glass = 1.-smoothstep(.46,.52,r);
  outgoingLight *= 1. - black * mix(.27,.92,glass);
  if (close > .01) {
    float side = sign(vRP.x);
    float wrist = step(.48,abs(vRP.x));
    vec2 d = p*vec2(side,1.)+vec2(.07,-.055) + vec2(.13,-.12)*wrist;
    float furrow = abs(d.y-.37*d.x+.25*abs(d.x+.22)-.29*abs(d.x-.16));
    furrow = min(furrow,abs(d.x+.26*d.y+.58*abs(d.y+.11)-.12));
    if (d.x > .03) furrow = min(furrow,abs(d.y+1.09*d.x-.52*abs(d.x-.24)-.10));
    if (d.x < -.09) furrow = min(furrow,abs(d.y+1.31*d.x+.22));
    float split = (1.-smoothstep(.47,.67,r)) * smoothstep(r-.04,r+.05,17.*t) * close;
    float chip = smoothstep(.004,.019,furrow)*(1.-smoothstep(.020,.041,furrow));
    vec3 hole = vec3(.004,.007,.010) + .08*outgoingLight + .025*step(.24,d.y+.35*d.x);
    outgoingLight = mix(outgoingLight,hole,black*glass*close);
    outgoingLight += split*chip*vec3(.37,.46,.50);
    outgoingLight *= 1.-.92*split*(1.-smoothstep(.006,.018,furrow));
    if (vRP.y > 1.38 || wrist > .5) {
      float k = .05*sin(13.*p.x+3.*side) + .025*sin(6.*min(t,3.)+29.*p.x);
      float wave = -.08-.29*smoothstep(.12,1.4,t) + k;
      float z = p.y-wave;
      float drip = smoothstep(.15,0.,abs(p.x + .18 + .026*sin(p.y*14.)));
      float level = z-.18*drip;
      float border = max(level,r-.52-.38*drip);
      float pool = (1.-smoothstep(.0,.034,border))*smoothstep(.03,.14,t);
      float light = (1.-smoothstep(.003,.047,abs(border+.055))) + .5*chip;
      vec3 oil = vec3(.075,.105,.12) + .34*outgoingLight + vec3(.63,.76,.79)*light;
      outgoingLight = mix(outgoingLight,oil,close*pool*(1.-.46*smoothstep(2.,9.,t)));
    }
  }
}`;export function pressureShader(e,t,s){s?(e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
`+o),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
`+o).replace("#include <lights_physical_fragment>",r+`
#include <lights_physical_fragment>`)):(e.uniforms.uBreak=t.breakAge,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
uniform float uBreak; varying vec2 vDisk;`).replace("vRP = position;","vRP = position; vDisk = uv*2.-1.; transformed -= objectNormal * .0038 * (1.-smoothstep(.02,.5,length(vDisk))) * smoothstep(0.,.09,uBreak);"),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
uniform float uBreak; varying vec2 vDisk;`).replace("#include <opaque_fragment>",i+`
#include <opaque_fragment>`))}
