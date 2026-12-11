// ==UserScript==
// @name         HarrisonCN · Liquid Glass
// @namespace    https://github.com/HarrisonCN
// @version      4.2.0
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
 * The full-screen page turn is the Sweep of the Liquid Glass UI kit, https://github.com/bilalgursen/liquid-glass,
 * bundled below as LGTurn: its numbers and its lean (glass-sweep.ts, glass-gather.ts), and the wave it crosses
 * the screen with, Jakub Antalik's Distortion Waves (libraries.dev/waves; glass-wave-model.ts and
 * glass-wave-renderer.ts, taken whole). Where there is no WebGL2 the kit's band plays instead, which the kit
 * ports from glimm (glimm.dev, Noman Ijaz). All are MIT:
 *
 * MIT License. Copyright (c) 2026 Bilal Abdullah Gürşen. Copyright (c) 2026 Jakub Antalik.
 * Copyright (c) Noman Ijaz (glimm).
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
var LGTurn=(()=>{var ve=Object.defineProperty;var rt=Object.getOwnPropertyDescriptor;var it=Object.getOwnPropertyNames;var ot=Object.prototype.hasOwnProperty;var st=(n,e,t)=>e in n?ve(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var lt=(n,e)=>{for(var t in e)ve(n,t,{get:e[t],enumerable:!0})},ut=(n,e,t,o)=>{if(e&&typeof e=="object"||typeof e=="function")for(let a of it(e))!ot.call(n,a)&&a!==t&&ve(n,a,{get:()=>e[a],enumerable:!(o=rt(e,a))||o.enumerable});return n};var ct=n=>ut(ve({},"__esModule",{value:!0}),n);var O=(n,e,t)=>st(n,typeof e!="symbol"?e+"":e,t);var qt={};lt(qt,{SWEEP:()=>Fe,TURN:()=>Me,canTurn:()=>Ot,turnPage:()=>Nt});var ht=`
attribute vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }`,mt=`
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
}`,Me={gather:620,hold:1,strike:1,snap:440,release:220,run:2700,tight:28,curve:.12,alpha:1.1,brightness:1.15,dim:1.15,swell:.15,tones:0,soft:1.2,dusk:.09,peek:.08,ramp:140,edge:0,palette:{a:[.3868,.4775,.9051],b:[.3987,.2431,.0931],c:[.5,.5,.5],d:[.4333,.0268,.7671]}},ft=.03,dt=`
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
`,re=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),xe=n=>n*n*(3-2*n),ce,we=!1;function We(){if(ce!==void 0)return ce;ce=null;let n=document.createElement("canvas"),e=n.getContext("webgl",{alpha:!0,antialias:!1,premultipliedAlpha:!0});if(!e)return null;let t=(l,w)=>{let u=e.createShader(l);return u?(e.shaderSource(u,w),e.compileShader(u),u):null},o=t(e.VERTEX_SHADER,ht),a=t(e.FRAGMENT_SHADER,mt),s=e.createProgram();if(!o||!a||!s||(e.attachShader(s,o),e.attachShader(s,a),e.linkProgram(s),!e.getProgramParameter(s,e.LINK_STATUS)))return null;e.useProgram(s),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW);let i=e.getAttribLocation(s,"a");e.enableVertexAttribArray(i),e.vertexAttribPointer(i,2,e.FLOAT,!1,0,0);let c={};for(let l of["uRes","uTime","uProgress","uAlpha","uTight","uTravel","uHue","uBrightness","uSwell","uCurve","uCenter","uFrom","uOrigin","uEdge","uWake","uLine","uDots","uDpr","uLinger","uUnder","uUnderR","uUnderA","uDusk","uTones","uStops","uC0","uC1","uC2","uC3","uPalA","uPalB","uPalC","uPalD"])c[l]=e.getUniformLocation(s,l);n.setAttribute("aria-hidden","true"),n.setAttribute("data-lg-band-canvas",""),n.style.cssText="position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;margin:0",n.addEventListener("webglcontextlost",()=>{n.remove(),ce=void 0});let r=null;try{let l=document.createElement("style");l.textContent=dt,document.head.appendChild(l);let w=document.createElement("style");document.head.appendChild(w),w.sheet&&(w.sheet.insertRule("html[data-lg-band]::view-transition-old(root) {}",0),r=w.sheet.cssRules[0])}catch{}return ce={canvas:n,gl:e,at:c,hue:Math.random()*.4,born:performance.now(),rule:r},ce}function pt({zone:n,along:e,lag:t,center:o}){let i=t+n,c=Math.ceil((i+n+1.5*e)/4),r=c*4,l=document.createElement("canvas");l.width=96,l.height=c;let w=l.getContext("2d");if(!w)return null;let u=w.createImageData(l.width,l.height);for(let b=0;b<96;b++){let I=re(((b+.5)/96-o)/.5,-1,1),g=i-t*I*I;for(let P=0;P<c;P++){let E=re(((P+.5)*4-g+n)/(2*n));u.data[(P*l.width+b)*4+3]=Math.round(255*E*E*(3-2*E))}}w.putImageData(u,0,0);let h=l.toDataURL("image/png"),A={url:h,length:r,crest:i,ok:!1},M=new Image;return M.onload=()=>void(A.ok=!0),M.src=h,A}function Ce(){return typeof document!="undefined"&&!document.hidden&&typeof document.startViewTransition=="function"&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&!we&&!!We()}function Ie({from:n,change:e,done:t,colors:o=null}){if(!Ce())return!1;let a=We(),{canvas:s,gl:i,at:c,rule:r}=a,l=Me;we=!0;let w=document.documentElement,u=innerWidth,h=innerHeight,A=Math.min(1.5,devicePixelRatio||1),M=n.getBoundingClientRect(),b=M.width>0?{x:M.left+M.width/2,y:M.top+M.height/2}:{x:u/2,y:0},g={start:-.2,end:1+Math.max(.2,Math.sqrt(4.6/l.tight))+l.curve},P=re(b.x/u),E=B=>{let G=g.start+(g.end-g.start)*B,U=[],V=(D,W)=>U.push(`${D.toFixed(1)}px ${W.toFixed(1)}px`);for(let D=0;D<=32;D++){let W=-.02+1.04*D/32,te=re((W-P)/.5,-1,1);V(W*u,(G-l.curve*te*te)*h)}return V(1.02*u,(G+3)*h),V(-.02*u,(G+3)*h),`polygon(${U.join(", ")})`},R=h,v=Math.max(0,l.soft)*.5*R/Math.sqrt(l.tight),_=v>0?pt({zone:v,along:R,lag:l.curve*R,center:P}):null,Y=(1+l.curve+v/R-g.start)/(g.end-g.start);s.width=Math.round(u*A),s.height=Math.round(h*A),s.style.width=`${u}px`,s.style.height=`${h}px`,i.viewport(0,0,s.width,s.height),i.uniform2f(c.uRes,s.width,s.height),i.uniform1f(c.uTight,l.tight),i.uniform2f(c.uTravel,g.start,g.end),i.uniform1f(c.uHue,a.hue),i.uniform1f(c.uBrightness,l.brightness),i.uniform1f(c.uSwell,l.swell),i.uniform1f(c.uCurve,l.curve),i.uniform1f(c.uCenter,P),i.uniform1f(c.uFrom,0),i.uniform2f(c.uOrigin,b.x*A,b.y*A),i.uniform1f(c.uEdge,0),i.uniform1f(c.uTones,l.tones),i.uniform1f(c.uWake,0),i.uniform1f(c.uLine,30*A),i.uniform1f(c.uDots,0),i.uniform1f(c.uDpr,A),i.uniform1f(c.uLinger,.5),i.uniform4f(c.uUnder,0,0,0,0),i.uniform1f(c.uUnderR,0),i.uniform1f(c.uUnderA,0);let S=o&&o.length?o:null;if(i.uniform1f(c.uStops,S?1:0),S)for(let B=0;B<4;B++){let G=S[B%S.length].replace("#",""),U=parseInt(G.length===3?G.replace(/./g,"$&$&"):G,16)||0;i.uniform3f(c[`uC${B}`],(U>>16)/255,(U>>8&255)/255,(U&255)/255)}let{a:x,b:K,c:Q,d:X}=l.palette;i.uniform3f(c.uPalA,x[0],x[1],x[2]),i.uniform3f(c.uPalB,K[0],K[1],K[2]),i.uniform3f(c.uPalC,Q[0],Q[1],Q[2]),i.uniform3f(c.uPalD,X[0],X[1],X[2]),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),document.body.appendChild(s);let $=null,j=!1,H=r==null?void 0:r.style,N=(B,G)=>{H&&(H.setProperty(B,G),B.startsWith("mask")&&H.setProperty("-webkit-"+B,G))},J=()=>{H&&(H.cssText="")},z=()=>{try{$==null||$.skipTransition()}catch{}},p=["pointerdown","wheel","keydown"],d=()=>{$=null,J();for(let B of p)removeEventListener(B,z,!0);w.removeAttribute("data-lg-band")},y=()=>{if(!j){j=!0,z(),i.clear(i.COLOR_BUFFER_BIT),s.remove(),we=!1;try{t==null||t()}catch{}}};w.setAttribute("data-lg-band",""),N("transform-origin",`${b.x.toFixed(1)}px ${b.y.toFixed(1)}px`);let m;try{m=document.startViewTransition(()=>{e()})}catch{w.removeAttribute("data-lg-band"),J(),s.remove(),we=!1,e();try{t==null||t()}catch{}return!0}$=m,m.finished.catch(()=>{}).then(d);let f=performance.now(),C="gather",F=0,L=1,T=1,k=!1;m.ready.then(()=>{for(let B of p)addEventListener(B,z,{capture:!0,passive:!0})},()=>{});function ee(){var D;if(j)return;if((D=i.isContextLost)!=null&&D.call(i))return y();let B=performance.now(),G,U,V;if(C==="gather"){let W=re((B-f)/l.gather);G=l.hold*xe(W)*W,V=xe(W),U=l.peek*xe(W),W>=1&&(C="run",F=B,L=G,T=V)}else{let W=B-F,te=re(W/l.run);if(G=L*Math.max(0,1-W/l.release)**2,U=l.peek+(1-l.peek)*(1-(1-te)**2.4),V=(1-te)**1.2*(T+(1-T)*xe(re(W/l.ramp))),$)if(U>=Y)z(),$=null;else if(_!=null&&_.ok){k||(k=!0,N("clip-path","none"),N("mask-image",`url("${_.url}")`),N("mask-size",`${u}px ${_.length}px`),N("mask-repeat","no-repeat"));let q=(g.start+(g.end-g.start)*U)*R-_.crest;N("mask-position",`0px ${q.toFixed(1)}px`)}else N("clip-path",E(U));if(te>=1)return y()}$&&N("transform",G>.001?`scale(${(1-ft*G).toFixed(4)})`:"none"),i.uniform1f(c.uTime,(B-a.born)/1e3),i.uniform1f(c.uProgress,U),i.uniform1f(c.uAlpha,re(V*l.alpha,0,1.5)),i.uniform1f(c.uDusk,re(l.dusk)*re(G)),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_STRIP,0,4),requestAnimationFrame(ee)}return requestAnimationFrame(ee),!0}var Oe={colorful:{colors:[[255,201,21],[126,196,255],[180,40,230],[235,100,160],[255,176,122],[154,160,255],[127,217,238]],ahead:[255,122,182],behind:[90,190,255]},green:{colors:[[53,186,0],[140,235,90],[0,196,110],[190,250,130],[40,160,60],[110,225,160],[90,210,40]],ahead:[196,255,120],behind:[0,150,70]},ocean:{colors:[[40,120,255],[90,200,255],[20,80,200],[120,230,240],[60,150,255],[150,180,255],[0,180,220]],ahead:[150,230,255],behind:[30,70,220]},sunset:{colors:[[255,140,60],[255,90,120],[255,200,80],[240,70,90],[255,170,120],[220,90,200],[255,120,80]],ahead:[255,220,120],behind:[200,60,160]},mono:{colors:[[240,240,245],[200,205,215],[255,255,255],[170,175,190],[225,228,235],[190,195,205],[245,245,250]],ahead:[255,255,255],behind:[160,165,180]}};function Xe(n){let e={type:n,anticipation:.5,travel:2.28,launchGap:0,linger:-.35,rimFade:3.03,returnSpeed:1.45,pull:24,inhale:56,gatherGlow:.33,gatherDots:1,amplitude:34,lensWidth:150,aberration:.78,swell:22,blur:18,blurAhead:90,blurBehind:240,lead:130,tail:300,strength:.92,rimWidth:14,rimUnevenness:1,rimStrength:.82,rimSoftness:343,cornerRadius:62,rimPulse:.6,hairlineWidth:1.5,hairlineOpacity:.9,hairlineWhite:.95,hairlineLinger:.47,hairlineFade:3,orientation:.5,particleCount:64,particleSize:1.8,particleReach:150,particleFlight:30,particleGap:24,particleLife:2.19,particleSpread:1,palette:Oe.colorful};return n!=="center"?e:{...e,anticipation:.25,travel:3.43,rimFade:2.51,hairlineLinger:.96,strength:.6,rimStrength:.6,aberration:0,gatherGlow:0,gatherDots:0,particleCount:89,particleLife:3.93,particleSpread:.64,palette:Oe.green,cornerRadius:48,pull:14.4,inhale:33.6,amplitude:20.4,lensWidth:90,swell:13.2,blur:10.8,blurAhead:54,blurBehind:144,lead:78,tail:180,rimSoftness:205.8,particleReach:90,particleFlight:18,particleGap:11}}function ke(n){return n.anticipation+Math.max(n.travel*.6,n.linger+n.rimFade,n.linger+n.hairlineLinger+n.hairlineFade,n.particleLife)}function Le(n,e,t,o){let a=(s,i,c)=>{let r=1-s;return 3*r*r*s*i+3*r*s*s*c+s*s*s};return s=>{if(s<=0)return 0;if(s>=1)return 1;let i=0,c=1;for(let r=0;r<24;r++){let l=(i+c)/2;a(l,n,t)<s?i=l:c=l}return a((i+c)/2,e,o)}}var $e=Le(.22,1,.36,1),ge=[.22,1,.36,1],Ne=$e;function gt(n){var s,i,c,r;let e=(s=n.easeX1)!=null?s:.22,t=(i=n.easeY1)!=null?i:1,o=(c=n.easeX2)!=null?c:.36,a=(r=n.easeY2)!=null?r:1;return e===.22&&t===1&&o===.36&&a===1?$e:((e!==ge[0]||t!==ge[1]||o!==ge[2]||a!==ge[3])&&(ge=[e,t,o,a],Ne=Le(Math.min(Math.max(e,0),1),t,Math.min(Math.max(o,0),1),a)),Ne)}var qe=Le(.42,0,.58,1),Z=(n,e,t)=>{let o=Math.min(Math.max((t-n)/(e-n),0),1);return o*o*(3-2*o)};function Be(){return{ox:0,oy:0,tilt:0,spine:0,radius:0,moved:0,squash:1,time:0,energy:0,swell:0,width:0,height:0,gravity:0,glow:0,clearRadius:0,hairClearRadius:0,rim:0,sparkle:0,flying:0,launched:!1,hasCleared:!1,ring:!1,sideways:!1,hold:0}}var be=60,bt=1.4,vt=.22,xt=.5,wt=100,yt=.45,Rt=.2,St=.55;function He(n,e,t,o,a,s,i){let c=ke(a),r=Math.min(Math.max(n,0),1)*c,l=r-a.anticipation,w=Z(0,Math.max(a.anticipation,.001),r),u=Math.min(Math.max(l/a.travel,0),1),h=gt(a)(u),A=a.type==="center",M=a.type==="horizontal",b=A?1:bt,I=e.x+e.w/2,g=e.y+e.h/2,P=Math.min(e.w,e.h)/2,E=M?e.h:e.w,R=A?0:Math.max(0,E/2-P),v=M?Math.PI/2:0,_=Math.cos(v),Y=Math.sin(v),S=0;if(!A&&s){let F=M?s.y-g:s.x-I;S=Math.min(Math.max(F/Math.max(E/2,1),-1),1)}let x=S*E/2*a.orientation,K=S*a.orientation*yt,Q=v+K,X=Z(0,.45,h),$=Math.cos(Q),j=Math.sin(Q),H=0;for(let F=0;F<4;F++){let L=(F&1?t:0)-I-x*_,T=(F&2?o:0)-g-x*Y;H=Math.max(H,Math.hypot(($*L+j*T)*b,-j*L+$*T))}let N=H+(a.swell+be)*b,J=1-Z(Rt,St,u),z=P+Math.max(a.launchGap,0),p=l<0?z+a.inhale*(1-w):z+(N+wt-z)*h,d=Math.min(xt*Math.max(a.gatherGlow,0),1),y=P-a.rimSoftness,m=H+(a.rimSoftness+a.swell)*b,f=i!=null?i:Be(),C=Z(0,.1,h);return f.ox=I+x*C*_,f.oy=g+x*C*Y,f.tilt=v+K*C,f.spine=R*(1-X),f.radius=p,f.moved=h,f.squash=1+(b-1)*Z(0,.5,h),f.time=r,f.energy=Z(0,.05,u)*J,f.swell=a.swell*Z(0,.3,h),f.width=t,f.height=o,f.gravity=a.pull*w*(1-Z(0,vt,l)),f.glow=l<0?d*w:(d+(1-d)*Z(0,.07,u))*J,f.clearRadius=y+(m-y)*qe((l-a.linger)/Math.max(a.rimFade,.01)),f.hairClearRadius=y+(m-y)*qe((l-a.linger-a.hairlineLinger)/Math.max(a.hairlineFade,.01)),f.rim=a.rimStrength*Z(0,.1,u)*(1-Z(.9,1,r/c)),f.sparkle=Z(0,Math.max(a.anticipation,.001)*.35,r),f.flying=Math.max(l,0),f.launched=l>0,f.hasCleared=p>N,f.ring=A,f.sideways=M,f.hold=A?P:0,f}var ie=7,Tt=new Float32Array(ie*3),Pe=(n,e,t)=>{let o=Math.sin(n*e+t)*43758.5453;return o-Math.floor(o)};function Ye(n,e,t,o,a){let s=Math.max(e/2-o,0),i=Math.max(t/2-o,0),c=4*(s+i+.5*Math.PI*o),r=Tt;for(let l=0;l<ie;l++){let w=Pe(l,12.9898,1.3),u=Pe(l,78.233,4.1),h=Pe(l,39.425,2.7),A=c*(l+.35*w)/ie+n*(-22+44*u)*(1+2*a),M=c/ie*(.2+.25*h),b=(.25+.3*a)*Math.sin(n*(1.1+1.2*w)*(1+a)+l*2.4);r[l*3]=A,r[l*3+1]=M,r[l*3+2]=(.2+2.6*u)*(1+b)}return r}var At=.22,Et=.3,ye=(n,e,t)=>{let o=Math.sin(n*12.9898+e*78.233+t*37.719)*43758.5453;return o-Math.floor(o)};function Ve(n){let e=[];for(let t=0;t<Math.round(n.particleCount);t++){let o=t+1,a=i=>o*i%1,s=a(.5497004779);e.push({index:o,column:(a(.7548776662)*2-1)*.92,heading:a(.7548776662)*2*Math.PI,pace:.35+.72*Math.sqrt(a(.8191725134)),drift:15+50*a(.6710436067),sway:3+11*a(.4142135624),swayRate:2.5+3.5*a(.7320508076),twinkleRate:8+12*a(.2360679775),phase:a(.6180339887)*2*Math.PI,life:n.particleLife*(.4+.6*a(.6457513111)),size:n.particleSize*(.55+.45*s*s),brightness:.3+.7*a(.6055512755),hop:.16+.14*a(.1231056256),hopOffset:a(.472135955)})}return e}function Ke(n,e,t,o,a={x:0,y:0,a:0}){let s=.5+.5*Math.sin(e.time*n.twinkleRate+n.phase),i=n.brightness*(.7+.3*s),c=Math.min(Math.max(o.particleSpread,0),1),r=t.x+t.w/2,l=t.y+t.h/2;if(!e.launched){let E=e.time/n.hop+n.hopOffset,R=Math.floor(E),v=E-R,_=Z(0,.25,v)*(1-Z(.55,1,v)),Y=1-Z(o.anticipation*.75,o.anticipation,e.time),S=e.sparkle*_*Y*i*o.gatherDots;if(e.ring){let f=ye(n.index,R,1)*2*Math.PI,C=Math.min(t.w,t.h)/2+o.particleGap+o.particleFlight,L=C+Math.max(o.particleReach-C,0)*ye(n.index,R,2)-o.particleFlight*v*v;return a.x=r+Math.cos(f)*L,a.y=l+Math.sin(f)*L,a.a=S,a}let x=(e.sideways?t.h:t.w)/2,K=(e.sideways?t.w:t.h)/2,Q=(ye(n.index,R,1)*2-1)*(x+24),X=o.particleGap+o.particleFlight,$=X+Math.max(o.particleReach-X,0)*ye(n.index,R,2),j=Math.min(t.w,t.h)/2,H=K+$,N=Math.min(Math.max(Q,-x+j),x-j),J=e.sideways?r+H:r+Q,z=e.sideways?l+Q:l-H,p=(e.sideways?r+K:r+N)-J,d=(e.sideways?l+N:l-K)-z,y=Math.max(Math.hypot(p,d),1),m=o.particleFlight*v*v;return a.x=J+p/y*m,a.y=z+d/y*m,a.a=S,a}let u=(1-Z(n.life*.55,n.life,e.flying))*i,h=n.sway*Math.sin(n.swayRate*e.flying+n.phase)*Math.min(e.flying/.25,1);if(e.ring){let E=Math.min(t.w,t.h)/2,R=E+((e.radius-E)*n.pace+n.drift*e.flying)*c,v=Math.cos(n.heading),_=Math.sin(n.heading);return a.x=e.ox+v*R-_*h,a.y=e.oy+_*R+v*h,a.a=u,a}let A=Math.min(t.w,t.h)/2,M=1+At*e.moved*n.pace*c,b=n.column*(e.sideways?t.h:t.w)/2*M+h,I=(A+(e.radius-A)*n.pace*c)*(1-Et*n.column*n.column)+n.drift*e.flying*c,g=Math.cos(e.tilt),P=Math.sin(e.tilt);return a.x=e.ox+g*b+P*I,a.y=e.oy+P*b-g*I,a.a=u,a}function Re(n){let e=r=>{let l=r/255;return l<=.04045?l/12.92:Math.pow((l+.055)/1.055,2.4)},[t,o,a]=[e(n[0]),e(n[1]),e(n[2])],s=Math.cbrt(.4122214708*t+.5363325363*o+.0514459929*a),i=Math.cbrt(.2119034982*t+.6806995451*o+.1073969566*a),c=Math.cbrt(.0883024619*t+.2817188376*o+.6299787005*a);return[.2104542553*s+.793617785*i-.0040720468*c,1.9779984951*s-2.428592205*i+.4505937099*c,.0259040371*s+.7827717662*i-.808675766*c]}var De=`#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,Ft=`#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uTex;
uniform vec2 uStep;
uniform float uSigma;
out vec4 outColor;
void main() {
  float r = ceil(uSigma * 3.0);
  vec4 acc = vec4(0.0);
  float wsum = 0.0;
  for (float i = -48.0; i <= 48.0; i += 1.0) {
    if (abs(i) > r) continue;
    float w = exp(-0.5 * i * i / (uSigma * uSigma));
    acc += texture(uTex, vUv + uStep * i) * w;
    wsum += w;
  }
  outColor = acc / wsum;
}`,Mt=`#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uTex;
uniform float uLod;
out vec4 outColor;
void main() { outColor = textureLod(uTex, vUv, uLod); }`,Ct=`#version 300 es
precision highp float;
uniform vec2 uSize;
uniform vec2 uPx;
uniform float uF[19];
uniform sampler2D uC0;
uniform sampler2D uC1;
uniform sampler2D uC2;
uniform sampler2D uR0;
uniform sampler2D uR1;
uniform sampler2D uR2;
uniform int uContent;
uniform int uRevealed;
uniform int uLens;
uniform int uLive;
uniform int uSame;
uniform int uRound;
uniform float uFloor;
uniform float uRelease;
uniform float uAmplitude;
uniform float uLensWidth;
uniform float uAberration;
uniform float uBlur;
uniform float uBlurAhead;
uniform float uBlurBehind;
uniform float uNear;
uniform vec3 uPal[9];
uniform int uPalCount;
uniform vec3 uAhead;
uniform vec3 uBehind;
uniform float uLead;
uniform float uTail;
uniform float uStrength;
uniform float uRimWidth;
uniform float uRimSoftness;
uniform float uCorner;
uniform float uUneven;
uniform float uPulse;
uniform float uHairW;
uniform float uHairO;
uniform float uHairWhite;
uniform vec3 uLumps[${ie}];
out vec4 outColor;

