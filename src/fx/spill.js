import*as r from"three";import{LAMPS as i}from"../lights.js?v=bb669d36";const l=`
varying vec3 vWorld;
varying vec2 vQ;
void main() {
  vWorld = (modelMatrix*vec4(position,1.)).xyz;
  vQ = uv;
  gl_Position = projectionMatrix*viewMatrix*vec4(vWorld,1.);
}`,s=`
uniform sampler2D uNoise;
uniform vec4 uPool[4];
uniform float uTime, uRain;
uniform vec4 uLamp[4];
varying vec3 vWorld;
varying vec2 vQ;
float n(vec2 p) { return texture2D(uNoise,p).r; }
float ring(vec2 p, float t) {
  vec2 id = floor(p);
  float seed = fract(dot(fract(id*vec2(.107,.141)),vec2(3.17,7.33)));
  float k = fract(t+seed);
  vec2 center = .27+.46*fract(vec2(7.31,4.93)*seed+floor(t+seed)*vec2(.381,.619));
  float r = length(fract(p)-center)-.23*k;
  float w = .013+.7*fwidth(r);
  return (1.-smoothstep(.0,w,abs(r))) * (1.-k)*(1.-k) * smoothstep(.09,.32,seed);
}
void main() {
  vec2 p = vWorld.xz;
  bool run = vQ.y < 0.;
  float rain = uRain;
  float t = uTime;
  vec2 slab = abs(p.x)<1.5 ? vec2(1.50,11./7.) : vec2(1.3125,1.375);
  vec2 seam = abs(fract((p-vec2(sign(p.x)*1.5,33.))/slab+.5)-.5)*slab;
  float crack = 1.-smoothstep(.005,.024,min(seam.x,seam.y));
  float a = n(p*.65), b = n(p.yx*vec2(1.4,.72)+.37), grain = n(p*4.7);
  float ripple = n(p*vec2(.57,1.41)-vec2(.012,.039)*t);
  float d;
  if (run) {
    d = .105*(.76-abs(vQ.x*2.-1.)+.36*(a-.5)+.31*(ripple-.5));
  } else {
    d = -50.;
    for (int i=0; i<4; ++i) {
      vec4 pool = uPool[i];
      vec2 v = p-pool.xy;
      float q = pool.z-length(v*vec2(.91,1.));
      float h = max(.13-abs(d-q),0.);
      d = max(d,q)+h*h*1.92;
    }
    d += (a-.5)*.21+(b-.5)*.105+(grain-.5)*.041 + crack*(.055+.038*rain);
    d += rain*(ripple-.5)*.107;
    d = min(44.-p.y,d);
  }
  float px = clamp(fwidth(d),.001,.025);
  float lip = 1.-smoothstep(.0,.011+px,abs(d-.012));
  float depth = run ? .55 : smoothstep(.009,.39,d+.11*(b-.5));
  float body = smoothstep(-px,px,d);
  float tint = (1.-depth)*rain*smoothstep(.12,.87,ripple);
  float thin = smoothstep(-.18,.02,d)*tint*.57;
  float splash = run ? 0. : rain*(ring(p*3.4,t*1.6) + .61*ring(p.yx*5.7-.14,t*2.1));
  vec3 V = normalize(cameraPosition-vWorld);
  float grazing = pow(1.-max(.0,V.y),3.);
  float sheen = smoothstep(.45,.88,.55*b+.45*ripple);
  float wave = n(p*vec2(2.6,4.7)+vec2(0.,-t*.31)+.1*ripple);
  vec3 red = mix(vec3(.091,.0028,.0036),vec3(.023,.0007,.0016),depth);
  red *= .60+.89*a+.27*rain*ripple;
  red *= 1.-.32*crack;
  red += vec3(.056,.006,.004)*tint;
  float h = .0007*wave + .0006*b + .0017*min(d/.016,1.) + .0023*splash;
  vec2 X = dFdx(p), Y = dFdy(p);
  float det = X.x*Y.y-X.y*Y.x;
  vec2 slope = (dFdx(h)*Y.yx - dFdy(h)*X.yx)*vec2(1.,-1.);
  slope *= sign(det)/max(abs(det),1e-9);
  vec3 N = normalize(vec3(-slope.x,1.,-slope.y));
  vec3 R = reflect(-V,N);
  if (max(body,thin) < .003) discard;
  float fresnel = pow(1.-max(0.,dot(V,N)),4.);
  float sky = (.002+.011*sheen+.019*rain*sheen*wave)*(.48+2.9*grazing);
  sky += fresnel*(.011+.036*smoothstep(.095,.28,R.y))*(.47+grain);
  float lamp = 0.;
  for(int i=0; i<4; i++) {
    vec3 l = normalize(uLamp[i].xyz-vWorld);
    float q = max(.0,dot(R,l));
    lamp += uLamp[i].w * (.9*pow(q,440.)+.106*pow(q,52.));
  }
  sky += (.122*lip*(.11+sheen)+splash*.37) * (.36+.92*grain);
  sky += .12*rain*sheen*smoothstep(.72,.92,wave);
  if (run) sky += .028*smoothstep(.46,.79,ripple)*smoothstep(.35,.71,wave);
  vec3 color = red + vec3(.53,.76,1.)*sky + vec3(1.,.64,.31)*lamp*(.15+1.14*fresnel);
  color += vec3(.18,.24,.30)*smoothstep(.73,.91,wave)*lip;
  if (run) color += vec3(.035,.039,.043)*smoothstep(.12,.86,ripple) * (.5+.5*cos(vWorld.y*41.89));
  gl_FragColor = vec4(color, max(thin,body*(.97-.33*tint)));
}`;export function spillMaterial(o,t){const e=o.P?.mat.uniforms;return new r.ShaderMaterial({uniforms:{uNoise:e?.uN||{value:null},uTime:e?.uT||{value:0},uPool:{value:t.map(a=>a.source)},uLamp:i,uRain:{value:0}},vertexShader:l,fragmentShader:s,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2})}
