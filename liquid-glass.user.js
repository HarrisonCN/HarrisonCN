// ==UserScript==
// @name         HarrisonCN · Liquid Glass
// @namespace    https://github.com/HarrisonCN
// @version      4.1.0
// @description  Adds a Liquid Glass button to the top right of the first card on the HarrisonCN profile. Press it to turn the whole page into liquid glass; press again or reload to go back.
// @match        https://github.com/*
// @grant        GM_xmlhttpRequest
// @grant        GM_addStyle
// @connect      raw.githubusercontent.com
// @connect      github.com
// @run-at       document-idle
// @noframes
// @homepageURL  https://github.com/HarrisonCN
// @downloadURL  https://raw.githubusercontent.com/HarrisonCN/HarrisonCN/main/liquid-glass.user.js
// @updateURL    https://raw.githubusercontent.com/HarrisonCN/HarrisonCN/main/liquid-glass.user.js
// ==/UserScript==


/*
 * The full-screen page turn uses the band of the Liquid Glass UI kit, https://github.com/bilalgursen/liquid-glass,
 * bundled below as LGTurn: the band's shader from glass-sweep.ts and the numbers of the kit site's theme switch.
 * The kit ports that band and those numbers from glimm (glimm.dev, Noman Ijaz). Both are MIT:
 *
 * MIT License. Copyright (c) 2026 Bilal Abdullah Gürşen. Copyright (c) Noman Ijaz (glimm).
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */

