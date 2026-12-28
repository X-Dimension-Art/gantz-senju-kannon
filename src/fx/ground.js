import*as r from"three";import{POOL as b,WET as y}from"../lights.js?v=e334b93b";export const G={line:0,hot:1,arc:2,circle:3,crack:4,acid:5,stain:6,dust:7,lit:8};const k=`
attribute vec4 aP, aD, aC, aK; varying vec2 vU, vM, vW; varying vec4 vC, vK; varying vec2 vS;
float tread(float z) { return clamp(floor((z-44.)/.375),0.,8.); }
void main(){
  vC = aC; vK = aK; vS = aD.zw*.5;
  bool warn = aK.x < .5 || (aK.x > 1.5 && aK.x < 3.5);
  vec2 e = vS+(warn ? .40 : 0.), dir = aD.xy;
  vec3 p = aP.xyz;
  vec2 local = position.xy*2.*e;
  vec2 spread = abs(dir)*e;
  float dz = spread.x+spread.y;
  if (aP.w>.5 && p.z+dz > 44.375 && p.z-dz < 47.025) {
    float row = floor((position.y+.5)*19.+.5);
    float bend = abs(spread.x-spread.y);
    float first = 1.+2.*tread(p.z-bend), last = 2.+2.*tread(p.z+bend);
    float j = row-step(first+.5,row)-step(last+.5,row);
    float r = 44.+floor((j+1.)*.5)*.375;
    float z = row == first ? p.z-bend : row == last ? p.z+bend :
      row == 0. ? p.z-dz : row == 19. ? p.z+dz : clamp(r,p.z-dz,p.z+dz);
    bool riser = row != first && row != last && j > 0. && j < 17. && r >= p.z-dz && r <= p.z+dz;
    p.y -= .15*(riser ? floor(j*.5) : tread(z));
    float h = z-p.z;
    vec2 a = dir.yx, b = h*vec2(-dir.x,dir.y);
    vec2 mid = -b*sign(a)/max(abs(a),vec2(.00001));
    vec2 halfX = e/max(abs(a),vec2(.00001));
    vec2 lo = mid-halfX, hi = mid+halfX;
    float x = position.x < 0. ? max(lo.x,lo.y) : min(hi.x,hi.y);
    local = a*x+b;
    p.x += x; p.z = z+.024;
  } else {
    p.xz += mat2(dir.y,-dir.x,dir.x,dir.y)*local;
    if (aP.w>.5 && p.z>=47.) p.y -= 1.2;
  }
  vM = local; vU = local/max(vS,vec2(.0001)); vW = p.xz;
  gl_Position = projectionMatrix*viewMatrix*vec4(p,1.);
}
`,z=b+y+`
uniform float uT; uniform sampler2D uN; varying vec2 vU, vM, vW; varying vec4 vC, vK; varying vec2 vS;
float N(vec2 p){ return texture2D(uN, p).r; }
float dn(float a, float b, float x){ return 1.0 - smoothstep(a, b, x); }
vec4 burn(float d, float front, float k, float grey, float detail, float rim){
  float last = smoothstep(.58,1.,k), fade = 1.-smoothstep(1.,1.18,k);
  float wet = smoothstep(.31,.69,.61*grey+.39*detail);
  float inside = smoothstep(-.06,.045,d);
  float w = .018+.028*wet+.53*min(fwidth(d),.09);
  float x = d + (grey-.5)*.09 + (detail-.5)*.042;
  float glint = (.17+.83*wet)*exp(-abs(x)/w)*rim;
  float wash = exp(-abs(x)*6.5)*(.40+.60*wet);
  float rise = exp(-abs(front)*3.2)*inside;
  float rough = N(vW*vec2(.19,.58)+.1);
  float vein = smoothstep(.28,.76,.34*grey+.30*rough+.36*detail);
  float pool = .29 + .71*wet;
  float low = (.013 + .031*k + .048*last)*inside + .095*wash;
  float band = (.061+.097*vein)*rise;
  vec3 bounce = vec3(.94,.028,.006)*(low*(.47+vein)+band);
  vec3 lip = vec3(1.3,.066,.008)*glint*(.62+.76*k);
  float seam = min(abs(fract(vW.x*.764+.09)-.5),abs(fract(vW.y*.748)-.5));
  lip += vec3(.76,.20,.043)*(last*glint*glint + .24*wash*pool);
  vec3 reflection = vec3(.29,.033,.004)*wash*pool*(.64+.55*rough);
  vec3 total = (bounce+lip+reflection)*(.68+.32*smoothstep(.002,.024,seam));
  return vec4(total,inside*(.042+.055*k)) * fade;
}
void main(){
  float kd = vK.x, k = vK.y, q = vK.z, sd = vK.w, a = 0.0, add = 0.0, r = length(vU); vec3 c = vC.rgb; float an = atan(vU.x, vU.y), g1 = N(vW * 0.35), g2 = N(vW.yx * 2.3 + 0.3), wet = 0.72 + 0.62 * smoothstep(0.35, 0.80, g1 * 0.6 + g2 * 0.4);      
  if (kd < .5) {
    float w = abs(vM.x), l = vS.y-abs(vM.y);
    if (q > 1.5) {
      float d = vS.x-w, front = 2.*min(k,1.)*vS.y - (vM.y+vS.y);
      vec4 o = burn(d,front,k,g1,g2,.69);
      float streak = N(vec2(vM.x*1.5,vM.y*.12-k*.65));
      o.rgb += vec3(.29,.025,.003) * smoothstep(.42,.79,streak) * dn(.0,vS.x,w) * smoothstep(-.6,.08,front);
      gl_FragColor = o * smoothstep(-.13,.50,l) * vC.a;
    } else {
      float end = smoothstep(0.,.5,l);
      float width = mix(.165,.040,k*k)+.4*min(.085,fwidth(w));
      float core = exp(-w/width)*(.48+g1*.55+.28*g2);
      float bleed = exp(-w*6.5) * (.22+.78*g1);
      vec3 light = vec3(.92,.036,.007) * (.64*core+.17*bleed);
      light += vec3(1.,.23,.06)*core*smoothstep(.72,1.,k);
      gl_FragColor = vec4(light,.10*core)*end*vC.a;
    }
    return;
  }
  else if (kd < 1.5) { float n = N(vec2(vM.y * 0.3, sd)), w = abs(vU.x + (n - 0.5) * 0.30), e = 1.0 - k, h = e * e * e * e * e * (0.75 + 0.5 * n), ends = dn(0.94, 1.0, abs(vU.y)); vec3 t = mix(vec3(0.0), vec3(1.5, 0.09, 0.01), smoothstep(0.02, 0.30, h)); t = mix(t, vec3(3.2, 1.05, 0.18), smoothstep(0.25, 0.62, h)); t = mix(t, vec3(5.0, 4.0, 2.6), smoothstep(0.62, 1.0, h));      
    gl_FragColor = vec4(t * (dn(0.10, 0.26, w) + exp(-w * 4.5) * 0.22 * h * dn(0.7, 1.0, w)), dn(0.16, 0.34, w) * 0.9 * dn(0.75, 1.0, k)) * ends * vC.a; return; }
  else if (kd < 3.5) {
    bool arc = kd < 2.5;
    float m = length(vM), d = vS.x - m;
    float side = arc && q < 3.1 ? (q-abs(an))*m : 10.;
    if (min(d,side) < -.37) discard;
    vec4 o = burn(min(d,side), min(k,1.)*vS.x-m,k,g1,g2,mix(.17,1.,smoothstep(-.12,.17,side-d)));
    gl_FragColor = o*vC.a * (arc ? smoothstep(.22,.85,m) : 1.);
    return;
  }
  else if (kd < 4.5) {
    float load = min(1.,k*140.);
    float rays = 4. + floor(sd*4.);
    vec2 fracture = vU*vec2(1.0,.78+.4*sd);
    float len = length(fracture);
    if(len > load+.04) discard;
    float turn = fract(atan(fracture.x,fracture.y)*.15915494+sd)*rays;
    float id = floor(turn);
    float h = mHash(vec2(id,sd*321.)), j = mHash(vec2(id,sd*179.));
    float grain = N(vW*2.32+sd);
    float rough = .138*(g1-.5) + .047*(g2-.5) + .021*(grain-.5);
    float bend = (max(0.,len-.153)-max(0.,len-.282))*(h-.5);
    float x = (fract(turn)-.21-.58*h)*(6.283/rays)*len + rough*(.31+.92*len) + bend;
    float split = len-.095-.23*j;
    float fork = x+split*(h>.5 ? .49 : -.42)+rough*.28;
    float dist = min(abs(x),abs(fork)+max(-split,0.)+max(split-.082-.22*h,0.));
    float wide = mix(.004,.015,h)*(1.-smoothstep(.08,.7,len))+.0017;
    float px=clamp(fwidth(dist),.001,.017);
    float line=dn(0.,wide+px,dist);
    float lip=dn(0.,.51*wide+px,abs(x-1.37*wide))*(.21+.71*grain);
    float fade=dn(.18+.245*j,.38+.55*j,len)*dn(.52,1.,k);
    float debris=dn(.035,.235,len+rough*.86);
    float basin = line*.72+debris*(.18+.54*grain);
    a=min(1.,basin+.83*lip)*fade;
    c=mix(vec3(.004,.005,.009),vec3(.24,.275,.281),lip*(1.-line));
    c+=vec3(.082,.09,.096)*debris*grain*grain;
  }
  else if (kd < 5.5) { float n = N(vU * 0.22 + sd), n2 = N(vU * 0.5 + vec2(uT * 0.05, -uT * 0.07) + sd), R = r + (n - 0.5) * 0.55; float in_ = dn(q - 0.05, q, R), rim = dn(0.0, 0.055, abs(R - q + 0.02)), sh = smoothstep(0.13, 0.24, n2 - N(vU * 0.5 + vec2(uT * 0.05 - 0.03, -uT * 0.07 + 0.05) + sd)), b = smoothstep(0.62, 0.72, n2) * step(n2, 0.8), f = dn(0.85, 1.0, k); c = mix(vec3(0.006, 0.055, 0.006), vec3(0.05, 0.42, 0.03), n2 * n2) + vec3(0.12, 0.75, 0.03) * rim * (0.4 + n) + b * vec3(0.06, 0.30, 0.03) + sh * vec3(0.25, 0.75, 0.2); float halo = exp(-max(0.0, R - q) * 9.0) * 0.3 * (1.0 - in_); a = min(1.0, in_ * 0.94 + rim * 0.4 + halo) * f * dn(0.85, 1.0, r); add = mix(0.6, 0.05, in_); }
  else if (kd < 6.5) { float y = vU.y, n = N(vec2(vU.x * 0.70, y * 0.34) + sd) * 0.7 + N(vec2(vU.x * 1.5, y * 0.85) + sd * 2.0) * 0.3, m = N(vU * vec2(1.3, 0.62) + sd * 3.0), g = min(1.0, k * 45.0), thin = smoothstep(0.02, 0.9, k), y0 = y + 0.42, R = length(vec2(vU.x * (1.25 + 0.5 * max(y0, 0.0)), y0 * (y0 > 0.0 ? 0.62 : 1.7)));      
    float f = max(0.62 * g - R + (n - 0.5) * 1.7 * smoothstep(-0.2, 0.4, y0) + (m - 0.5) * 1.3 - 0.10 * thin, (N(vU * vec2(2.4, 1.9) + sd * 7.0) - 0.72 - 0.16 * R) * 1.6 * g), px = fwidth(f) + 0.01, in_ = smoothstep(0.0, px * 1.5, f), rim = in_ * dn(px, 0.03 + px * 1.6, f), lit = smoothstep(0.54, 0.74, N(vU.yx * 0.8 + sd * 5.0));
    a = in_ * mix(0.95, 0.74, smoothstep(0.03, 0.40, f)) * mix(1.0, 0.42, thin) * (1.0 - 0.5 * thin * puddleAt(vW)) * dn(0.8, 1.0, k) * dn(0.90, 1.0, abs(vU.x)) * dn(0.90, 1.0, abs(y)); c = c * (0.75 + 0.6 * m) + (c * 2.0 + vec3(0.050, 0.050, 0.055)) * max(rim * lit, 0.45 * in_ * pow(clamp((m - N((vU + vec2(0.10, 0.05)) * vec2(1.3, 0.62) + sd * 3.0)) * 3.5 - 0.1, 0.0, 1.0), 2.0)) * (1.0 - 0.7 * thin); }
  else if (kd < 7.5) { float n = N(vU * 0.55 + sd), d = r - 0.84 + (n - 0.5) * 0.16, e = 1.0 - k; a = (dn(0.0, 0.035, abs(d)) + smoothstep(-0.30, 0.0, d) * dn(0.0, 0.03, d) * 0.28) * e * e * smoothstep(0.42, 0.72, n * 0.6 + g2 * 0.4) * 1.1 * dn(0.97, 1.0, r); { float dk = smoothstep(-0.30, -0.03, d) * dn(-0.02, 0.08, d) * e * dn(0.95, 1.0, r) * 0.55 * min(1.0, vC.a * 1.5); a = min(a * vC.a, 1.0); gl_FragColor = vec4(c * a, clamp(dk + a * (1.0 - q), 0.0, 1.0)); return; } }      
  else { float f = q > 0.5 ? 1.0 - abs(vU.x) : 1.0 - r; f = max(f, 0.0); f *= f * (q > 0.5 ? dn(0.75, 1.0, abs(vU.y)) : 1.0); gl_FragColor = vec4(c * f * (0.06 + 1.5 * puddleAt(vW) * smoothstep(0.62, 0.86, wetN(vW) + 0.22 * N(vW * vec2(0.8, 2.6) + uT * 0.05)) + 0.30 * dampAt(vW) * g2) * (1.0 - k) * vC.a, 0.0); return; }      
  a = min(a, 1.0) * vC.a; if (a < 0.004) discard; gl_FragColor = vec4(c, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  gl_FragColor = vec4(gl_FragColor.rgb * a, a * (1.0 - add));
}`;export class Ground{constructor(i,c,d){this.max=c;const o=new r.InstancedBufferGeometry,n=new r.PlaneGeometry(1,1,1,19);o.index=n.index,o.setAttribute("position",n.attributes.position),this.g=o,this.at={};for(const f of["aP","aD","aC","aK"]){const l=new r.InstancedBufferAttribute(new Float32Array(c*4),4);l.setUsage(r.DynamicDrawUsage),o.setAttribute(f,l),this.at[f]=l}this.list=Object.values(this.at),this.mat=new r.ShaderMaterial({vertexShader:k,fragmentShader:z,uniforms:{uT:{value:0},uN:{value:d}},transparent:!0,depthWrite:!1,side:r.DoubleSide,forceSinglePass:!0,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-8,blending:r.CustomBlending,blendSrc:r.OneFactor,blendDst:r.OneMinusSrcAlphaFactor}),this.mesh=new r.Mesh(o,this.mat),this.mesh.frustumCulled=!1,this.mesh.renderOrder=10,i.add(this.mesh),this.pool=Array.from({length:c},()=>({on:!1})),this.n=0}add(i,c,d,o,n,f,l,h,v,{a:t=1,q:s=1,y:p=.03,flat:a=!0,grow:u=1,q1:x=s}={}){let e=null,m=null;for(const g of this.pool){if(!g.on){e=g;break}(!m||g.t-g.age<m.t-m.age)&&(m=g)}e=e||m;const w=Math.hypot(o,n)||1;return e.on=!0,e.kind=i,e.x=c,e.z=d,e.dx=o/w,e.dz=n/w,e.w=f,e.l=l,e.t=h,e.age=0,e.r=v[0],e.g=v[1],e.b=v[2],e.a=t,e.q=s,e.q1=x,e.y=p,e.flat=a,e.grow=u,e.seed=Math.random(),e.lane=!1,e.follow=null,e.warn=i===G.arc||i===G.circle||i===G.line,e.key=++this.n,e}update(i,c=!1){this.mat.uniforms.uT.value+=i;let d=0;const o=this.at.aP.array,n=this.at.aD.array,f=this.at.aC.array,l=this.at.aK.array;let h=1/0,v;for(const t of this.pool)t.on&&t.warn&&t.age<t.t&&t.t-t.age<h&&(h=t.t-t.age,v=t.kind);for(const t of this.pool){if(!t.on)continue;t.age+=i;let s=t.age/t.t;if(s>=1){const e=t.kind===0||t.kind===2||t.kind===3;if(s=e?1+(t.age-t.t)/.13*.18:9,s>=1.18){t.on=!1;continue}e&&s===1&&(s=1.001)}if(c&&(t.kind===G.dust||t.warn&&s>=1))continue;let p=t.a;if(t.warn){if(t.follow&&s<1){const e=t.follow();t.dx=Math.sin(e.mid),t.dz=Math.cos(e.mid),t.x=e.x+(t.lane?t.dx*t.l*.5:0),t.z=e.z+(t.lane?t.dz*t.l*.5:0)}t.kind!==v&&h<1/0?p*=.27:t.t-t.age>h+.09&&(p*=.5),s>1&&(p*=.43)}const a=d++*4,u=1-Math.max(0,1-s)**3,x=1+(t.grow-1)*u;o[a]=t.x,o[a+1]=t.y,o[a+2]=t.z,o[a+3]=t.flat?1:0,n[a]=t.dx,n[a+1]=t.dz,n[a+2]=t.w*x,n[a+3]=t.l*x,f[a]=t.r,f[a+1]=t.g,f[a+2]=t.b,f[a+3]=p,l[a]=t.kind,l[a+1]=s,l[a+2]=t.q+(t.q1-t.q)*Math.min(1,t.age/.7),l[a+3]=t.seed}if(this.g.instanceCount=d,this.mesh.visible=d>0,d)for(const t of this.list)t.clearUpdateRanges(),t.addUpdateRange(0,d*4),t.needsUpdate=!0}kill(){for(const i of this.pool)i.on=!1}}
