import*as n from"three";const d=18,V=`
varying vec2 v;
void main() {
  v = uv;
  gl_Position = projectionMatrix*viewMatrix*vec4(position,1.);
}`,A=`
uniform sampler2D uNoise;
uniform vec3 uLight;
varying vec2 v;
void main(){
  float u = clamp(v.x,0.,1.), age = clamp(v.y,0.,1.);
  float w = min(.022, .008+.42*fwidth(u));
  float d = abs(u-.972);
  float taper = (1.-age)*(1.-age)*smoothstep(.0,.17,age);
  float n = texture2D(uNoise,vec2(.7,age*.48)).r;
  float edge = 1.-smoothstep(.0,w,d);
  float halo = .045*exp(-d*44.);
  gl_FragColor = vec4(uLight*(edge+halo)*taper*(.42+.58*n),0.);
}`;export class Sweep{constructor(a,i){const s=new n.BufferGeometry,e=(t,c)=>{const r=new n.BufferAttribute(new Float32Array(d*2*c),c);return r.setUsage(n.DynamicDrawUsage),s.setAttribute(t,r),r};this.pos=e("position",3),this.uv=e("uv",2);const h=[];for(let t=0;t<2*d-2;t+=2)h.push(t,t+1,t+2,t+1,t+3,t+2);s.setIndex(h),this.light=new n.Color,this.sample=new n.Vector3;const l=new n.ShaderMaterial({vertexShader:V,fragmentShader:A,uniforms:{uNoise:{value:i},uLight:{value:this.light}},transparent:!0,depthWrite:!1,side:n.DoubleSide,forceSinglePass:!0,blending:n.CustomBlending,blendSrc:n.OneFactor,blendDst:n.OneMinusSrcAlphaFactor});this.mesh=new n.Mesh(s,l),this.mesh.frustumCulled=!1,this.mesh.renderOrder=21,a.add(this.mesh),this.path=Array.from({length:d},()=>({a:new n.Vector3,b:new n.Vector3,t:0})),this.reset()}reset(){this.mesh.visible=!1,this.swing=this.until=this.age=this.n=0}begin(a,i){this.reset(),this.who=a,this.until=i,this.span=a==="tail"?.071:a==="hand"?.096:.087,a==="tail"?this.light.setRGB(.26,.37,.15):this.light.setRGB(1.62,1.3,.89)}track(a,i){if(this.who==="tail"){const s=a.trueform;if(!s.tailTip||s.anim!=="tail")return!1;s.rig.worldPos("tail7",i.a),i.b.copy(s.tailTip).applyMatrix4(s.rig.b.tail10.matrixWorld)}else{const s=this.who==="hand",e=s?a.kato.swordR:a.kannon.itemOf("sword_"+this.who);if(!e?.visible)return!1;e.updateWorldMatrix(!0,!1),s?(i.a.copy(e.userData.base),i.b.copy(e.userData.muzzle)):(i.a.set(0,.135,0),i.b.set(0,1.018,0)),i.a.applyMatrix4(e.matrixWorld),i.b.applyMatrix4(e.matrixWorld)}return!0}update(a,i){if(!this.until||i<=0)return;this.swing+=i,this.age+=Math.min(a.realDt||i,.1);const s=this.age,e=this.path;if(a.S.mode!=="fight")return this.reset();if(this.swing<=this.until&&(!this.n||s-e[0].t>=.006)){const t=e.pop();this.track(a,t)?(t.t=s,e.unshift(t),this.n=Math.min(d,this.n+1)):(e.push(t),this.until=this.swing)}for(;this.n&&s-e[this.n-1].t>=this.span;)this.n--;if(!this.n&&this.swing>=this.until)return this.reset();if(this.mesh.visible=this.n>1,!this.mesh.visible)return;const h=Math.min(4,Math.floor((d-1)/(this.n-1)));let l=0;for(let t=0;t<this.n-1;t++){const c=e[Math.max(0,t-1)],r=e[t],w=e[t+1],b=e[Math.min(t+2,this.n-1)];for(let f=0;f<h||f===h&&t===this.n-2;f++){const o=f/h,u=o*o,m=o*u,y=-.5*o+u-.5*m,M=1-2.5*u+1.5*m,x=.5*o+2*u-1.5*m,S=.5*(m-u),D=(s-r.t+(r.t-w.t)*o)/this.span;for(let g=0;g<2;g++){const p=this.sample.set(0,0,0),v=g?"b":"a";p.addScaledVector(c[v],y).addScaledVector(r[v],M).addScaledVector(w[v],x).addScaledVector(b[v],S),this.pos.setXYZ(l,p.x,p.y,p.z),this.uv.setXY(l++,g,D)}}}this.mesh.geometry.setDrawRange(0,(l/2-1)*6),this.pos.needsUpdate=this.uv.needsUpdate=!0}}