const float coverZone = ${be.toFixed(1)};
const float PI = 3.14159265;

struct Field { float d; vec2 n; vec2 q; vec2 raw; float g; };

float heldAt(vec2 p) {
  if (uF[16] <= 0.0) return 1.0;
  return smoothstep(uF[16] * 0.9, uF[16] * 1.8, length(p - vec2(uF[0], uF[1])));
}

Field fieldAt(vec2 p) {
  vec2 raw = p - vec2(uF[0], uF[1]);
  float cs = cos(uF[14]), sn = sin(uF[14]);
  vec2 q = vec2(cs * raw.x + sn * raw.y, -sn * raw.x + cs * raw.y);
  float spine = uF[2], radius = uF[3], squash = uF[4], time = uF[5], swell = uF[7];
  float mx = q.x * squash;
  vec2 v = vec2(max(abs(mx) - spine, 0.0), q.y);
  float l = max(length(v), 1e-3);
  vec2 grad = vec2(v.x * sign(q.x) * squash, v.y) / l;
  float g = max(length(grad), 1e-3);
  float bend;
  if (uF[15] > 0.5) {
    float a = atan(q.y, q.x);
    bend = 0.62 * sin(2.0 * a + time * 1.1) + 0.38 * sin(3.0 * a - time * 1.5 + 1.7);
  } else {
    float s = mx * 0.0058;
    bend = 0.62 * sin(s + time * 1.1) + 0.38 * sin(s * 2.1 - time * 1.5 + 1.7);
  }
  vec2 n = grad / g;
  Field o;
  o.d = (l - radius) / g + swell * bend;
  o.n = vec2(cs * n.x - sn * n.y, sn * n.x + cs * n.y);
  o.q = q;
  o.raw = raw;
  o.g = g;
  return o;
}

