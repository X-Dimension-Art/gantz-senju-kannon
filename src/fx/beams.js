import*as e from"three";const r=`attribute vec3 aA, aB; attribute vec2 aW; varying vec2 vU; varying float vK; varying float vL;
void main(){ vec3 d = aB - aA; vL = length(d); vK = aW.y; vU = vec2(position.x * 2.0, position.y + 0.5); vec3 p = aA + d * vU.y, s = normalize(cross(d, cameraPosition - p) + 1e-5); gl_Position = projectionMatrix * viewMatrix * vec4(p + s * position.x * aW.x, 1.0); }`,l=`uniform float uT; varying vec2 vU; varying float vK; varying float vL;
void main(){ if (vK < 0.0) { float w0 = abs(vU.x), t = 1.0 - smoothstep(0.03, 0.07, w0), g0 = exp(-w0 * 9.0) * (1.0 - smoothstep(0.7, 1.0, w0)), p0 = 0.35 + 0.65 * pow(0.5 + 0.5 * sin(vU.y * vL * 1.1 - uT * 26.0), 3.0), k0 = -vK * 1.8 * pow(max(0.0, 1.0 - vU.y), 2.4); vec3 c0 = vec3(0.95, 0.80, 0.74); float a0 = min(1.0, (t * 0.55 + g0 * 0.06) * p0 * k0); if (a0 < 0.004) discard; gl_FragColor = vec4(c0, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  gl_FragColor = vec4(gl_FragColor.rgb * a0, a0 * 0.25); return; }
  float run=vU.y*vL, left=max(0.,vL-run);
  float fringe=1.-smoothstep(.0,.52,left);
  float pinch=.42+.58*smoothstep(.0,.68,left);
  float w=abs(vU.x)/pinch;
  float px = max(.004,min(.23,fwidth(vU.x)));
  float pulse = .5+.5*sin(run*5.6-uT*63.);
  float glint = pow(pulse,6.) * (.4+.6*sin(run*2.9-uT*35.));
  float core = 1.-smoothstep(.034,.070+px*.68,w);
  float heat = exp(-w*12.)*(1.-smoothstep(.55,.94,w));
  float halo = exp(-w*4.5)*(1.-smoothstep(.53,1.,w));
  float end=smoothstep(.0,.045,run)*smoothstep(.0,.31,left)
           *(1.-.45*fringe*w);
  float side=abs(w-.23-.036*sin(run*4.-uT*7.));
  float line=exp(-48.*side)*smoothstep(.0,.86,sin(run*2.72-uT*28.));
  float focus = 1.-.91*smoothstep(8.,39.,run);
  vec3 c = vec3(4.3,4.05,3.65)*core + vec3(2.1,1.37,.68)*heat +
           vec3(.64,.29,.078)*halo*(.77+.51*glint) + vec3(.77,.33,.088)*line;
  float a = min(1.,core+heat*.59+halo*.36+.30*line)*vK*end*focus*(.92+.12*pulse);
  if (a<.003) discard;
  gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  gl_FragColor = vec4(gl_FragColor.rgb * a, a * 0.7); }`;export class Beams{constructor(n,t=24){this.max=t;const a=this.g=new e.InstancedBufferGeometry,o=new e.PlaneGeometry(1,1,1,6);a.index=o.index,a.setAttribute("position",o.attributes.position),this.a=new e.InstancedBufferAttribute(new Float32Array(t*3),3),this.b=new e.InstancedBufferAttribute(new Float32Array(t*3),3),this.w=new e.InstancedBufferAttribute(new Float32Array(t*2),2),a.setAttribute("aA",this.a),a.setAttribute("aB",this.b),a.setAttribute("aW",this.w),this.mat=new e.ShaderMaterial({vertexShader:r,fragmentShader:l,uniforms:{uT:{value:0}},transparent:!0,depthWrite:!1,side:e.DoubleSide,forceSinglePass:!0,blending:e.CustomBlending,blendSrc:e.OneFactor,blendDst:e.OneMinusSrcAlphaFactor}),this.mesh=new e.Mesh(a,this.mat),this.mesh.frustumCulled=!1,this.mesh.renderOrder=22,n.add(this.mesh),this.n=0}begin(n){this.n=0,this.mat.uniforms.uT.value+=n}put(n,t,a,o){if(this.n>=this.max)return;const s=this.n++;this.a.setXYZ(s,n.x,n.y,n.z),this.b.setXYZ(s,t.x,t.y,t.z),this.w.setXY(s,a,o)}end(){this.g.instanceCount=this.n,this.mesh.visible=this.n>0,this.n&&(this.a.needsUpdate=this.b.needsUpdate=this.w.needsUpdate=!0)}}export class Edge{constructor(n,t){const a=new e.PlaneGeometry(1,1,160,3);this.u={uT:{value:0},uN:{value:t},uR:{value:new e.Vector3(0,1.5,11)},uK:{value:new e.Vector3}},this.mat=new e.ShaderMaterial({uniforms:this.u,transparent:!0,depthWrite:!1,side:e.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6,blending:e.CustomBlending,blendSrc:e.OneFactor,blendDst:e.OneMinusSrcAlphaFactor,vertexShader:"uniform vec3 uR; varying vec2 vU; varying vec2 vP; void main(){ float a = (position.x + 0.5) * 6.28318; vU = vec2(a, position.y * 2.0); float r = uR.z + position.y * 2.1; vec3 p = vec3(uR.x + sin(a) * r, 0.03, uR.y + cos(a) * r); vP = p.xz; p.y += -1.2 * clamp((p.z - 44.0) / 3.0, 0.0, 1.0) + (p.z > 44.0 && p.z < 47.2 ? 0.17 : 0.0); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0); }",fragmentShader:`uniform float uT; uniform sampler2D uN; uniform vec3 uK; varying vec2 vU, vP; void main(){ float n = texture2D(uN, vP * 0.11 + uT * 0.02).r, w = abs(vU.y + (n - 0.5) * 0.3), near = uK.z * (1.0 - smoothstep(0.0, 5.5, distance(vP, uK.xy))); float core = 1.0 - smoothstep(0.05, 0.2, w), a = (core * 0.40 + exp(-w * 3.0) * 0.42 * (1.0 - smoothstep(0.7, 1.0, abs(vU.y)))) * (0.7 + 0.3 * sin(vU.x * 6.0 - uT * 1.4) * n + near * 0.9); a = min(a, 1.0); gl_FragColor = vec4(mix(vec3(0.07, 0.26, 0.50) + core * vec3(0.12, 0.26, 0.34), vec3(1.0, 0.02, 0.015) + core * vec3(0.4, 0.03, 0.02), min(1.0, near * 1.3)), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  gl_FragColor = vec4(gl_FragColor.rgb * a, a * 0.72); }`}),this.mesh=new e.Mesh(a,this.mat),this.mesh.frustumCulled=!1,this.mesh.renderOrder=9,n.add(this.mesh)}}
