import*as u from"three";export function partLips(f){const m=f.attributes.position,w=f.index,d=m.count,A=new Map,g=[],b=[],y=[],x=e=>m.getY(e)-1.5826+m.getX(e)**2;function k(e,t){const n=Math.min(e,t)*d+Math.max(e,t);let o=A.get(n);if(o)return o;const c=x(e)/(x(e)-x(t));o={};for(const i of[1,2,3,4,5,-1,-2,-3,-4,-5])o[i]=d+g.length,g.push({a:e,b:t,t:c,j:i});return A.set(n,o),o}for(let e=0;e<w.count;e+=3){const t=[w.getX(e),w.getX(e+1),w.getX(e+2)];if(!t.some(s=>Math.abs(m.getX(s))<.029&&m.getZ(s)>.08)||t.every(s=>x(s)>=0)||t.every(s=>x(s)<0)){b.push(...t);continue}const n=[],o=[],c=[];for(let s=0;s<3;s++){const a=t[s],h=t[(s+1)%3],l=x(a)>=0;if((l?n:o).push(a),l===x(h)>=0)continue;const p=k(a,h);c.push(p),n.push(p[1]),o.push(p[-1])}for(const s of[n,o])for(let a=1;a+1<s.length;a++)b.push(s[0],s[a],s[a+1]);const[i,v]=c;for(const[s,a]of[[1,2],[2,3],[3,4],[4,5],[5,-5],[-5,-4],[-4,-3],[-3,-2],[-2,-1]])y.push(i[s],v[s],v[a],v[a],i[a],i[s])}for(const[e,t]of Object.entries(f.attributes)){const n=t.itemSize,o=new t.array.constructor((d+g.length)*n);o.set(t.array);const c=new u.BufferAttribute(o,n,t.normalized);g.forEach(({a:i,b:v,t:s},a)=>{for(let h=0;h<n;h++){const l=t.getComponent(i,h),p=t.getComponent(v,h);c.setComponent(d+a,h,e==="skinIndex"?l:l+(p-l)*s)}}),f.setAttribute(e,c)}const r=new Int8Array(d+g.length);return g.forEach(({j:e},t)=>{r[d+t]=e}),f.setAttribute("seam",new u.BufferAttribute(r,1)),f.setIndex(b.concat(y)),f}export function dental(f){const m=[],w=[],d=[],A=[],g=[];function b(r,e,t,n){const o=m.length/3;for(let c=0;c<=e;++c)for(let i=0;i<=r;++i){const[v,s,a,h]=n(i/r,c/e);if(m.push(v,s,a),w.push(h),d.push(t),A.push(i/r,c/e),i&&c){const l=o+c*(r+1)+i,p=l-r-1;g.push(p-1,p,l,l,l-1,p-1)}}}for(const r of[-1,1]){const e=r===1,t=e?[0,8.4,15.25,21.8,28.2]:[0,5.8,11.8,18.3,24.8];for(const n of[-1,1])for(let o=0;o<t.length-1;o++){const c=t[o],i=t[o+1]-c;b(6,7,r,(v,s)=>{const a=Math.max(0,(7*s-2)/5),h=Math.max(0,1-3.5*s),l=v*2-1,p=l**4,M=c+.03+v*(i-.06),z=.28*o+(o===1?.69:0)+.14*n+.16*Math.sin(4*o+n),L=(e?-1.05:-1.34)+r*(z+.59*p+11*a+.2*l*n+1.34*h**2),S=(e?104.2:103.6)-3.24*h-M*M*.031-.47*p-.72*(2*a-1)**2-.54*(1-a)**7;return[n*M,L,S,(1-.21*p-.28*a-.17*o)*(e?1:.7)*(.99-.62*h)]})}b(16,1,r*2,(n,o)=>{const c=(n-.5)*57;return[c,r*(2.9+o*9.4),98.5-.028*c*c,.5+.38*o]})}b(18,9,4,(r,e)=>{const t=(r-.5)*49,n=65.8+.017*t*t+5.2*(2*e-1)**2;return[t,e,n,1]}),b(22,11,3,(r,e)=>{const t=(r-.5)*43*(.81+.19*Math.sin(e*Math.PI)),n=95.4-.034*t*t-24.9*e,o=-3.8+13.4*Math.sin(e*2.95-.2)-3.3*(1-e)**5-.021*t*t-1.28*Math.exp(-.062*t*t);return[t,o,n,(.96-.76*(t/22)**2)*(.71-.43*e)*(.38+.62*Math.min(1,5*e))]});const y=new u.BufferGeometry;y.setAttribute("position",new u.Float32BufferAttribute(m,3)),y.setAttribute("shade",new u.Float32BufferAttribute(w,1)),y.setAttribute("kind",new u.Float32BufferAttribute(d,1)),y.setAttribute("arch",new u.BufferAttribute(Uint16Array.from(A,r=>Math.round(65535*r)),2,!0)),y.setIndex(g);const x=new u.ShaderMaterial({uniforms:{uLip:f.lip,uAct:f.act,uFlow:f.flow,uCut:f.cut},side:u.DoubleSide,stencilWrite:!0,stencilRef:1,stencilZPass:u.ReplaceStencilOp,vertexShader:`
      attribute float shade, kind;
      attribute vec2 arch;
      uniform vec4 uLip, uAct;
      varying vec4 vTooth;
      varying vec2 vArch;
      varying float vH, vZ;
      varying vec3 vSurface;
      void main() {
        vec3 p = position;
        if (kind == 4.) {
          p.y = 8. - p.y*(uLip.x + 15.);
          p.z -= uLip.x*.15;
        }
        if (kind<0. || kind==3.) {
          float free=smoothstep(3.,19.,uLip.x);
          if (kind==3.) {
            p.y+=.78*sin(uAct.w*8.)*free-5.2*(1.-free)+1.98*free;
            p.z-=3.5*(1.-free);
          } else p.y+=3.74*free;
          float angle=uLip.x/118.;
          float stretch=kind==3. ? .82 : 1.;
          float sn=sin(angle*stretch), cs=cos(angle*stretch);
          p.yz=mat2(cs,sn,-sn,cs)*(p.yz-vec2(51.4,-6.))+vec2(51.4,-6.);
          p.x+=uAct.x*3.25;
        }
        vArch=arch; vTooth = vec4(p.xy, shade, kind); vZ=p.z;
        p = p * 0.001 + vec3(0.0,1.5826,0.0);
        vH = (modelMatrix * vec4(p,1.0)).y;
        vSurface = (modelViewMatrix*vec4(p,1.)).xyz;
        gl_Position = projectionMatrix * vec4(vSurface,1.);
      }`,fragmentShader:`
      uniform vec4 uLip, uFlow;
      uniform float uCut;
      varying vec4 vTooth;
      varying vec2 vArch;
      varying float vH, vZ;
      varying vec3 vSurface;
      void main() {
        if (vH > uCut) discard;
        float x = vTooth.x, y = vTooth.y, light = vTooth.z;
        float edge = 1.-smoothstep(8.,23.,abs(x));
        float top = smoothstep(-1.8,4.3,.74*uLip.y-y);
        float bottom = smoothstep(-1.6,3.3,uLip.x+.39*uLip.y+y);
        float damp = exp(-.029*(x+13.)*(x+13.))*uFlow.x;
        vec3 n=normalize(cross(dFdx(vSurface),dFdy(vSurface))+vec3(0.,0.,1.e-12));
        float sky = clamp(dot(n,normalize(vec3(-.68,.43,.58))),0.,1.);
        float gleam = pow(sky,16.);
        float grain=fract(sin(dot(floor(vec2(x,y)*3.),vec2(12.63,52.83)))*322.56);
        float open = smoothstep(1.,13.,uLip.x+uLip.y);
        vec3 c;
        if (abs(vTooth.w)<1.5) {
          float upper=step(.0,vTooth.w);
          float enamel=mix(bottom,top,upper);
          float crown=smoothstep(.25,.78,vArch.y);
          float bevel=smoothstep(.095,.23,vArch.y)*smoothstep(.51,.27,vArch.y);
          float facet=1.-smoothstep(.31,.52,abs(vArch.x-.5));
          vec3 hue=mix(vec3(.44,.407,.366),vec3(.37,.287,.213),crown);
          c=hue*light*(.11+.54*enamel)*(.59+.41*sky)*(.76+.24*facet);
          c+=vec3(.012,.014,.017)*enamel*bevel+.024*gleam;
          float sweep=smoothstep(.21,.04,abs(vArch.x-.36-.15*vArch.y));
          c+=vec3(.021,.023,.027)*sweep*enamel*facet*sky;
          float lipShadow=mix(.56+.26*smoothstep(-2.,2.,y+.90*uLip.x),
                              .74+.24*smoothstep(-3.,.3,-y),upper);
          c*=(.72+.28*open)*lipShadow;
          c+=vec3(.012,.002,.001)*(1.-upper)*light;
          c*=mix(vec3(1.),vec3(.52,.18,.14),damp);
        } else if (vTooth.w<2.5) {
          c=vec3(.059,.009,.010)*light;
        } else if (vTooth.w<3.5) {
          float distanceBack=vArch.y;
          float tongue=vArch.x-.5;
          float hollow=1.-smoothstep(.02,.45,abs(tongue));
          float hue=.84+.16*grain+.14*sky;
          float spots=smoothstep(.76,.95,grain)*smoothstep(.07,.24,distanceBack);
          float sheen=smoothstep(.17,.01,abs(distanceBack-.28+.22*tongue*tongue));
          float groove=1.-smoothstep(.13,1.7,abs(x+.48*sin(.49*y)));
          c=vec3(.163,.031,.037)*hue*light*mix(.19,.87,bottom);
          c+=(.07*gleam+.009*grain)*light*bottom;
          float back=smoothstep(66.,88.,vZ+.38*uLip.x);
          float moist=smoothstep(.66,.98,grain)*smoothstep(.31,.96,sky);
          c*=.69+.52*back;
          c*=1.-.31*groove-.12*hollow*smoothstep(.55,.94,distanceBack);
          c+=vec3(.092,.066,.071)*sheen*light*(.21+.58*grain)*(.34+.55*sky);
          c+=vec3(.087,.059,.053)*spots*light*(.4+.6*sky);
          c+=vec3(.046,.039,.035)*moist*light*bottom;
        } else {
          vec2 h=vec2(x/15.,(y+.39*uLip.x)/(4.2+.24*uLip.x));
          float bowl=smoothstep(.18,1.43,length(h));
          float arch=smoothstep(.40,.0,abs(length(h*vec2(.92,1.))-.92));
          float shade=smoothstep(4.,-1.,y);
          c=mix(vec3(.013,.003,.004),vec3(.046,.006,.008),bowl)*(.68+.32*shade);
          c+=vec3(.017,.002,.001)*arch*(.36+.64*sky);
          float roof=smoothstep(.52,-.06,h.y);
          c*=.73+.27*roof;
          c+=vec3(.017,.002,.002)*smoothstep(.28,.96,-h.y)*bowl;
        }
        c*=.98+.025*grain;
        gl_FragColor=vec4(mix(vec3(.024,.004,.004),c,.22+.78*edge),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),k=new u.Mesh(y,x);return k.frustumCulled=!1,k.matrixAutoUpdate=!1,k}