/* The progressive blur, as the stacked blurred copies: near over sharp, far
   over that, each taking over where the last ends.

   Every read names its level. These calls sit inside branches that differ
   from one pixel to the next, where the derivatives a plain texture() picks
   its mip level from are undefined: along each branch's boundary it would
   read a far smaller level, and draw the boundary as a thin dotted line. */
vec3 side(sampler2D a, sampler2D b, sampler2D c, vec2 s, float tn, float tf) {
  vec2 uv = clamp(s, vec2(0.5), uSize - 0.5) / uSize;
  vec3 col = textureLod(a, uv, 0.0).rgb;
  if (tn > 0.0) col = mix(col, textureLod(b, uv, 0.0).rgb, tn);
  if (tf > 0.0) col = mix(col, textureLod(c, uv, 0.0).rgb, tf);
  return col;
}

const vec3 spectrum[5] = vec3[5](
  vec3(0.571, 0.0, 0.0), vec3(0.343, 0.206, 0.0), vec3(0.086, 0.588, 0.086), vec3(0.0, 0.206, 0.343), vec3(0.0, 0.0, 0.571)
);

vec3 lensed(int which, vec2 s, vec2 split, float tn, float tf) {
  if (dot(split, split) < 0.0625) {
    return which == 0 ? side(uC0, uC1, uC2, s, tn, tf) : side(uR0, uR1, uR2, s, tn, tf);
  }
  vec3 o = vec3(0.0);
  for (int i = 0; i < 5; i++) {
    float along = float(i) / 4.0 * 2.0 - 1.0;
    vec3 c = which == 0 ? side(uC0, uC1, uC2, s + split * along, tn, tf) : side(uR0, uR1, uR2, s + split * along, tn, tf);
    o += c * spectrum[i];
  }
  return o;
}

