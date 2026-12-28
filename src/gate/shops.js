import*as w from"three";import{U as s1,rng as n1}from"./build.js?v=e334b93b";import{PARKED as m1,indicators as g1}from"./cars.js?v=e334b93b";const o1=0,T=1,f1=2,O=3,F=4,K=5,e1=6,k1=7,S=8,r1=9,y1=10,l=11,l1=12,d1=13,M1=14,A1=()=>new w.ShaderMaterial({side:w.DoubleSide,uniforms:{uNoise:s1.noise,uTime:s1.time},vertexShader:`
    uniform float uTime;
    attribute vec4 finish;
    varying vec3 p, tint;
    varying vec2 st;
    varying float kind, variant;
    void main() {
      p = position;
      st = uv;
      float code=floor(finish.a*255.+.5);
      kind = floor(code/16.);
      variant = fract(code/16.);
      tint = finish.rgb * finish.rgb;
      if (abs(kind-9.)<.5) {
        float ripple=sin(p.x*5.17+uTime*1.916+sin(p.x*2.2+uTime*1.04));
        p.z+=.066*ripple*(1.-st.y);
        p.x+=.032*ripple*(1.-st.y);
      }
      gl_Position = projectionMatrix * modelViewMatrix * vec4(p,1.);
    }`,fragmentShader:`
    varying vec3 p, tint;
    varying vec2 st;
    varying float kind, variant;
    uniform sampler2D uNoise;
    float rib(float x,float k) {
      float w = max(.008,fwidth(x));
      return mix(1.-smoothstep(k-w,k+w,abs(fract(x+.5)-.5)), k*2.,smoothstep(.32,.9,w));
    }
    float spot(vec2 p, vec2 l) {
      vec2 d = p-l;
      return 1./(1.+dot(d,d));
    }
    void main() {
      vec2 uv = st;
      float h = p.y+1.2;
      vec3 wall = tint;
      vec2 a = vec2(p.x+.63*p.z,h);
      vec4 grain = texture2D(uNoise, a * vec2(.43,.134));
      vec4 stain = texture2D(uNoise, a * vec2(.096,.123));
      float wear = .58+.36*stain.g+.39*grain.r;
      float edge = min(min(uv.x,1.-uv.x),min(uv.y,1.-uv.y));
      float shade = .55+.45*smoothstep(.0,.15,edge);
      vec3 light = vec3(.086,.123,.167)*(.63+.47*smoothstep(.0,.89,h));
      light += vec3(1.,.49,.225)*(.86*spot(a*vec2(1.,1.25),vec2(25.6,2.0))+.48*spot(a,vec2(62.95,1.91)));
      light += vec3(.48,.78,1.)*(.29*spot(a,vec2(45.93,2.29))+.43*spot(a,vec2(11.55,1.89))+.52*spot(a*vec2(1.5,.8),vec2(64.65,1.89)));
      vec2 ds=p.xy-vec2(1.649,.56);
      light+=vec3(1.,.484,.239)*(.82/(1.+dot(ds,ds)*.64))*smoothstep(59.,60.,p.z);
      light+=vec3(.42,.57,.71)*.38*spot(p.xy,vec2(-5.16,1.184));
      if(p.z<48.){
        vec2 pos=vec2(p.x<15.2?p.z:p.x,p.y);
        light+=vec3(1.,.58,.26)*.37*spot(pos,vec2(39.39,1.45));
        light+=vec3(.42,.63,1.)*.28*spot(pos,vec2(21.83,2.84));
      }
      vec3 col = wall * light * wear;
      if(kind<.5) {
        col *= (.58+.42*smoothstep(.01,.18,edge))*(.7+.3*stain.b);
      } else if(kind<1.5) {
        col *= .69+.45*grain.b-.25*rib(a.x*8.6,.079);
      } else if(kind<2.5) {
        float crown=.5+.5*cos(uv.y*94.248);
        col *= .45+.86*crown+.31*rib(uv.x*8.,.094);
        col += vec3(.014,.019,.026)*crown*crown*stain.g;
      } else if(kind<3.5) {
        col *= (.63+.26*rib(h*10.,.215))*shade;
        col += vec3(.008,.012,.016)*rib(h*10.+.36,.118);
      } else if(kind<6.5) {
        vec3 eye = normalize(p-cameraPosition);
        vec2 plane = p.z<48. && p.x<15.2 ? eye.zy : eye.xy;
        float side = p.z<48. && p.x<15.2 ? abs(eye.x) : abs(eye.z);
        vec2 room = uv+plane*(.28/max(.5,side));
        float seed = variant;
        float top = smoothstep(.03,.91,uv.y);
        float lamp = spot((room-vec2(.18+seed*.71,.59+seed*.296))*vec2(3.4,4.6),vec2(0.));
        float mullion = rib(uv.x*2.,.016);
        float blind = smoothstep(.25+seed*.37,.45+seed*.37,uv.x+grain.b*.03)*.45;
        vec3 pane = tint * (.081+.205*top+.55*lamp)*(.61+seed*.44);
        if(kind>5.5) {
          vec2 q = room * vec2(7.+floor(4.*seed),3.7)+vec2(seed,seed*.15);
          float shelf = rib(q.y,.036);
          vec2 id = floor(q);
          float h0 = fract(id.x*.424+seed*7.2+id.y*.62);
          vec2 at=fract(q);
          float glass = (1.-smoothstep(.36+.38*h0,.43+.38*h0,at.y))*
            (1.-smoothstep(.12+.17*h0,.19+.17*h0,abs(at.x-.5)));
          float stock = min(1.,shelf*.8+glass*.53)*(1.-smoothstep(.42,.625,room.y));
          float blindEdge = smoothstep(.6+seed*.215,.648+seed*.215,uv.y);
          pane *= .92-stock-.208*blindEdge;
          pane += tint*.31*lamp;
          pane += tint*.22*rib(room.y-.82,.016)*smoothstep(.2,.5,uv.y);
        } else if(kind>4.5) {
          pane *= (.86-.41*rib(uv.y*4.,.034)-.37*rib(uv.x*4.,.024))*(.56+.44*seed);
        } else {
          pane *= .9-.127*rib(uv.x*15.,.215)-blind;
        }
        pane += vec3(.009,.016,.027)*(.35+.65*grain.r)*(.32+top);
        col = pane * shade * (1.-.82*mullion);
      } else if(kind<7.5) {
        float ribbing = .92-.28*rib(uv.y*16.,.095);
        col = tint*ribbing*(.19+.88*sin(uv.y*3.1416));
      } else if(kind<8.5) {
        col = tint*(1.04+1.14*shade);
      } else if(kind<9.5) {
        col *= .76+.29*sin(uv.x*9.8)+.083*sin(uv.x*24.);
        col += vec3(.086,.038,.012)*pow(1.-uv.y,3.);
      } else if(kind<10.5) {
        vec2 cell=vec2(9.,3.)*uv, id=floor(cell);
        vec2 can = abs(fract(cell)-.5);
        float k=fract(dot(id,vec2(.329,.68)));
        vec3 c=mix(vec3(.09,.23,.28),vec3(.43,.037,.015),k);
        if(k>.72) c=vec3(.58,.45,.19);
        float neck=smoothstep(.69,.834,fract(cell.y))*.42;
        float d=max(can.x/(.334-.24*neck),can.y/.33);
        vec3 bottle=mix(c,tint,.42*rib(cell.y-.484,.046));
        col=mix(bottle*(1.-1.37*can.x)*.66,tint*.282,smoothstep(.78,1.06,d));
        col*=1.-.65*rib(cell.y,.105);
        col+=tint*.32*rib(cell.y-.128,.022);
        col+=mix(vec3(.038,.19,.16),vec3(.34,.043,.011),step(.786,k))*rib(cell.y-.032,.053)*rib(cell.x-.5,.16);
      } else if(kind<11.5) {
        col = wall*light*wear;
      } else if(kind<12.5) {
        col *= .4+.84*grain.b;
      } else if(kind<13.5) {
        float panel=uv.x*8.;
        col*=.52+.43*rib(panel,.224);
        col*=.91+.24*sin(panel*6.283);
        col+=vec3(.045,.037,.016)*rib(panel-.25,.012)*(.2+.8*stain.r);
      } else {
        vec2 fan=(uv-.5)*vec2(1.,.96);
        float d=length(fan);
        col=mix(wall*light*.82,vec3(.005,.008,.013)+vec3(.012,.014,.019)*rib(d*10.,.102),
                1.-smoothstep(.424,.5,d));
        col+=vec3(.019,.026,.029)*(1.-smoothstep(.074,.134,d));
      }
      col*=1.+.34*smoothstep(13.,29.,length(cameraPosition-p));
      gl_FragColor=vec4(col,1.);
    }`});export function shops(){const G=[],L=[],W=[],Z=[],B=n1(524);let U=null;const k=(s,e,o,t,n,i=o1,r=1)=>{const a=G.length/3;for(const v of[s,e,o,t]){const x=r*(v[3]??1);U?G.push(...U(v[0],v[1],v[2])):G.push(v[0],v[1]-1.2,v[2]),W.push(Math.min(255,(n>>16)*x),Math.min(255,(n>>8&255)*x),Math.min(255,(n&255)*x),i*16+Math.floor(Math.abs(s[0]*13.52+s[2]*7.64))%16)}L.push(0,0,1,0,1,1,0,1),Z.push(a,a+1,a+2,a,a+2,a+3)},c=(s,e,o,t,n,i,r=o1,a=1)=>k([s-t/2,e,o],[s+t/2,e,o],[s+t/2,e+n,o],[s-t/2,e+n,o],i,r,a),N=(s,e,o,t,n,i,r=1)=>k([s-t/2,e,o],[s+t/2,e,o],[s+t/2,e,o+n],[s-t/2,e,o+n],i,l,r),m=(s,e,o,t,n,i,r=o1,a=.74)=>k([s,e,o],[s,e,o+t],[s,e+n,o+t],[s,e+n,o],i,r,a),b=(s,e,o,t,n,i,r,a=l,v=1)=>{c(s,e,o,t,n,r,a,v),N(s,e+n,o,t,i,r,v*1.18);for(const x of[-1,1])m(s+x*t/2,e,o,i,n,r,l,v*(x<0?.79:.6))},P=2435379,A=6898998,u=9408134,g=5661039,h=7633024,M=(s,e,o,t,n,i,r=F,a=!1)=>{const v=a?5388849:6251624;c(s,e,o,t,n,i,r);for(const x of[-1,1])m(s+x*t/2,e,o-.101,.104,n,v,l),c(s+x*t/2,e,o-.105,.067,n,v,l),c(s,e+(x<0?0:n-.045),o-.113,t+.073,.055,v,l);N(s,e,o-.132,t+.1,.135,u),c(s,e-.084,o-.13,t+.1,.087,a?A:h,l),c(s,e,o-.02,.038,n,P,l)},C=(s,e,o,t)=>{b(s,e-.16,o-.78,t,.16,.79,u),c(s,e-.25,o-.765,t,.094,P,l);for(const i of[-1,1])m(s+i*t/2,e,o-.775,.78,.64,h,l);const n=Math.ceil(t/.135);for(let i=0;i<=n;i++)c(s-t*.5+t*i/n,e,o-.785,i%7?.024:.048,.78,i%7?4542293:h,l);c(s,e+.77,o-.79,t+.068,.062,9474187,l),c(s,e+.126,o-.79,t+.01,.034,h,l)},q=(s,e,o)=>{b(s,e,o,.811,.571,.323,11710115),c(s-.086,e+.068,o-.014,.478,.431,9344405,M1),c(s+.28,e+.19,o-.015,.11,.205,h,l);for(const t of[-1,1])c(s+t*.238,e-.047,o+.016,.09,.05,u,l);c(s,e-.098,o-.038,.98,.06,u,l)},D=(s,e,o)=>{const t=[[.085,0],[.135,.055],[.151,.146],[.151,.331],[.125,.437],[.076,.487]],n=(i,r)=>[s+Math.cos(i*Math.PI/5)*t[r][0],e+t[r][1],o+Math.sin(i*Math.PI/5)*t[r][0]];for(let i=0;i<5;i++)for(let r=0;r<10;r++){const a=i===0||i===4?P:15554852;k(n(r,i),n(r+1,i),n(r+1,i+1),n(r,i+1),a,i===4||i===0?l:k1,.82-.11*Math.sin(r*.63))}c(s,e+.475,o,.024,.289,1908771,l)},V=(s,e,o)=>{b(s,.064,e,1.054,1.819,.705,o),c(s,1.012,e-.021,.943,.764,11851748,y1),c(s,.91,e-.038,.941,.056,5077906,S),c(s+.296,.571,e-.019,.263,.28,P,l),c(s,.21,e-.034,.722,.203,P,l),c(s,.163,e-.042,.786,.034,11777981,l);for(const t of[-1,1])c(s+.309+t*.056,.74,e-.042,.044,.025,t<0?14849862:4367205,S)},I=(s,e,o)=>{for(let t=0;t<o;t++){const n=s+t*.391,i=.18+B()*.21,r=.197+B()*.19;b(n,0,e,r,i,r*.84,t%2?8805440:7694422),c(n,i-.061,e-.012,r+.044,.072,8477513,l);for(let a=0;a<10;a++){const v=(B()-.5)*r*1.64,x=.118+B()*.52,f=[5077318,5533781,4678469,3360822][a%4];k([n,i,e+.07,.55],[n+.027,i,e+.07,.57],[n+v+.058,i+x*.63,e+.021],[n+v,i+x,e+B()*.22,1.23],f,l1)}}},J=(s,e,o,t,n,i)=>{const r=o-.51,a=o+i;k([s-t/2,e,o],[s+t/2,e,o],[s,e+n,o,.61],[s,e+n,o,.61],11377796);for(const v of[-1,1]){const x=s+v*(t*.5+.267),f=e-.05;k([x,f,r],[s,e+n+.15,r],[s,e+n+.15,a],[x,f,a],g,f1),k([x,f-.162,r],[s,e+n-.049,r],[s,e+n+.15,r],[x,f,r],7634564,l),k([x,f-.226,r+.048],[s,e+n-.075,r+.048],[s,e+n-.044,r+.048],[x,f-.16,r+.048],A,T),m(x,f-.142,r,i+.51,.15,g,l)}b(s,e+n+.136,r-.047,.215,.095,i+.454,g),c(s,e+n*.36,o-.038,.533,.243,P,O),c(s,e+.077,o-.03,t,.116,A,T),c(s,e+.19,o-.024,.084,n-.135,A,T);for(const v of[-1,1]){c(s+v*t*.225,e+.155,o-.024,.065,n*.54,A,T);for(let x=0;x<7;x++){const f=(x+.53)/7,d=s+v*f*(t/2+.246),p=e+n-(n+.161)*f;c(d,p-.218,r-.02,.091,.129,A,T)}}},R=(s,e,o,t,n)=>{const r=n?3.064:2.883;if(k([s-o/2,2.736,e-.89],[s+o/2,2.736,e-.89],[s+o/2,r,e],[s-o/2,r,e],t,n?d1:f1),n){const a=v=>2.588-.046*Math.sin(Math.PI*v*16)**2;for(let v=0;v<32;v++){const x=s+o*(v/32-.5),f=x+o/32,d=a(v/32),p=a((v+1)/32),y=Math.floor((v+1)/2)%2===0?1.02:.762;k([x,d,e-.89],[f,p,e-.89],[f,2.736,e-.89],[x,2.736,e-.89],t,l,y),k([x,d-.016,e-.896],[f,p-.016,e-.896],[f,p,e-.896],[x,d,e-.896],11966834,l)}}else c(s,2.736-.095,e-.89,o,.096,t,l,.88);N(s,2.736-.052,e-.886,o,.87,P);for(const a of[-1,1])m(s+a*(o*.5-.139),2.736-.228,e-.807,.789,.179,A,T)},_=(s,e,o,t,n,i,r,a)=>{const v=Math.hypot(s-t,e-n,o-i),x=(n-e)*r/v,f=-(t-s)*r/v;k([s,e,o],[t,n,i],[t+x,n+f,i],[s+x,e+f,o],a,l)},x1=(s,e,o)=>{const t=o-.67;for(const n of[-1,1])b(s+.622*n,e+.063,t,.075,.778,1.19,g),_(s-.65*n,e+.093,t-.025,s+.65*n,e+.817,t-.025,.055,h);b(s,e+.814,t,1.676,1.208,1.46,10130565),b(s,e+2.02,t-.064,1.798,.068,1.58,u);for(let n=0;n<4;n++)c(s,e+.824+n*.371,t-.024,1.688,.041,7106416,l);for(const n of[-1,1])c(s+n*.313,e+.821,t-.016,.036,1.19,h,l);c(s-.892,e+.056,t-.056,.049,1.52,u,l),c(s-.84,e+1.534,t-.056,.106,.049,u,l)},X=(s,e)=>{b(s,1.047,e-.221,.332,.495,.24,10263433),c(s,1.262,e-.237,.256,.154,3291453,O);for(const o of[-1,1])c(s+.103*o,.116,e-.138,.033,1.048,11710366,l),c(s+.062*o,1.539,e-.097,.032,.393,u,l);_(s-.045,1.91,e-.09,s+.236,2.151,e-.091,.037,u),c(s+.219,2.12,e-.1,.036,.745,u,l)},c1=(s,e,o,t)=>{for(let n=0;n<3;n++){const i=s+(n-1)*t/3;b(i,e,o,t*.255,.174,.267,n%2?10249024:5856588);for(let r=0;r<8;r++){const a=i+(r/8-.44)*t*.246,v=e+.221+B()*.403;k([a-.041,e+.161,o-.016],[a+.097,e+.161,o],[a+.152,v-.111,o+.038],[a+(B()-.5)*.296,v,o+.044],r%3?5468747:4151611,l1)}}},p1=(s,e,o)=>{const t=s+1.02,n=s+3.811,i=3.765;c(t,.03,o+.061,1.641,2.68,9928303,O),c(t,.081,o-.014,1.641,.107,h,l),b(t,2.64,o-.156,1.735,.267,.296,g),X(s+.221,o-.042),q(t-.178,.115,o-.404),b(n,0,o-.391,i+.226,.105,3.185,u),N(n,2.709,o-.264,i+.212,2.882,11170897);for(const x of[-1,1]){const f=n+x*i/2;m(f,0,o,2.834,2.674,11565388,T),b(f-.022*x,.061,o-.18,.148,2.795,.339,7358006,T),c(f,.121,o-.186,.168,.295,h,l),c(f,2.077,o-.219,.173,.311,P,l)}c(n,.038,o+2.651,i,2.72,12350778,K);for(const[x,f]of[15177043,16034923,16301684].entries()){const d=n+(x-1)*i/3;c(d,.62,o+2.237,i*.328,1.899,f,e1);for(const p of[-1,1])c(d+p*i*.159,.265,o+2.173,.041,2.436,A,l)}const r=n1(716);for(let x=0;x<3;x++){const f=1.01+x*.386;c(n,f-.02,o+1.813,i*.973,.065,3220512,l),N(n,f+.04,o+1.813,i*.968,.42,11895646);for(let d=0;d<23;d++){if(r()<.17)continue;const p=n+(d-11)*.151,y=.095+.136*r(),E=o+1.884+r()*.187,j=[5190693,5465416,12818791,3482398][d%4];c(p,f+.043,E,.059+r()*.048,y,j,T),c(p,f+.044+y,E,.041,.056,j,l),r()>.44&&c(p,f+.084,E-.004,.059,.055,13942432,l)}}for(const x of[-1,0,1]){const f=n+x*1.069;c(f,2.249,o+1.187,.018,.502,3287328,l),k([f-.188,2.105,o+1.187],[f+.188,2.105,o+1.187],[f+.048,2.283,o+1.187],[f-.048,2.283,o+1.187],6636597,l),c(f,2.081,o+1.185,.314,.057,16101209,S)}const a=n+.429,v=i-.995;b(a,.103,o+.409,v,.812,.452,8607800,T),b(a,.911,o+.318,v+.094,.081,.671,12354904);for(let x=0;x<9;x++)c(a+(x-4)*v/9,.123,o+.393,.038,.79,A,T);for(let x=0;x<7;x++){const f=a+(x-3)*.377,d=.073+.154*r();b(f,.994,o+.482,.14,d,.173,x%2?8213556:11835255),c(f,1.03,o+.472,.102,.038,12828577,l)}for(const x of[-1,1]){const f=n+x*(i*.5-.48);for(let d=0;d<8;d++)c(f+(d-3.5)*.109,.12,o-.018,.032,2.112,4599588,T);for(const d of[.151,.847,1.66,2.219])c(f,d,o-.038,.879,.052,A,l);c(f,.146,o-.009,.862,.435,3745825,T)}R(n,o,4.063,9980212,!0);for(const x of[2.473,2.421])c(n,x,o-.531,3.91,.027,A,l);for(let x=0;x<7;x++){const f=n+(x-3)*.526,d=1.879+r()*.127;k([f-.221,d,o-.489],[f+.226,d+.043,o-.476],[f+.257,2.447,o-.508],[f-.257,2.447,o-.508],6502189,r1)}D(n+i*.433,1.689,o-.739),I(n+i*.242,o-.744,2);for(let x=0;x<2;x++){const f=n-i*.432+x*.038,d=.02+x*.302;b(f,d,o-.744,.563,.294,.427,x?10515251:9386022);for(let p=0;p<4;p++)c(f+.132*(p-1.5),d+.089,o-.748,.086,.151,3878180,l);c(f,d+.243,o-.764,.577,.039,11896131,l)}},v1=(s,e,o)=>{const t=s+e/2,n=s+.28,i=s+e-.222,r=i-n,a=n1(407),v=[8083002,11815218,5470071,11315871,9596999,3428446];N(t,2.57,o-.013,e-.403,3.05,7442069),b(t,0,o-.334,e-.388,.087,3.47,u);for(const d of[n,i])m(d,0,o,3.003,2.689,9673104,o1),b(d,.071,o-.097,.127,2.632,.295,3689294);for(let d=0;d<5;d++){const p=n+(d+.5)*r/5;c(p,.1,o+2.97,r/5,2.55,d%2?9347486:8230046,e1),c(p,.163,o+2.551,r/5-.132,1.886,d%2?5991286:6846838,e1),c(p-r*.1,.15,o+2.493,.052,2.19,4347224,l),c(p,2.228,o+2.152,r/5-.044,.054,12571869,S)}const x=(d,p,y,E,j,h1)=>{c(d+p*.5,y,E,p,.049,6122089,l),N(d+p*.5,y+.05,E,p,.218,7767687);for(let H=0;H<j;H++){if(a()<.14)continue;const Y=d+(H+.5)*p/j,$=(.71+a()*.221)*p/j,a1=.087+a()*.181,z=E+.039+a()*.022,u1=v[Math.floor(a()*v.length)];c(Y,y+.05,z,$,a1,u1,l,h1),H%3===1&&c(Y,y+.049+a1,z,$*.45,.041,u,l),H%5===1&&c(Y,y+.083,z-.016,$*.841,.061,10396567,l),H%3!==1&&c(Y,y+.084,z-.01,$*.97,.022,11377785,l)}};for(let d=0;d<3;d++)x(n+.14,r-.31,.581+.383*d,o+1.633,28,1.117);const f=n+2.86;b(f,.079,o+.363,2.169,.511,.493,4546658);for(let d=0;d<2;d++)x(f-1.054,2.112,.581+d*.361,o+.328,14,1.339);for(const d of[f-1.049,f+1.049])c(d,.224,o+.312,.048,1.137,h,l);for(let d=0;d<6;d++){const p=n+r*d/5;if(b(p,.087,o-.024,.043,2.28,.112,6123637),d===5)continue;const y=[.233,.332,.124,.104,.191][d];c(p+r*.1,2.275-y,o+.152,r*.197,y,7309449,O),d!==1&&d!==2&&(c(p+r*.1,.087,o-.012,r*.197,.435,5137512,T),c(p+r*.1,.53,o-.018,r*.198,.034,10398119,l))}c(t,1.738,o-.032,r,.033,h,l),c(t,2.291,o-.055,r,.151,3427670,l),c(t,2.315,o-.063,r-.13,.016,9548729,S);for(const d of[-1,1])b(n+r*.4+.086*d,.826,o-.076,.025,.411,.09,8885914);for(let d=0;d<4;d++){const p=f-.58+d*.289,y=.263+a()*.063;k([p-.127,y,o-.061],[p+.128,y,o-.06],[p+.117,y+.294,o-.104],[p-.114,y+.289,o-.101],d%2?9609629:8677209,d1)}R(t,o,e-.069,4227972,!0),c(t,2.349,o-.384,e-.71,.055,10338244,S),V(s+e-.814,o-.694,6389122)},b1=[[-58,7.9,61.3,5.9,"house",1],[-49.7,8.8,60.52,7.33,"garage",0],[-40,6.48,61.1,4.84,"house",1],[-32.3,7.26,61.48,5.54,"store",0],[-24.89,5.16,60.93,3.33,"garage",0],[-19.42,5.44,60.49,5.31,"house",1],[-13.68,4.62,60.78,5.92,"counter",0],[-8.66,5.5,61.35,4.87,"house",1],[-2.56,6.09,60.73,6.5,"corner",0],[6.09,5.74,60.54,3.86,"window",0],[12.24,6.55,61.36,5.54,"house",1],[19.22,4.99,60.73,6.08,"counter",0],[24.41,6.28,60.55,4.91,"house",1],[31.65,8.31,60.71,5.6,"garage",0],[40.74,7.67,61.15,6.78,"house",0],[48.69,7.04,60.42,5.17,"store",1]];for(const[s,[e,o,t,n,i,r]]of b1.entries()){const a=e+o*.5,v=[11381147,9999760,10457728,9737099,9996411,11772557][s%6],x=Math.abs(a)>34;i==="corner"||i==="window"?c(a,2.702,t+.17,o,n-2.702,v):c(a,0,t+.17,o,n,v);for(const f of[-1,1])m(a+f*o/2,0,t,6.28,n,v),b(a+f*(o*.5-.115),0,t-.01,.223,n,.186,r?A:v,r?T:l,.87);if(N(a,n,t,o,6.28,P),r)J(a,n,t,o,o*(.224+B()*.094),6.28);else if(b(a,n-.18,t-.168,o+.172,.187,.381,u),c(a,n+.032,t-.159,o+.222,.06,10791596,l),b(a+o*.194,n,t+2.12,o*.412,.971,2.11,6711657),s%3!==1){const f=a-o*.291;c(f,n,t+.5,.038,2.63,h,l);for(let d=0;d<5;d++)c(f,n+2.07+d*.113,t+.486,1.3-d*.149,.024,h,l)}if(n>4.6){const f=n-1.893;c(a,f-.141,t+.08,o,.09,r?A:u,l);for(const d of[-1,1]){const p=a+o*.213*d,E=(s+3*d+8)%5<2||s===8&&d>0||s===7&&d<0?s%2?12356694:9215404:2438986;M(p,f,t+.022,o*.308,1.25,E,r?K:F,r),c(p,f+1.284,t-.044,o*.339,.12,g,l)}!x&&s%3!==1&&C(a,f-.088,t,o*.805),!x&&s%4===0&&q(a+o*.3,f+.03,t-.386)}if(!x){if(s===10||s===6||s===8){const d=a+o*.35;c1(a,n-1.869,t-.653,o*.62),s!==6&&c(d,n-2.271,t-.126,.057,2.182,h,l)}if((s===10||s===7)&&(X(a+(s===10?1:-1)*o*.402,t),m(e-.08,.092,t,.115,n-.121,g,l),c(e-.079,.122,t-.012,.071,n-.124,h,l),s===10&&(C(a,n-1.98,t,o*.806),c(a,n-2.693,t-.097,o-.384,.102,A,T),b(a-o*.375,n-1.977,t-.423,.491,.451,.461,h))),s===9){const d=e-.052;x1(a+.591,n,t+2.111);for(let p=0;p<=9;p++)c(a-o*.443+p*o*.098,n+.101,t+.153,.047,.76,h,l);for(const p of[n+.303,n+.804])c(a,p,t+.111,o*.906,.052,h,l);c(d,0,t-.116,.085,n+.12,h,l);for(const p of[.296,1.82,3.14])m(e-.086,.922,t+p,.118,2.339,6319469,l),m(e-.105,1.263,t+p+.158,.944,1.078,3819086,F),m(e-.115,1.222,t+p+.096,1.066,.051,h,l);for(const p of[1.43,1.63])m(e-.091,.044,t+p,.058,n,h,l);b(d-.203,1.856,t-.306,.384,1.325,.215,5915704),c(d-.203,1.914,t-.315,.314,1.209,9716253,S);for(let p=0;p<4;p++)c(d-.203,2.103+p*.242,t-.344,.308,.021,A,T);for(const p of[2.021,3.119])c(d-.203,p,t-.061,.653,.065,h,l);I(e+.171,t-.62,2)}const f=e+o-.118;b(f,0,t-.147,.091,n,.113,6709074);for(let d=.668;d<n-.056;d+=1.67)c(f,d,t-.152,.143,.048,u,l)}if(s===8||s===5){const f=a+o*.283;c(f,0,t-.158,.081,n,h,l),c(f-.56,3.234,t-.131,1.18,.514,3423557,O),c(f-.56,3.641,t-.194,1.18,.063,u,l)}if(i==="window")v1(e,o,t);else if(i==="corner")p1(e,o,t);else if(i==="garage"){c(a,.03,t+.025,o-.6,2.511,11644065,O),c(a,.1,t-.013,o-.6,.128,h,l);for(const f of[-.227,.227])c(a+o*f,.652,t-.015,.153,.062,P,l);b(a,2.539,t-.102,o-.252,.583,.344,s%2?6702133:4154218),x||(q(a-o*.337,.09,t-.336),s===4&&V(a+o*.284,t-.71,9776680))}else if(i==="house"){c(a,.02,t+.062,o-.4,1.101,5981499,T),M(a-o*.232,.163,t+.026,1.108,2.094,5785396,K,!0),M(a+o*.149,.929,t+.026,o*.402,1.164,s%3===2?9659704:3161923,K,!0);for(let f=0;f<13;f++)c(a+o*(.15+.033*(f-6)),.892,t-.124,.027,1.23,A,T);b(a-o*.232,0,t-.432,1.38,.153,.618,u),R(a,t,o+.02,g,!1),x||(c(a-o*.089,1.815,t-.102,.126,.23,13209680,S),I(a+o*.107,t-.617,3),q(a+o*.306,.111,t-.324))}else{const f=i==="counter",d=f?4:5,p=(o-.72)/d;for(let y=0;y<d;y++){const E=a-(o-.72)*.5+p*(y+.5),j=y===1;M(E,j?.116:.554,t+.04,p-.039,j?2.143:1.705,f?13798227:8493730,e1,f),c(E,1.634,t-.012,p-.03,.048,f?A:h,l),j||c(E,.02,t+.02,p,.526,f?A:6384496,T)}if(R(a,t,o-.12,f?5001821:3567728,!f),f){for(let y=0;y<8;y++){const E=(o-.622)/8,j=a-(o-.622)/2+E*(.5+y);k([j-E*.46,1.821+B()*.048,t-.483],[j+E*.46,1.819+B()*.049,t-.44],[j+E*.494,2.387,t-.509],[j-E*.494,2.387,t-.509],3688282,r1)}c(a,2.379,t-.515,o-.429,.038,A,l),D(a-o*.408,1.836,t-.59),I(a+o*.27,t-.674,2)}else c(a,2.303,t-.351,o-.782,.04,9815240,S),x||V(a+o*.381,t-.693,8033948);b(a,0,t-.294,o-.341,.096,.471,u)}}for(const s of[!0,!1]){U=s?(n,i,r)=>[15.17+r,i,n]:(n,i,r)=>[n,i,45.627-r];const e=s?40.3:20.1,o=s?10.6:9.8;c(e,.046,0,o,4.54,10262413),c(e,.019,-.019,o,.213,6052955,l),b(e,4.279,-.074,o,.124,.107,9670275),c(e,4.445,-.062,o,.092,5790818,l);const t=s?3.17:2.91;for(let n=-1;n<=1;n++){const i=e+n*t,r=n===0?13670753:n===1?s?3687244:5271940:2963778;if(M(i,2.252,-.044,t*.665,1.528,r,s?K:F),b(i,3.817,-.296,t*.745,.082,.334,g),c(i,3.864,-.297,t*.747,.022,11645872,l),b(i-t*.451,2.114,-.127,.103,1.942,.126,7829877),c(i,3.452,-.069,t*.686,.059,6449257,l),!n)for(const a of[-1,1])k([i+a*.998,2.264,-.071],[i+a*.653,2.264,-.071],[i+a*.412,3.731,-.071],[i+a*.99,3.731,-.071],4671305,T);(n===1||!s&&n===-1)&&q(i-.264,2.318,-.507),s&&n===-1&&c1(i,2.278,-.496,1.482)}C(e,2.211,-.003,o-.486),c(e,1.994,-.797,o-.498,.045,4869451,l);for(const n of[-1,1]){const i=e+n*(o*.5-.35);b(i,.032,-.242,.098,4.379,.096,8225407);for(const r of[.509,1.508,3.42,4.158])c(i,r,-.252,.154,.039,h,l);b(e+n*1.663,.083,-.516,.071,1.979,.162,5396059)}if(s)b(e-.227,0,-.683,1.529,.104,.694,6776930),M(e-.227,.123,-.061,1.226,1.833,4076585,K,!0),c(e-.227,.162,-.193,1.17,.894,5850163,T),c(e+.25,.822,-.23,.048,.294,11508086,l),c(e-.993,1.343,-.307,.128,.345,14914887,S),X(e+.72,-.182),M(e+2.892,.986,-.066,1.663,.728,4346724,F),I(e+1.342,-.491,3),q(e-2.165,.193,-.416);else{for(const n of[-1,1]){M(e+n*1.419,.917,-.068,1.81,.848,3359048,F);for(let i=-4;i<=4;i++)c(e+n*1.419+i*.202,.841,-.214,.024,.939,h,l)}b(e-3.537,.012,-.438,1.117,1.733,.439,7830654),c(e-3.537,.708,-.449,.98,.731,P,O),X(e+3.18,-.143)}}U=null;for(const[s,e,o]of[[4.77,72,4.57],[-32.95,70.05,5.58],[18.37,75,7.61]]){c(s,0,e,o,7.86,8356479),M(s,1.84,e-.07,o*.63,1.251,8807485),c(s,3.491,e-.06,.569,.085,11840984,S);for(const t of[-1,1])c(s+t*.37*o,.046,e-.035,.084,7.85,h,l),c(s+.29*t*o,.628,e-.116,.629,1.221,5204594,F);c(s,2.031,e-.142,1.057,.049,9608068,S),M(s,5.87,e-.05,o*.718,1.366,3231845)}for(const s of[-1,1]){const e=4.81+s*1.33;m(e,0,63.5,8.493,5.76,7432794);for(let o=0;o<4;o++){const t=63.812+o*1.913;m(e-s*.02,1.18,t,1.21,1.382,o%3?2439494:7360563,F),m(e-s*.042,.58,t,.085,4.916,h,l),m(e-s*.056,3.57,t,1.59,.186,u,l)}}for(const[s,e]of[[5.2,62.91],[4.1,63.41],[4.8,65.3]])b(s,0,e,.086,.738,.09,P),c(s,.61,e-.014,.098,.078,14392632,l);const i1=[-54,-35.7,-21.32,-7.98,4.4,18.93,33.6,49.86];for(const[s,e]of i1.entries()){if(e!==4.4){b(e,0,59.03,.155,7.315,.161,8750981);for(let i=0;i<5;i++)c(e,.191+i*.185,59.03-.008,.167,.089,i%2?13407016:P,l);for(const i of[6.56,7.04])b(e,i,59.03-.067,1.733,.081,.111,g);b(e+.312,5.29,59.03+.025,.435,.748,.338,h),s%2===0&&(m(e,4.826,59.03-.81,.84,.061,u,l),b(e,4.728,59.03-1.045,.341,.119,.564,g),c(e,4.698,59.03-1.045,.296,.046,13552592,S))}if(!s)continue;const t=i1[s-1],n=e-t;for(const[i,r,a]of[[7.15,.48,.022],[6.69,.42,.021],[5.61,.59,.042],[5.45,.67,.021]]){const v=x=>[t+n*x,i-4*x*(1-x)*r,59.13];for(let x=0;x<7;x++){const f=v(x/7),d=v((x+1)/7);k(f,d,[d[0],d[1]+a,d[2]],[f[0],f[1]+a,f[2]],2171689,l)}}}_(4.4,4.172,59.61,4.768,4.695,59.118,.055,h),_(4.768,4.695,59.118,5.267,4.695,58.714,.055,h),b(5.253,4.651,58.527,.601,.104,.316,h),c(5.253,4.594,58.523,.523,.065,13360612,S),c(5.253,4.726,58.515,.526,.037,u,l);const Q=new w.BufferGeometry;Q.setAttribute("position",new w.Float32BufferAttribute(G,3)),Q.setAttribute("uv",new w.Float32BufferAttribute(L,2)),Q.setAttribute("finish",new w.Uint8BufferAttribute(W,4,!0)),Q.setIndex(Z);const t1=new w.Mesh(Q,A1());return t1.name="street_shops",t1.matrixAutoUpdate=!1,t1}export function spill(G){const L=[],W=[],Z=[],B=[],U=[],k=[.47,.763,1],c=[1,.51,.205],N=[1,.276,.087],m=(u,g,h,M,C,q,D,V=0)=>{const I=L.length/3;for(const[J,R]of[[0,0],[1,0],[1,1],[0,1]])L.push(u,g-1.2,h),W.push(J,R),B.push(M,C,V),Z.push(q[0]*D,q[1]*D,q[2]*D);U.push(I,I+1,I+2,I,I+2,I+3)};for(const[u,g,h,M]of[[-11.37,60.78,1.42,c],[21.715,60.73,1.38,c],[8.96,60.54,1.56,k],[-28.67,61.48,1.56,k]])m(u,h,g-.72,3.41,2.17,M,.046),m(u,.013,59.37,3.47,1.12,M,.048,2),m(u,-.009,57.78,3.93,3.08,M,.019,2);for(const[u,g]of[[2.883,59.768],[-13.255,60.03],[19.676,59.98]])m(u,2.086,g,.92,.87,N,.196),m(u,1.337,g-.331,.76,1.09,c,.066,1);m(1.49,1.147,60.11,2.26,.892,c,.089),m(8.9,1.491,60.23,2.45,1.21,k,.055),m(4.76,2.29,65.11,.672,1.088,k,.127);for(const[u,g,h]of[[5.837,2.53,60.09],[4.804,2.13,71.804]])m(u,g,h,1.39,1.704,N,.125),m(u,.015,59.41,1.77,.95,N,.038,2);for(const[u,g,h,M]of[[-12.1,6.01,49.6,1.3],[5.253,4.621,58.62,1.3],[-21.32,4.726,57.925,.815],[33.6,4.726,57.925,.63],[-54,4.726,57.925,.63]])m(u,g,h,M*1.31,M*.96,k,.239),m(u,g*.514,h,M*1.946,g*.5,k,.026,1),m(u,-.017,h,M*2.534,M*1.834,k,.033,2);for(const[u,g]of[[-20.837,60.17],[11.15,59.73],[-25.897,60.66],[12.831,47.815]])m(u,1.409,g,.973,1.018,k,.082);m(-7.401,.015,59.41,2.57,.998,c,.012,2),m(14.794,2.758,39.315,.89,.9,c,.201),m(14.576,4.202,40.266,2.642,1.687,c,.037),m(20.12,4.15,46.323,2.432,1.432,c,.04);for(const[u,,g,h,M]of m1){const C=Math.cos(M),q=Math.sin(M);for(const[D,V,I]of g1(u))for(const J of[-1,1]){const R=D+Math.sign(D)*.036,_=I*J;m(g+C*R+q*_,V-.02,h-q*R+C*_,.416,.326,N,1.04,3)}}const b=new w.BufferGeometry;for(const[u,g,h]of[["position",L,3],["color",Z,3],["uv",W,2],["spread",B,3]])b.setAttribute(u,new w.Float32BufferAttribute(g,h));b.setIndex(U);const P=new w.ShaderMaterial({uniforms:{mist:s1.noise,signal:G},transparent:!0,depthWrite:!1,blending:w.AdditiveBlending,vertexShader:`
      attribute vec3 spread, color;
      uniform vec2 signal;
      varying vec3 light, shape;
      varying vec2 world;
      void main(){
        shape=vec3(uv*2.-1.,spread.z);
        vec2 d=shape.xy*spread.xy;
        vec4 pos=modelViewMatrix*vec4(position,1.);
        float gain=1.;
        if(spread.z>2.5){
          if (signal.y<=0. || abs(position.x-signal.x)>=2.57) {
            gl_Position=vec4(2.,2.,2.,1.);
            return;
          }
          gain=signal.y;
          shape.z=0.;
          pos.xy+=d;
        } else if(spread.z>1.5)pos+=modelViewMatrix*vec4(d.x,0.,-d.y,0.);
        else pos.xy+=d;
        world=position.xz+d;
        light=color*gain*smoothstep(2.,8.,-pos.z);
        gl_Position=projectionMatrix*pos;
      }`,fragmentShader:`
      varying vec3 light, shape;
      varying vec2 world;
      uniform sampler2D mist;
      void main(){
        vec2 d=shape.xy;
        float weight=1.;
        if(shape.z>1.5) weight=.09+.89*texture2D(mist,world*.543).b;
        else if(shape.z>.5) {
          d.x /= .74-.53*d.y;
          weight=.58+.47*d.y;
          d.y*=.76;
        }
        float a=max(0.,1.-dot(d,d));
        a=a*a*(shape.z<.5 ? 1./(1.+22.*dot(d,d)) : weight);
        gl_FragColor=vec4(light*a,1.);
      }`}),A=new w.Mesh(b,P);return A.name="street_spill",A.matrixAutoUpdate=!1,A.renderOrder=1,A}