(function () {
var LGTurn=(()=>{var V=Object.defineProperty;var le=Object.getOwnPropertyDescriptor;var ce=Object.getOwnPropertyNames;var fe=Object.prototype.hasOwnProperty;var de=(o,t)=>{for(var i in t)V(o,i,{get:t[i],enumerable:!0})},me=(o,t,i,p)=>{if(t&&typeof t=="object"||typeof t=="function")for(let d of ce(t))!fe.call(o,d)&&d!==i&&V(o,d,{get:()=>t[d],enumerable:!(p=le(t,d))||p.enumerable});return o};var he=o=>me(V({},"__esModule",{value:!0}),o);var we={};de(we,{TURN:()=>X,canTurn:()=>j,turnPage:()=>oe});var pe=`
attribute vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }`,ge=`
precision mediump float;
uniform vec2  uRes;
uniform float uTime;
uniform float uProgress;    // 0..1 along the travel
uniform float uAlpha;
uniform float uTight;
uniform vec2  uTravel;      // where the crest starts and ends, in screens from the side it leaves
uniform float uFrom;        // 0 top, 1 bottom, 2 left, 3 right, 4 a ring from uOrigin
uniform vec2  uOrigin;      // where the ring opens, in pixels from the top left corner
uniform float uEdge;        // how far in from the edges its colour is left, in pixels (0: none)
uniform float uWake;        // how long the wake behind the front is, in pixels (0: a crest)
uniform float uLine;        // how thick the pale line at the front is, in pixels
uniform float uDots;        // how many specks of light the wake carries, 0..1
uniform float uDpr;
uniform float uLinger;      // how far past an edge the front is when its colour has gone, in screens
uniform vec4  uUnder;       // what a ring comes out from under: its centre and half size, in pixels (no size: nothing)
uniform float uUnderR;      // its corner radius, in pixels
uniform float uUnderA;      // 0..1, how much of it is still kept clear of the band
uniform float uDusk;        // 0..1, how much the page away from uOrigin darkens (while it leans in)
uniform float uTones;       // how far the colours run across the band and along it
uniform float uStops;       // 1: four colours of its own, 0: the palette
uniform vec3  uC0;
uniform vec3  uC1;
uniform vec3  uC2;
uniform vec3  uC3;
uniform float uHue;
uniform float uBrightness;
uniform float uSwell;
uniform float uCurve;       // how far the ends trail the middle, in screen heights
uniform float uCenter;      // where the curve centres, 0..1 across
uniform vec3  uPalA;
uniform vec3  uPalB;
uniform vec3  uPalC;
uniform vec3  uPalD;

#define PI 3.14159265359

vec3 pal(float t) {
  if (uStops < 0.5) return uPalA + uPalB * cos(2.0 * PI * (uPalC * t + uPalD));
  // Four colours in a ring, each run into the next.
  float f = fract(t) * 4.0;
  float k = smoothstep(0.0, 1.0, fract(f));
  if (f < 1.0) return mix(uC0, uC1, k);
  if (f < 2.0) return mix(uC1, uC2, k);
  if (f < 3.0) return mix(uC2, uC3, k);
  return mix(uC3, uC0, k);
}

// The page under the band darkens a little while it leans in, least at the point it leans towards.
vec4 dusked(vec4 c) {
  if (uDusk <= 0.0) return c;
  vec2 at = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  float near = exp(-distance(at, uOrigin) / (0.45 * min(uRes.x, uRes.y)));
  return vec4(c.rgb, c.a + (1.0 - c.a) * uDusk * (1.0 - near));
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  vec2 s = vec2(uv.x, 1.0 - uv.y);   // from the top left corner
  // What a ring comes out from under is left clear: the band is drawn around it, not over it.
  float clear = 1.0;
  if (uUnder.z > 0.0) {
    vec2 q = abs(s * uRes - uUnder.xy) - uUnder.zw + uUnderR;
    float edge = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - uUnderR;
    clear = mix(1.0, smoothstep(-0.5 * uDpr, 0.5 * uDpr, edge), uUnderA);
  }
  float pos = uTravel.x + uProgress * (uTravel.y - uTravel.x);
  float cross = s.x;
  float unit = uRes.y;   // what d is measured in, in pixels
  float d;
  if (uFrom > 3.5) {
    // A ring: how far out from where it opened, in screen heights.
    d = distance(s * uRes, uOrigin) / uRes.y - pos;
  } else {
    // A band: away from the side it leaves, down the screen from the top.
    bool sideways = uFrom > 1.5;
    float axis = sideways ? s.x : s.y;
    if (sideways) cross = s.y;
    if (mod(uFrom, 2.0) > 0.5) axis = 1.0 - axis;
    float shape = sideways ? uRes.x / uRes.y : uRes.y / uRes.x;
    if (sideways) unit = uRes.x;

    // The ends trail the middle on a parabola.
    float c = (cross - uCenter) / 0.5;
    float cc = clamp(c, -1.0, 1.0);
    d = axis - pos + uCurve * cc * cc;
    // Measured square to the band, not along its travel: its slanted ends would come out thinner.
    // Past the end of the curve (a band centred on something near a side of the screen runs
    // straight from there on) the measure is let go over a quarter of the screen, not at once:
    // the band would change its width along a line.
    float bend = 2.0 * uCurve * cc / 0.5 * (1.0 - smoothstep(1.0, 1.5, abs(c))) * shape;
    d /= sqrt(1.0 + bend * bend);
  }
  if (uWake > 0.5 && uStops > 0.5) {
    // A front with a wake. From the front back: a pale line, the light colour, the vivid one,
    // then the deep one thinning out; ahead of it, a faint dark haze.
    float far = d * unit;
    vec2 at = s * uRes;
    float turn = uFrom > 3.5 ? atan(at.y - uOrigin.y, at.x - uOrigin.x) / (2.0 * PI) : cross;
    float uneven = 1.0 + uTones * (sin(turn * 2.0 * PI * 3.0 + uTime * 0.6) * 0.18 + sin(turn * 2.0 * PI * 7.0 - uTime * 0.4) * 0.08);
    float b = max(-far, 0.0) / (uWake * uneven);
    float a = max(far, 0.0) / (uWake * 0.3);
    vec3 wakeCol = b < 0.07 ? mix(uC3, uC2, b / 0.07) : b < 0.22 ? mix(uC2, uC1, (b - 0.07) / 0.15) : mix(uC1, uC0, clamp((b - 0.22) / 0.4, 0.0, 1.0));
    float wakeA = step(far, 0.0) * min(0.9 * exp(-b * 4.5) + 0.35 * (1.0 - smoothstep(0.35, 1.0, b)), 1.0);
    float hazeA = step(0.0, far) * 0.45 * exp(-a * a * 1.6);
    vec3 rgb = uC0 * 0.45 * hazeA + wakeCol * wakeA;
    float alpha = hazeA + wakeA;

    // Specks of light in the wake, each in a cell of its own, coming and going.
    vec2 cell = floor(at / (16.0 * uDpr));
    float h = fract(sin(dot(cell, vec2(127.1, 311.7))) * 43758.5453);
    vec2 spot = (cell + 0.2 + 0.6 * vec2(fract(h * 17.0), fract(h * 71.0))) * 16.0 * uDpr;
    float speck = step(1.0 - uDots * 0.35, h) * (1.0 - smoothstep(0.5 * uDpr, 1.5 * uDpr, distance(at, spot)));
    speck *= (0.5 + 0.5 * sin(uTime * 3.0 + h * 40.0)) * step(far, 0.0) * (1.0 - smoothstep(0.1, 1.0, b));
    rgb = rgb * (1.0 - speck) + vec3(speck);
    alpha = alpha * (1.0 - speck) + speck;

    // The colour it leaves on the edges of the screen: pale as it arrives, then vivid, then deep, then gone.
    float behindIt = max(-d, 0.0);
    float inset = min(min(at.x, uRes.x - at.x), min(at.y, uRes.y - at.y)) / max(uEdge, 1.0);
    float age = clamp(behindIt / uLinger, 0.0, 1.0);
    vec3 rimCol = age < 0.12 ? mix(uC3, uC2, age / 0.12) : age < 0.4 ? mix(uC2, uC1, (age - 0.12) / 0.28) : mix(uC1, uC0, (age - 0.4) / 0.6);
    rimCol = mix(rimCol, uC0, clamp(inset * 0.6, 0.0, 1.0));
    float rimA = exp(-inset * inset) * smoothstep(0.0, 0.04, behindIt) * (1.0 - smoothstep(0.55, 1.0, age)) * step(0.5, uEdge);
    rgb = rgb * (1.0 - rimA) + rimCol * rimA;
    alpha = alpha * (1.0 - rimA) + rimA;

    // The line at the front, over all of it.
    float line = 0.85 * exp(-far * far / (uLine * uLine));
    rgb = rgb * (1.0 - line) + mix(uC3, vec3(1.0), 0.6) * line;
    alpha = alpha * (1.0 - line) + line;

    float k = min(uAlpha, 1.0);
    gl_FragColor = dusked(vec4(rgb * uBrightness * k, alpha * k) * clear);
    return;
  }

  float band = exp(-d * d * uTight);

  // The slope of the crest, as if it stood up from the page: the colours turn with it.
  float slope = -2.0 * d * uTight * band;
  vec3 N = normalize(vec3(0.0, -slope * 0.18, 1.0));

  // A short, faint wake behind the crest, and a halo while it is mid-screen.
  float behind = max(-d, 0.0);
  float trail = smoothstep(0.0, 0.08, behind) * (1.0 - smoothstep(0.12, 0.65, behind)) * 0.10;
  float halo = exp(-d * d * 2.5) * 0.05 * 4.0 * uProgress * (1.0 - uProgress);
  // The colour it leaves on the edges of the screen, where it has passed.
  vec2 px = s * uRes;
  float inset = min(min(px.x, uRes.x - px.x), min(px.y, uRes.y - px.y)) / max(uEdge, 1.0);
  float rim = exp(-inset * inset) * smoothstep(0.0, 0.12, behind) * step(0.5, uEdge);
  float intensity = clamp(max(band, trail) + halo * (1.0 - band) + rim, 0.0, 1.0);

  float ripple = sin(cross * 12.0 + uv.y * 3.0 + uTime * 0.40) * 0.015;
  float t = N.y * 0.08 + uv.y * 0.90 + cross * 0.16 + ripple + uHue + uTime * 0.04;
  // Several tones at once: the colours run across the band, front to back, and drift along it.
  float along = uFrom > 3.5 ? atan(s.y * uRes.y - uOrigin.y, s.x * uRes.x - uOrigin.x) / (2.0 * PI) : cross;
  t += uTones * (d * 2.4 + sin(along * 2.0 * PI * 2.0 + uTime * 0.30) * 0.14 + sin(along * 2.0 * PI * 5.0 - uTime * 0.22) * 0.06);
  // Neighbouring hues run into one another instead of standing in lanes (less so with tones on: they would run into one).
  float near = mix(0.18, 0.05, clamp(uTones, 0.0, 1.0));
  vec3 col = (pal(t) * 0.50 + pal(t - near) * 0.25 + pal(t + near) * 0.25) * uBrightness;

  vec3 H = normalize(normalize(vec3(0.35, 0.55, 0.9)) + vec3(0.0, 0.0, 1.0));
  float fresnel = pow(1.0 - clamp(N.z, 0.0, 1.0), 3.0);
  float spec = pow(clamp(dot(N, H), 0.0, 1.0), 80.0);

  // Weaker as it comes on and as it leaves the screen.
  float entry = mix(0.2, 1.0, 4.0 * uProgress * (1.0 - uProgress));
  float bodyA = intensity * uAlpha * entry;
  float high = band * uAlpha * entry * uSwell;
  vec3 emit = (col * fresnel * 0.55 + vec3(spec) * 1.1) * high;
  gl_FragColor = dusked(vec4(col * bodyA + emit, min(bodyA + (fresnel * 0.4 + spec * 0.9) * high, 1.0)) * clear);
}`,X={gather:620,hold:1,strike:1,snap:440,release:220,run:2700,tight:28,curve:.12,alpha:1.1,brightness:1.15,dim:1.15,swell:.15,tones:0,soft:1.2,dusk:.09,peek:.08,ramp:140,edge:0,palette:{a:[.3868,.4775,.9051],b:[.3987,.2431,.0931],c:[.5,.5,.5],d:[.4333,.0268,.7671]}},ve=.03,be=`
html[data-lg-band] { view-transition-name: root !important; }
html[data-lg-band] [data-lg-band-canvas] { view-transition-name: lg-band !important; }
@keyframes lg-band-hold { from { opacity: 1; } to { opacity: 1; } }
html[data-lg-band]::view-transition { pointer-events: none; }
html[data-lg-band]::view-transition-group(*) { animation: lg-band-hold 86400s linear both; }
html[data-lg-band]::view-transition-image-pair(*) { isolation: auto; }
html[data-lg-band]::view-transition-old(*),
html[data-lg-band]::view-transition-new(*) { animation: none; mix-blend-mode: normal; opacity: 1; }
html[data-lg-band]::view-transition-old(root) { z-index: 2; }
html[data-lg-band]::view-transition-new(root) { z-index: 1; }
html[data-lg-band]::view-transition-group(lg-band) { z-index: 2147483646; }
html[data-lg-band]::view-transition-old(lg-band) { display: none; }
`,v=(o,t=0,i=1)=>Math.min(i,Math.max(t,o)),O=o=>o*o*(3-2*o),S,_=!1;function ae(){if(S!==void 0)return S;S=null;let o=document.createElement("canvas"),t=o.getContext("webgl",{alpha:!0,antialias:!1,premultipliedAlpha:!0});if(!t)return null;let i=(n,c)=>{let l=t.createShader(n);return l?(t.shaderSource(l,c),t.compileShader(l),l):null},p=i(t.VERTEX_SHADER,pe),d=i(t.FRAGMENT_SHADER,ge),r=t.createProgram();if(!p||!d||!r||(t.attachShader(r,p),t.attachShader(r,d),t.linkProgram(r),!t.getProgramParameter(r,t.LINK_STATUS)))return null;t.useProgram(r),t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),t.STATIC_DRAW);let e=t.getAttribLocation(r,"a");t.enableVertexAttribArray(e),t.vertexAttribPointer(e,2,t.FLOAT,!1,0,0);let a={};for(let n of["uRes","uTime","uProgress","uAlpha","uTight","uTravel","uHue","uBrightness","uSwell","uCurve","uCenter","uFrom","uOrigin","uEdge","uWake","uLine","uDots","uDpr","uLinger","uUnder","uUnderR","uUnderA","uDusk","uTones","uStops","uC0","uC1","uC2","uC3","uPalA","uPalB","uPalC","uPalD"])a[n]=t.getUniformLocation(r,n);o.setAttribute("aria-hidden","true"),o.setAttribute("data-lg-band-canvas",""),o.style.cssText="position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;margin:0",o.addEventListener("webglcontextlost",()=>{o.remove(),S=void 0});let w=null;try{let n=document.createElement("style");n.textContent=be,document.head.appendChild(n);let c=document.createElement("style");document.head.appendChild(c),c.sheet&&(c.sheet.insertRule("html[data-lg-band]::view-transition-old(root) {}",0),w=c.sheet.cssRules[0])}catch{}return S={canvas:o,gl:t,at:a,hue:Math.random()*.4,born:performance.now(),rule:w},S}function xe({zone:o,along:t,lag:i,center:p}){let e=i+o,a=Math.ceil((e+o+1.5*t)/4),w=a*4,n=document.createElement("canvas");n.width=96,n.height=a;let c=n.getContext("2d");if(!c)return null;let l=c.createImageData(n.width,n.height);for(let g=0;g<96;g++){let M=v(((g+.5)/96-p)/.5,-1,1),m=e-i*M*M;for(let C=0;C<a;C++){let E=v(((C+.5)*4-m+o)/(2*o));l.data[(C*n.width+g)*4+3]=Math.round(255*E*E*(3-2*E))}}c.putImageData(l,0,0);let b=n.toDataURL("image/png"),x={url:b,length:w,crest:e,ok:!1},y=new Image;return y.onload=()=>void(x.ok=!0),y.src=b,x}function j(){return typeof document!="undefined"&&!document.hidden&&typeof document.startViewTransition=="function"&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&!_&&!!ae()}function oe({from:o,change:t,done:i,colors:p=null}){if(!j())return!1;let d=ae(),{canvas:r,gl:e,at:a,rule:w}=d,n=X;_=!0;let c=document.documentElement,l=innerWidth,b=innerHeight,x=Math.min(1.5,devicePixelRatio||1),y=o.getBoundingClientRect(),g=y.width>0?{x:y.left+y.width/2,y:y.top+y.height/2}:{x:l/2,y:0},m={start:-.2,end:1+Math.max(.2,Math.sqrt(4.6/n.tight))+n.curve},C=v(g.x/l),E=s=>{let u=m.start+(m.end-m.start)*s,h=[],T=(A,f)=>h.push(`${A.toFixed(1)}px ${f.toFixed(1)}px`);for(let A=0;A<=32;A++){let f=-.02+1.04*A/32,F=v((f-C)/.5,-1,1);T(f*l,(u-n.curve*F*F)*b)}return T(1.02*l,(u+3)*b),T(-.02*l,(u+3)*b),`polygon(${h.join(", ")})`},D=b,z=Math.max(0,n.soft)*.5*D/Math.sqrt(n.tight),P=z>0?xe({zone:z,along:D,lag:n.curve*D,center:C}):null,re=(1+n.curve+z/D-m.start)/(m.end-m.start);r.width=Math.round(l*x),r.height=Math.round(b*x),r.style.width=`${l}px`,r.style.height=`${b}px`,e.viewport(0,0,r.width,r.height),e.uniform2f(a.uRes,r.width,r.height),e.uniform1f(a.uTight,n.tight),e.uniform2f(a.uTravel,m.start,m.end),e.uniform1f(a.uHue,d.hue),e.uniform1f(a.uBrightness,n.brightness),e.uniform1f(a.uSwell,n.swell),e.uniform1f(a.uCurve,n.curve),e.uniform1f(a.uCenter,C),e.uniform1f(a.uFrom,0),e.uniform2f(a.uOrigin,g.x*x,g.y*x),e.uniform1f(a.uEdge,0),e.uniform1f(a.uTones,n.tones),e.uniform1f(a.uWake,0),e.uniform1f(a.uLine,30*x),e.uniform1f(a.uDots,0),e.uniform1f(a.uDpr,x),e.uniform1f(a.uLinger,.5),e.uniform4f(a.uUnder,0,0,0,0),e.uniform1f(a.uUnderR,0),e.uniform1f(a.uUnderA,0);let U=p&&p.length?p:null;if(e.uniform1f(a.uStops,U?1:0),U)for(let s=0;s<4;s++){let u=U[s%U.length].replace("#",""),h=parseInt(u.length===3?u.replace(/./g,"$&$&"):u,16)||0;e.uniform3f(a[`uC${s}`],(h>>16)/255,(h>>8&255)/255,(h&255)/255)}let{a:$,b:W,c:N,d:q}=n.palette;e.uniform3f(a.uPalA,$[0],$[1],$[2]),e.uniform3f(a.uPalB,W[0],W[1],W[2]),e.uniform3f(a.uPalC,N[0],N[1],N[2]),e.uniform3f(a.uPalD,q[0],q[1],q[2]),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),document.body.appendChild(r);let k=null,H=!1,L=w==null?void 0:w.style,R=(s,u)=>{L&&(L.setProperty(s,u),s.startsWith("mask")&&L.setProperty("-webkit-"+s,u))},Y=()=>{L&&(L.cssText="")},B=()=>{try{k==null||k.skipTransition()}catch{}},K=["pointerdown","wheel","keydown"],ie=()=>{k=null,Y();for(let s of K)removeEventListener(s,B,!0);c.removeAttribute("data-lg-band")},J=()=>{if(!H){H=!0,B(),e.clear(e.COLOR_BUFFER_BIT),r.remove(),_=!1;try{i==null||i()}catch{}}};c.setAttribute("data-lg-band",""),R("transform-origin",`${g.x.toFixed(1)}px ${g.y.toFixed(1)}px`);let I;try{I=document.startViewTransition(()=>{t()})}catch{c.removeAttribute("data-lg-band"),Y(),r.remove(),_=!1,t();try{i==null||i()}catch{}return!0}k=I,I.finished.catch(()=>{}).then(ie);let se=performance.now(),Q="gather",Z=0,ee=1,G=1,te=!1;I.ready.then(()=>{for(let s of K)addEventListener(s,B,{capture:!0,passive:!0})},()=>{});function ne(){var A;if(H)return;if((A=e.isContextLost)!=null&&A.call(e))return J();let s=performance.now(),u,h,T;if(Q==="gather"){let f=v((s-se)/n.gather);u=n.hold*O(f)*f,T=O(f),h=n.peek*O(f),f>=1&&(Q="run",Z=s,ee=u,G=T)}else{let f=s-Z,F=v(f/n.run);if(u=ee*Math.max(0,1-f/n.release)**2,h=n.peek+(1-n.peek)*(1-(1-F)**2.4),T=(1-F)**1.2*(G+(1-G)*O(v(f/n.ramp))),k)if(h>=re)B(),k=null;else if(P!=null&&P.ok){te||(te=!0,R("clip-path","none"),R("mask-image",`url("${P.url}")`),R("mask-size",`${l}px ${P.length}px`),R("mask-repeat","no-repeat"));let ue=(m.start+(m.end-m.start)*h)*D-P.crest;R("mask-position",`0px ${ue.toFixed(1)}px`)}else R("clip-path",E(h));if(F>=1)return J()}k&&R("transform",u>.001?`scale(${(1-ve*u).toFixed(4)})`:"none"),e.uniform1f(a.uTime,(s-d.born)/1e3),e.uniform1f(a.uProgress,h),e.uniform1f(a.uAlpha,v(T*n.alpha,0,1.5)),e.uniform1f(a.uDusk,v(n.dusk)*v(u)),e.clear(e.COLOR_BUFFER_BIT),e.drawArrays(e.TRIANGLE_STRIP,0,4),requestAnimationFrame(ne)}return requestAnimationFrame(ne),!0}return he(we);})();

/* Liquid Glass for the HarrisonCN profile: the shared core.
   Black or white stage, one ice-to-cobalt accent, clear glass that bends what is behind it.
   The turn never waits: the page changes at once under a light wave that runs out from the button,
   and the glass rises in behind it. Glass rims catch the light, cards magnify what is behind them,
   and soft colour drifts across the stage. If frames run slow, motion and bending give way first. */