float continuousRectSDF(vec2 p, vec2 halfSize, float radius) {
  float a = min(radius * 1.528665, min(halfSize.x, halfSize.y));
  vec2 q = abs(p) - (halfSize - a);
  if (q.x <= 0.0 || q.y <= 0.0) return max(abs(p.x) - halfSize.x, abs(p.y) - halfSize.y);
  const float n = 3.26;
  vec2 u = q / a;
  float norm = pow(pow(u.x, n) + pow(u.y, n), 1.0 / n);
  vec2 gg = pow(u / max(norm, 1e-4), vec2(n - 1.0));
  return (norm - 1.0) * a / max(length(gg), 1e-3);
}

/* The area's edge: the continuous corners of an iOS screen, or the circular
   ones CSS draws. */
float edgeSDF(vec2 p, vec2 halfSize, float radius) {
  if (uRound == 0) return continuousRectSDF(p, halfSize, radius);
  float r = min(radius, min(halfSize.x, halfSize.y));
  vec2 q = abs(p) - (halfSize - r);
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

vec2 perimeterAt(vec2 p, vec2 halfSize, float r) {
  float ex = max(halfSize.x - r, 0.0);
  float ey = max(halfSize.y - r, 0.0);
  float arc = 0.5 * PI * r;
  float P = 4.0 * (ex + ey + arc);
  float ax = abs(p.x), ay = abs(p.y);
  if (ax > ex && ay > ey) {
    vec2 v = p - vec2(sign(p.x) * ex, sign(p.y) * ey);
    float a, base;
    if (p.x >= 0.0 && p.y < 0.0) { a = atan(v.x, -v.y); base = ex; }
    else if (p.x >= 0.0) { a = atan(v.y, v.x); base = ex + arc + 2.0 * ey; }
    else if (p.y >= 0.0) { a = atan(-v.x, v.y); base = 3.0 * ex + 2.0 * arc + 2.0 * ey; }
    else { a = atan(-v.y, -v.x); base = 3.0 * ex + 3.0 * arc + 4.0 * ey; }
    return vec2(base + r * clamp(a, 0.0, 0.5 * PI), P);
  }
  bool sideHit = ax > ex ? true : (ay > ey ? false : (halfSize.x - ax) < (halfSize.y - ay));
  if (sideHit) return vec2(p.x >= 0.0 ? ex + arc + (p.y + ey) : 3.0 * ex + 3.0 * arc + 2.0 * ey + (ey - p.y), P);
  return vec2(p.y < 0.0 ? (p.x >= 0.0 ? p.x : P + p.x) : ex + 2.0 * arc + 2.0 * ey + (ex - p.x), P);
}

float rimThickness(float s, float P) {
  float t = 0.08;
  for (int i = 0; i < ${ie}; i++) {
    float ds = s - uLumps[i].x;
    ds -= P * floor(ds / P + 0.5);
    float k = ds / uLumps[i].y;
    t += uLumps[i].z * exp(-k * k);
  }
  return t / 1.0498;
}

float dither(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))) - 0.5; }

vec3 paletteAt(float u) {
  float x = fract(u) * float(uPalCount);
  int i = min(int(x), uPalCount - 1);
  int j = i + 1 == uPalCount ? 0 : i + 1;
  float m = fract(x);
  m = m * m * (3.0 - 2.0 * m);
  return mix(uPal[i], uPal[j], m);
}

