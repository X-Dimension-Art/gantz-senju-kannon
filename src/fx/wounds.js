export function cutSkin(e){return e.map=null,e.color.set(3932937),e.roughness=.25,e.envMapIntensity=.24,e.normalScale&&e.normalScale.setScalar(.23),e.onBeforeCompile=o=>{o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vTissue;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vTissue = (uv - .5) / .47;`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vTissue;`).replace("#include <opaque_fragment>",`
      {
        vec2 p = vTissue;
        float r = length(p), fold = sin(p.x * 9. + p.y * 4.) * cos(p.y * 6. - p.x * 2.);
        float grain = .5 + .5 * sin(37. * p.x + 12. * p.y + 7. * fold) * cos(23. * p.y - 2. * fold);
        float crest = smoothstep(.08, .57, r) * (1. - smoothstep(.78, 1.02, r));
        float fibres = clamp(.20 + .35 * crest + .23 * grain + .28 * fold, 0., 1.);
        vec3 v = normalize(vViewPosition), n = normalize(mix(nonPerturbedNormal, normal, .56));
        n = normalize(n + .11 * vec3(sin(19.*p.y + fold), cos(22.*p.x + 2.*fold), .2*grain));
        vec3 reflected = reflect(-v, n);
        float key = smoothstep(-.5, .82, dot(n, vec3(.43,.73,.53)));
        float wet = smoothstep(.89, .996, dot(reflected, normalize(vec3(.34,.67,.66))));
        wet += .63 * smoothstep(.93, .995, dot(reflected, normalize(vec3(-.73,.40,.43))));
        wet *= smoothstep(.19,.40,r) * (1. - .68 * smoothstep(.83,1.,r));
        float rim = pow(1. - clamp(dot(n, v), 0., 1.), 4.);
        vec3 clotted = mix(vec3(.004,.0004,.0008), vec3(.044,.0015,.0029), fibres);
        outgoingLight = clotted * (.57 + .65 * key) + min(outgoingLight * .055, vec3(.012,.003,.004));
        outgoingLight += vec3(.47,.34,.33) * wet * wet * (.18 + .82 * grain)
          + vec3(.15,.044,.045) * rim * (.24 + .5 * grain);
        #ifdef FIGURE_KEY
          foeRim *= .05;
        #endif
      }
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"cut-fibres",e}export const seep=`
if ( vArm > .001 || (uNeckFlow > .001 && vCP.y > 1.67 && abs(vCP.x) < .28 && vCP.z > .10) ) {
  float wet = 0., bead = 0.;
  float n = sN(vCP * 40.) - .5;
  if (vArm > .001 && vCP.y < 1.68) {
    vec3 p = vec3(abs(vCP.x), vCP.yz) - vec3(.539,1.128,.298);
    if (p.z + .284 * p.y < -.172) p -= vec3(.103,-.014,-.365);
    float h = dot(p, vec3(-.10345,.95685,-.27154));
    float angle = atan(p.z + .284 * p.y, p.x + .108 * p.y);
    float width = .034 + .011 * sin(angle * 3. + .61) + .018 * n;
    float wave = 4. * angle + .62 * sin(3. * angle - 1.7) + 2.9 * h + .65 * n;
    float len = .078 + vArm * (.165 + .095 * sin(2. * angle + 1.2) + .045 * cos(3. * angle));
    float tip = 1. - smoothstep(len - .035, len + .006, h);
    float strand = smoothstep(.56, .972, cos(wave)) * tip;
    bead = smoothstep(.87, .99, cos(wave)) * tip;
    wet = max(1. - smoothstep(width - .005, width + .041, h), strand);
  } else if (uNeckFlow > .001) {
    float h = 2.395 - vCP.y;
    float x = vCP.x + .010 * sin(18. * h) + .013 * n;
    float band = (1. - smoothstep(.133, .189, abs(x))) * smoothstep(.125, .26, vCP.z);
    float end = .10 + uNeckFlow * (.30 + .14 * sin(x * 56.) + .17 * cos(x * 92.));
    float edge = smoothstep(.1, .76, sin(x * 99. + .5 * sin(13. * h) + 2. * n));
    float stream = (1. - smoothstep(end - .06, end + .025, h)) * edge;
    wet = band * max(stream, 1. - smoothstep(.08 + .05 * n, .24, h));
    bead = stream * band;
  }
  if (wet > .001) {
    vec3 v = normalize(vViewPosition), n0 = normalize(mix(normal, nonPerturbedNormal, .48));
    float light = smoothstep(-.38,.92,dot(n0, vec3(.48,.72,.48)));
    float spot = smoothstep(.92,.995,dot(reflect(-v,n0),normalize(vec3(.43,.72,.61))));
    vec3 pool = vec3(.022,.0007,.0014) * (.72 + light + .47 * n) + min(outgoingLight * .049, vec3(.015,.004,.004));
    pool += vec3(.40,.27,.24) * spot * spot * (.31 + .5 * bead);
    outgoingLight = mix(outgoingLight, pool, wet);
    #ifdef FIGURE_KEY
      foeRim *= 1. - .94 * wet;
    #endif
  }
}`;