var LiquidGlass = (function () {
  "use strict";

  var GRID = 32;                                         // minor grid; every 5th line is a major one
  var SPRING = "cubic-bezier(.22,1.18,.36,1)";           // a touch of overshoot

  var CSS = [
    ":root{--lg-base:#F8F9FB;--lg-ink:#0b0c0e;--lg-acc:#1f4fd8;--lg-ice:#8fd3ff;--lg-pane:rgba(250,251,253,.58);--lg-pane2:rgba(250,251,253,.38);--lg-blur:30px;",
    "--lg-tint:rgba(255,255,255,.10);--lg-tint2:rgba(255,255,255,.02);--lg-hi:rgba(255,255,255,.95);--lg-lo:rgba(255,255,255,.40);--lg-side:rgba(255,255,255,.6);",
    "--lg-edge:rgba(10,12,16,.09);--lg-line:rgba(10,12,16,.045);--lg-line5:rgba(10,12,16,.10);--lg-halo:rgba(248,249,251,.9);",
    "--lg-shadow:0 18px 40px -22px rgba(10,12,16,.30),0 12px 30px -16px rgba(31,79,216,.14);--lg-glow:rgba(31,79,216,.075);--lg-rim1:rgba(255,255,255,.95);--lg-rim2:rgba(255,255,255,.2);--lg-rim3:rgba(255,255,255,.06);--lg-rim4:rgba(255,255,255,.6);--lg-f1:rgba(143,211,255,.55);--lg-f2:rgba(110,226,206,.42);--lg-f3:rgba(255,196,146,.38)}",
    "html.lg-dark{--lg-base:#050608;--lg-ink:#f3f5f8;--lg-pane:rgba(14,16,21,.58);--lg-pane2:rgba(14,16,21,.40);",
    "--lg-tint:rgba(255,255,255,.045);--lg-tint2:rgba(255,255,255,.008);--lg-hi:rgba(255,255,255,.55);--lg-lo:rgba(255,255,255,.10);--lg-side:rgba(255,255,255,.22);",
    "--lg-edge:rgba(0,0,0,.65);--lg-line:rgba(255,255,255,.035);--lg-line5:rgba(255,255,255,.08);--lg-halo:rgba(5,6,8,.8);",
    "--lg-shadow:0 22px 50px -24px rgba(0,0,0,.9),0 12px 32px -16px rgba(80,150,255,.16);--lg-glow:rgba(143,211,255,.085);--lg-rim1:rgba(255,255,255,.5);--lg-rim2:rgba(255,255,255,.1);--lg-rim3:rgba(255,255,255,.03);--lg-rim4:rgba(255,255,255,.3);--lg-f1:rgba(60,130,255,.30);--lg-f2:rgba(40,190,170,.22);--lg-f3:rgba(255,150,90,.15)}",

    /* the button */
    ".lg-anchor{position:relative;display:block}",
    ".lg-anchor.lg-dock{position:fixed;right:24px;bottom:24px;z-index:2147483000}",
    ".lg-dock .lg-toggle{position:static}",
    ".lg-toggle{position:absolute;z-index:3;top:var(--lg-inset,18px);right:var(--lg-inset,18px);display:inline-flex;align-items:center;gap:8px;",
    "height:38px;padding:0 16px 0 13px;border-radius:999px;cursor:pointer;font:600 13px/1 Inter,'SF Pro Text',-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;",
    "letter-spacing:.01em;color:#fff;background:linear-gradient(160deg,rgba(255,255,255,.22),rgba(255,255,255,.05));",
    "-webkit-backdrop-filter:blur(10px) saturate(150%);backdrop-filter:blur(10px) saturate(150%);border:0;",
    "box-shadow:inset 0 1.5px 0 rgba(255,255,255,.75),inset 0 -1px 0 rgba(255,255,255,.18),inset 1px 0 0 rgba(255,255,255,.3),inset -1px 0 0 rgba(255,255,255,.3),",
    "0 0 0 .5px rgba(0,0,0,.4),0 10px 26px -10px rgba(0,0,0,.6);",
    "text-shadow:0 1px 2px rgba(0,0,0,.35);transition:transform .35s " + SPRING + "}",
    ".lg-toggle.lg-on-light{color:#0b0c0e;text-shadow:none;background:linear-gradient(160deg,rgba(255,255,255,.75),rgba(255,255,255,.35));",
    "box-shadow:inset 0 1.5px 0 #fff,inset 0 -1px 0 rgba(255,255,255,.6),0 0 0 .5px rgba(10,12,16,.14),0 10px 26px -12px rgba(10,12,16,.3)}",
    "html.lg-on .lg-toggle svg{color:var(--lg-acc)}",
    "html.lg-on.lg-dark .lg-toggle svg{color:var(--lg-ice)}",
    ".lg-toggle:hover{transform:scale(1.04)}",
    ".lg-toggle:active{transform:scale(.96)}",
    ".lg-toggle:focus-visible{outline:2px solid #1f4fd8;outline-offset:3px}",
    ".lg-toggle svg{width:16px;height:16px;flex:none}",
    ".lg-toggle[aria-busy=true]{cursor:progress}",
    /* on a card that draws its own button, the real one sits exactly over the drawn one */
    ".lg-toggle.lg-fit{left:var(--lg-x);top:var(--lg-y);right:auto;width:var(--lg-w);height:var(--lg-h);padding:0;justify-content:center;",
    "font-size:var(--lg-fs);gap:calc(var(--lg-fs) * .5)}",
    ".lg-anchor.lg-inline{display:inline-block;vertical-align:top}",
    ".lg-anchor.lg-inline>*{display:block}",
    ".lg-toggle.lg-cover{inset:0;width:auto;height:auto;padding:0;opacity:0;border-radius:var(--lg-cr,24px);background:none;box-shadow:none;-webkit-backdrop-filter:none;backdrop-filter:none}",
    ".lg-toggle.lg-cover:focus-visible{opacity:1;background:none;outline:3px solid #1f4fd8;outline-offset:-3px}",
    ".lg-toggle.lg-fit svg{width:calc(var(--lg-fs) * 1.15);height:calc(var(--lg-fs) * 1.15)}",
    /* the live round download button, over where the card draws one */
    ".lg-dl{position:absolute;z-index:3;display:grid;place-items:center;border-radius:50%;color:#fff;cursor:pointer;",
    "background:linear-gradient(160deg,rgba(255,255,255,.22),rgba(255,255,255,.05));-webkit-backdrop-filter:blur(10px) saturate(150%);backdrop-filter:blur(10px) saturate(150%);",
    "box-shadow:inset 0 1.5px 0 rgba(255,255,255,.75),inset 0 -1px 0 rgba(255,255,255,.18),0 0 0 .5px rgba(0,0,0,.4),0 10px 26px -10px rgba(0,0,0,.6)}",
    ".lg-dl.lg-on-light{color:#0b0c0e;background:linear-gradient(160deg,rgba(255,255,255,.75),rgba(255,255,255,.35));",
    "box-shadow:inset 0 1.5px 0 #fff,inset 0 -1px 0 rgba(255,255,255,.6),0 0 0 .5px rgba(10,12,16,.14),0 10px 26px -12px rgba(10,12,16,.3)}",
    ".lg-dl svg{width:42%;height:42%}",
    ".lg-dl:focus-visible{outline:2px solid #1f4fd8;outline-offset:3px}",
    "html.lg-on .lg-dl svg{color:var(--lg-acc)}html.lg-on.lg-dark .lg-dl svg{color:var(--lg-ice)}",
    /* a spring drives these by script, so CSS keeps its hands off their transform */
    ".lg-spring,.lg-spring:hover,.lg-spring:active{transition:none!important}",
    ".lg-spring:hover:not([style*=transform]),.lg-spring:active:not([style*=transform]){transform:none}",
    /* a new label comes in letter by letter, each out of a soft blur */
    ".lg-ch{display:inline-block;white-space:pre;animation:lg-ch .42s " + SPRING + " both}",
    "@keyframes lg-ch{from{opacity:0;filter:blur(5px);transform:translateY(.28em)}to{opacity:1;filter:none;transform:none}}",
    "@media (prefers-reduced-motion:reduce){.lg-ch{animation:lg-fade .15s both}}",

    /* the stage: plain white or black, a grid whose every 5th line is stronger and which fades at the edges,
       and one focus of light that lights the grid around it */
    ".lg-bg,.lg-light{display:none}",
    "html.lg-on .lg-bg{display:block;position:fixed;inset:0;z-index:-1;pointer-events:none;overflow:hidden;background:var(--lg-base);animation:lg-fade .45s ease-out both}",
    /* coloured light flowing far behind the glass: three soft pools that drift by transform alone */
    ".lg-flow{position:absolute;inset:0}",
    ".lg-flow i{position:absolute;width:62vmax;height:62vmax;margin:-31vmax 0 0 -31vmax;border-radius:50%;will-change:transform}",
    ".lg-flow i:nth-child(1){left:18%;top:12%;background:radial-gradient(closest-side,var(--lg-f1),transparent);animation:lg-drift1 23s ease-in-out infinite alternate}",
    ".lg-flow i:nth-child(2){left:86%;top:38%;background:radial-gradient(closest-side,var(--lg-f2),transparent);animation:lg-drift2 29s ease-in-out infinite alternate}",
    ".lg-flow i:nth-child(3){left:40%;top:96%;background:radial-gradient(closest-side,var(--lg-f3),transparent);animation:lg-drift3 34s ease-in-out infinite alternate}",
    "@keyframes lg-drift1{0%{transform:translate3d(0,0,0) scale(1)}50%{transform:translate3d(22vw,14vh,0) scale(1.18)}100%{transform:translate3d(8vw,34vh,0) scale(.92)}}",
    "@keyframes lg-drift2{0%{transform:translate3d(0,0,0) scale(1.1)}50%{transform:translate3d(-26vw,-12vh,0) scale(.9)}100%{transform:translate3d(-12vw,22vh,0) scale(1.15)}}",
    "@keyframes lg-drift3{0%{transform:translate3d(0,0,0) scale(.95)}50%{transform:translate3d(20vw,-30vh,0) scale(1.2)}100%{transform:translate3d(-18vw,-18vh,0) scale(1)}}",
    "html.lg-calm .lg-flow i{animation-play-state:paused}",
    /* while the ring turns the page, nothing under it moves, so the browser draws the new page once */
    "html.lg-turning .lg-flow i{animation-play-state:paused}html.lg-turning .lg-light{visibility:hidden}",
    ".lg-grid{position:absolute;inset:0;background-image:",
    "linear-gradient(to right,var(--lg-line5) 1px,transparent 1px),linear-gradient(to bottom,var(--lg-line5) 1px,transparent 1px),",
    "linear-gradient(to right,var(--lg-line) 1px,transparent 1px),linear-gradient(to bottom,var(--lg-line) 1px,transparent 1px);",
    "background-size:" + GRID * 5 + "px " + GRID * 5 + "px," + GRID * 5 + "px " + GRID * 5 + "px," + GRID + "px " + GRID + "px," + GRID + "px " + GRID + "px;background-position:0 0;",
    "-webkit-mask-image:radial-gradient(ellipse 80% 75% at 50% 45%,#000 35%,transparent 100%);mask-image:radial-gradient(ellipse 80% 75% at 50% 45%,#000 35%,transparent 100%)}",
    /* the focus of light floats above the page and only ever moves by transform, so nothing under the glass
       changes and the glass never has to bend its backdrop again while it moves */
    "html.lg-on .lg-light{display:block;position:fixed;left:0;top:0;width:720px;height:720px;margin:-360px 0 0 -360px;border-radius:50%;",
    "pointer-events:none;z-index:2147481000;will-change:transform;background:radial-gradient(closest-side,var(--lg-glow),transparent);animation:lg-fade .6s ease-out both}",
    "@keyframes lg-fade{from{opacity:0}to{opacity:1}}",
    /* the turn: each piece of glass rises in, in a wave that starts at the button */
    "html.lg-on .lg-glass.lg-rise{animation:lg-rise .6s " + SPRING + " var(--lg-d,0ms) both}",
    ".lg-wave{position:fixed;inset:0;width:100vw;height:100vh;z-index:2147482500;pointer-events:none}",
    "html.lg-on .lg-anchor .lg-glass.lg-rise{animation-name:lg-rise-o}",
    "@keyframes lg-rise-o{from{opacity:.25}to{opacity:1}}",
    "@keyframes lg-rise{from{opacity:.25;transform:translate3d(0,8px,0) scale(.985)}to{opacity:1;transform:none}}",

    /* the material: clear glass with a bright rim, a neutral shadow and a faint cold one */
    "html.lg-on .lg-glass{border-radius:var(--lg-r,22px)!important;border-color:transparent!important;",
    "background:radial-gradient(220px circle at var(--mx,30%) var(--my,0%),color-mix(in srgb,var(--lg-ice) 14%,transparent),transparent 70%),",
    "linear-gradient(160deg,var(--lg-tint),var(--lg-tint2) 55%,var(--lg-tint))!important;",
    "-webkit-backdrop-filter:blur(3px) saturate(115%);backdrop-filter:blur(3px) saturate(115%);",
    "box-shadow:inset 0 1px 0 var(--lg-hi),inset 0 -1px 0 var(--lg-lo),inset 1px 0 0 var(--lg-side),inset -1px 0 0 var(--lg-side),",
    "inset 0 0 0 .5px var(--lg-edge),var(--lg-shadow)!important}",
    "html.lg-on img.lg-glass{transform:translateZ(0)}",
    /* a bright rim: strongest at the top left where the light comes from, a second catch at the bottom right */
    "html.lg-on .lg-glass:not(img)::before{content:'';position:absolute;inset:0;z-index:1;border-radius:inherit;padding:1.5px;pointer-events:none;",
    "background:linear-gradient(135deg,var(--lg-rim1),var(--lg-rim2) 32%,var(--lg-rim3) 62%,var(--lg-rim4));",
    "-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;",
    "mask:linear-gradient(#000 0 0) content-box exclude,linear-gradient(#000 0 0)}"
  ].join("\n");


  /* ---------------------------------------------------------------- springs
     Motion follows a damped spring, as in the reference glass kit: hover swells with a little
     bounce (damping ratio 0.42), panes open on a calmer one. springEase turns a spring into a CSS
     linear() curve, so CSS transitions and Web Animations can use it too. */
  function springEase(zeta, omega) {
    var wd = omega * Math.sqrt(1 - zeta * zeta), T = -Math.log(0.002) / (zeta * omega), n = 44, pts = [];
    for (var i = 0; i <= n; i++) {
      var t = T * i / n, x = 1 - Math.exp(-zeta * omega * t) * (Math.cos(wd * t) + zeta / Math.sqrt(1 - zeta * zeta) * Math.sin(wd * t));
      pts.push(i === n ? "1" : (+x.toFixed(4)).toString());
    }
    var ok = typeof CSS !== "undefined" && CSS.supports && CSS.supports("transition-timing-function", "linear(0, 1)");
    return { css: ok ? "linear(" + pts.join(",") + ")" : SPRING, ms: Math.round(T * 1000) };
  }
  var HOVER = springEase(0.42, 17), OPEN = springEase(0.78, 13);

  /* A control that swells on hover, gives on press, and when held and dragged follows the pointer
     a little, stretched along the pull, then swings back on release. Runs only while it moves. */
  function springy(el) {
    if (el.dataset.lgSpring || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.dataset.lgSpring = "1"; el.classList.add("lg-spring");
    var K = 300, C = 2 * 0.42 * Math.sqrt(K), S = { sx: [1, 0, 1], sy: [1, 0, 1], tx: [0, 0, 0], ty: [0, 0, 0] };
    var id = 0, last = 0, hover = false, down = null, dragged = false;
    function go(sx, sy, tx, ty) { S.sx[2] = sx; S.sy[2] = sy; S.tx[2] = tx; S.ty[2] = ty; if (!id) { last = 0; id = requestAnimationFrame(step); } }
    function step(now) {
      var dt = last ? Math.min(0.032, (now - last) / 1000) : 0.016, moving = false; last = now;
      for (var k in S) {
        var v = S[k];
        v[1] += (-K * (v[0] - v[2]) - C * v[1]) * dt; v[0] += v[1] * dt;
        if (Math.abs(v[0] - v[2]) > 1e-4 || Math.abs(v[1]) > 1e-3) moving = true; else { v[0] = v[2]; v[1] = 0; }
      }
      var rest = S.sx[0] === 1 && S.sy[0] === 1 && !S.tx[0] && !S.ty[0];
      if (rest) el.style.removeProperty("transform");
      else el.style.transform = "translate3d(" + S.tx[0].toFixed(2) + "px," + S.ty[0].toFixed(2) + "px,0) scale(" + S.sx[0].toFixed(4) + "," + S.sy[0].toFixed(4) + ")";
      id = moving ? requestAnimationFrame(step) : 0;
    }
    function idle() { var s = hover ? 1.06 : 1; go(s, s, 0, 0); }
    el.addEventListener("pointerenter", function (e) { if (e.pointerType !== "touch") { hover = true; if (!down) idle(); } });
    el.addEventListener("pointerleave", function () { hover = false; if (!down) idle(); });
    el.addEventListener("pointerdown", function (e) {
      if (e.button !== 0) return;
      down = [e.clientX, e.clientY]; dragged = false;
      try { el.setPointerCapture(e.pointerId); } catch (x) {}
      go(0.96, 0.96, 0, 0);
    });
    el.addEventListener("pointermove", function (e) {
      if (!down) return;
      var dx = e.clientX - down[0], dy = e.clientY - down[1];
      if (Math.hypot(dx, dy) > 8) dragged = true;
      var tx = 14 * Math.tanh(dx / 50), ty = 14 * Math.tanh(dy / 50), ax = Math.abs(tx) / 14, ay = Math.abs(ty) / 14;
      go(1 + 0.09 * ax - 0.03 * ay, 1 + 0.09 * ay - 0.03 * ax, tx, ty);
    });
    function up() { if (!down) return; down = null; idle(); }
    el.addEventListener("pointerup", up); el.addEventListener("pointercancel", up);
    /* a pull is not a press */
    el.addEventListener("click", function (e) { if (dragged) { dragged = false; e.preventDefault(); e.stopImmediatePropagation(); } }, true);
  }

  /* Take one element, with everything inside it, out of an SVG's text (balanced on <g>). */
  function cut(svg, id) {
    var i = svg.indexOf('<g id="' + id + '"');
    if (i < 0) return svg;
    var re = /<g[\s>]|<\/g>/g, depth = 0, m;
    re.lastIndex = i;
    while ((m = re.exec(svg))) {
      depth += m[0].charAt(1) === "/" ? -1 : 1;
      if (!depth) return svg.slice(0, i) + svg.slice(re.lastIndex);
    }
    return svg;
  }


  /* Build elements by hand: GitHub enforces Trusted Types, which blocks innerHTML. */
  var SVGNS = "http://www.w3.org/2000/svg";
  function el(tag, attrs, kids, ns) {
    var e = ns ? document.createElementNS(ns, tag) : document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) { if (k === "class" && !ns) e.className = attrs[k]; else e.setAttribute(k, attrs[k]); });
    (kids || []).forEach(function (c) { e.appendChild(typeof c === "string" ? document.createTextNode(c) : c); });
    return e;
  }
  function icon() {
    return el("svg", { viewBox: "0 0 16 16", "aria-hidden": "true" }, [
      el("path", { d: "M8 1.2C8 1.2 3 6.6 3 10a5 5 0 0 0 10 0C13 6.6 8 1.2 8 1.2Z", fill: "currentColor", "fill-opacity": ".22", stroke: "currentColor", "stroke-width": "1.3", "stroke-linejoin": "round" }, null, SVGNS),
      el("path", { d: "M5.6 10.2a2.5 2.5 0 0 0 2.2 2.4", fill: "none", stroke: "currentColor", "stroke-width": "1.3", "stroke-linecap": "round" }, null, SVGNS)
    ], SVGNS);
  }

  /* One accent only: the cards' colours become a ramp from ice blue to cobalt. */
  var ACCENT = { ff8a5b: "#bfe6ff", ffd9c2: "#e6f4ff", e0559e: "#7cc4ff", "7b6cf6": "#3d7bf0", "3ea8f5": "#1f4fd8", "2997ff": "#3d7bf0",
    "0066cc": "#1f4fd8", "9fd3ff": "#a8dcff", "281e5a": "#0e1a3a", "14142a": "#0b1226", "0d0d16": "#07090f" };

  /* Card SVGs lose their solid fill so the glass shows through. */
  /* A rim and a sheen drawn into the card itself: they are painted once, never per frame. */
  function rim(w, h, dark) {
    var k = dark ? 0.55 : 1, o = function (a) { return (a * k).toFixed(2); };
    return '<defs><linearGradient id="lgRim" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0" stop-color="#fff" stop-opacity="' + o(0.95) + '"/><stop offset=".32" stop-color="#fff" stop-opacity="' + o(0.2) + '"/>' +
      '<stop offset=".62" stop-color="#fff" stop-opacity="' + o(0.06) + '"/><stop offset="1" stop-color="#fff" stop-opacity="' + o(0.6) + '"/></linearGradient>' +
      '<linearGradient id="lgSheen" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="' + o(0.22) + '"/>' +
      '<stop offset=".24" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>' +
      '<rect width="' + w + '" height="' + h + '" rx="28" fill="url(#lgSheen)"/>' +
      '<rect x="1" y="1" width="' + (w - 2) + '" height="' + (h - 2) + '" rx="27" fill="none" stroke="url(#lgRim)" stroke-width="2"/>' +
      '<rect x="4" y="4" width="' + (w - 8) + '" height="' + (h - 8) + '" rx="24" fill="none" stroke="#fff" stroke-opacity="' + o(0.16) + '" stroke-width="1"/>';
  }
  function glassify(svg, dark) {
    var vb = /viewBox="0 0 ([\d.]+) ([\d.]+)"/.exec(svg);
    var out = svg.replace(/(<g clip-path="url\(#tile\)">\s*<rect width="[\d.]+" height="[\d.]+" )fill="[^"]*"/, '$1fill="none"')
      .replace(/"#e3e3e8"/g, '"rgba(29,29,31,.08)"')
      .replace(/"#(?:1c1c1e|1f1f23)"/g, '"rgba(255,255,255,.09)"')
      .replace(/#(ff8a5b|ffd9c2|e0559e|7b6cf6|3ea8f5|2997ff|0066cc|9fd3ff|281e5a|14142a|0d0d16)\b/gi, function (m, c) { return ACCENT[c.toLowerCase()]; });
    if (vb) out = out.replace(/<\/svg>\s*$/, rim(+vb[1], +vb[2], dark) + "</svg>");
    return { uri: "data:image/svg+xml;charset=utf-8," + encodeURIComponent(out), w: vb ? +vb[1] : 1280 };
  }

  /* ---------------------------------------------------------------- refraction
     A displacement map per size: inside a bezel along the rounded edge the backdrop is
     sampled further in, so whatever is behind bends at the rim, the way a thick lens does.
     Three passes at slightly different strengths split red, green and blue at the edge. */
  var refractOK = !!(navigator.userAgentData && navigator.userAgentData.brands &&
    navigator.userAgentData.brands.some(function (b) { return /Chromium|Chrome|Edge/.test(b.brand); }));
  var defs = null, filters = new Map(), slow = 0;

  function defsEl() {
    if (defs && defs.isConnected) return defs;
    var NS = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(NS, "svg");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("width", "0"); svg.setAttribute("height", "0");
    svg.style.cssText = "position:absolute;width:0;height:0;overflow:hidden";
    defs = document.createElementNS(NS, "defs");
    svg.appendChild(defs);
    (document.body || document.documentElement).appendChild(svg);
    filters.clear();
    return defs;
  }

  function dispMap(w, h, r, bezel, lens) {
    var k = Math.min(1, 200 / Math.max(w, h));
    var W = Math.max(4, Math.round(w * k)), H = Math.max(4, Math.round(h * k));
    var R = Math.min(r * k, W / 2, H / 2), B = Math.max(2, bezel * k);
    var c = document.createElement("canvas"); c.width = W; c.height = H;
    var ctx = c.getContext("2d"), img = ctx.createImageData(W, H), d = img.data;
    var hx = W / 2 - R, hy = H / 2 - R;
    for (var y = 0; y < H; y++) {
      for (var x = 0; x < W; x++) {
        var px = x + 0.5 - W / 2, py = y + 0.5 - H / 2;
        var qx = Math.abs(px) - hx, qy = Math.abs(py) - hy;
        var ox = Math.max(qx, 0), oy = Math.max(qy, 0), len = Math.hypot(ox, oy);
        var sd = len + Math.min(Math.max(qx, qy), 0) - R;
        var inside = -sd, nx = 0, ny = 0;
        if (qx > 0 && qy > 0 && len > 0) { nx = ox / len; ny = oy / len; }
        else if (qx > qy) nx = 1; else ny = 1;
        nx *= px < 0 ? -1 : 1; ny *= py < 0 ? -1 : 1;
        var m = 0;
        if (inside < B && inside > -1) { var t = 1 - Math.max(0, inside) / B; m = Math.pow(t, 2.4); }
        /* the lens: everything inside is sampled a little nearer the middle, so what is behind looks
           magnified, a touch more towards the edges, like a thick slab of glass */
        var ux = px / (W / 2), uy = py / (H / 2);
        var lx = lens * (0.6 * ux + 0.4 * ux * Math.abs(ux)), ly = lens * (0.6 * uy + 0.4 * uy * Math.abs(uy));
        var vx = Math.max(-1, Math.min(1, nx * m + lx)), vy = Math.max(-1, Math.min(1, ny * m + ly));
        var i = (y * W + x) * 4;
        d[i] = 128 - vx * 127; d[i + 1] = 128 - vy * 127; d[i + 2] = 128; d[i + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
    return c.toDataURL();
  }

  function filterFor(w, h, r) {
    w = Math.round(w); h = Math.round(h); r = Math.round(r);
    var key = w + "x" + h + "r" + r;
    var root = defsEl();
    if (filters.has(key)) return filters.get(key);
    var bezel = Math.min(56, Math.max(12, Math.min(w, h) * 0.2));
    var s = bezel * 1.7, id = "lg-f-" + key;
    /* about 3.5% magnification at the edges of the lens */
    var lens = Math.min(0.6, 0.035 * Math.max(w, h) / s);
    var NS = "http://www.w3.org/2000/svg";
    var f = document.createElementNS(NS, "filter");
    f.setAttribute("id", id);
    f.setAttribute("x", "0"); f.setAttribute("y", "0"); f.setAttribute("width", w); f.setAttribute("height", h);
    f.setAttribute("filterUnits", "userSpaceOnUse");
    f.setAttribute("color-interpolation-filters", "sRGB");
    var M = function (t, at) { f.appendChild(el(t, at, null, SVGNS)); };
    var RED = "1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0", GREEN = "0 0 0 0 0 0 1 0 0 0 0 0 0 0 0 0 0 0 1 0", BLUE = "0 0 0 0 0 0 0 0 0 0 0 0 1 0 0 0 0 0 1 0";
    M("feImage", { href: dispMap(w, h, r, bezel, lens), x: "0", y: "0", width: w, height: h, preserveAspectRatio: "none", result: "map" });
    M("feDisplacementMap", { in: "SourceGraphic", in2: "map", scale: s.toFixed(1), xChannelSelector: "R", yChannelSelector: "G", result: "dr" });
    M("feColorMatrix", { in: "dr", type: "matrix", values: RED, result: "r" });
    M("feDisplacementMap", { in: "SourceGraphic", in2: "map", scale: (s * 0.95).toFixed(1), xChannelSelector: "R", yChannelSelector: "G", result: "dg" });
    M("feColorMatrix", { in: "dg", type: "matrix", values: GREEN, result: "g" });
    M("feDisplacementMap", { in: "SourceGraphic", in2: "map", scale: (s * 0.9).toFixed(1), xChannelSelector: "R", yChannelSelector: "G", result: "db" });
    M("feColorMatrix", { in: "db", type: "matrix", values: BLUE, result: "b" });
    M("feBlend", { in: "r", in2: "g", mode: "screen", result: "rg" });
    M("feBlend", { in: "rg", in2: "b", mode: "screen" });
    root.appendChild(f);
    filters.set(key, id);
    return id;
  }

  function refract(el, r) {
    if (!refractOK) return;
    var w = el.offsetWidth, h = el.offsetHeight;
    if (w < 24 || h < 18) return;
    if (w * h > 1600000 || slow > 1) return;
    var id = filterFor(w, h, r);
    el.style.setProperty("backdrop-filter", "url(#" + id + ") blur(3px) saturate(115%)");
  }

  /* ---------------------------------------------------------------- the light */
  function Light(spot, onSlow) {
    /* One focus of light. It follows the pointer with exponential damping (so a fast flick
       never jumps), and with nobody moving it, it traces a figure-eight that loops every 5 s.
       Only its transform changes per frame, on the compositor. */
    var still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    var x = innerWidth / 2, y = innerHeight * 0.42, tx = x, ty = y, id = 0, last = 0, moved = -1e9, t0 = performance.now();
    var LOOP = 5, TAU = 0.14, IDLE = 1.6;
    /* watch the frame rate: if this machine can't keep the page smooth, ease off (see onSlow) */
    var since = 0, sum = 0, n = 0, bad = 0;
    function move(e) { tx = e.clientX; ty = e.clientY; moved = performance.now(); }
    function loop(now) {
      var t = ((now - t0) / 1000) % LOOP / LOOP * Math.PI * 2, W = innerWidth, H = innerHeight;
      return [W * (0.5 + 0.24 * Math.sin(t)), H * (0.42 + 0.16 * Math.sin(2 * t))];
    }
    function put() { spot.style.transform = "translate3d(" + x.toFixed(1) + "px," + y.toFixed(1) + "px,0)"; }
    function frame(now) {
      id = requestAnimationFrame(frame);
      if (document.hidden) { last = now; return; }
      var raw = now - (last || now), dt = Math.min(0.05, raw / 1000); last = now;
      if (onSlow && now - since > 1300 && raw > 0 && raw < 500) {
        sum += raw; n++;
        if (n >= 45) { bad = sum / n > 24 ? bad + 1 : 0; sum = n = 0; if (bad >= 2) { bad = 0; since = now; onSlow(); } }
      }
      var idleNow = (now - moved) / 1000 > IDLE;
      if (idleNow) { var p = loop(now); tx = p[0]; ty = p[1]; }
      var k = 1 - Math.exp(-dt / (idleNow ? 0.6 : TAU));
      x += (tx - x) * k; y += (ty - y) * k;
      put();
    }
    return {
      start: function () {
        since = performance.now(); sum = n = bad = 0;
        put();
        if (still || id) return;
        addEventListener("pointermove", move, { passive: true });
        last = 0; id = requestAnimationFrame(frame);
      },
      stop: function () {
        if (id) cancelAnimationFrame(id); id = 0;
        removeEventListener("pointermove", move);
      }
    };
  }

  /* ---------------------------------------------------------------- the switch */
  function create(cfg) {
    var root = document.documentElement;
    var on = false, saved = [], ro = null, btn = null, bg = null, light = null, glassed = [], dl = null, first0 = null;
    var cache = new Map(), done = new Map(), gen = 0, settle = 0, turning = false;

    function load(url) {
      if (!cache.has(url)) cache.set(url, raw(url).then(function (t) { return glassify(clean(t), /-dark\.svg/i.test(url)); }).then(function (g) {
        var im = new Image(); im.src = g.uri;
        return (im.decode ? im.decode() : Promise.resolve()).then(function () { return g; }, function () { return g; });
      }).then(function (g) { done.set(url, g); return g; }));
      return cache.get(url);
    }

    /* Each card's text, fetched once and shared by the glass edition and the clean one. */
    var raws = new Map();
    function raw(url) { if (!raws.has(url)) raws.set(url, cfg.get(url)); return raws.get(url); }
    /* The card that carries the live buttons draws them too, for when the script is not running.
       With the script running, those drawn ones go, so the live ones can move freely. */
    function clean(t) { (cfg.drawn || []).forEach(function (id) { t = cut(t, id); }); return t; }
    function freshen(first) {
      if (!first || !(cfg.drawn && cfg.drawn.length)) return;
      cfg.items(first).forEach(function (it) {
        var v = it.el.getAttribute(it.attr) || "";
        if (/^data:/.test(v)) return;
        var url = cfg.urlOf(v);
        if (!url) return;
        it.el.setAttribute("data-lg-url", v);
        raw(url).then(function (t) {
          if (it.el.getAttribute(it.attr) !== v) return;
          var c = clean(t);
          if (c !== t) it.el.setAttribute(it.attr, "data:image/svg+xml;charset=utf-8," + encodeURIComponent(c));
        }, function () {});
      });
    }

    function ensureBg() {
      if (bg && bg.isConnected) return bg;
      bg = el("div", { class: "lg-bg", "aria-hidden": "true" }, [
        el("div", { class: "lg-flow" }, [el("i"), el("i"), el("i")]),
        el("div", { class: "lg-grid" })
      ]);
      var spot = el("div", { class: "lg-light", "aria-hidden": "true" });
      document.body.prepend(bg);
      document.body.appendChild(spot);
      if (light) light.stop();
      light = Light(spot, ease);
      return bg;
    }

    function radiusOf(el, vbw) {
      if (vbw) return el.clientWidth * 28 / vbw;
      return parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0;
    }

    function track(e) {
      var r = e.currentTarget.getBoundingClientRect();
      e.currentTarget.style.setProperty("--mx", ((e.clientX - r.left) / r.width * 100).toFixed(1) + "%");
      e.currentTarget.style.setProperty("--my", ((e.clientY - r.top) / r.height * 100).toFixed(1) + "%");
    }

    function shape(el) {
      var vbw = +el.dataset.lgVbw || 0;
      if (el.tagName !== "IMG" && !el.dataset.lgPos && /^(static)?$/.test(getComputedStyle(el).position)) { el.style.position = "relative"; el.dataset.lgPos = "1"; }
      var r = el.dataset.lgR != null ? +el.dataset.lgR : radiusOf(el, vbw);
      if (vbw) el.style.setProperty("--lg-r", r.toFixed(1) + "px");
      else if (r < 12) { r = Math.min(18, el.offsetHeight / 2); el.style.setProperty("--lg-r", r.toFixed(1) + "px"); }
      else el.style.setProperty("--lg-r", r.toFixed(1) + "px");
      el.dataset.lgRad = r;
      if (el.dataset.lgSeen) later(el);
    }

    /* Refraction maps are built a few at a time when the main thread is free, and only for
       glass that is on screen, so the turn itself never waits for them. */
    var queue = [], idleId = 0, io = null;
    var idle = window.requestIdleCallback || function (f) { return setTimeout(function () { f({ timeRemaining: function () { return 8; } }); }, 16); };
    function later(el) { if (queue.indexOf(el) < 0) queue.push(el); if (!idleId) idleId = idle(drain, { timeout: 400 }); }
    function drain(d) {
      idleId = 0;
      /* nothing bends while the glass is still rising in */
      var wait = settle - performance.now();
      if (wait > 0) { idleId = setTimeout(function () { idleId = idle(drain, { timeout: 400 }); }, Math.min(wait, 400)); return; }
      while (queue.length && on && d.timeRemaining() > 3) { var e = queue.shift(); if (e.isConnected) refract(e, +e.dataset.lgRad || 0); }
      if (queue.length && on) idleId = idle(drain, { timeout: 400 });
    }
    function watch(el) {
      if (typeof IntersectionObserver === "undefined") { el.dataset.lgSeen = "1"; later(el); return; }
      if (!io) io = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (!e.isIntersecting) return;
          e.target.dataset.lgSeen = "1"; io.unobserve(e.target); later(e.target);
        });
      }, { rootMargin: "200px 0px" });
      io.observe(el);
    }

    /* Every picture to swap, with the address of its glass edition. */
    function targets() {
      var out = [];
      cfg.cards().forEach(function (img) {
        cfg.items(img).forEach(function (it) {
          var v = it.el.getAttribute(it.attr) || "";
          var url = cfg.urlOf(/^data:/.test(v) ? it.el.getAttribute("data-lg-url") : v);
          if (url) out.push({ el: it.el, attr: it.attr, url: url, img: img });
        });
      });
      return out;
    }
    /* Fetch, glassify and decode every card ahead of time. Never rejects. */
    function prepare() {
      return Promise.all(targets().map(function (t) { return load(t.url).catch(function () {}); })).then(function () {}, function () {});
    }
    function swap(t, g, my) {
      if (!on || my !== gen || !t.el.isConnected || t.el.getAttribute(t.attr) === g.uri) return;
      saved.push({ el: t.el, attr: t.attr, old: t.el.getAttribute(t.attr) });
      t.el.setAttribute(t.attr, g.uri);
      if (t.el === t.img) { t.img.dataset.lgVbw = g.w; shape(t.img); }
    }

    /* The turn never waits: the page changes at once, cards that are ready swap in now, and any
       still on their way swap in the moment they arrive. */
    function apply(from) {
      var my = ++gen;
      root.classList.toggle("lg-dark", cfg.isDark());
      ensureBg();
      on = true; slow = 0;
      var reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
      settle = performance.now() + (reduced ? 0 : turning ? 1e9 : 1150);
      targets().forEach(function (t) {
        var g = done.get(t.url);
        if (g) swap(t, g, my);
        else load(t.url).then(function (g) { swap(t, g, my); }, function () {});
      });
      var els = cfg.cards().concat(cfg.chrome ? cfg.chrome() : []);
      els.forEach(function (el) {
        el.classList.add("lg-glass");
        el.addEventListener("pointermove", track);
        glassed.push(el);
      });
      root.classList.add("lg-on");
      ro = new ResizeObserver(function (es) { es.forEach(function (e) { shape(e.target); }); });
      glassed.forEach(function (el) { shape(el); ro.observe(el); watch(el); });
      if (!reduced && !turning) rise(from);
      light.start();
      sync();
    }

    /* A wave from the button: nearer glass rises first. Only opacity and transform move. */
    function rise(from) {
      var diag = Math.hypot(innerWidth, innerHeight) || 1;
      glassed.forEach(function (el) {
        var r = el.getBoundingClientRect();
        if (r.bottom < -200 || r.top > innerHeight + 200) return;
        var dx = Math.max(r.left - from[0], 0, from[0] - r.right), dy = Math.max(r.top - from[1], 0, from[1] - r.bottom);
        el.style.setProperty("--lg-d", Math.round(Math.hypot(dx, dy) / diag * 620) + "ms");
        el.classList.add("lg-rise");
      });
      setTimeout(function () {
        glassed.forEach(function (el) { el.classList.remove("lg-rise"); el.style.removeProperty("--lg-d"); });
      }, 1200);
    }

    function restore() {
      gen++;
      saved.forEach(function (d) { d.el.setAttribute(d.attr, d.old); });
      saved = [];
      if (ro) { ro.disconnect(); ro = null; }
      if (io) { io.disconnect(); io = null; }
      queue = [];
      glassed.forEach(function (el) {
        el.classList.remove("lg-glass", "lg-rise"); el.removeEventListener("pointermove", track);
        ["--lg-r", "--mx", "--my", "--lg-d", "backdrop-filter"].forEach(function (p) { el.style.removeProperty(p); });
        if (el.dataset.lgPos) { el.style.removeProperty("position"); delete el.dataset.lgPos; }
        delete el.dataset.lgVbw; delete el.dataset.lgSeen; delete el.dataset.lgRad;
      });
      glassed = [];
      if (light) light.stop();
      root.classList.remove("lg-on", "lg-dark", "lg-calm");
      on = false;
      sync();
    }

    function sync() {
      if (!btn) return;
      btn.setAttribute("aria-pressed", String(on));
      label(btn.querySelector("span"), on ? "Original" : "Liquid Glass");
      btn.title = on ? "Back to the original look" : "Turn this page into Liquid Glass (only in this tab)";
      btn.classList.toggle("lg-on-light", on ? !cfg.isDark() : !!cfg.firstIsLight());
      if (dl) dl.classList.toggle("lg-on-light", btn.classList.contains("lg-on-light"));
      if (!on) freshen(first0);
    }
    function label(span, text) {
      if (span.textContent === text) return;
      var first = !span.textContent;
      while (span.firstChild) span.removeChild(span.firstChild);
      if (first) { span.textContent = text; return; }
      span.setAttribute("aria-label", text);
      text.split("").forEach(function (c, i) {
        var ch = el("span", { class: "lg-ch", "aria-hidden": "true" }, [c]);
        ch.style.animationDelay = (i * 22) + "ms";
        span.appendChild(ch);
      });
    }

    /* If frames run long, ease off in steps: first the flowing light holds still, then the glass
       stops bending what is behind it. The look stays; only motion and refraction give way. */
    function ease() {
      if (turning) return;
      slow++;
      if (slow === 1) { root.classList.add("lg-calm"); console.info("[Liquid Glass] frames are slow here: the background light now holds still"); return; }
      if (slow === 2) {
        queue = [];
        glassed.forEach(function (el) { el.style.removeProperty("backdrop-filter"); });
        console.info("[Liquid Glass] still slow: the glass no longer bends what is behind it");
      }
    }

    /* The full-screen turn: a wave runs out from the button over the whole window. It is drawn on
       one small canvas, scaled up, so it costs a few fills a frame; the page under it has already
       changed, and nothing heavy starts until the wave has passed. */
    function wave(from, veil) {
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      var old = document.querySelector(".lg-wave");
      if (old) old.remove();
      var c = document.createElement("canvas");
      c.className = "lg-wave"; c.setAttribute("aria-hidden", "true");
      var q = 0.5, W = Math.max(2, Math.round(innerWidth * q)), H = Math.max(2, Math.round(innerHeight * q));
      c.width = W; c.height = H;
      var ctx = c.getContext && c.getContext("2d");
      if (!ctx) return;
      document.body.appendChild(c);
      var cx = from[0] * q, cy = from[1] * q, end = Math.hypot(Math.max(cx, W - cx), Math.max(cy, H - cy)) + 40 * q;
      var dark = root.classList.contains("lg-dark");
      var rings = dark ? ["143,211,255", "61,123,240", "110,226,206"] : ["31,79,216", "143,211,255", "110,226,206"];
      var T = 950, t0 = performance.now();
      var spring = function (t) { var u = t - 1; return 1 + 2.1 * u * u * u + 1.1 * u * u; };
      function draw(now) {
        var t = Math.min(1, (now - t0) / T), e = spring(t), R = Math.max(1, e * end);
        ctx.globalCompositeOperation = "source-over";
        ctx.clearRect(0, 0, W, H);
        var a = 0.94 * (1 - Math.max(0, (t - 0.55) / 0.45));
        if (a > 0.01) {
          ctx.globalAlpha = a; ctx.fillStyle = veil; ctx.fillRect(0, 0, W, H);
          ctx.globalAlpha = 1; ctx.globalCompositeOperation = "destination-out";
          var soft = 46 * q, hole = ctx.createRadialGradient(cx, cy, Math.max(0, R - soft), cx, cy, R);
          hole.addColorStop(0, "rgba(0,0,0,1)"); hole.addColorStop(1, "rgba(0,0,0,0)");
          ctx.fillStyle = hole; ctx.fillRect(0, 0, W, H);
          ctx.globalCompositeOperation = "source-over";
        }
        var glow = 0.75 * (1 - t * 0.7), band = 16 * q;
        rings.forEach(function (rgb, k) {
          var rr = R + (k - 1) * 5 * q, g = ctx.createRadialGradient(cx, cy, Math.max(0, rr - band), cx, cy, rr + band);
          g.addColorStop(0, "rgba(" + rgb + ",0)"); g.addColorStop(0.5, "rgba(" + rgb + "," + glow.toFixed(3) + ")"); g.addColorStop(1, "rgba(" + rgb + ",0)");
          ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
        });
        if (t < 1) requestAnimationFrame(draw); else c.remove();
      }
      draw(t0);
      requestAnimationFrame(draw);
    }

    function toggle() {
      var r = btn && btn.isConnected ? btn.getBoundingClientRect() : null;
      var from = r && r.width ? [r.left + r.width / 2, r.top + r.height / 2] : [innerWidth / 2, innerHeight / 2];
      var going = !on;
      /* The turn of the kit's docs site, its theme switch: the page leans in towards the button,
         then a band of light comes down from the top with the new page behind it. Nothing heavy
         runs while it does: no refraction, no rise, the light holds still; all of that waits
         until the band has gone. */
      var T = cfg.turn || (typeof LGTurn !== "undefined" ? LGTurn : null);
      if (T && btn && btn.isConnected && !turning && T.canTurn()) {
        turning = true;
        root.classList.add("lg-turning");
        var played = false;
        try {
          played = T.turnPage({
            from: btn,
            change: function () { if (going) apply(from); else restore(); },
            done: function () {
              turning = false;
              root.classList.remove("lg-turning");
              if (on) settle = performance.now() + 200;
            }
          });
        } catch (e) { console.warn("[Liquid Glass] the turn could not play", e); }
        if (played) return;
        turning = false;
        root.classList.remove("lg-turning");
      }
      if (going) apply(from); else restore();
      var veil = going ? getComputedStyle(root).getPropertyValue("--lg-base").trim() || "#F8F9FB"
                       : (cfg.isDark() ? "#0d1117" : "#ffffff");
      try { wave(from, veil); } catch (e) {}
    }

    /* Where the picture's content box sits inside the anchor, by layout alone. A rect would also count
       any transform on the picture (the rise-in moves and scales it for a moment), and the button
       would then stay put off the drawn pill. */
    var reinset = null;
    function layoutOffset(img, anchor) {
      var x = img.clientLeft || 0, y = img.clientTop || 0, n = img;
      while (n && n !== anchor) { x += n.offsetLeft; y += n.offsetTop; n = n.offsetParent; }
      if (n === anchor) return [x, y];
      var a = anchor.getBoundingClientRect(), r = img.getBoundingClientRect();
      return [r.left - a.left + (img.clientLeft || 0), r.top - a.top + (img.clientTop || 0)];
    }

    /* A pane grows out of the control that opened it: its glass starts as that control's outline and
       springs out to the pane's own shape, while what it holds stays in place under it. */
    var press = null;
    document.addEventListener("pointerdown", function (e) { press = { el: e.target, t: performance.now() }; }, true);
    document.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " " || e.key === "/") press = { el: document.activeElement, t: performance.now() }; }, true);
    document.addEventListener("animationstart", function (e) {
      if (e.animationName !== "lg-pane" || !on || !e.target.animate) return;
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      var pane = e.target, p = pane.getBoundingClientRect();
      if (!p.width || !p.height) return;
      var t = press && performance.now() - press.t < 800 && press.el && press.el.closest ? press.el.closest("button,a,summary,[role=button],input,label") : null;
      if (t && pane.contains(t) && !/INPUT/.test(t.tagName)) t = null;
      var r = t ? t.getBoundingClientRect() : { left: p.left + p.width * 0.35, right: p.right - p.width * 0.35, top: p.top, bottom: p.top + 40, height: 40 };
      var x0 = Math.max(p.left, Math.min(r.left, p.right - 24)), x1 = Math.min(p.right, Math.max(r.right, x0 + 24));
      var h = Math.min(Math.max(r.height || 32, 24), p.height), y0, y1;
      if (r.bottom <= p.top) { y0 = p.top; y1 = p.top + h; }
      else if (r.top >= p.bottom) { y0 = p.bottom - h; y1 = p.bottom; }
      else { y0 = Math.max(p.top, r.top); y1 = Math.min(p.bottom, Math.max(r.bottom, y0 + 24)); }
      var pr = parseFloat(getComputedStyle(pane).borderTopLeftRadius) || 12, tr = Math.min((y1 - y0) / 2, 999);
      var from = "inset(" + [y0 - p.top, p.right - x1, p.bottom - y1, x0 - p.left].map(function (v) { return Math.max(0, v).toFixed(1) + "px"; }).join(" ") + " round " + tr.toFixed(1) + "px)";
      try {
        pane.animate([{ clipPath: from, opacity: 0.7 }, { clipPath: "inset(0px 0px 0px 0px round " + pr + "px)", opacity: 1 }],
          { duration: OPEN.ms, easing: OPEN.css });
      } catch (x) {}
    }, true);

    function mount() {
      var first = cfg.mountOn ? cfg.mountOn() : cfg.cards()[0];
      if (btn && btn.isConnected) return;
      if (!first) {
        /* no card to sit on: dock the button in the corner of the window, so it is always there */
        if (!(cfg.fallback && cfg.fallback())) return;
        var dock = el("span", { class: "lg-anchor lg-dock" });
        btn = el("button", { type: "button", class: "lg-toggle" }, [icon(), el("span", null, ["Liquid Glass"])]);
        dock.appendChild(btn);
        document.body.appendChild(dock);
        btn.addEventListener("click", function (e) { e.preventDefault(); e.stopPropagation(); toggle(); });
        sync();
        return;
      }
      var host = cfg.host ? cfg.host(first) : first;
      var anchor = document.createElement("span");
      anchor.className = "lg-anchor";
      host.parentNode.insertBefore(anchor, host);
      anchor.appendChild(host);
      if (typeof cfg.inline === "function" ? cfg.inline(first) : cfg.inline) {
        // a tile in a row of pictures: the row keeps its width, the picture fills the wrapper
        anchor.classList.add("lg-inline");
        anchor.style.width = first.getAttribute("width") || "";
        first.style.width = "100%";
      }
      btn = document.createElement("button");
      btn.type = "button"; btn.className = "lg-toggle";
      btn.appendChild(icon()); btn.appendChild(el("span", null, ["Liquid Glass"]));
      anchor.appendChild(btn);
      first0 = first;
      var spot = typeof cfg.spot === "function" ? cfg.spot(first) : cfg.spot;
      if (spot) btn.classList.add(spot.cover ? "lg-cover" : "lg-fit");
      dl = null;
      if (spot && spot.dl && cfg.install) {
        dl = el("a", { class: "lg-dl", href: cfg.install, title: "Install or update Liquid Glass", "aria-label": "Install or update Liquid Glass" }, [
          el("svg", { viewBox: "0 0 16 16", "aria-hidden": "true" }, [
            el("path", { d: "M8 2.2v8.2M4.6 7.2 8 10.6l3.4-3.4M3 13.4h10", fill: "none", stroke: "currentColor", "stroke-width": "1.5", "stroke-linecap": "round", "stroke-linejoin": "round" }, null, SVGNS)
          ], SVGNS)
        ]);
        anchor.appendChild(dl);
        springy(dl);
      }
      if (spot && !spot.cover) springy(btn);
      var inset = function () {
        var cw = first.clientWidth;
        anchor.style.setProperty("--lg-inset", Math.max(10, cw * 0.022).toFixed(0) + "px");
        if (!spot || !cw || spot.cover) return;
        var ch = first.clientHeight || cw * spot.ratio, at = layoutOffset(first, anchor);
        var st = anchor.style;
        st.setProperty("--lg-x", (at[0] + spot.x * cw).toFixed(1) + "px");
        st.setProperty("--lg-y", (at[1] + spot.y * ch).toFixed(1) + "px");
        st.setProperty("--lg-w", (spot.w * cw).toFixed(1) + "px");
        st.setProperty("--lg-h", (spot.h * ch).toFixed(1) + "px");
        st.setProperty("--lg-fs", Math.max(11, spot.fs * cw).toFixed(1) + "px");
        if (dl) {
          var d = spot.dl, rr = d.r * cw;
          dl.style.left = (at[0] + d.cx * cw - rr).toFixed(1) + "px"; dl.style.top = (at[1] + d.cy * ch - rr).toFixed(1) + "px";
          dl.style.width = dl.style.height = (2 * rr).toFixed(1) + "px";
        }
      };
      inset();
      new ResizeObserver(inset).observe(first);
      first.addEventListener("load", function () { inset(); sync(); });
      first.addEventListener("animationend", inset);
      if (!reinset) addEventListener("resize", function () { reinset && reinset(); });
      reinset = inset;
      btn.addEventListener("click", function (e) { e.preventDefault(); e.stopPropagation(); toggle(); });
      btn.addEventListener("pointerenter", warm);
      btn.addEventListener("focus", warm);
      sync();
    }

    /* Glass whatever the page adds while it is on (GitHub loads parts of the profile late). */
    function adopt(els) {
      if (!on) return;
      els.forEach(function (el) {
        if (glassed.indexOf(el) >= 0) return;
        el.classList.add("lg-glass"); el.addEventListener("pointermove", track);
        glassed.push(el); shape(el); if (ro) ro.observe(el); watch(el);
      });
    }

    /* Do the slow part of the first press ahead of time: fetch and glass every card, decode the
       pictures and build the hidden background, so a press only has to swap them in. */
    var warming = null;
    function warm() {
      if (warming) return warming;
      if (on) return Promise.resolve();
      ensureBg();
      warming = prepare().then(function () { warming = null; }, function () { warming = null; });
      return warming;
    }

    return {
      mount: mount, toggle: toggle, restore: restore, adopt: adopt, sync: sync, warm: warm,
      isOn: function () { return on; },
      reapply: function () { if (!on) return; restore(); apply([innerWidth / 2, innerHeight / 2]); },
      button: function () { return btn; }
    };
  }

  /* Panes that open over the page (a search panel, a side menu, a dropdown, a dialog): frosted glass
     with a strong blur, so what they hold stays easy to read over whatever is behind. The rim is drawn
     with inset shadows, because these panels often use their own ::before and ::after. */
  function paneCSS(sel) {
    var is = ":is(" + sel + ")";
    return [
      "html.lg-on " + is + "{background:linear-gradient(160deg,var(--lg-pane),var(--lg-pane2))!important;",
      "-webkit-backdrop-filter:blur(var(--lg-blur)) saturate(180%)!important;backdrop-filter:blur(var(--lg-blur)) saturate(180%)!important;",
      "border-color:transparent!important;color:var(--lg-ink);",
      "box-shadow:inset 0 1px 0 var(--lg-hi),inset 0 -1px 0 var(--lg-lo),inset 1px 0 0 var(--lg-side),inset -1px 0 0 var(--lg-side),",
      "inset 0 0 0 .5px var(--lg-edge),var(--lg-shadow)!important;animation:lg-pane .32s " + SPRING + " both}",
      /* one blur per pane: anything glassy inside it goes clear */
      "html.lg-on " + is + " " + is + ",html.lg-on " + is + " :is(.color-bg-default,.color-bg-overlay,.color-bg-subtle,.color-bg-inset){",
      "background:transparent!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;box-shadow:none!important;animation:none!important}",
      "@keyframes lg-pane{from{opacity:0}to{opacity:1}}",
      "@media (prefers-reduced-motion:reduce){html.lg-on " + is + "{animation:none!important}}"
    ].join("\n");
  }

  /* GitHub's own buttons get the same hover spring, by CSS alone. */
  function pressCSS(sel) {
    var is = ":is(" + sel + ")";
    return "html.lg-on " + is + "{transition:transform " + HOVER.ms + "ms " + HOVER.css + "}\n" +
      "html.lg-on " + is + ":hover{transform:scale(1.045)}\nhtml.lg-on " + is + ":active{transform:scale(.97);transition-duration:120ms}\n" +
      "@media (prefers-reduced-motion:reduce){html.lg-on " + is + "{transition:none}html.lg-on " + is + ":hover{transform:none}}";
  }

  return { create: create, CSS: CSS, paneCSS: paneCSS, pressCSS: pressCSS, spring: HOVER };
})();

