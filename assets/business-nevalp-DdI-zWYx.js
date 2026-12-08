import"./config-xfOia2pf.js";import{a as e,g as t,o as n,r,s as i,t as a}from"./kit-ClAYkVVk.js";import{n as o,t as s}from"./gl-BjiWs92e.js";/* empty css               */import{n as c,t as l}from"./brand-DZ7uvJZX.js";var u={picture:t.mountainWide,shape:2688/1520,ridge:[.679,.808]},d={picture:t.mountain,shape:.8,ridge:[.74,.875]},f=(e,t)=>e>t*.95?u:d;function p(e,t,{shape:n}){let r=e/t;if(n>1){let e=Math.max(.84,Math.min(1,n/r));return[e*r/n,e,.5,.5]}let i=Math.max(.74,r/n);return[i,Math.max(1,i*n/r),.5,0]}var m=`
uniform sampler2D uPane;
uniform sampler2D uWords; // the brand's words, where the screen has them
uniform vec2 uFit;      // how much of the picture the screen shows, across and up
uniform vec2 uAnchor;   // the point that stays put
uniform float uFlutes;  // how many flutes across the screen
uniform float uShift;   // where they are, sideways
uniform float uSwell;   // how much each flute squeezes what it shows
uniform float uClear;   // 0: glass everywhere, 1: none left

// The picture where the screen shows it, with the words over it. Past its
// sides it is mirrored; past its top the sky goes on.
vec3 pane(vec2 uv) {
  vec2 q = (uv - uAnchor) * uFit + uAnchor;
  q.x = 1.0 - abs(1.0 - abs(q.x));
  vec4 words = texture2D(uWords, clamp(uv, 0.0, 1.0));
  return mix(texture2D(uPane, clamp(q, 0.001, 0.999)).rgb, words.rgb, words.a);
}

// The same through the glass.
vec3 through(vec2 uv) {
  float across = uv.x * uFlutes + uShift;
  float f = fract(across) - 0.5;                                 // -0.5 to 0.5 across a flute
  float middle = (floor(across) + 0.5 - uShift) / uFlutes - 0.5; // the flute's centre, from the screen's
  // The glass goes flute by flute, and fades rather than bending less: a flute
  // halfway between would smear its strip into a single column.
  float glass = smoothstep(-0.1, 0.0, abs(middle) - uClear * 0.72);
  if (glass <= 0.0) return pane(uv);
  vec2 at = uv + vec2(-f * uSwell / uFlutes, 0.0);                  // what the flute shows, flipped
  vec2 split = vec2(f * 0.45 / uFlutes, 0.0);                    // red and blue part at the edges
  vec3 seen = vec3(pane(at + split).r, pane(at).g, pane(at - split).b);
  // Light caught by each flute's edge, a shade on the other side.
  seen += (smoothstep(0.44, 0.5, f) - 0.5 * smoothstep(0.44, 0.5, -f)) * 0.07;
  return mix(pane(uv), seen, glass);
}`;function h(e,t,n,r){let i=Object.assign(document.createElement(`canvas`),{width:n,height:r}),a=i.getContext(`2d`),o=n/t.clientWidth,s=e.getBoundingClientRect(),c=0,l=0;for(let n=e;n&&n!==t;n=n.offsetParent)c+=n.offsetLeft,l+=n.offsetTop;let u=document.createRange(),d=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);for(let e;e=d.nextNode();){let t=getComputedStyle(e.parentElement);a.font=`${t.fontWeight} ${parseFloat(t.fontSize)*o}px ${t.fontFamily}`,a.fillStyle=t.color;let n=a.measureText(`x`).fontBoundingBoxAscent,r=t.textTransform===`uppercase`?e.data.toUpperCase():e.data;for(let t=0;t<r.length;t++){u.setStart(e,t),u.setEnd(e,t+1);let i=u.getBoundingClientRect();i.width&&a.fillText(r[t],(c+i.left-s.left)*o,(l+i.top-s.top)*o+n)}}return i}function g(e,t,{over:n,words:r},a){let o={shift:0,pointer:0,shown:null,size:``},s=i(),c=t=>{o.pointer=t.clientX/innerWidth*1.6,e.wake()};return n.addEventListener(`pointermove`,c,{signal:a}),n.addEventListener(`pointerdown`,c,{signal:a}),e.sampler(`uPane`,t),e.sampler(`uWords`,t+1),e.paint(t+1,document.createElement(`canvas`)),document.fonts.ready.then(()=>(o.size=``,e.wake())),{step(i,a,c,l){let u=f(a,c);u!==o.shown&&e.texture(t,(o.shown=u).picture,{large:!0,first:!0}),o.size!==`${a} ${c}`&&(o.size=`${a} ${c}`,e.paint(t+1,h(r,n,a,c)));let[d,m,g,_]=p(a,c,u);e.set(`uFit`,d,m),e.set(`uAnchor`,g,_);let v=e.canvas.clientWidth;e.set(`uFlutes`,Math.round(v/Math.min(42,Math.max(28,v*.03))));let y=l<1,b=o.pointer+(s?0:.9*Math.sin(i/2300)+i*12e-5);return o.shift+=(b-o.shift)*.08,e.set(`uShift`,o.shift),e.set(`uSwell`,s?1.7:1.7+.22*Math.sin(i/1700)),e.set(`uClear`,l),y&&(!s||Math.abs(b-o.shift)>.001)},ridge(e,t){let n=f(e,t),[r,i,a,o]=p(e,t,n);return[Math.min(.88,Math.max(.12,(n.ridge[0]-a)/r+a)),(n.ridge[1]-o)/i+o]}}}function _(){let{picture:t}=f(innerWidth,innerHeight);return e(t,{alt:``,sizes:`100vw`,eager:!0})}var v=[{metres:3200,line:`Ice. Still air. This is where it starts.`,picture:t.glacier},{metres:2500,line:`Rock, light, nothing extra.`,picture:t.rock},{metres:1500,line:`The air softens. The forest wakes up.`,picture:t.forest},{metres:400,line:`The lake, the city, the morning.`,picture:t.lake},{metres:0,line:`You. One drop of Glacier Serum.`}],y=v.filter(e=>e.picture),b=`
precision highp float;
uniform sampler2D uA;
uniform sampler2D uB;
uniform float uTop;      // 1 while the picture leaving is the bottle behind its glass
uniform float uMix;      // how far the next step's picture has come up from below
uniform float uVeil;     // how far the landscape has paled toward the page's white
uniform vec2 uCover;     // the picture's part that fills the canvas (cover)
uniform float uAspect;   // the canvas, width / height
uniform float uPixel;    // one pixel, in heights
uniform vec3 uDrop;      // the drop: x, y (0–1 of the canvas), radius (in heights)
uniform vec3 uShape;     // its width and height (in radii), and how much its tail narrows
uniform vec2 uTremble;   // the wave round its outline: how deep, and where it is
uniform float uTime;     // seconds, for the bubbles inside it
uniform float uDropFade; // 1: the drop is there, 0: it has melted into the screen
uniform float uRipple;   // 0–1 once the drop has touched the screen, else below 0
uniform vec4 uSmall[8];  // the small drops: x, y, radius (0: none), and how much each is stretched by its fall
uniform float uPlip[8];  // each small drop's own ripple, counted like uRipple
varying vec2 vUv;
${m}

// The steps are stacked: going down, a picture leaves by the top and the next
// one follows it up.
vec3 scene(vec2 uv) {
  float y = uv.y - uMix;
  vec2 here = clamp((vec2(uv.x, y) - 0.5) * uCover + 0.5, 0.001, 0.999);
  vec2 below = clamp((vec2(uv.x, y + 1.0) - 0.5) * uCover + 0.5, 0.001, 0.999);
  vec3 above = uTop > 0.5 ? through(vec2(uv.x, y)) : texture2D(uA, here).rgb;
  vec3 colour = mix(above, texture2D(uB, below).rgb, step(y, 0.0));
  return mix(colour, vec3(0.965, 0.969, 0.969), uVeil);
}

void main() {
  vec2 uv = vUv;
  vec2 p = vec2((uv.x - uDrop.x) * uAspect, uv.y - uDrop.y); // from the drop's centre, in heights

  // The ripple: a ring that widens from where the drop touched, bending what it crosses.
  float shine = 0.0;
  if (uRipple >= 0.0) {
    float far = length(p);
    float front = uRipple * 1.5;
    float ring = exp(-pow((far - front) * 6.0, 2.0)) * (1.0 - uRipple);
    float wave = sin((far - front) * 42.0) * ring;
    uv += normalize(p + 0.00001) * wave * 0.02 / vec2(uAspect, 1.0);
    shine = wave * 0.05;
  }
  // The small drops' ripples: smaller rings, each from where its drop touched.
  vec2 push = vec2(0.0);
  for (int i = 0; i < 8; i++) {
    float gone = uPlip[i];
    if (gone < 0.0) continue;
    vec2 d = vec2((vUv.x - uSmall[i].x) * uAspect, vUv.y - uSmall[i].y);
    float far = length(d);
    float front = gone * (0.2 + uSmall[i].z * 6.0);
    float ring = exp(-pow((far - front) * 11.0, 2.0)) * (1.0 - gone);
    float wave = sin((far - front) * 70.0) * ring;
    push += normalize(d + 0.00001) * wave * 0.012 / vec2(uAspect, 1.0);
    shine += wave * 0.04;
  }
  uv += push;
  vec3 colour = scene(uv) + shine;

  // The small drops, simpler lenses: what is behind each shows in it upside
  // down, with a dark rim, a line of light on it and one reflection.
  for (int i = 0; i < 8; i++) {
    float size = uSmall[i].z;
    if (size <= 0.0) continue;
    float pull = uSmall[i].w;
    vec2 d = vec2((uv.x - uSmall[i].x) * uAspect, uv.y - uSmall[i].y) / (size * vec2(inversesqrt(1.0 + pull), 1.0 + pull));
    float far = length(d);
    if (far >= 1.0) continue;
    float depth = sqrt(1.0 - far * far);
    vec2 bend = d * (0.09 + 0.16 * (1.0 - depth)) / vec2(uAspect, 1.0);
    vec3 inside = mix(scene(uSmall[i].xy - bend), vec3(0.80, 0.90, 0.94), 0.10);
    inside *= 1.0 - 0.40 * smoothstep(0.66, 0.96, far);
    inside += 0.18 * smoothstep(0.94, 0.99, far);
    inside += 0.30 * smoothstep(0.35, 0.95, dot(d / max(far, 0.001), vec2(0.53, -0.85))) * smoothstep(0.30, 0.72, far) * (1.0 - smoothstep(0.80, 0.93, far));
    inside += 0.80 * smoothstep(0.30, 0.12, length((d - vec2(-0.36, 0.42)) * vec2(1.0, 1.8)));
    float there = uPlip[i] < 0.0 ? 1.0 : 1.0 - smoothstep(0.0, 0.2, uPlip[i]); // it melts into the screen it touched
    colour = mix(colour, inside, (1.0 - smoothstep(1.0 - 2.5 * uPixel / size, 1.0, far)) * there);
  }

  // The drop: a little taller than wide, longer and narrower at its tail the
  // faster it falls, its outline trembling after a jolt.
  float radius = uDrop.z;
  if (radius > 0.0 && uDropFade > 0.0) {
    vec2 q = p / (radius * uShape.xy);
    q.x *= 1.0 + uShape.z * q.y;
    q /= 1.0 + uTremble.x * cos(3.0 * atan(q.y, q.x) + uTremble.y);
    float far = length(q);
    if (far < 1.0) {
      float depth = sqrt(1.0 - far * far);
      vec2 around = q / max(far, 0.001);
      vec2 light = vec2(-0.53, 0.85);                                // where the light comes from
      float small = 1.0 - smoothstep(0.09, 0.26, radius);            // the details fade as it comes close
      // A drop is a lens: the whole landscape shows in it upside down, squeezed
      // at the rim, whatever the drop's size; its colours part there.
      float field = min(1.0, uAspect) * (0.24 + 0.3 * (1.0 - depth));
      vec2 bend = q * field / vec2(uAspect, 1.0);
      float part = 0.03 + 0.1 * far * far * far;
      vec3 inside = vec3(scene(uDrop.xy - bend * (1.0 - part)).r, scene(uDrop.xy - bend).g, scene(uDrop.xy - bend * (1.0 + part)).b);
      inside = mix(inside, vec3(0.80, 0.90, 0.94), 0.10);            // the serum's tint
      // A few bubbles of air rise slowly inside it.
      for (int i = 0; i < 5; i++) {
        float n = float(i);
        vec2 centre = vec2(sin(n * 12.9 + 1.0) * 0.42, fract(n * 0.37 + uTime * (0.02 + 0.008 * n)) * 1.5 - 0.75);
        vec2 b = (q - centre) / (0.035 + 0.022 * fract(n * 0.71));
        float there = (1.0 - smoothstep(0.55, 0.85, length(centre))) * small;
        inside *= 1.0 - 0.3 * there * smoothstep(1.0, 0.86, length(b)) * smoothstep(0.5, 0.86, length(b));
        inside += 0.45 * there * smoothstep(0.4, 0.1, length(b - vec2(-0.3, 0.35)));
      }
      inside *= 1.0 - 0.42 * smoothstep(0.70, 0.96, far);            // a dark ring near the edge
      inside += 0.16 * smoothstep(0.955, 0.99, far);                 // and a thin line of light on it
      // The light it gathers, a crescent on the far side.
      inside += vec3(1.0, 0.99, 0.95) * 0.34 * smoothstep(0.35, 0.95, dot(around, -light)) * smoothstep(0.30, 0.72, far) * (1.0 - smoothstep(0.80, 0.93, far));
      // The sky on its skin, toward the light.
      vec3 sky = mix(vec3(0.72, 0.80, 0.88), vec3(1.0), smoothstep(-0.3, 0.9, around.y));
      inside = mix(inside, sky, 0.5 * pow(1.0 - depth, 3.0) * smoothstep(-0.6, 0.6, dot(around, light)));
      // A window's reflection, bent round it, with its glazing bar.
      vec2 g = q - vec2(-0.36, 0.42);
      g = vec2(dot(g, vec2(0.76, 0.65)), dot(g, vec2(-0.65, 0.76)));
      g.y += g.x * g.x * 0.9;
      float shine = smoothstep(0.02, 0.0, max(abs(g.x) - 0.17, abs(g.y) - 0.075));
      shine *= 0.3 + 0.7 * smoothstep(0.004, 0.014, abs(g.x));
      inside += 0.85 * shine * small;
      inside += 0.35 * smoothstep(0.09, 0.03, length(q - vec2(0.40, -0.46))) * small; // a second, small light
      float edge = 1.0 - smoothstep(1.0 - 2.5 * uPixel / radius, 1.0, far);
      colour = mix(colour, inside, edge * uDropFade);
    }
  }
  gl_FragColor = vec4(colour, 1.0);
}`,x=e=>Math.min(1,Math.max(0,e)),S=(e,t,n)=>{let r=x((n-e)/(t-e));return r*r*(3-2*r)},C=[{x:.31,y:.64,size:.034,at:.08,stiff:70,damp:6.5},{x:.7,y:.71,size:.024,at:.15,stiff:95,damp:7},{x:.63,y:.31,size:.04,at:.23,stiff:60,damp:6},{x:.23,y:.33,size:.02,at:.32,stiff:110,damp:7.5},{x:.79,y:.47,size:.03,at:.41,stiff:80,damp:6.5},{x:.41,y:.74,size:.017,at:.5,stiff:120,damp:8},{x:.15,y:.55,size:.028,at:.7,stiff:75,damp:6.5},{x:.87,y:.25,size:.022,at:.76,stiff:100,damp:7}],w=[.1,.042],T=.2,E=.74,D=[0,T,...y.map((e,t)=>T+.8*E*(t+1)/y.length),1];function O(t,r){let c=a(`section`,`nv-descent`),l=a(`div`,`nv-descent__stage`),u=a(`div`,`nv-descent__scene`),d=a(`div`,`nv-descent__dial`),f=a(`span`,`nv-descent__reading`),p=a(`span`,`nv-descent__scale`),m=a(`span`,`nv-descent__mark`);p.append(m);let h=a(`span`,`nv-descent__plate`);h.append(a(`span`,`nv-label`,`Altitude`),f),d.append(h,p);let O=[{metres:3200,head:r},...v],k=O.length-1,A=O.map(e=>{let t=a(`div`,e.head?`nv-descent__step nv-descent__step--head`:`nv-descent__step`);return e.head?t.append(e.head):t.append(a(`p`,`nv-label`,`${e.metres.toLocaleString(`en`)} m`),a(`p`,`nv-descent__line`,e.line)),t}),j=a(`p`,`nv-hint nv-descent__hint`,`Scroll to clear the glass`);l.append(u,...A,d,j);let M=D.map((e,t)=>{let n=a(`div`,`nv-descent__floor`);return n.style.setProperty(`--floor`,t),n});c.style.setProperty(`--floors`,D.length-1),c.append(...M,l);let N={from:0,between:0,mix:0,clear:0,form:0,grow:0,end:0,down:0},P=o(u,b,t),F=P?null:O.slice(0,-1).map(t=>u.appendChild(t.picture?e(t.picture,{alt:``}):_())),I=P&&g(P,y.length,{over:l,words:r},t);P&&y.reduce((e,t,n)=>P.texture(n,t.picture,{large:!0,after:e}),void 0);let L=i(),R=0,z=-1,B=0,V=0,H=()=>V=performance.now();l.addEventListener(`pointermove`,H,{signal:t});let U=new Map,W=(e,t,n)=>{let r=`${t} ${n}`;U.get(e)?.[t]!==r&&(U.set(e,{...U.get(e),[t]:r}),e.style[t]=n)};function G(e){let t=x((e-T)/.8),n=x(t/E)*(k-1),r=Math.min(k-2,Math.floor(n)),i=n-r,a=x((t-E)/.26),o=l.clientHeight,s=B?i:S(.2,.8,i);Object.assign(N,{from:r,between:i,mix:s,clear:S(.02,.13,e),form:S(.14,.2,e),grow:S(.23,.73,a),end:a,down:x(t/E)});let c=(e,t)=>{let n=t===r?-N.mix:t===r+1?1-N.mix:null;W(e,`visibility`,n===null?`hidden`:`visible`),n!==null&&W(e,`transform`,`translateY(${(n*o).toFixed(1)}px)`)};F?.forEach(c);let u=t<E?O[r].metres+(O[r+1].metres-O[r].metres)*i:400*(1-S(0,.615,a)),p=`${Math.round(u/10)*10} m`.replace(/\B(?=(\d{3})+(?!\d))/g,`,`);f.textContent!==p&&(f.textContent=p),m.style.setProperty(`--at`,(u/3200).toFixed(4)),A.forEach((e,t)=>{let n=t===O.length-1;n?W(e,`visibility`,`visible`):c(e,t),t?W(e,`opacity`,(n?S(.385,.69,a):1-S(.077,.385,a)).toFixed(3)):W(e,`opacity`,+!P)}),W(d,`opacity`,N.form.toFixed(3)),W(j,`opacity`,(1-S(.02,.07,e)).toFixed(3))}let K=-1,q={at:0,scroll:scrollY,speed:0,stretch:0,pace:0},J=C.map(()=>({y:1.2,pace:0,touched:-1}));P?.run((e,t,n)=>{let r=q.at?Math.min(.05,(e-q.at)/1e3):0;q.at=e,z!==R&&(z=z<0||L||!r?R:z+(R-z)*(1-Math.exp(-r/.11)),Math.abs(R-z)<5e-5&&(z=R),G(z)),N.end>=.73&&K<0&&(K=e),N.end<.42&&(K=-1);let i=K<0?-1:L?1:Math.min(1,(e-K)/1900),a=N.from===0;P.set(`uTop`,+!!a),a||P.sampler(`uA`,N.from-1),P.sampler(`uB`,Math.min(k-1,N.from+1)-1);let o=I.step(e,t,n,N.clear);if(P.set(`uMix`,N.mix),P.set(`uVeil`,K<0?0:.4*S(.3,1,i)),P.set(`uCover`,...s(t,n,16/9)),P.set(`uAspect`,t/n),P.set(`uPixel`,1/n),r&&!L){let e=(scrollY-q.scroll)/innerHeight/r;q.speed+=(e-q.speed)*Math.min(1,r*10);let t=Math.min(.34,Math.abs(q.speed)*.11);q.pace+=((t-q.stretch)*170-q.pace*6.5)*r,q.stretch+=q.pace*r}q.scroll=scrollY;let c=Math.max(-.3,L?0:q.stretch+.018*Math.sin(e/390));P.set(`uShape`,1/Math.sqrt(1+c),1.07*(1+c),Math.max(0,c)*.9*Math.sign(q.speed)),P.set(`uTremble`,L?0:.005+Math.min(.06,Math.abs(q.pace)*.05),e/260),P.set(`uTime`,L?0:e/1e3%600);let l=L?0:Math.sin(e/900)*.008,u=L?0:Math.sin(e/700)*.005,[d,f]=I.ridge(t,n),p=N.from===0?S(0,.9,N.between):1;P.set(`uDrop`,d+(.5-d)*p+l/(t/n),f+(.48-f)*p+u,.058*N.form+N.grow*N.grow*.5);let m=z!==R||e-V<1500||K>=0&&i<1||Math.abs(q.pace)>.02,h=B?.02:0;return C.forEach((t,n)=>{let i=J[n],a=N.down+h>=t.at,o=w[0]+w[1]*n;N.end>=o&&i.touched<0&&(i.touched=e),N.end<o-.04&&(i.touched=-1);let s=i.touched<0?-1:L?1:Math.min(1,(e-i.touched)/1500),c=a?t.y:1.2;a&&!L&&s<0&&(c+=Math.max(-.12,Math.min(.12,q.speed*.001/t.size))),L||!r?i.y=c:(i.pace+=((c-i.y)*t.stiff-i.pace*t.damp)*r,i.y+=i.pace*r),(Math.abs(i.pace)>.02||s>=0&&s<1)&&(m=!0);let l=L?0:Math.sin(e/(800+130*n)+n*2.1)*.004,u=1+.5*S(o-.08,o,N.end)+Math.max(0,s)*.8;P.set(`uSmall[${n}]`,t.x+l,i.y,t.size*u,L?0:Math.min(.6,Math.abs(i.pace)*.35)),P.set(`uPlip[${n}]`,s)}),P.set(`uDropFade`,K<0?1:1-S(0,.22,i)),P.set(`uRipple`,i),P.pace(m?0:30),!L||o||m});let Y=!1,X,Z=()=>{clearTimeout(X),X=setTimeout(()=>{if(!B||Y)return;let e=c.getBoundingClientRect();if(e.top>=0||e.bottom<=0)return;let t=[...D.map((e,t)=>t*B),e.height].reduce((t,n)=>Math.abs(n+e.top)<Math.abs(t+e.top)?n:t);Math.abs(t+e.top)>2&&scrollBy({top:t+e.top,behavior:L?`instant`:`smooth`})},160)};addEventListener(`touchstart`,()=>Y=!0,{passive:!0,signal:t});for(let e of[`touchend`,`touchcancel`])addEventListener(e,e=>(Y=e.touches.length>0,Z()),{passive:!0,signal:t});let Q=!1;return n(c,(e,t)=>{if(B=Math.max(0,M[1].getBoundingClientRect().top-t.top),B){let n=Math.min(D.length-1,Math.max(0,-t.top/B)),r=Math.min(D.length-2,Math.floor(n));e=D[r]+(D[r+1]-D[r])*x((n-r-.01)/.98),Z()}document.documentElement.classList.toggle(`nv-floors`,t.bottom>1),R=e,Q||(Q=!0,z=-1),H(),P?P.wake():G(e)},t),c}function k(){let e=a(`div`,`nv-head`);return e.append(a(`p`,`nv-label`,`Swiss alpine skincare`),a(`h1`,`nv-name`,`NEVALP`),a(`p`,`nv-product`,`Glacier Serum`),a(`p`,`nv-line`,`Made where the air is still.`)),e}function A(){let n=a(`section`,`nv-product-block`),r=a(`figure`,`nv-product-block__picture`);r.append(e(t.packshot,{alt:`NEVALP Glacier Serum, 30 ml`,sizes:`(min-width: 900px) 42vw, 100vw`}));let i=a(`div`,`nv-product-block__text`);return i.append(a(`p`,`nv-label`,`Glacier Serum · 30 ml`),a(`p`,`nv-product-block__line`,`A light serum, cool to the touch. Swiss alpine skincare, 30 ml.`)),i.dataset.reveal=``,n.append(r,i),n}function j(e){let n=r({films:t.loop,title:`Film`},e);return n.classList.add(`nv-film`),n}function M(e){let t=a(`section`,`nv-finale`),n=a(`p`,`nv-finale__line`,`One drop`),r=a(`span`,`nv-drop`);n.append(r),t.append(n,a(`p`,`nv-name nv-name--small`,`NEVALP`),c(`nevalp`));let i=new IntersectionObserver(([e])=>{e.isIntersecting&&(r.classList.add(`is-falling`),i.disconnect())},{threshold:.6});return i.observe(n),e.addEventListener(`abort`,()=>i.disconnect()),t}l({slug:`nevalp`,shop:!0,made:`9 visuals, a film that loops, and two effects drawn in code: the fluted glass and the drop.`,render(e,t){e.append(O(t,k()),A(),j(t),M(t))}});