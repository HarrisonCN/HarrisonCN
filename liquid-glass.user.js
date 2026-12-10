// ==UserScript==
// @name         HarrisonCN · Liquid Glass
// @namespace    https://github.com/HarrisonCN
// @version      4.0.0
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
 * The full-screen page turn uses two files of the Liquid Glass UI kit, https://github.com/bilalgursen/liquid-glass,
 * bundled below as LGTurn: the wave's model and WebGL2 renderer (glass-wave-model.ts, glass-wave-renderer.ts),
 * which are Distortion Waves by Jakub Antalik (libraries.dev/waves). Both are MIT:
 *
 * MIT License. Copyright (c) 2026 Bilal Abdullah Gürşen. Copyright (c) 2026 Jakub Antalik.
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
var LGTurn=(()=>{var ee=Object.defineProperty;var _e=Object.getOwnPropertyDescriptor;var Be=Object.getOwnPropertyNames;var Ce=Object.prototype.hasOwnProperty;var ke=(n,e,t)=>e in n?ee(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var De=(n,e)=>{for(var t in e)ee(n,t,{get:e[t],enumerable:!0})},Ue=(n,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let a of Be(e))!Ce.call(n,a)&&a!==t&&ee(n,a,{get:()=>e[a],enumerable:!(i=_e(e,a))||i.enumerable});return n};var Ge=n=>Ue(ee({},"__esModule",{value:!0}),n);var w=(n,e,t)=>ke(n,typeof e!="symbol"?e+"":e,t);var it={};De(it,{canTurn:()=>he,turnPage:()=>Le});var be={colorful:{colors:[[255,201,21],[126,196,255],[180,40,230],[235,100,160],[255,176,122],[154,160,255],[127,217,238]],ahead:[255,122,182],behind:[90,190,255]},green:{colors:[[53,186,0],[140,235,90],[0,196,110],[190,250,130],[40,160,60],[110,225,160],[90,210,40]],ahead:[196,255,120],behind:[0,150,70]},ocean:{colors:[[40,120,255],[90,200,255],[20,80,200],[120,230,240],[60,150,255],[150,180,255],[0,180,220]],ahead:[150,230,255],behind:[30,70,220]},sunset:{colors:[[255,140,60],[255,90,120],[255,200,80],[240,70,90],[255,170,120],[220,90,200],[255,120,80]],ahead:[255,220,120],behind:[200,60,160]},mono:{colors:[[240,240,245],[200,205,215],[255,255,255],[170,175,190],[225,228,235],[190,195,205],[245,245,250]],ahead:[255,255,255],behind:[160,165,180]}};function xe(n){let e={type:n,anticipation:.5,travel:2.28,launchGap:0,linger:-.35,rimFade:3.03,returnSpeed:1.45,pull:24,inhale:56,gatherGlow:.33,gatherDots:1,amplitude:34,lensWidth:150,aberration:.78,swell:22,blur:18,blurAhead:90,blurBehind:240,lead:130,tail:300,strength:.92,rimWidth:14,rimUnevenness:1,rimStrength:.82,rimSoftness:343,cornerRadius:62,rimPulse:.6,hairlineWidth:1.5,hairlineOpacity:.9,hairlineWhite:.95,hairlineLinger:.47,hairlineFade:3,orientation:.5,particleCount:64,particleSize:1.8,particleReach:150,particleFlight:30,particleGap:24,particleLife:2.19,particleSpread:1,palette:be.colorful};return n!=="center"?e:{...e,anticipation:.25,travel:3.43,rimFade:2.51,hairlineLinger:.96,strength:.6,rimStrength:.6,aberration:0,gatherGlow:0,gatherDots:0,particleCount:89,particleLife:3.93,particleSpread:.64,palette:be.green,cornerRadius:48,pull:14.4,inhale:33.6,amplitude:20.4,lensWidth:90,swell:13.2,blur:10.8,blurAhead:54,blurBehind:144,lead:78,tail:180,rimSoftness:205.8,particleReach:90,particleFlight:18,particleGap:11}}function le(n){return n.anticipation+Math.max(n.travel*.6,n.linger+n.rimFade,n.linger+n.hairlineLinger+n.hairlineFade,n.particleLife)}function se(n,e,t,i){let a=(o,l,c)=>{let r=1-o;return 3*r*r*o*l+3*r*o*o*c+o*o*o};return o=>{if(o<=0)return 0;if(o>=1)return 1;let l=0,c=1;for(let r=0;r<24;r++){let s=(l+c)/2;a(s,n,t)<o?l=s:c=s}return a((l+c)/2,e,i)}}var we=se(.22,1,.36,1),j=[.22,1,.36,1],ge=we;function ze(n){var o,l,c,r;let e=(o=n.easeX1)!=null?o:.22,t=(l=n.easeY1)!=null?l:1,i=(c=n.easeX2)!=null?c:.36,a=(r=n.easeY2)!=null?r:1;return e===.22&&t===1&&i===.36&&a===1?we:((e!==j[0]||t!==j[1]||i!==j[2]||a!==j[3])&&(j=[e,t,i,a],ge=se(Math.min(Math.max(e,0),1),t,Math.min(Math.max(i,0),1),a)),ge)}var ve=se(.42,0,.58,1),F=(n,e,t)=>{let i=Math.min(Math.max((t-n)/(e-n),0),1);return i*i*(3-2*i)};function ue(){return{ox:0,oy:0,tilt:0,spine:0,radius:0,moved:0,squash:1,time:0,energy:0,swell:0,width:0,height:0,gravity:0,glow:0,clearRadius:0,hairClearRadius:0,rim:0,sparkle:0,flying:0,launched:!1,hasCleared:!1,ring:!1,sideways:!1,hold:0}}var Q=60,We=1.4,Ie=.22,Ne=.5,Oe=100,qe=.45,Xe=.2,He=.55;function Re(n,e,t,i,a,o,l){let c=le(a),r=Math.min(Math.max(n,0),1)*c,s=r-a.anticipation,v=F(0,Math.max(a.anticipation,.001),r),u=Math.min(Math.max(s/a.travel,0),1),m=ze(a)(u),f=a.type==="center",E=a.type==="horizontal",A=f?1:We,x=e.x+e.w/2,d=e.y+e.h/2,M=Math.min(e.w,e.h)/2,y=E?e.h:e.w,b=f?0:Math.max(0,y/2-M),g=E?Math.PI/2:0,P=Math.cos(g),R=Math.sin(g),p=0;if(!f&&o){let G=E?o.y-d:o.x-x;p=Math.min(Math.max(G/Math.max(y/2,1),-1),1)}let S=p*y/2*a.orientation,L=p*a.orientation*qe,W=g+L,X=F(0,.45,m),V=Math.cos(W),_=Math.sin(W),B=0;for(let G=0;G<4;G++){let T=(G&1?t:0)-x-S*P,z=(G&2?i:0)-d-S*R;B=Math.max(B,Math.hypot((V*T+_*z)*A,-_*T+V*z))}let C=B+(a.swell+Q)*A,I=1-F(Xe,He,u),k=M+Math.max(a.launchGap,0),N=s<0?k+a.inhale*(1-v):k+(C+Oe-k)*m,O=Math.min(Ne*Math.max(a.gatherGlow,0),1),D=M-a.rimSoftness,q=B+(a.rimSoftness+a.swell)*A,h=l!=null?l:ue(),U=F(0,.1,m);return h.ox=x+S*U*P,h.oy=d+S*U*R,h.tilt=g+L*U,h.spine=b*(1-X),h.radius=N,h.moved=m,h.squash=1+(A-1)*F(0,.5,m),h.time=r,h.energy=F(0,.05,u)*I,h.swell=a.swell*F(0,.3,m),h.width=t,h.height=i,h.gravity=a.pull*v*(1-F(0,Ie,s)),h.glow=s<0?O*v:(O+(1-O)*F(0,.07,u))*I,h.clearRadius=D+(q-D)*ve((s-a.linger)/Math.max(a.rimFade,.01)),h.hairClearRadius=D+(q-D)*ve((s-a.linger-a.hairlineLinger)/Math.max(a.hairlineFade,.01)),h.rim=a.rimStrength*F(0,.1,u)*(1-F(.9,1,r/c)),h.sparkle=F(0,Math.max(a.anticipation,.001)*.35,r),h.flying=Math.max(s,0),h.launched=s>0,h.hasCleared=N>C,h.ring=f,h.sideways=E,h.hold=f?M:0,h}var $=7,Ye=new Float32Array($*3),oe=(n,e,t)=>{let i=Math.sin(n*e+t)*43758.5453;return i-Math.floor(i)};function Se(n,e,t,i,a){let o=Math.max(e/2-i,0),l=Math.max(t/2-i,0),c=4*(o+l+.5*Math.PI*i),r=Ye;for(let s=0;s<$;s++){let v=oe(s,12.9898,1.3),u=oe(s,78.233,4.1),m=oe(s,39.425,2.7),f=c*(s+.35*v)/$+n*(-22+44*u)*(1+2*a),E=c/$*(.2+.25*m),A=(.25+.3*a)*Math.sin(n*(1.1+1.2*v)*(1+a)+s*2.4);r[s*3]=f,r[s*3+1]=E,r[s*3+2]=(.2+2.6*u)*(1+A)}return r}var $e=.22,Ke=.3,te=(n,e,t)=>{let i=Math.sin(n*12.9898+e*78.233+t*37.719)*43758.5453;return i-Math.floor(i)};function Te(n){let e=[];for(let t=0;t<Math.round(n.particleCount);t++){let i=t+1,a=l=>i*l%1,o=a(.5497004779);e.push({index:i,column:(a(.7548776662)*2-1)*.92,heading:a(.7548776662)*2*Math.PI,pace:.35+.72*Math.sqrt(a(.8191725134)),drift:15+50*a(.6710436067),sway:3+11*a(.4142135624),swayRate:2.5+3.5*a(.7320508076),twinkleRate:8+12*a(.2360679775),phase:a(.6180339887)*2*Math.PI,life:n.particleLife*(.4+.6*a(.6457513111)),size:n.particleSize*(.55+.45*o*o),brightness:.3+.7*a(.6055512755),hop:.16+.14*a(.1231056256),hopOffset:a(.472135955)})}return e}function ye(n,e,t,i,a={x:0,y:0,a:0}){let o=.5+.5*Math.sin(e.time*n.twinkleRate+n.phase),l=n.brightness*(.7+.3*o),c=Math.min(Math.max(i.particleSpread,0),1),r=t.x+t.w/2,s=t.y+t.h/2;if(!e.launched){let y=e.time/n.hop+n.hopOffset,b=Math.floor(y),g=y-b,P=F(0,.25,g)*(1-F(.55,1,g)),R=1-F(i.anticipation*.75,i.anticipation,e.time),p=e.sparkle*P*R*l*i.gatherDots;if(e.ring){let h=te(n.index,b,1)*2*Math.PI,U=Math.min(t.w,t.h)/2+i.particleGap+i.particleFlight,T=U+Math.max(i.particleReach-U,0)*te(n.index,b,2)-i.particleFlight*g*g;return a.x=r+Math.cos(h)*T,a.y=s+Math.sin(h)*T,a.a=p,a}let S=(e.sideways?t.h:t.w)/2,L=(e.sideways?t.w:t.h)/2,W=(te(n.index,b,1)*2-1)*(S+24),X=i.particleGap+i.particleFlight,V=X+Math.max(i.particleReach-X,0)*te(n.index,b,2),_=Math.min(t.w,t.h)/2,B=L+V,C=Math.min(Math.max(W,-S+_),S-_),I=e.sideways?r+B:r+W,k=e.sideways?s+W:s-B,N=(e.sideways?r+L:r+C)-I,O=(e.sideways?s+C:s-L)-k,D=Math.max(Math.hypot(N,O),1),q=i.particleFlight*g*g;return a.x=I+N/D*q,a.y=k+O/D*q,a.a=p,a}let u=(1-F(n.life*.55,n.life,e.flying))*l,m=n.sway*Math.sin(n.swayRate*e.flying+n.phase)*Math.min(e.flying/.25,1);if(e.ring){let y=Math.min(t.w,t.h)/2,b=y+((e.radius-y)*n.pace+n.drift*e.flying)*c,g=Math.cos(n.heading),P=Math.sin(n.heading);return a.x=e.ox+g*b-P*m,a.y=e.oy+P*b+g*m,a.a=u,a}let f=Math.min(t.w,t.h)/2,E=1+$e*e.moved*n.pace*c,A=n.column*(e.sideways?t.h:t.w)/2*E+m,x=(f+(e.radius-f)*n.pace*c)*(1-Ke*n.column*n.column)+n.drift*e.flying*c,d=Math.cos(e.tilt),M=Math.sin(e.tilt);return a.x=e.ox+d*A+M*x,a.y=e.oy+M*A-d*x,a.a=u,a}function ne(n){let e=r=>{let s=r/255;return s<=.04045?s/12.92:Math.pow((s+.055)/1.055,2.4)},[t,i,a]=[e(n[0]),e(n[1]),e(n[2])],o=Math.cbrt(.4122214708*t+.5363325363*i+.0514459929*a),l=Math.cbrt(.2119034982*t+.6806995451*i+.1073969566*a),c=Math.cbrt(.0883024619*t+.2817188376*i+.6299787005*a);return[.2104542553*o+.793617785*l-.0040720468*c,1.9779984951*o-2.428592205*l+.4505937099*c,.0259040371*o+.7827717662*l-.808675766*c]}var ce=`#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,Ve=`#version 300 es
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
}`,Ze=`#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uTex;
uniform float uLod;
out vec4 outColor;
void main() { outColor = textureLod(uTex, vUv, uLod); }`,je=`#version 300 es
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
uniform vec3 uLumps[${$}];
out vec4 outColor;

const float coverZone = ${Q.toFixed(1)};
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
  for (int i = 0; i < ${$}; i++) {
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
}`,Qe=`#version 300 es
in vec3 aDot;
uniform vec2 uSize;
uniform float uPoint;
out float vA;
void main() {
  vec2 clip = vec2(aDot.x / uSize.x * 2.0 - 1.0, 1.0 - aDot.y / uSize.y * 2.0);
  gl_Position = vec4(clip, 0.0, 1.0);
  gl_PointSize = uPoint;
  vA = aDot.z;
}`,Je=`#version 300 es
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
}`;function Ee(n,e,t){let i=n.createShader(e);if(n.shaderSource(i,t),n.compileShader(i),!n.getShaderParameter(i,n.COMPILE_STATUS))throw new Error(`${e===n.VERTEX_SHADER?"vertex":"fragment"} shader: ${n.isContextLost()?"context lost":n.getShaderInfoLog(i)}`);return i}function re(n,e,t){let i=n.createProgram();if(n.attachShader(i,Ee(n,n.VERTEX_SHADER,e)),n.attachShader(i,Ee(n,n.FRAGMENT_SHADER,t)),n.bindAttribLocation(i,0,"aPos"),n.bindAttribLocation(i,0,"aDot"),n.linkProgram(i),!n.getProgramParameter(i,n.LINK_STATUS))throw new Error(n.getProgramInfoLog(i)||"link");let a=new Map;return{p:i,loc:l=>(a.has(l)||a.set(l,n.getUniformLocation(i,l)),a.get(l))}}var et=["uC0","uC1","uC2","uR0","uR1","uR2"],K=7;function Ae(n){let e=n;return{w:e.naturalWidth||e.videoWidth||e.displayWidth||e.width||1,h:e.naturalHeight||e.videoHeight||e.displayHeight||e.height||1}}var ae=class{constructor(e,t={}){this.canvas=e;w(this,"gl");w(this,"quad");w(this,"dots");w(this,"main");w(this,"blur");w(this,"copy");w(this,"dot");w(this,"screens",{content:null,revealed:null});w(this,"blank",null);w(this,"sizePt",{w:1,h:1});w(this,"farBlur",-1);w(this,"field",new Float32Array(19));w(this,"dotsSize",0);w(this,"pal",new Float32Array(27));w(this,"palKey",null);w(this,"ahead",new Float32Array(3));w(this,"behind",new Float32Array(3));w(this,"alpha");w(this,"ok");w(this,"scratches",new Map);this.alpha=!!t.alpha;let i=e.getContext("webgl2",{antialias:!1,premultipliedAlpha:!0,alpha:this.alpha,depth:!1,stencil:!1,preserveDrawingBuffer:!1});if(this.ok=!!i,this.gl=i,!i){this.quad=this.dots=null,this.main=this.blur=this.copy=this.dot=null;return}this.main=re(i,ce,je),this.blur=re(i,ce,Ve),this.copy=re(i,ce,Ze),this.dot=re(i,Qe,Je),this.quad=i.createBuffer(),i.bindBuffer(i.ARRAY_BUFFER,this.quad),i.bufferData(i.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),i.STATIC_DRAW),this.dots=i.createBuffer()}get lost(){return!this.ok||this.gl.isContextLost()}get maxTextureSize(){return this.ok?this.gl.getParameter(this.gl.MAX_TEXTURE_SIZE):0}has(e){return!!this.screens[e]}texture(e,t,i,a=!1){let o=this.gl,l=o.createTexture();return o.bindTexture(o.TEXTURE_2D,l),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i?o.texImage2D(o.TEXTURE_2D,0,o.RGBA,o.RGBA,o.UNSIGNED_BYTE,i):o.texImage2D(o.TEXTURE_2D,0,o.RGBA,e,t,0,o.RGBA,o.UNSIGNED_BYTE,null),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,a?o.LINEAR_MIPMAP_LINEAR:o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MAG_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE),a&&o.generateMipmap(o.TEXTURE_2D),l}target(e,t){let i=this.gl,a=this.texture(e,t),o=i.createFramebuffer();return i.bindFramebuffer(i.FRAMEBUFFER,o),i.framebufferTexture2D(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,a,0),{tex:a,fb:o,w:e,h:t}}drop(e){e&&(this.gl.deleteTexture(e.tex),this.gl.deleteFramebuffer(e.fb))}quadDraw(e){let t=this.gl;t.useProgram(e.p),t.bindBuffer(t.ARRAY_BUFFER,this.quad),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.FLOAT,!1,0,0),t.drawArrays(t.TRIANGLE_STRIP,0,4)}blurred(e,t,i,a,o){let l=this.gl,c=t/this.sizePt.w,r=a*c,s=Math.max(1,Math.round(r/5)),v=Math.max(1,Math.round(t/s)),u=Math.max(1,Math.round(i/s)),m=o;(!m||m.w!==v||m.h!==u)&&(this.drop(m),m=this.target(v,u));let f=this.scratch(v,u);l.viewport(0,0,v,u),l.bindFramebuffer(l.FRAMEBUFFER,m.fb),l.activeTexture(l.TEXTURE0),l.bindTexture(l.TEXTURE_2D,e),l.useProgram(this.copy.p),l.uniform1i(this.copy.loc("uTex"),0),l.uniform1f(this.copy.loc("uLod"),Math.log2(s)),this.quadDraw(this.copy);let E=r/s;return l.useProgram(this.blur.p),l.uniform1i(this.blur.loc("uTex"),0),l.uniform1f(this.blur.loc("uSigma"),Math.max(E,.01)),l.bindFramebuffer(l.FRAMEBUFFER,f.fb),l.bindTexture(l.TEXTURE_2D,m.tex),l.uniform2f(this.blur.loc("uStep"),1/v,0),this.quadDraw(this.blur),l.bindFramebuffer(l.FRAMEBUFFER,m.fb),l.bindTexture(l.TEXTURE_2D,f.tex),l.uniform2f(this.blur.loc("uStep"),0,1/u),this.quadDraw(this.blur),l.bindFramebuffer(l.FRAMEBUFFER,null),m}scratch(e,t){let i=`${e}x${t}`,a=this.scratches.get(i);return a||(a=this.target(e,t),this.scratches.set(i,a)),a}setScreen(e,t,i,a,o="content"){if(!this.ok)return;let l=this.gl,{w:c,h:r}=Ae(e);this.sizePt.w=t,this.sizePt.h=i;let s=this.screens[o];s&&(s.w!==c||s.h!==r)&&(this.dropScreen(s),s=null),s?(l.bindTexture(l.TEXTURE_2D,s.sharp),l.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),l.texImage2D(l.TEXTURE_2D,0,l.RGBA,l.RGBA,l.UNSIGNED_BYTE,e),l.generateMipmap(l.TEXTURE_2D)):s={sharp:this.texture(c,r,e,!0),near:null,far:null,w:c,h:r},s.near=this.blurred(s.sharp,s.w,s.h,K,s.near),s.far=this.blurred(s.sharp,s.w,s.h,Math.max(a,K),s.far),this.screens[o]=s,this.farBlur=a}setSize(e,t){this.sizePt.w=Math.max(e,1),this.sizePt.h=Math.max(t,1)}clearScreen(e){this.ok&&(this.dropScreen(this.screens[e]),this.screens[e]=null)}dropScreen(e){e&&(this.gl.deleteTexture(e.sharp),this.drop(e.near),this.drop(e.far))}patchScreen(e,t,i,a){if(!this.ok)return;let o=this.screens[e];if(!o)return;let{w:l,h:c}=Ae(t);if(i<0||a<0||i+l>o.w||a+c>o.h)return;let r=this.gl;r.bindTexture(r.TEXTURE_2D,o.sharp),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.texSubImage2D(r.TEXTURE_2D,0,i,a,r.RGBA,r.UNSIGNED_BYTE,t),r.generateMipmap(r.TEXTURE_2D)}reblur(e){if(!this.ok)return;let t=this.screens[e];t&&(t.near=this.blurred(t.sharp,t.w,t.h,K,t.near),t.far=this.blurred(t.sharp,t.w,t.h,Math.max(this.farBlur,K),t.far))}setBlur(e){if(!(!this.ok||e===this.farBlur)){this.farBlur=e;for(let t of[this.screens.content,this.screens.revealed])t&&(t.far=this.blurred(t.sharp,t.w,t.h,Math.max(e,K),t.far))}}clear(){if(!this.ok)return;let e=this.gl;e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,this.canvas.width,this.canvas.height),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT)}blankTexture(){if(!this.blank){let e=this.gl;this.blank=e.createTexture(),e.bindTexture(e.TEXTURE_2D,this.blank),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array(4)),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST)}return this.blank}render(e,t,i,a,o={}){var b,g,P,R;if(!this.ok)return;let l=this.screens.content;if(!l&&!this.alpha)return;if(!e&&this.alpha){this.clear();return}let c=o.same?l:(b=this.screens.revealed)!=null?b:l,r=this.gl,s=this.canvas.width,v=this.canvas.height;r.bindFramebuffer(r.FRAMEBUFFER,null),r.viewport(0,0,s,v),r.disable(r.BLEND);let u=this.main;r.useProgram(u.p);let m=l?null:this.blankTexture();for(let p=0;p<6;p++){let S=p<3?l:c,L=S?p%3===0?S.sharp:p%3===1?S.near.tex:S.far.tex:m;r.activeTexture(r.TEXTURE0+p),r.bindTexture(r.TEXTURE_2D,L),r.uniform1i(u.loc(et[p]),p)}r.uniform2f(u.loc("uSize"),this.sizePt.w,this.sizePt.h),r.uniform2f(u.loc("uPx"),s,v);let f=!!e;if(r.uniform1i(u.loc("uLive"),f?1:0),!e){r.uniform1i(u.loc("uRevealed"),0),this.quadDraw(u);return}let E=l?Math.min(Math.max((g=o.gain)!=null?g:1,0),1):0,A=e.energy*E,x=e.gravity*E,d=this.field;d[0]=e.ox,d[1]=e.oy,d[2]=e.spine,d[3]=e.radius,d[4]=e.squash,d[5]=e.time,d[6]=A,d[7]=e.swell,d[8]=e.width,d[9]=e.height,d[10]=x,d[11]=e.glow,d[12]=e.clearRadius,d[13]=e.rim,d[14]=e.tilt,d[15]=e.ring?1:0,d[16]=e.hold,d[17]=e.launched?1:0,d[18]=e.hairClearRadius,r.uniform1fv(u.loc("uF"),d);let M=A>0;r.uniform1i(u.loc("uContent"),e.hasCleared?0:1),r.uniform1i(u.loc("uRevealed"),e.launched?1:0),r.uniform1i(u.loc("uLens"),M||x>0?1:0),r.uniform1i(u.loc("uSame"),o.same||c===l?1:0),r.uniform1i(u.loc("uRound"),o.round?1:0),r.uniform1f(u.loc("uFloor"),Math.min(Math.max((P=o.floor)!=null?P:this.alpha?0:1,0),1)),r.uniform1f(u.loc("uRelease"),Math.max((R=o.release)!=null?R:0,0)),r.uniform1f(u.loc("uAmplitude"),t.amplitude),r.uniform1f(u.loc("uLensWidth"),t.lensWidth),r.uniform1f(u.loc("uAberration"),t.aberration),r.uniform1f(u.loc("uBlur"),M?Math.max(t.blur,K):0),r.uniform1f(u.loc("uBlurAhead"),t.blurAhead),r.uniform1f(u.loc("uBlurBehind"),t.blurBehind),r.uniform1f(u.loc("uNear"),K);let y=Math.min(t.palette.colors.length,9);if(this.palKey!==t.palette){this.palKey=t.palette;for(let p=0;p<y;p++)this.pal.set(ne(t.palette.colors[p]),p*3);this.ahead.set(ne(t.palette.ahead)),this.behind.set(ne(t.palette.behind))}if(r.uniform3fv(u.loc("uPal"),this.pal),r.uniform1i(u.loc("uPalCount"),Math.max(y,1)),r.uniform3fv(u.loc("uAhead"),this.ahead),r.uniform3fv(u.loc("uBehind"),this.behind),r.uniform1f(u.loc("uLead"),t.lead),r.uniform1f(u.loc("uTail"),t.tail),r.uniform1f(u.loc("uStrength"),t.strength),r.uniform1f(u.loc("uRimWidth"),t.rimWidth),r.uniform1f(u.loc("uRimSoftness"),t.rimSoftness),r.uniform1f(u.loc("uCorner"),t.cornerRadius),r.uniform1f(u.loc("uUneven"),t.rimUnevenness),r.uniform1f(u.loc("uPulse"),t.rimPulse),r.uniform1f(u.loc("uHairW"),t.hairlineWidth),r.uniform1f(u.loc("uHairO"),t.hairlineOpacity),r.uniform1f(u.loc("uHairWhite"),t.hairlineWhite),r.uniform3fv(u.loc("uLumps"),i),this.quadDraw(u),a&&a.count>0){let p=this.dot;r.enable(r.BLEND),r.blendFunc(r.ONE,r.ONE_MINUS_SRC_ALPHA),r.useProgram(p.p),r.uniform2f(p.loc("uSize"),this.sizePt.w,this.sizePt.h);let S=s/this.sizePt.w;r.uniform1f(p.loc("uScale"),S),r.uniform1f(p.loc("uPoint"),Math.ceil((t.particleSize+1)*S)+2),r.bindBuffer(r.ARRAY_BUFFER,this.dots),this.dotsSize<a.data.length&&(r.bufferData(r.ARRAY_BUFFER,a.data.byteLength,r.DYNAMIC_DRAW),this.dotsSize=a.data.length),r.bufferSubData(r.ARRAY_BUFFER,0,a.data,0,a.count*3),r.enableVertexAttribArray(0),r.vertexAttribPointer(0,3,r.FLOAT,!1,0,0),r.drawArrays(r.POINTS,0,a.count),r.disable(r.BLEND)}}prime(e,t,i,a,o={}){if(!this.ok)return;let l=this.gl;l.enable(l.SCISSOR_TEST),l.scissor(0,0,1,1),this.render(e,t,i,a,o),l.disable(l.SCISSOR_TEST),this.clear()}dispose(){if(!this.ok)return;let e=this.gl;this.dropScreen(this.screens.content),this.dropScreen(this.screens.revealed),this.screens={content:null,revealed:null},this.blank&&e.deleteTexture(this.blank),this.blank=null;for(let t of this.scratches.values())this.drop(t);this.scratches.clear();for(let t of[this.main,this.blur,this.copy,this.dot])e.deleteProgram(t.p);e.deleteBuffer(this.quad),e.deleteBuffer(this.dots)}};var tt=393*852,nt=`
html[data-lg-turn] { view-transition-name: root !important; }
html[data-lg-turn] [data-lg-turn-band] { view-transition-name: lg-turn-band !important; }
html[data-lg-turn] [data-lg-turn-keep] { view-transition-name: lg-turn-keep !important; }
@keyframes lg-turn-hold { from { opacity: 1; } to { opacity: 1; } }
html[data-lg-turn]::view-transition { pointer-events: none; }
html[data-lg-turn]::view-transition-group(*) { animation: lg-turn-hold 86400s linear both; }
html[data-lg-turn]::view-transition-image-pair(*) { isolation: auto; }
html[data-lg-turn]::view-transition-old(*),
html[data-lg-turn]::view-transition-new(*) { animation: none; mix-blend-mode: normal; opacity: 1; }
html[data-lg-turn]::view-transition-old(root) { z-index: 2; }
html[data-lg-turn]::view-transition-new(root) { z-index: 1; }
html[data-lg-turn]::view-transition-group(lg-turn-band) { z-index: 2147483646; }
html[data-lg-turn]::view-transition-group(lg-turn-keep) { z-index: 2147483647; }
html[data-lg-turn]::view-transition-old(lg-turn-band),
html[data-lg-turn]::view-transition-old(lg-turn-keep) { display: none; }
`,J,ie=!1;function Pe(){if(J!==void 0)return J;J=null;let n=document.createElement("canvas"),e=new ae(n,{alpha:!0});if(!e.ok)return null;n.setAttribute("aria-hidden","true"),n.setAttribute("data-lg-turn-band",""),n.style.cssText="position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;margin:0",n.addEventListener("webglcontextlost",()=>{n.remove(),J=void 0});let t={canvas:n,renderer:e,cut:null,origin:null};try{let i=document.createElement("style");i.textContent=nt,document.head.appendChild(i);let a=document.createElement("style");document.head.appendChild(a);let o=a.sheet;o&&(o.insertRule("html[data-lg-turn]::view-transition-old(root) {}",0),t.cut=o.cssRules[0],t.origin=t.cut)}catch{}return J=t,t}var rt=n=>{let e=n.replace("#",""),t=parseInt(e.length===3?e.replace(/./g,"$&$&"):e,16)||0;return[t>>16,t>>8&255,t&255]},Fe=(n,e,t)=>[n[0]+(e[0]-n[0])*t,n[1]+(e[1]-n[1])*t,n[2]+(e[2]-n[2])*t];function at(n){let[e,t,i,a]=[0,1,2,3].map(o=>rt(n[o%n.length]));return{colors:[t,i,e,a,t,Fe(i,a,.5),Fe(t,e,.5)],ahead:a,behind:e}}var Me=(n,e=0,t=1)=>Math.min(t,Math.max(e,n));function he(){return typeof document!="undefined"&&!document.hidden&&typeof document.startViewTransition=="function"&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&!ie&&!!Pe()}function Le({from:n,colors:e,change:t,done:i,lean:a=.028,leanMs:o=260,letGo:l=240}){if(!he())return!1;let c=Pe(),{canvas:r,renderer:s}=c;ie=!0;let v=document.documentElement,u=innerWidth,m=innerHeight,f=Me(Math.sqrt(u*m/tt),.6,2.2),E=u/f,A=m/f,x=xe("center");Object.assign(x,{anticipation:0,pull:0,inhale:0,gatherGlow:0,gatherDots:0}),x.palette=at(e),x.cornerRadius=0,x.hairlineWidth/=Math.sqrt(f),x.particleSize/=Math.sqrt(f);let d=le(x),M=Te(x),y={data:new Float32Array(M.length*3),count:0},b=ue(),g={x:0,y:0,a:0},P=n.getBoundingClientRect(),R=P.width>0?P:null,p=R?R.left+R.width/2:u/2,S=R?R.top+R.height/2:m/2,L=R?{x:R.left,y:R.top,w:R.width,h:R.height}:{x:p-29*f,y:S-29*f,w:58*f,h:58*f},W={x:L.x/f,y:L.y/f,w:L.w/f,h:L.h/f},X=Math.min(1.5,devicePixelRatio||1);r.width=Math.max(1,Math.round(u*X)),r.height=Math.max(1,Math.round(m*X)),r.style.width=u+"px",r.style.height=m+"px",s.clear(),s.clearScreen("content"),s.clearScreen("revealed"),document.body.appendChild(r);let V=()=>{let T=b.radius-Q;if(T<=0)return"none";let z=[],Z=(H,Y)=>z.push(`${H.toFixed(1)}px ${Y.toFixed(1)}px`);for(let[H,Y]of[[-.02,-.02],[1.02,-.02],[1.02,1.02],[-.02,1.02],[-.02,-.02]])Z(H*u,Y*m);let me=Math.cos(b.tilt),fe=Math.sin(b.tilt);for(let H=0;H<=56;H++){let Y=H/56*Math.PI*2,de=((Math.cos(Y)>=0?b.spine:-b.spine)+T*Math.cos(Y))/b.squash,pe=T*Math.sin(Y);Z((b.ox+me*de-fe*pe)*f,(b.oy+fe*de+me*pe)*f)}return`polygon(evenodd, ${z.join(", ")})`},_=null,B=null,C=c.cut,I=()=>{C&&(C.style.clipPath="",C.style.transformOrigin="")},k=()=>{try{_==null||_.skipTransition()}catch{}},N=["pointerdown","wheel","keydown"],O=()=>{_=null,B==null||B.cancel(),B=null,I();for(let T of N)removeEventListener(T,k,!0);v.removeAttribute("data-lg-turn"),n.removeAttribute("data-lg-turn-keep")},D=!1,q=()=>{if(!D){D=!0,k(),s.lost||s.clear(),r.remove(),ie=!1;try{i==null||i()}catch{}}};v.setAttribute("data-lg-turn",""),R&&n.setAttribute("data-lg-turn-keep",""),C&&(C.style.transformOrigin=`${p.toFixed(1)}px ${S.toFixed(1)}px`);let h=0,U;try{U=document.startViewTransition(()=>{t()})}catch{v.removeAttribute("data-lg-turn"),n.removeAttribute("data-lg-turn-keep"),r.remove(),ie=!1,t();try{i==null||i()}catch{}return!0}_=U,U.finished.catch(()=>{}).then(O),U.ready.then(()=>{try{let T=1-a;B=v.animate([{transform:"none",filter:"brightness(1)"},{transform:`scale(${T})`,filter:"brightness(.97)",offset:o/(o+l),easing:"cubic-bezier(.3,0,.2,1)"},{transform:"none",filter:"brightness(1)"}],{duration:o+l,fill:"both",easing:"linear",pseudoElement:"::view-transition-old(root)"})}catch{}for(let T of N)addEventListener(T,k,{capture:!0,passive:!0});setTimeout(()=>{h=performance.now(),requestAnimationFrame(G)},Math.max(0,o-40))},()=>{h=performance.now(),requestAnimationFrame(G)});function G(){if(D)return;if(s.lost)return q();let T=Me((performance.now()-h)/(d*1e3));if(T>=1)return q();Re(T,W,E,A,x,null,b),_&&(b.hasCleared?(k(),_=null,I()):C&&(C.style.clipPath=V()));let z=0;for(let Z of M)ye(Z,b,W,x,g),!(g.a<=.002)&&(y.data[z*3]=g.x,y.data[z*3+1]=g.y,y.data[z*3+2]=Math.floor(Z.size*10)+Math.min(g.a,.999),z++);y.count=z,s.setSize(E,A),s.render(b,x,Se(T*d,E,A,0,x.rimPulse),y,{floor:0,gain:0,round:!0,same:!0,release:0}),requestAnimationFrame(G)}return!0}return Ge(it);})();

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

  /* The turn's colours, as the first versions had them: deep, vivid, light, pale. */
  var DAWN = ["#5a3fd8", "#e0559e", "#ff8a5b", "#ffd9c2"];   // into glass
  var TIDE = ["#1f3a8a", "#3ea8f5", "#9fd8ff", "#eaf7ff"];   // back to the original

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
      /* The turn of the first versions: a ring of colour opens from the button and the new page is
         there behind it. Nothing heavy runs while it does: no refraction, no rise, the light holds
         still; all of that waits until the ring has gone. */
      var T = cfg.turn || (typeof LGTurn !== "undefined" ? LGTurn : null);
      if (T && btn && btn.isConnected && !turning && T.canTurn()) {
        turning = true;
        root.classList.add("lg-turning");
        var played = false;
        try {
          played = T.turnPage({
            from: btn, colors: going ? DAWN : TIDE,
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
  var VERSION = "4.0.0";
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