vec3 oklabToSRGB(vec3 c) {
  float l = c.x + 0.3963377774 * c.y + 0.2158037573 * c.z;
  float m = c.x - 0.1055613458 * c.y - 0.0638541728 * c.z;
  float s = c.x - 0.0894841775 * c.y - 1.2914855480 * c.z;
  l = l * l * l; m = m * m * m; s = s * s * s;
  vec3 lin = clamp(vec3(
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s
  ), 0.0, 1.0);
  return mix(12.92 * lin, 1.055 * pow(lin, vec3(1.0 / 2.4)) - 0.055, step(vec3(0.0031308), lin));
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, uPx.y - gl_FragCoord.y) * (uSize.x / uPx.x);

  if (uLive == 0) {
    outColor = vec4(uRevealed == 1 ? textureLod(uR0, p / uSize, 0.0).rgb : textureLod(uC0, p / uSize, 0.0).rgb, 1.0);
    return;
  }

  Field w = fieldAt(p);
  float energy = uF[6], gravity = uF[10];
  float held = heldAt(p);

  // \u2500\u2500\u2500 The two screens, through the swell (waveLens) \u2500\u2500\u2500
  vec2 s = p;
  vec2 split = vec2(0.0);
  if (uLens == 1) {
    float u = w.d / (uLensWidth * (w.d > 0.0 ? 0.85 : 1.5));
    float lift = exp(-u * u);
    float r = max(length(w.raw), 1.0);
    vec2 swollen = w.n * energy * uAmplitude * lift * held;
    vec2 inward = w.raw / r;
    s = p - swollen + inward * gravity * exp(-r / 900.0) * held;
    split = (swollen - inward * gravity * exp(-r / 240.0) * held) * uAberration;
  }
  // The progressive blur, read where the pixel is (waveBlurMask).
  float bu = w.d / (w.d > 0.0 ? uBlurAhead : uBlurBehind);
  float radius = energy * uBlur * exp(-bu * bu) * held;
  float tn = clamp(radius / max(uNear, 1e-3), 0.0, 1.0);
  tn = tn * tn * (3.0 - 2.0 * tn);
  float tf = clamp((radius - uNear) / max(uBlur - uNear, 1e-3), 0.0, 1.0);
  tf = tf * tf * (3.0 - 2.0 * tf);

  float cover = 1.0;
  if (uContent == 1 && uF[17] > 0.5) cover = smoothstep(-coverZone, coverZone, w.d);
  if (uContent == 0) cover = 0.0;

  // How much of this pixel the canvas owns. All of it when opaque; over a
  // page, only what the wave changes: where the lens moves, splits or blurs
  // the screen, and where the revealed screen has taken over from the
  // content the page is still showing. Each reaches 1 well before its
  // effect can be seen, so the hand-over to the page has no seam.
  float own = uFloor;
  if (own < 1.0) {
    float moved = max(smoothstep(0.03, 0.4, length(s - p)), smoothstep(0.03, 0.4, length(split)));
    own = max(own, max(moved, smoothstep(0.0, 0.6, radius)));
    // (Ours, for a whole page: behind the front the page itself is the revealed screen already, so
    // the canvas lets go of it uRelease points behind the front. 0: it keeps all of it, as the package does.)
    float kept = uRelease > 0.0 ? smoothstep(-uRelease - 40.0, -uRelease, w.d) : 1.0;
    if (uSame == 0 && uContent == 1) own = max(own, (1.0 - smoothstep(0.9, 1.0, cover)) * kept);
  }

  vec3 col = vec3(0.0);
  if (own > 0.0) {
    if (uSame == 1) {
      col = lensed(0, s, split, tn, tf);
    } else {
      bool showRevealed = uRevealed == 1 && w.d <= coverZone + 6.0 && cover < 1.0;
      if (showRevealed) col = lensed(1, s, split, tn, tf);
      if (cover > 0.0) col = mix(col, lensed(0, s, split, tn, tf), cover);
    }
  }

  // \u2500\u2500\u2500 The colour (waveBand) \u2500\u2500\u2500
  float d = w.d, time = uF[5], glow = uF[11], rim = uF[13];
  vec2 c = p - uSize * 0.5;
  float inset = max(-edgeSDF(c, uSize * 0.5, uCorner), 0.0);
  bool nearEdge = rim > 0.0 && inset < max(uRimWidth * 2.2 * (1.0 + 1.9 * uUneven), uHairW * 0.5 + 0.75);
  if (glow <= 0.0 && !nearEdge) {
    outColor = vec4((col + dither(gl_FragCoord.xy) / 255.0) * own, own);
    return;
  }
  bool ring = uF[15] > 0.5;
  float turn = atan(w.q.y, w.q.x);
  float along = w.q.x * 0.0068;
  float lobes = ring
    ? 0.5 + 0.5 * sin(2.0 * turn + time * 1.4) * cos(turn - time * 0.7 + 1.2)
    : 0.5 + 0.5 * sin(along * 1.3 + time * 1.4) * cos(along * 0.6 - time * 0.7 + 1.2);
  float bandA = 0.0;
  if (glow > 0.0 && d < uLead) {
    if (d >= 0.0) {
      float k = 1.0 - d / uLead;
      bandA = k * k * k * (k * (k * 6.0 - 15.0) + 10.0);
    } else {
      bandA = pow(1.0 - clamp(-d / (uTail * mix(0.6, 1.3, lobes)), 0.0, 1.0), 2.3);
    }
    bandA *= glow * uStrength * mix(0.6, 1.0, exp(-inset / 140.0)) * held;
  }
  float aroundA = atan(c.y / uSize.y, c.x / uSize.x);
  float rimA = 0.0;
  float hairA = 0.0;
  float shimmer = 0.5;
  if (nearEdge) {
    vec2 edge = perimeterAt(c, uSize * 0.5, uCorner);
    float thickness = 1.0;
    if (uUneven > 0.0) thickness = max(1.0 + (rimThickness(edge.x, edge.y) - 1.0) * uUneven, 0.04);
    float hk = inset / (uRimWidth * thickness);
    float hug = exp(-hk * hk);
    float reached = 1.0 - smoothstep(-uLead * 0.7, uLead * 0.5, d);
    float kept = smoothstep(-uRimSoftness, uRimSoftness, d + (uF[3] - uF[12]) / w.g);
    shimmer = 0.5 + 0.5 * sin(time * 3.4 - edge.x / edge.y * 4.0 * PI);
    rimA = hug * reached * kept * rim * mix(1.0, 0.7 + 0.3 * shimmer, uPulse);
    if (uHairW > 0.0) {
      float line = 1.0 - smoothstep(uHairW * 0.5, uHairW * 0.5 + 0.75, inset);
      float hairKept = smoothstep(-uRimSoftness, uRimSoftness, d + (uF[3] - uF[18]) / w.g);
      hairA = line * reached * hairKept * rim * uHairO
        * mix(0.5, 1.0, smoothstep(0.1, 1.5, thickness))
        * mix(1.0, 0.55 + 0.45 * shimmer, uPulse);
    }
  }
  float a = 1.0 - (1.0 - bandA) * (1.0 - rimA);
  float total = 1.0 - (1.0 - a) * (1.0 - hairA);
  if (total <= 0.0005) {
    outColor = vec4((col + dither(gl_FragCoord.xy) / 255.0) * own, own);
    return;
  }
  float flow = 0.62 + (ring ? turn / (2.0 * PI) : along * 0.2) + time * 0.13 + d * 0.0015 + (ring ? 0.0 : 0.05 * sin(w.q.y * 0.009 + time));
  vec3 lab = paletteAt(flow);
  lab = mix(lab, uAhead, 0.5 * exp(-pow((d - 30.0) / 50.0, 2.0)));
  lab = mix(lab, uBehind, 0.5 * exp(-pow((d + 84.0) / 72.0, 2.0)));
  lab.yz *= 1.22;
  lab = mix(lab, vec3(0.99, 0.0, 0.0), 0.7 * exp(-pow((d + 8.0) / 26.0, 2.0)));
  vec3 rimLab = paletteAt(aroundA / (2.0 * PI) + time * (0.12 + 0.25 * uPulse) + inset * 0.0012);
  rimLab.yz *= 1.1;
  lab = mix(lab, rimLab, rimA / (rimA + bandA + 1e-4));
  vec3 rgb = oklabToSRGB(lab);
  if (hairA > 0.0) {
    vec3 hair = mix(oklabToSRGB(rimLab), vec3(1.0), uHairWhite * (0.5 + 0.5 * shimmer));
    rgb = (rgb * a * (1.0 - hairA) + hair * hairA) / total;
  }
  float noise = dither(gl_FragCoord.xy) * 2.0 / 255.0;
  // The colour over the screens, as the band view over the transition \u2014
  // premultiplied, so it lies as well over the page where the canvas is clear.
  float over = clamp(total + noise, 0.0, 1.0);
  outColor = vec4(col * own * (1.0 - over) + clamp(rgb + noise, 0.0, 1.0) * over, 1.0 - (1.0 - own) * (1.0 - over));
}`,Pt=`#version 300 es
in vec3 aDot;
uniform vec2 uSize;
uniform float uPoint;
out float vA;
void main() {
  vec2 clip = vec2(aDot.x / uSize.x * 2.0 - 1.0, 1.0 - aDot.y / uSize.y * 2.0);
  gl_Position = vec4(clip, 0.0, 1.0);
  gl_PointSize = uPoint;
  vA = aDot.z;
}`,kt=`#version 300 es
precision highp float;
in float vA;
uniform float uScale;
uniform float uPoint;
out vec4 outColor;
void main() {
  float a = fract(vA);
  float size = floor(vA) / 10.0;
  float r = length(gl_PointCoord - 0.5) * uPoint;
  float edge = size * uScale * 0.5;
  float cov = clamp(edge - r + 0.5, 0.0, 1.0);
  outColor = vec4(vec3(1.0) * a * cov, a * cov);
}`;function je(n,e,t){let o=n.createShader(e);if(n.shaderSource(o,t),n.compileShader(o),!n.getShaderParameter(o,n.COMPILE_STATUS))throw new Error(`${e===n.VERTEX_SHADER?"vertex":"fragment"} shader: ${n.isContextLost()?"context lost":n.getShaderInfoLog(o)}`);return o}function Se(n,e,t){let o=n.createProgram();if(n.attachShader(o,je(n,n.VERTEX_SHADER,e)),n.attachShader(o,je(n,n.FRAGMENT_SHADER,t)),n.bindAttribLocation(o,0,"aPos"),n.bindAttribLocation(o,0,"aDot"),n.linkProgram(o),!n.getProgramParameter(o,n.LINK_STATUS))throw new Error(n.getProgramInfoLog(o)||"link");let a=new Map;return{p:o,loc:i=>(a.has(i)||a.set(i,n.getUniformLocation(o,i)),a.get(i))}}var Lt=["uC0","uC1","uC2","uR0","uR1","uR2"],oe=7;function Ze(n){let e=n;return{w:e.naturalWidth||e.videoWidth||e.displayWidth||e.width||1,h:e.naturalHeight||e.videoHeight||e.displayHeight||e.height||1}}var Te=class{constructor(e,t={}){this.canvas=e;O(this,"gl");O(this,"quad");O(this,"dots");O(this,"main");O(this,"blur");O(this,"copy");O(this,"dot");O(this,"screens",{content:null,revealed:null});O(this,"blank",null);O(this,"sizePt",{w:1,h:1});O(this,"farBlur",-1);O(this,"field",new Float32Array(19));O(this,"dotsSize",0);O(this,"pal",new Float32Array(27));O(this,"palKey",null);O(this,"ahead",new Float32Array(3));O(this,"behind",new Float32Array(3));O(this,"alpha");O(this,"ok");O(this,"scratches",new Map);this.alpha=!!t.alpha;let o=e.getContext("webgl2",{antialias:!1,premultipliedAlpha:!0,alpha:this.alpha,depth:!1,stencil:!1,preserveDrawingBuffer:!1});if(this.ok=!!o,this.gl=o,!o){this.quad=this.dots=null,this.main=this.blur=this.copy=this.dot=null;return}this.main=Se(o,De,Ct),this.blur=Se(o,De,Ft),this.copy=Se(o,De,Mt),this.dot=Se(o,Pt,kt),this.quad=o.createBuffer(),o.bindBuffer(o.ARRAY_BUFFER,this.quad),o.bufferData(o.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),o.STATIC_DRAW),this.dots=o.createBuffer()}get lost(){return!this.ok||this.gl.isContextLost()}get maxTextureSize(){return this.ok?this.gl.getParameter(this.gl.MAX_TEXTURE_SIZE):0}has(e){return!!this.screens[e]}texture(e,t,o,a=!1){let s=this.gl,i=s.createTexture();return s.bindTexture(s.TEXTURE_2D,i),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),o?s.texImage2D(s.TEXTURE_2D,0,s.RGBA,s.RGBA,s.UNSIGNED_BYTE,o):s.texImage2D(s.TEXTURE_2D,0,s.RGBA,e,t,0,s.RGBA,s.UNSIGNED_BYTE,null),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,a?s.LINEAR_MIPMAP_LINEAR:s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MAG_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),a&&s.generateMipmap(s.TEXTURE_2D),i}target(e,t){let o=this.gl,a=this.texture(e,t),s=o.createFramebuffer();return o.bindFramebuffer(o.FRAMEBUFFER,s),o.framebufferTexture2D(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,a,0),{tex:a,fb:s,w:e,h:t}}drop(e){e&&(this.gl.deleteTexture(e.tex),this.gl.deleteFramebuffer(e.fb))}quadDraw(e){let t=this.gl;t.useProgram(e.p),t.bindBuffer(t.ARRAY_BUFFER,this.quad),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.FLOAT,!1,0,0),t.drawArrays(t.TRIANGLE_STRIP,0,4)}blurred(e,t,o,a,s){let i=this.gl,c=t/this.sizePt.w,r=a*c,l=Math.max(1,Math.round(r/5)),w=Math.max(1,Math.round(t/l)),u=Math.max(1,Math.round(o/l)),h=s;(!h||h.w!==w||h.h!==u)&&(this.drop(h),h=this.target(w,u));let A=this.scratch(w,u);i.viewport(0,0,w,u),i.bindFramebuffer(i.FRAMEBUFFER,h.fb),i.activeTexture(i.TEXTURE0),i.bindTexture(i.TEXTURE_2D,e),i.useProgram(this.copy.p),i.uniform1i(this.copy.loc("uTex"),0),i.uniform1f(this.copy.loc("uLod"),Math.log2(l)),this.quadDraw(this.copy);let M=r/l;return i.useProgram(this.blur.p),i.uniform1i(this.blur.loc("uTex"),0),i.uniform1f(this.blur.loc("uSigma"),Math.max(M,.01)),i.bindFramebuffer(i.FRAMEBUFFER,A.fb),i.bindTexture(i.TEXTURE_2D,h.tex),i.uniform2f(this.blur.loc("uStep"),1/w,0),this.quadDraw(this.blur),i.bindFramebuffer(i.FRAMEBUFFER,h.fb),i.bindTexture(i.TEXTURE_2D,A.tex),i.uniform2f(this.blur.loc("uStep"),0,1/u),this.quadDraw(this.blur),i.bindFramebuffer(i.FRAMEBUFFER,null),h}scratch(e,t){let o=`${e}x${t}`,a=this.scratches.get(o);return a||(a=this.target(e,t),this.scratches.set(o,a)),a}setScreen(e,t,o,a,s="content"){if(!this.ok)return;let i=this.gl,{w:c,h:r}=Ze(e);this.sizePt.w=t,this.sizePt.h=o;let l=this.screens[s];l&&(l.w!==c||l.h!==r)&&(this.dropScreen(l),l=null),l?(i.bindTexture(i.TEXTURE_2D,l.sharp),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.texImage2D(i.TEXTURE_2D,0,i.RGBA,i.RGBA,i.UNSIGNED_BYTE,e),i.generateMipmap(i.TEXTURE_2D)):l={sharp:this.texture(c,r,e,!0),near:null,far:null,w:c,h:r},l.near=this.blurred(l.sharp,l.w,l.h,oe,l.near),l.far=this.blurred(l.sharp,l.w,l.h,Math.max(a,oe),l.far),this.screens[s]=l,this.farBlur=a}setSize(e,t){this.sizePt.w=Math.max(e,1),this.sizePt.h=Math.max(t,1)}clearScreen(e){this.ok&&(this.dropScreen(this.screens[e]),this.screens[e]=null)}dropScreen(e){e&&(this.gl.deleteTexture(e.sharp),this.drop(e.near),this.drop(e.far))}patchScreen(e,t,o,a){if(!this.ok)return;let s=this.screens[e];if(!s)return;let{w:i,h:c}=Ze(t);if(o<0||a<0||o+i>s.w||a+c>s.h)return;let r=this.gl;r.bindTexture(r.TEXTURE_2D,s.sharp),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.texSubImage2D(r.TEXTURE_2D,0,o,a,r.RGBA,r.UNSIGNED_BYTE,t),r.generateMipmap(r.TEXTURE_2D)}reblur(e){if(!this.ok)return;let t=this.screens[e];t&&(t.near=this.blurred(t.sharp,t.w,t.h,oe,t.near),t.far=this.blurred(t.sharp,t.w,t.h,Math.max(this.farBlur,oe),t.far))}setBlur(e){if(!(!this.ok||e===this.farBlur)){this.farBlur=e;for(let t of[this.screens.content,this.screens.revealed])t&&(t.far=this.blurred(t.sharp,t.w,t.h,Math.max(e,oe),t.far))}}clear(){if(!this.ok)return;let e=this.gl;e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,this.canvas.width,this.canvas.height),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT)}blankTexture(){if(!this.blank){let e=this.gl;this.blank=e.createTexture(),e.bindTexture(e.TEXTURE_2D,this.blank),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array(4)),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST)}return this.blank}render(e,t,o,a,s={}){var R,v,_,Y;if(!this.ok)return;let i=this.screens.content;if(!i&&!this.alpha)return;if(!e&&this.alpha){this.clear();return}let c=s.same?i:(R=this.screens.revealed)!=null?R:i,r=this.gl,l=this.canvas.width,w=this.canvas.height;r.bindFramebuffer(r.FRAMEBUFFER,null),r.viewport(0,0,l,w),r.disable(r.BLEND);let u=this.main;r.useProgram(u.p);let h=i?null:this.blankTexture();for(let S=0;S<6;S++){let x=S<3?i:c,K=x?S%3===0?x.sharp:S%3===1?x.near.tex:x.far.tex:h;r.activeTexture(r.TEXTURE0+S),r.bindTexture(r.TEXTURE_2D,K),r.uniform1i(u.loc(Lt[S]),S)}r.uniform2f(u.loc("uSize"),this.sizePt.w,this.sizePt.h),r.uniform2f(u.loc("uPx"),l,w);let A=!!e;if(r.uniform1i(u.loc("uLive"),A?1:0),!e){r.uniform1i(u.loc("uRevealed"),0),this.quadDraw(u);return}let M=i?Math.min(Math.max((v=s.gain)!=null?v:1,0),1):0,b=e.energy*M,I=e.gravity*M,g=this.field;g[0]=e.ox,g[1]=e.oy,g[2]=e.spine,g[3]=e.radius,g[4]=e.squash,g[5]=e.time,g[6]=b,g[7]=e.swell,g[8]=e.width,g[9]=e.height,g[10]=I,g[11]=e.glow,g[12]=e.clearRadius,g[13]=e.rim,g[14]=e.tilt,g[15]=e.ring?1:0,g[16]=e.hold,g[17]=e.launched?1:0,g[18]=e.hairClearRadius,r.uniform1fv(u.loc("uF"),g);let P=b>0;r.uniform1i(u.loc("uContent"),e.hasCleared?0:1),r.uniform1i(u.loc("uRevealed"),e.launched?1:0),r.uniform1i(u.loc("uLens"),P||I>0?1:0),r.uniform1i(u.loc("uSame"),s.same||c===i?1:0),r.uniform1i(u.loc("uRound"),s.round?1:0),r.uniform1f(u.loc("uFloor"),Math.min(Math.max((_=s.floor)!=null?_:this.alpha?0:1,0),1)),r.uniform1f(u.loc("uRelease"),Math.max((Y=s.release)!=null?Y:0,0)),r.uniform1f(u.loc("uAmplitude"),t.amplitude),r.uniform1f(u.loc("uLensWidth"),t.lensWidth),r.uniform1f(u.loc("uAberration"),t.aberration),r.uniform1f(u.loc("uBlur"),P?Math.max(t.blur,oe):0),r.uniform1f(u.loc("uBlurAhead"),t.blurAhead),r.uniform1f(u.loc("uBlurBehind"),t.blurBehind),r.uniform1f(u.loc("uNear"),oe);let E=Math.min(t.palette.colors.length,9);if(this.palKey!==t.palette){this.palKey=t.palette;for(let S=0;S<E;S++)this.pal.set(Re(t.palette.colors[S]),S*3);this.ahead.set(Re(t.palette.ahead)),this.behind.set(Re(t.palette.behind))}if(r.uniform3fv(u.loc("uPal"),this.pal),r.uniform1i(u.loc("uPalCount"),Math.max(E,1)),r.uniform3fv(u.loc("uAhead"),this.ahead),r.uniform3fv(u.loc("uBehind"),this.behind),r.uniform1f(u.loc("uLead"),t.lead),r.uniform1f(u.loc("uTail"),t.tail),r.uniform1f(u.loc("uStrength"),t.strength),r.uniform1f(u.loc("uRimWidth"),t.rimWidth),r.uniform1f(u.loc("uRimSoftness"),t.rimSoftness),r.uniform1f(u.loc("uCorner"),t.cornerRadius),r.uniform1f(u.loc("uUneven"),t.rimUnevenness),r.uniform1f(u.loc("uPulse"),t.rimPulse),r.uniform1f(u.loc("uHairW"),t.hairlineWidth),r.uniform1f(u.loc("uHairO"),t.hairlineOpacity),r.uniform1f(u.loc("uHairWhite"),t.hairlineWhite),r.uniform3fv(u.loc("uLumps"),o),this.quadDraw(u),a&&a.count>0){let S=this.dot;r.enable(r.BLEND),r.blendFunc(r.ONE,r.ONE_MINUS_SRC_ALPHA),r.useProgram(S.p),r.uniform2f(S.loc("uSize"),this.sizePt.w,this.sizePt.h);let x=l/this.sizePt.w;r.uniform1f(S.loc("uScale"),x),r.uniform1f(S.loc("uPoint"),Math.ceil((t.particleSize+1)*x)+2),r.bindBuffer(r.ARRAY_BUFFER,this.dots),this.dotsSize<a.data.length&&(r.bufferData(r.ARRAY_BUFFER,a.data.byteLength,r.DYNAMIC_DRAW),this.dotsSize=a.data.length),r.bufferSubData(r.ARRAY_BUFFER,0,a.data,0,a.count*3),r.enableVertexAttribArray(0),r.vertexAttribPointer(0,3,r.FLOAT,!1,0,0),r.drawArrays(r.POINTS,0,a.count),r.disable(r.BLEND)}}prime(e,t,o,a,s={}){if(!this.ok)return;let i=this.gl;i.enable(i.SCISSOR_TEST),i.scissor(0,0,1,1),this.render(e,t,o,a,s),i.disable(i.SCISSOR_TEST),this.clear()}dispose(){if(!this.ok)return;let e=this.gl;this.dropScreen(this.screens.content),this.dropScreen(this.screens.revealed),this.screens={content:null,revealed:null},this.blank&&e.deleteTexture(this.blank),this.blank=null;for(let t of this.scratches.values())this.drop(t);this.scratches.clear();for(let t of[this.main,this.blur,this.copy,this.dot])e.deleteProgram(t.p);e.deleteBuffer(this.quad),e.deleteBuffer(this.dots)}};var Fe={gather:1500,hold:1.35,strike:1.8,snap:700,letGo:240,palette:{a:[.3868,.4775,.9051],b:[.3987,.2431,.0931],c:[.5,.5,.5],d:[.4333,.0268,.7671]}},Ae={reach:1.15,pull:.16,falloff:.45,haze:16},Bt=393*852,Dt={anticipation:0,pull:0,inhale:0,gatherGlow:0,gatherDots:0},_t=6e6,he=4,Qe="http://www.w3.org/2000/svg",Ut="http://www.w3.org/1999/xlink",zt=`
html[data-lg-wave] { view-transition-name: root !important; }
html[data-lg-wave] [data-lg-wave-canvas] { view-transition-name: lg-wave !important; }
html[data-lg-wave] [data-lg-wave-keep] { view-transition-name: lg-wave-keep !important; }
@keyframes lg-wave-hold { from { opacity: 1; } to { opacity: 1; } }
html[data-lg-wave]::view-transition { pointer-events: none; }
html[data-lg-wave]::view-transition-group(*) { animation: lg-wave-hold 86400s linear both; }
html[data-lg-wave]::view-transition-image-pair(*) { isolation: auto; }
html[data-lg-wave]::view-transition-old(*),
html[data-lg-wave]::view-transition-new(*) { animation: none; mix-blend-mode: normal; opacity: 1; }
html[data-lg-wave]::view-transition-old(root) { z-index: 2; }
html[data-lg-wave]::view-transition-new(root) { z-index: 1; }
html[data-lg-wave]::view-transition-group(lg-wave-keep) { z-index: 2147483645; }
html[data-lg-wave]::view-transition-group(lg-wave) { z-index: 2147483646; }
html[data-lg-wave]::view-transition-old(lg-wave),
html[data-lg-wave]::view-transition-old(lg-wave-keep) { display: none; }
html[data-lg-wave]::view-transition-old(lg-wave-keep):only-child { display: block; }
`,ae=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),Ue=n=>n*n*(3-2*n),Gt=n=>1-(1-n)**3,Je=(n,e,t)=>Ue(ae((t-n)/(e-n))),me,Ee=!1;function et(){if(me!==void 0)return me;me=null;let n=document.createElement("canvas"),e;try{e=new Te(n,{alpha:!0})}catch{return null}if(!e.ok)return null;n.setAttribute("aria-hidden","true"),n.setAttribute("data-lg-wave-canvas",""),n.style.cssText="position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;margin:0",n.addEventListener("webglcontextlost",()=>{n.remove(),me=void 0});let t=null,o=null;try{let a=document.createElement("style");a.textContent=zt,document.head.appendChild(a);let s=document.createElement("style");document.head.appendChild(s),s.sheet&&(s.sheet.insertRule("html[data-lg-wave]::view-transition-old(root) {}",0),s.sheet.insertRule("html[data-lg-wave]::view-transition-image-pair(root) {}",1),t=s.sheet.cssRules[0],o=s.sheet.cssRules[1])}catch{}return me={canvas:n,renderer:e,old:t,pair:o},me}function Wt(n){let e=o=>[0,1,2].map(a=>ae(n.a[a]+n.b[a]*Math.cos(2*Math.PI*(n.c[a]*o+n.d[a])))*255),t=(o,a,s)=>[o[0]+(a[0]-o[0])*s,o[1]+(a[1]-o[1])*s,o[2]+(a[2]-o[2])*s];return{colors:[0,1,2,3,4,5,6].map(o=>e(o/7)),ahead:t(e(.2),[255,255,255],.45),behind:t(e(.7),[0,0,0],.3)}}function _e(n,e,t){let o=document.createElement("canvas");o.width=n,o.height=e;let a=o.getContext("2d");if(!a)return null;let s=a.createImageData(n,e);t(s.data),a.putImageData(s,0,0);try{return o.toDataURL("image/png")}catch{return null}}function It(n,e,t,o){let a=Math.min(n,e),s=a*Ae.reach,i=ae(a/600,.25,1),c=Ae.falloff*a,r=Math.max(8,Math.ceil(n/he)),l=Math.max(8,Math.ceil(e/he)),w=p=>1-Je(.6*s,s,p),u=Fe.strike,h=.5,A=new Float32Array(r*l),M=new Float32Array(r*l),b=new Float32Array(r*l),I=0;for(let p=0;p<l;p++)for(let d=0;d<r;d++){let y=(d+.5)*he,m=(p+.5)*he,f=y-t.x,C=m-t.y,F=Math.hypot(f,C),L=Math.exp(-F/c),T=u*Ae.pull*L*w(F),k=p*r+d;A[k]=ae(f*T,-y,n-y),M[k]=ae(C*T,-m,e-m),h=Math.max(h,Math.abs(A[k]),Math.abs(M[k])),b[k]=L*L*Je(48,48+.22*a,F)*w(F),I=Math.max(I,b[k])}h*=1.02;let g=_e(r,l,p=>{for(let d=0;d<r*l;d++)p[d*4]=Math.round(255*(.5+A[d]/(2*h))),p[d*4+1]=Math.round(255*(.5+M[d]/(2*h))),p[d*4+2]=128,p[d*4+3]=255}),P=_e(r,l,p=>{for(let d=0;d<r*l;d++)p[d*4+3]=Math.round(255*(I>0?b[d]/I:0))}),E=_e(r,l,p=>{for(let d=0;d<l;d++)for(let y=0;y<r;y++){let m=((y+.5)*he-t.x)*o*o,f=(d+.5)*he-t.y,C=Math.hypot(m,f)||1,F=(d*r+y)*4;p[F]=Math.round(255*(.5+m/C/2)),p[F+1]=Math.round(255*(.5+f/C/2)),p[F+2]=128,p[F+3]=255}});if(!g||!P||!E)return null;let R=document.createElementNS(Qe,"svg");R.setAttribute("aria-hidden","true"),R.setAttribute("width","0"),R.setAttribute("height","0"),R.setAttribute("data-lg-wave-fields",""),R.style.cssText="position:fixed;left:0;top:0;width:0;height:0;overflow:hidden;pointer-events:none";let v=(p,d,y)=>{let m=document.createElementNS(Qe,p);for(let f in d)m.setAttribute(f,String(d[f]));return y.appendChild(m),m},_=v("defs",{},R),Y=Math.max(...[0,n].flatMap(p=>[0,e].map(d=>Math.hypot((p-t.x)*o,d-t.y))))+1,S=17,x=(p,d)=>{let y=v("radialGradient",{id:p,gradientUnits:"userSpaceOnUse",cx:t.x,cy:t.y,fx:t.x,fy:t.y,r:Y,spreadMethod:"pad",gradientTransform:`translate(${t.x} ${t.y}) scale(${1/o} 1) translate(${-t.x} ${-t.y})`},_),m=Array.from({length:S},()=>v("stop",{offset:0},y));return v("rect",{id:`${p}-r`,x:0,y:0,width:n,height:e,fill:`url(#${p})`},_),{set:(f,C,F)=>{y.setAttribute("gradientTransform",`translate(${t.x} ${t.y}) scale(${(1/F).toFixed(4)} 1) translate(${-t.x} ${-t.y})`);let L=[0,...C.filter(T=>T>0&&T<Y),Y].sort((T,k)=>T-k);for(let T=0;T<S;T++){let k=L[Math.min(T,L.length-1)],[ee,B]=d(f(k));m[T].setAttribute("offset",(k/Y).toFixed(5)),m[T].setAttribute("stop-color",ee),m[T].setAttribute("stop-opacity",B)}}}},K=x("lg-wave-h",p=>{let d=Math.round(255*(.5+ae(p)/2));return[`rgb(${d},${d},${d})`,"1"]}),Q=x("lg-wave-b",p=>["#000",ae(p).toFixed(4)]),X=(p,d,y)=>{let m=v("filter",{id:p,x:0,y:0,width:n,height:e,filterUnits:"userSpaceOnUse",primitiveUnits:"userSpaceOnUse","color-interpolation-filters":"sRGB"},_),f=(L,T)=>{let k=v("feImage",{x:0,y:0,width:n,height:e,preserveAspectRatio:"none",result:T},m);return k.setAttribute("href",L),k.setAttributeNS(Ut,"xlink:href",L),k},C={},F="SourceGraphic";if(d&&(f(g,"pm"),C.lean=v("feDisplacementMap",{in:F,in2:"pm",scale:0,xChannelSelector:"R",yChannelSelector:"G",result:"leaned"},m),v("feComposite",{in:"leaned",in2:"SourceGraphic",operator:"over",result:"leaned2"},m),C.haze=v("feGaussianBlur",{in:"leaned2",stdDeviation:0,edgeMode:"duplicate",result:"hazed"},m),f(P,"hm"),v("feComposite",{in:"hazed",in2:"hm",operator:"in",result:"ring"},m),v("feComposite",{in:"ring",in2:"leaned2",operator:"over",result:"lean"},m),F="lean"),y){f(E,"nm"),f("#lg-wave-h-r","hh"),v("feComposite",{in:"nm",in2:"hh",operator:"arithmetic",k1:2,k2:-1,k3:-1,k4:1,result:"sm"},m);let L=(T,k)=>{let ee=v("feDisplacementMap",{in:F,in2:"sm",scale:0,xChannelSelector:"R",yChannelSelector:"G",result:`${k}0`},m);return v("feColorMatrix",{in:`${k}0`,type:"matrix",values:T,result:k},m),ee};C.swell=[L("1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0","cr"),L("0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0","cg"),L("0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0","cb")],v("feComposite",{in:"cr",in2:"cg",operator:"arithmetic",k1:0,k2:1,k3:1,k4:0,result:"crg"},m),v("feComposite",{in:"crg",in2:"cb",operator:"arithmetic",k1:0,k2:1,k3:1,k4:0,result:"swollen"},m),C.blur=v("feGaussianBlur",{in:"swollen",stdDeviation:0,edgeMode:"duplicate",result:"blurred"},m),f("#lg-wave-b-r","bm"),v("feComposite",{in:"blurred",in2:"bm",operator:"in",result:"soft"},m),v("feComposite",{in:"soft",in2:"swollen",operator:"over"},m)}return C},$=X("lg-wave-lean",!0,!1),j=X("lg-wave-both",!0,!0),H=X("lg-wave-alone",!1,!0);document.body.appendChild(R);let N=Ae.haze*i*I,J={ok:!1,svg:R,lean:(p,d)=>{var y,m;for(let f of[$,j])(y=f.lean)==null||y.setAttribute("scale",(2*h*ae(p,0,u)/u).toFixed(2)),(m=f.haze)==null||m.setAttribute("stdDeviation",(.5*N*ae(d)).toFixed(2))},wave:(p,d,y,m)=>{var B,G,U,V;let f=m.width*.85,C=m.width*1.5,F=D=>{let W=D-p,te=W/(W>0?f:C);return Math.exp(-te*te)},L=[-3,-2.4,-1.8,-1.3,-.9,-.55,-.25,0,.25,.55,.9,1.3,1.8,2.4,3];K.set(F,L.map(D=>p+D*(D<0?C:f)),d);let T=D=>{let W=D-p,te=W/(W>0?m.ahead:m.behind);return Math.exp(-te*te)};Q.set(T,L.map(D=>p+D*(D<0?m.behind:m.ahead)),d);let k=-2*y*m.amplitude,ee=.7*m.aberration;for(let D of[j,H])(B=D.swell)==null||B[0].setAttribute("scale",(k*(1+ee)).toFixed(2)),(G=D.swell)==null||G[1].setAttribute("scale",k.toFixed(2)),(U=D.swell)==null||U[2].setAttribute("scale",(k*(1-ee)).toFixed(2)),(V=D.blur)==null||V.setAttribute("stdDeviation",(y*m.blur).toFixed(2))},remove:()=>R.remove()},z=3;for(let p of[g,P,E]){let d=new Image;d.onload=()=>void(--z===0&&(J.ok=!0)),d.src=p}return J}function ze(){return typeof document!="undefined"&&!document.hidden&&typeof document.startViewTransition=="function"&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&!Ee&&!!et()}function tt({from:n,change:e,done:t}){var W,te;if(!ze())return!1;let o=et(),{canvas:a,renderer:s}=o,i=Fe;Ee=!0;let c=document.documentElement,r=innerWidth,l=innerHeight,w=n.getBoundingClientRect(),u={x:w.width>0?w.left+w.width/2:r/2,y:0},h=ae(Math.sqrt(r*l/Bt),.6,2.2),A=r/h,M=l/h,b=Xe("vertical");Object.assign(b,Dt),b.palette=Wt(i.palette),b.cornerRadius=0,b.hairlineWidth/=Math.sqrt(h),b.particleSize/=Math.sqrt(h);let I=ke(b),g=Ve(b),P={data:new Float32Array(g.length*3),count:0},E=Be(),R={x:0,y:0,a:0},v=Math.min(r-48*h,345*h),_={x:u.x-v/2,y:l-20*h,w:v,h:40*h},Y={x:_.x/h,y:_.y/h,w:_.w/h,h:_.h/h},x=It(r,l,u,1.4),K={amplitude:b.amplitude*h,width:b.lensWidth*h,aberration:b.aberration,blur:b.blur*h,ahead:b.blurAhead*h,behind:b.blurBehind*h},Q=Math.min(2,devicePixelRatio||1,Math.sqrt(_t/(r*l)));a.width=Math.max(1,Math.round(r*Q)),a.height=Math.max(1,Math.round(l*Q)),a.style.width=`${r}px`,a.style.height=`${l}px`,a.style.transform="scale(1, -1)",s.clear(),document.body.appendChild(a);let X=n instanceof HTMLElement||n instanceof SVGElement?n:null;X==null||X.setAttribute("data-lg-wave-keep","");let $=(W=o.old)==null?void 0:W.style,j=(te=o.pair)==null?void 0:te.style,H=(q,se,le)=>{q&&(q.setProperty(se,le),se.startsWith("mask")&&q.setProperty("-webkit-"+se,le))},N="",J=q=>{!(x!=null&&x.ok)||N===q||(N=q,H(j,"filter",q?`url(#${q})`:"none"))},z=null,p=["pointerdown","wheel","keydown"],d=!1,y=()=>{if(!d){d=!0;try{z==null||z.skipTransition()}catch{}}},m=()=>{z=null,$&&($.cssText=""),j&&(j.cssText=""),N="",x==null||x.remove();for(let q of p)removeEventListener(q,y,!0);c.removeAttribute("data-lg-wave"),X==null||X.removeAttribute("data-lg-wave-keep")},f=!1,C=()=>{f||(f=!0,y(),z||m(),s.lost||s.clear(),a.remove(),a.style.transform="",Ee=!1,t==null||t())};c.setAttribute("data-lg-wave","");try{z=document.startViewTransition(()=>e())}catch{z=null}if(!z){m(),a.remove(),Ee=!1;try{e()}catch{}return t==null||t(),!0}let F=z;F.finished.catch(()=>{}).then(m);let L=0;F.ready.then(()=>{for(let q of p)addEventListener(q,y,{capture:!0,passive:!0});L=performance.now(),requestAnimationFrame(D)},()=>C());let T="waiting",k=0,ee=0,B=0,G=0,U=0,V=0,D=q=>{if(f)return;if(T==="waiting"||T==="snap"){let ne=ae((q-L)/i.gather);if(U=i.hold*Ue(ne)*ne,V=0,T==="waiting"&&ne>=1&&(T="snap",k=q,ee=U),T==="snap"){let ue=Math.max(i.strike,ee),de=ue>0?i.snap*(1-ee/ue):0,pe=de>0?ae((q-k)/de):1;U=ee+(ue-ee)*Gt(pe),V=Ue(pe),pe>=1&&(T="run",B=q,G=U)}z&&(J("lg-wave-lean"),x==null||x.lean(U,V)),requestAnimationFrame(D);return}if(s.lost)return C();let se=q-B,le=ae(se/(I*1e3)),Ge=Math.max(0,1-se/Math.max(1,i.letGo))**2;if(U=G*Ge,V=Math.min(1,G)*Ge,le>=1)return C();if(He(le,Y,A,M,b,null,E),z){let ne=E.radius*h,ue=be*h;if(ne>1){let pe=ae((ne-ue)/ne,0,10)*100,nt=100,at=(ne+ue)/ne*100;H($,"mask-image",`radial-gradient(${(ne/E.squash).toFixed(1)}px ${ne.toFixed(1)}px at ${u.x.toFixed(1)}px 0px, transparent ${pe.toFixed(2)}%, rgba(0,0,0,0.5) ${nt}%, #000 ${at.toFixed(2)}%)`)}let de=E.energy;de>.002||U>.002?(J(U>.002?"lg-wave-both":"lg-wave-alone"),x==null||x.lean(U,V),x==null||x.wave(ne,E.squash,de,K)):E.hasCleared?y():J("")}let fe=0;for(let ne of g)Ke(ne,E,Y,b,R),!(R.a<=.002)&&(P.data[fe*3]=R.x,P.data[fe*3+1]=R.y,P.data[fe*3+2]=Math.floor(ne.size*10)+Math.min(R.a,.999),fe++);P.count=fe,s.setSize(A,M),s.render(E,b,Ye(le*I,A,M,0,b.rimPulse),P,{floor:0,round:!0,same:!0}),requestAnimationFrame(D)};return!0}function Ot(){return ze()||Ce()}function Nt(n){return tt(n)||Ie(n)}return ct(qt);})();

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
      /* The kit's Sweep: the page leans in towards the top of the screen in line with the
         button and is struck further in, then a wave of colour comes down from the top, bending
         and blurring the page as it passes and leaving its colour on the edges, with the new page
         behind it. Nothing heavy runs while it does: no refraction, no rise, the light holds
         still; all of that waits until the wave has gone. */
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
  var VERSION = "4.2.0";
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
