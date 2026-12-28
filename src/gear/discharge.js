import*as o from"three";export function discharge(y){const c=new o.BufferGeometry,v=[],f=[],u=[],h=[];function n(e,s,a,l,t,p,g=0){const r=v.length/3;for(const[w,z]of[[-1,0],[1,0],[-1,1],[1,1]])v.push(e,s,a),f.push(w,z),u.push(l,t,p,g);h.push(r,r+1,r+2,r+1,r+3,r+2)}n(0,0,.209,1.24,.356,0),n(0,0,.207,.85,.187,0,.19),n(0,0,.19,0,.516,2);for(let e=0;e<4;e++){const s=(e+.5)*Math.PI/2,a=Math.sin(s),l=Math.cos(s);for(let t=0;t<3;t++){const p=(e*13+t*23)%31/31;n(.095*a+.047*l*(t-1),.095*l-.047*a*(t-1),-.058+.022*t,.39+.27*p,t===1?.035:.018,1,p)}}c.setAttribute("position",new o.Float32BufferAttribute(v,3)),c.setAttribute("uv",new o.Float32BufferAttribute(f,2)),c.setAttribute("strip",new o.Float32BufferAttribute(u,4)),c.setIndex(h);const m={value:0},x={value:0},d=new o.ShaderMaterial({uniforms:{clock:m,strength:x},transparent:!0,depthWrite:!1,blending:o.AdditiveBlending,side:o.DoubleSide,forceSinglePass:!0,vertexShader:`
      attribute vec4 strip;
      varying vec4 v;
      uniform float clock;
      void main(){
        vec3 p=(modelViewMatrix*vec4(position,1.)).xyz;
        vec3 axis=normalize(modelViewMatrix[2].xyz);
        vec2 w=normalize(vec2(-axis.y,axis.x)+1.e-6);
        float y=uv.y, z=strip.w;
        if (strip.z>1.5) {
          p.xy+=vec2(uv.x,y*2.-1.)*strip.y;
        } else {
          float a=strip.z>.5 ? smoothstep(.0,.108,clock-.014*z) :
            smoothstep(.014,.099,clock)*(1.+.47*smoothstep(.1,.29,clock));
          p+=axis*(strip.x*y*a);
          p.xy+=w*uv.x*strip.y*(strip.z>.5 ? 1. : .31+.90*y);
        }
        gl_Position=projectionMatrix*vec4(p,1.);
        v=vec4(uv,strip.z,z);
      }`,fragmentShader:`
      varying vec4 v;
      uniform float clock, strength;
      void main() {
        float x=abs(v.x), y=v.y, z=v.w;
        vec3 mint=vec3(.106,1.,.547), white=vec3(.76,1.,.92), c;
        if (v.z>1.5) {
          float r=length(vec2(v.x,y*2.-1.));
          c=mint*(exp(-r*r*6.2)*.60 + exp(-r*r*21.)*.51)*(1.-smoothstep(.5,.99,r));
        } else if (v.z>.5) {
          float t=.5+.5*cos((y+z-clock*5.)*7.);
          c=mix(mint,white,t*.72)*(.50+t*1.28)*(1.-smoothstep(.02,.93,x))
            *smoothstep(.0,.09,y)*(1.-smoothstep(.23,1.,y));
        } else {
          float crossSection=exp(-x*x*3.9)*(1.-smoothstep(.68,1.,x));
          float core=exp(-x*x*19.)*(1.-smoothstep(.04,.92,y));
          c=(mint*.89*crossSection+white*1.21*core)*(1.-smoothstep(.03,1.,y))
            *smoothstep(.015,.065,clock)*smoothstep(.0,.067,y);
        }
        gl_FragColor=vec4(c*strength,1.);
      }`}),i=new o.Mesh(c,d);return i.visible=!1,i.renderOrder=11,i.position.y=.105,i.frustumCulled=!1,y.add(i),(e,s)=>{m.value=e,x.value=s,i.visible=s>.008}}