/* The GitHub side: finds the README cards on github.com/HarrisonCN and glasses GitHub's own page. */
(function () {
  "use strict";
  var OWNER = "harrisoncn";
  /* On the hero card the button sits just right of the round download button drawn into the card,
     as fractions of the card, so the two keep their places at any width. */
  var VERSION = "4.1.0";
  /* the round download button drawn into the hero (1280x720): centre and radius, as fractions of the picture */
  var DL = { cx: 1006 / 1280, cy: 64 / 720, r: 28 / 1280 };
  var HERO = { x: 0.81875, y: 0.05, w: 0.153125, h: 0.077778, fs: 0.015625, ratio: 0.5625, dl: DL };
  var onProfile = function () { return location.pathname.replace(/\/+$/, "").toLowerCase() === "/" + OWNER; };

  var PAGE = [
    "html.lg-on,html.lg-on body{background:transparent!important}",
    "html.lg-on[data-color-mode],html.lg-on [data-color-mode]{",
    "--bgColor-default:transparent!important;--bgColor-muted:var(--lg-tint2)!important;--bgColor-inset:transparent!important;",
    "--color-canvas-default:transparent!important;--color-canvas-subtle:var(--lg-tint2)!important;--color-canvas-inset:transparent!important;",
    "--borderColor-default:var(--lg-lo)!important;--borderColor-muted:var(--lg-lo)!important;--color-border-default:var(--lg-lo)!important;--color-border-muted:var(--lg-lo)!important;",
    "--button-default-bgColor-rest:var(--lg-tint)!important;--button-default-bgColor-hover:var(--lg-tint)!important;--button-default-borderColor-rest:var(--lg-lo)!important;",
    "--header-bgColor:transparent!important;--overlay-bgColor:var(--lg-pane)!important}",
    /* small parts: glass by CSS alone */
    "html.lg-on .btn,html.lg-on .Counter,html.lg-on .Label,html.lg-on .AppHeader-button,html.lg-on .AppHeader-search-whenNarrow,html.lg-on .UnderlineNav-item.selected{",
    "background:linear-gradient(158deg,var(--lg-tint),var(--lg-tint2))!important;-webkit-backdrop-filter:blur(12px) saturate(180%);backdrop-filter:blur(12px) saturate(180%);",
    "border-color:transparent!important;box-shadow:inset 0 1px 0 var(--lg-hi),inset 0 -1px 0 var(--lg-lo),0 0 0 .5px var(--lg-edge)!important}",
    "html.lg-on .avatar-user{box-shadow:0 0 0 1px var(--lg-lo),0 0 0 7px var(--lg-tint2),0 0 0 7.5px var(--lg-side),var(--lg-shadow)!important}",
    "html.lg-on .Box-header,html.lg-on .Box-row,html.lg-on .Box-body,html.lg-on .markdown-body{background:transparent!important;border-color:var(--lg-lo)!important}",
    "html.lg-on .markdown-body,html.lg-on .markdown-body p{color:var(--lg-ink)}",
    "html.lg-on .Box:has(article.markdown-body){background:transparent!important;border-color:transparent!important;box-shadow:none!important}",
    "html.lg-on .AppHeader.lg-glass,html.lg-on header.Header.lg-glass{position:relative;z-index:30}",
    /* type: Inter or SF Pro for text, tabular monospace figures so numbers never shift */
    "html.lg-on body{font-family:Inter,'SF Pro Text','SF Pro Display',-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif!important;font-variant-numeric:tabular-nums;",
    "text-shadow:0 0 12px var(--lg-halo),0 0 3px var(--lg-halo)}",
    "html.lg-on .Counter,html.lg-on .text-mono,html.lg-on relative-time,html.lg-on .js-yearly-contributions h2,html.lg-on .ContributionCalendar-label{",
    "font-family:'SF Mono','JetBrains Mono',ui-monospace,Menlo,Consolas,monospace!important;font-variant-numeric:tabular-nums}",
    /* one accent: links and the contribution graph go ice blue to cobalt */
    "html.lg-on[data-color-mode],html.lg-on [data-color-mode]{--fgColor-accent:var(--lg-acc)!important;--color-accent-fg:var(--lg-acc)!important;",
    "--contribution-default-bgColor-0:var(--lg-tint)!important;--contribution-default-bgColor-1:#cfe9ff!important;--contribution-default-bgColor-2:#8fc4ff!important;",
    "--contribution-default-bgColor-3:#4a86f2!important;--contribution-default-bgColor-4:#1f4fd8!important;",
    "--color-calendar-graph-day-L1-bg:#cfe9ff!important;--color-calendar-graph-day-L2-bg:#8fc4ff!important;--color-calendar-graph-day-L3-bg:#4a86f2!important;--color-calendar-graph-day-L4-bg:#1f4fd8!important}",
    "html.lg-on.lg-dark{--lg-acc:#8fd3ff}",
    ".lg-new{position:absolute;z-index:4;width:10px;height:10px;margin:-5px 0 0 -5px;border-radius:50%;background:#1f4fd8;box-shadow:0 0 0 2px #fff;pointer-events:none}"
  ].join("\n");

  function get(url) {
    return new Promise(function (resolve, reject) {
      if (typeof GM_xmlhttpRequest === "function") {
        GM_xmlhttpRequest({ method: "GET", url: url, onload: function (r) { r.status < 300 ? resolve(r.responseText) : reject(r.status); }, onerror: reject });
      } else fetch(url).then(function (r) { return r.ok ? r.text() : Promise.reject(r.status); }).then(resolve, reject);
    });
  }

  /* README images point at .../HarrisonCN/HarrisonCN/raw/main/assets/<name>.svg (GitHub may proxy them through camo). */
  function rawUrl(u) {
    var m = /\/assets\/([\w-]+\.svg)(?:[?#].*)?$/i.exec(u || "");
    return m ? "https://raw.githubusercontent.com/HarrisonCN/HarrisonCN/main/assets/" + m[1] : null;
  }
  function urlOfImg(i) { return rawUrl(i.getAttribute("data-lg-url")) || rawUrl(i.getAttribute("data-canonical-src")) || rawUrl(i.getAttribute("src")) || rawUrl(i.currentSrc); }

  /* The cards to glass: everything but the top row and the glass edition, which are glass already. */
  function cards() {
    var md = document.querySelector("article.markdown-body");
    return md ? [].slice.call(md.querySelectorAll("img")).filter(function (i) {
      var u = urlOfImg(i);
      return !!u;
    }) : [];
  }
  function isDark() {
    var mode = document.documentElement.getAttribute("data-color-mode");
    if (mode === "dark") return true;
    if (mode === "light") return false;
    return matchMedia("(prefers-color-scheme: dark)").matches;
  }

  var PANELS = ".AppHeader,header.Header,.Box,.pinned-item-list-item,.js-yearly-contributions .border,.footer .border-top";
  /* Big panels get the full glass. The panel that holds the README stays clear, because glass
     inside glass would only see the panel and not the light behind it. */
  function chrome() {
    return [].slice.call(document.querySelectorAll(PANELS)).filter(function (el) {
      return el.offsetWidth > 0 && !el.querySelector("article.markdown-body") && !el.closest(".lg-anchor") &&
        !(el.parentElement && el.parentElement.closest(PANELS) && !el.parentElement.closest(PANELS).querySelector("article.markdown-body"));
    }).map(function (el) {
      if (el.matches(".AppHeader,header.Header")) el.dataset.lgR = "0";
      return el;
    });
  }

  var lg = LiquidGlass.create({
    get: get,
    cards: cards,
    chrome: chrome,
    isDark: isDark,
    urlOf: rawUrl,
    /* the hero draws its two buttons for visitors without the script; with it, live ones take over */
    drawn: ["lg-install", "lg-toggle-drawn"],
    install: "https://raw.githubusercontent.com/HarrisonCN/HarrisonCN/main/liquid-glass.user.js",
    items: function (img) {
      var pic = img.closest("picture");
      var list = [{ el: img, attr: "src" }];
      if (pic) [].forEach.call(pic.querySelectorAll("source"), function (s) { list.push({ el: s, attr: "srcset" }); });
      return list;
    },
    spot: function (first) { return /\/assets\/hero-(?:dark|light)\.svg/i.test(urlOfImg(first) || "") ? HERO : null; },
    fallback: function () { return onProfile() && Date.now() - t0 > 3000; },
    host: function (first) { return first.closest("a") || first.closest("picture") || first; },
    firstIsLight: function () {
      var f = cards()[0];
      return f && !/-dark\.svg/i.test(urlOfImg(f) || "");
    }
  });

  /* What GitHub opens over the page: the search panel, the side menus, dropdowns, menus and dialogs.
     They are added and removed as you go, so CSS alone handles them, also after GitHub changes page. */
  var PANES = [
    ".search-suggestions", "qbsearch-input .Overlay", ".Overlay:not(.Overlay-backdrop--center):not(.Overlay-backdrop--side)",
    ".SelectMenu-modal", ".dropdown-menu", ".Popover-message", ".autocomplete-results",
    "[class*='prc-Overlay-Overlay']", "[class*='Overlay__StyledOverlay']", "[class*='Overlay-module__Overlay']",
    "[class*='prc-Dialog-Dialog']", "[class*='Dialog-module__Dialog']", "[role=dialog][data-position-regular]",
    "dialog[open]:not(.lg-skip)"
  ].join(",");
  /* A pane that opens inside glass (the search panel lives in the header) would only blur the header,
     because a blurred box keeps what its children blur to itself. While one is open there, the glass
     around it stops blurring, so the pane blurs the page itself. */
  var HOSTS = "html.lg-on .lg-glass:has(qbsearch-input:focus-within,dialog[open],modal-dialog[open],[class*='prc-Overlay-Overlay'],[class*='prc-Dialog-Dialog'],[role=dialog][data-position-regular],details[open]>.dropdown-menu,details[open]>details-menu)" +
    "{-webkit-backdrop-filter:none!important;backdrop-filter:none!important}";
  /* GitHub's own buttons swell and give on the same spring as the glass buttons */
  var PRESS = ".btn,.AppHeader-button,.Button,[class*='prc-Button-ButtonBase'],.UnderlineNav-item,.BtnGroup-item";
  var css = LiquidGlass.CSS + "\n" + PAGE + "\n" + LiquidGlass.paneCSS(PANES) + "\n" + HOSTS + "\n" + LiquidGlass.pressCSS(PRESS);
  if (typeof GM_addStyle === "function") GM_addStyle(css);
  else { var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st); }

  /* GitHub swaps pages without a full reload: put the button back on the profile, restore elsewhere. */
  /* Never let a failed placement take the page down or loop: try a few times, then dock in the corner. */
  var fails = 0, t0 = Date.now();
  function place() {
    if (fails > 4) return;
    try { lg.mount(); } catch (e) { fails++; console.warn("[Liquid Glass] could not place the button", e); }
  }
  function kick() {
    if (lg.isOn() && !onProfile()) lg.restore();
    if (!onProfile()) { var b = lg.button && lg.button(); if (b && b.closest(".lg-dock")) b.closest(".lg-dock").remove(); return; }
    t0 = Date.now(); place(); mark(); checkUpdate();
    setTimeout(place, 1500); setTimeout(place, 3500);
    /* get the first press ready while the page is idle */
    var idle = window.requestIdleCallback || function (f) { return setTimeout(f, 1200); };
    idle(function () { if (onProfile()) lg.warm(); }, { timeout: 2500 });
  }

  /* The whole hero card links to the install page. With the script running, a click on the drawn
     Liquid Glass pill toggles instead of opening it, even if the button could not be placed;
     the round download button still opens the install page, so updates stay one click away. */
  function heroIn(a) {
    /* only the hero links to the script; while the glass is on its picture is a data: URL, so take the link's picture */
    return a.querySelector("img");
  }
  function installLink(t) {
    var a = t && t.closest ? t.closest("a[href]") : null;
    return a && /\/liquid-glass\.user\.js(?:[?#].*)?$/i.test(a.getAttribute("href") || "") ? a : null;
  }
  window.addEventListener("click", function (e) {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || !onProfile()) return;
    var a = installLink(e.target), img = a && heroIn(a);
    if (!img) return;
    var r = img.getBoundingClientRect();
    if (!r.width || !r.height) return;
    var x = e.clientX - r.left, y = e.clientY - r.top, pad = 0.006 * r.width;
    if (Math.hypot(x - DL.cx * r.width, y - DL.cy * r.height) <= DL.r * r.width + pad) return;
    e.preventDefault(); e.stopImmediatePropagation();
    var inPill = x >= HERO.x * r.width - pad && x <= (HERO.x + HERO.w) * r.width + pad &&
                 y >= HERO.y * r.height - pad && y <= (HERO.y + HERO.h) * r.height + pad;
    if (!inPill) return;
    place();
    lg.toggle();
  }, true);
  function heroLink() { return document.querySelector('article.markdown-body a[href$="liquid-glass.user.js"]'); }
  function mark() {
    var a = heroLink();
    if (!a) return;
    var tip = "Liquid Glass " + VERSION + " is running. " +
      (latest ? "Version " + latest + " is out: click the round button to update." : "The round button reinstalls or updates it.");
    if (a.getAttribute("data-lg-running") !== VERSION || a.title !== tip) { a.setAttribute("data-lg-running", VERSION); a.title = tip; }
    if (latest) dot(a);
  }

  /* Is there a newer build? Ask the repository once per page load, past the browser cache. When there
     is, a small cobalt dot sits on the round download button, which installs the update. */
  var latest = null, asked = false;
  function newer(a, b) {
    a = a.split(".").map(Number); b = b.split(".").map(Number);
    for (var i = 0; i < 3; i++) if ((a[i] || 0) !== (b[i] || 0)) return (a[i] || 0) > (b[i] || 0);
    return false;
  }
  function checkUpdate() {
    if (asked) return;
    asked = true;
    get("https://raw.githubusercontent.com/HarrisonCN/HarrisonCN/main/liquid-glass.user.js?t=" + Date.now()).then(function (text) {
      var m = /@version\s+([\d.]+)/.exec(text || "");
      if (m && newer(m[1], VERSION)) {
        latest = m[1];
        console.info("[Liquid Glass] " + latest + " is out; this page runs " + VERSION + ". Click the round download button to update.");
        mark();
      }
    }, function () {});
  }
  function dot(a) {
    var img = a.querySelector("img"), host = a.parentElement;
    if (!img || !host || !host.classList.contains("lg-anchor")) return;
    var d = host.querySelector(".lg-new");
    if (!d) { d = document.createElement("span"); d.className = "lg-new"; d.setAttribute("aria-hidden", "true"); host.appendChild(d); }
    var h = host.getBoundingClientRect(), r = img.getBoundingClientRect(), k = Math.SQRT1_2;
    if (!r.width) return;
    d.style.left = (r.left - h.left + (DL.cx + DL.r * k) * r.width).toFixed(1) + "px";
    d.style.top = (r.top - h.top + DL.cy * r.height - DL.r * k * r.width).toFixed(1) + "px";
  }
  addEventListener("resize", function () { if (latest) mark(); });
  document.documentElement.setAttribute("data-liquid-glass", VERSION);
  console.info("[Liquid Glass] " + VERSION + " is running");
  document.addEventListener("turbo:load", kick);
  document.addEventListener("turbo:before-render", function () { if (lg.isOn()) lg.restore(); });
  var pending = 0;
  new MutationObserver(function () {
    if (pending) return;
    pending = requestAnimationFrame(function () {
      pending = 0;
      if (!onProfile()) return;
      if (!document.querySelector(".lg-toggle")) place();
      mark();
      if (lg.isOn()) lg.adopt(chrome());
    });
  }).observe(document.documentElement, { childList: true, subtree: true });
  matchMedia("(prefers-color-scheme: dark)").addEventListener("change", function () { if (lg.isOn()) document.documentElement.classList.toggle("lg-dark", isDark()); });
  kick();
})();

})();
