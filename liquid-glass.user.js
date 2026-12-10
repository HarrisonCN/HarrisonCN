// ==UserScript==
// @name         HarrisonCN · Liquid Glass
// @namespace    https://github.com/HarrisonCN
// @version      2.7.0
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
 * The full-screen page turn is sweepPage from https://github.com/bilalgursen/liquid-glass,
 * bundled unchanged below. Its licence:
 *
 * MIT License
 * 
 * Copyright (c) 2026 Bilal Abdullah Gürşen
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
var LGSweep=(()=>{var wn=Object.defineProperty;var nr=Object.getOwnPropertyDescriptor;var ar=Object.getOwnPropertyNames;var rr=Object.prototype.hasOwnProperty;var or=(t,e,n)=>e in t?wn(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n;var ir=(t,e)=>{for(var n in e)wn(t,n,{get:e[n],enumerable:!0})},sr=(t,e,n,o)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of ar(e))!rr.call(t,r)&&r!==n&&wn(t,r,{get:()=>e[r],enumerable:!(o=nr(e,r))||o.enumerable});return t};var lr=t=>sr(wn({},"__esModule",{value:!0}),t);var Ce=(t,e,n)=>or(t,typeof e!="symbol"?e+"":e,n);var so={};ir(so,{SWEEP:()=>qt,sweepFrom:()=>jn,sweepPage:()=>ja,warmSweep:()=>Za});var Qt=t=>!!t&&t!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(t)&&!/\/\s*0\)$/.test(t);function Rt(t,e){let n=[],o=0,r=0;for(let s=0;s<t.length;s++){let d=t[s];d==="("?o++:d===")"?o--:d===e&&o===0&&(n.push(t.slice(r,s)),r=s+1)}return n.push(t.slice(r)),n.map(s=>s.trim()).filter(Boolean)}var en=(t,e)=>t.endsWith("%")?e*parseFloat(t)/100:parseFloat(t)||0;function Ut(t,e){if(!t)return e/2;let n=/^calc\(([-\d.]+)% ([+-]) ([\d.]+)px\)$/.exec(t);return n?e*Number(n[1])/100+(n[2]==="-"?-1:1)*Number(n[3]):/^-?[\d.]/.test(t)?en(t,e):t==="left"||t==="top"?0:t==="right"||t==="bottom"?e:e/2}function In(t,e,n){let[o,r,s,d]=Rt(t," ");return d?[o==="right"?e-Ut(r,e):Ut(r,e),s==="bottom"?n-Ut(d,n):Ut(d,n)]:((o==="top"||o==="bottom"||r==="left"||r==="right")&&([o,r]=[r,o]),[Ut(o,e),Ut(r,n)])}var ca=new WeakMap;function Nt(t,e=""){let n=ca.get(t);if(n&&n.key===e)return n.ok;let o=!1;try{let r=document.createElement("canvas");r.width=r.height=1;let s=r.getContext("2d",{willReadFrequently:!0});s&&(s.drawImage(t,0,0,1,1),s.getImageData(0,0,1,1),o=!0)}catch{}return ca.set(t,{key:e,ok:o}),o}var Un=new WeakMap;function Wn(t,e){if(t.complete)return t.naturalWidth>0;if(!e)return!1;let n=Un.get(t);if(!n){let o=n=new Set;Un.set(t,o),t.addEventListener("load",()=>{Un.delete(t),o.forEach(r=>r())},{once:!0})}return n.add(e),!1}var ur=t=>{try{let e=new URL(t,location.href);return e.protocol==="data:"||e.protocol==="blob:"||e.origin===location.origin}catch{return!1}},xn=new Map;function wa(t){let e=xn.get(t);return e||(xn.size>200&&xn.clear(),e=new Image,ur(t)||(e.crossOrigin="anonymous"),e.decoding="async",e.src=t,xn.set(t,e)),e}function ha(t,e,n,o,r,s,d){let u=d.objectFit,l=r.w,c=r.h;if(u!=="fill"){let T=Math.min(r.w/n,r.h/o),L=u==="cover"?Math.max(r.w/n,r.h/o):u==="none"?1:u==="scale-down"?Math.min(1,T):T;l=n*L,c=o*L}let[b,f]=In(d.objectPosition,r.w-l,r.h-c),M=s>0||l>r.w+.5||c>r.h+.5;M&&(t.save(),t.beginPath(),t.roundRect(r.x,r.y,r.w,r.h,s),t.clip()),t.drawImage(e,r.x+b,r.y+f,l,c),M&&t.restore()}var da=new WeakMap,fa=!1;function cr(t,e,n,o,r,s){if(fa)return;let d=`${n}|${s}|${Math.round(o.w)}x${Math.round(o.h)}`,u=da.get(e);if(!u||u.key!==d){let l=e.cloneNode(!0),c=[e,...e.querySelectorAll("*")],b=[l,...l.querySelectorAll("*")];c.forEach((M,T)=>{let L=getComputedStyle(M),B=b[T];B.removeAttribute("class"),B.style.fill=L.fill,B.style.stroke=L.stroke,B.style.animation="none"}),l.setAttribute("xmlns","http://www.w3.org/2000/svg"),l.setAttribute("width",String(o.w)),l.setAttribute("height",String(o.h)),l.style.color=n;let f=new Image;f.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(l))}`,u={key:d,image:f},da.set(e,u)}Wn(u.image,r)&&(Nt(u.image)?t.drawImage(u.image,o.x,o.y,o.w,o.h):fa=!0)}function ma(t,e){let n=[];for(let o of t){let r=Rt(o," "),s=[];for(;r.length&&/^-?[\d.]+(%|px)$/.test(r[r.length-1]);)s.unshift(r.pop());if(!r.length)continue;let d=r.join(" ").replace(/currentcolor/gi,e);s.length||n.push({color:d,at:null,px:!1});for(let u of s)n.push({color:d,at:parseFloat(u),px:u.endsWith("px")})}return n.length>1?n:null}function hr(t,e){let n=/^url\((['"]?)(.*)\1\)$/.exec(t);if(n)return{kind:"url",src:n[2]};let o=/^(repeating-)?(linear|radial)-gradient\(([\s\S]*)\)$/.exec(t);if(!o)return null;let r=!!o[1],s=Rt(o[3],","),d=s[0]??"",u=d.replace(/\bin\s+[\w-]+(\s+\w+\s+hue)?/i,"").trim(),l=u===""&&d!=="";if(o[2]==="linear"){let L=Math.PI,B="",N=l;if(/^to\s/.test(u)){let S=/top/.test(u)?"t":/bottom/.test(u)?"b":"",v=/left/.test(u)?"l":/right/.test(u)?"r":"";S&&v?B=S+v:L={t:0,r:Math.PI/2,b:Math.PI,l:Math.PI*1.5}[S||v]??Math.PI,N=!0}else if(/^-?[\d.]+(deg|grad|rad|turn)$/.test(u)){let S=parseFloat(u);L=u.endsWith("turn")?S*Math.PI*2:u.endsWith("grad")?S*Math.PI/200:u.endsWith("rad")?S:S*Math.PI/180,N=!0}let F=ma(N?s.slice(1):s,e);return F&&{kind:"linear",repeating:r,stops:F,angle:L,corner:B}}let c=l||/^(circle|ellipse|closest-|farthest-|at\s|-?[\d.]+(px|%))/.test(u),[b="",f="center"]=c?u.split(/\s*\bat\s+/):[],M=b.match(/-?[\d.]+(px|%)/g)??[],T=ma(c?s.slice(1):s,e);return T&&{kind:"radial",repeating:r,stops:T,circle:/circle/.test(b)||M.length===1,extent:/(closest|farthest)-(side|corner)/.exec(b)?.[0]??"farthest-corner",size:M,at:f}}var vn=new Map;function dr(t){let e=t.backgroundImage,n=/currentcolor/i.test(e)?`${e}|${t.color}`:e,o=vn.get(n);return o||(vn.size>300&&vn.clear(),o=Rt(e,",").map(r=>hr(r,t.color)),vn.set(n,o)),o}function pa(t){let e=/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/.exec(t);if(e)return`rgba(${e[1]}, ${e[2]}, ${e[3]}, 0)`;let n=/^([a-z-]+\([^/)]+?)\s*(\/[^)]*)?\)$/.exec(t);return n?`${n[1]} / 0)`:t}function ga(t,e,n,o=1){let r=t.map(b=>b.at===null?null:b.px?b.at/Math.max(e,1e-6):b.at/100);r[0]===null&&(r[0]=0),r[r.length-1]===null&&(r[r.length-1]=1);for(let b=1;b<r.length;b++){if(r[b]===null){let f=b;for(;r[f]===null;)f++;let M=r[b-1],T=Math.max(r[f],M);for(let L=b;L<f;L++)r[L]=M+(T-M)*(L-b+1)/(f-b+1)}r[b]=Math.max(r[b],r[b-1])}let s=[];t.forEach((b,f)=>{let M=r[f],T=t[f-1],L=t[f+1],B=!Qt(b.color),N=B&&!!T&&Qt(T.color),F=B&&!!L&&Qt(L.color);N&&s.push([M,pa(T.color)]),F&&s.push([M,pa(L.color)]),!N&&!F&&s.push([M,b.color])});let d=s[0][0],u=s[s.length-1][0],l=u-d;if(n&&l>1e-4){let b=Math.floor(-d/l),f=Math.ceil((o-d)/l)-b;if(f>200)return null;let M=s;s=[];for(let T=b;T<b+f;T++)for(let[L,B]of M)s.push([L+T*l,B]);d+=b*l,u=d+f*l}let c=Math.max(u-d,.02/Math.max(e,1e-6));return{from:d,to:d+c,stops:s.map(([b,f])=>[Math.min(1,Math.max(0,(b-d)/c)),f])}}function fr(t,e,n,o){if(e.kind==="linear"){let L=e.angle;if(e.corner){let U=Math.atan2(o,n);L={tr:U,br:Math.PI-U,bl:Math.PI+U,tl:-U}[e.corner]??U}let B=Math.sin(L),N=Math.cos(L),F=Math.abs(n*B)+Math.abs(o*N),S=ga(e.stops,F,e.repeating);if(!S)return;let v=U=>n/2+B*F*(U-.5),R=U=>o/2-N*F*(U-.5),y=t.createLinearGradient(v(S.from),R(S.from),v(S.to),R(S.to));for(let[U,X]of S.stops)y.addColorStop(U,X);t.fillStyle=y,t.fillRect(0,0,n,o);return}let[r,s]=In(e.at,n,o),d=[Math.abs(r),Math.abs(n-r)],u=[Math.abs(s),Math.abs(o-s)],l=e.extent.startsWith("closest")?Math.min:Math.max,c=l(...d),b=l(...u);if(e.size.length?(c=en(e.size[0],n),b=e.size[1]?en(e.size[1],o):c):e.circle?c=b=e.extent.endsWith("corner")?Math.hypot(c,b):l(c,b):e.extent.endsWith("corner")&&(c*=Math.SQRT2,b*=Math.SQRT2),c<.01||b<.01)return;let f=ga(e.stops,c,e.repeating,Math.hypot(Math.max(...d)/c,Math.max(...u)/b));if(!f)return;let M=Math.max(0,c*f.from),T=t.createRadialGradient(0,0,M,0,0,Math.max(c*f.to,M+.001));for(let[L,B]of f.stops)T.addColorStop(L,B);t.save(),t.translate(r,s),t.scale(1,b/c),t.fillStyle=T,t.fillRect(-r,-s*c/b,n,o*c/b),t.restore()}function mr(t,e,n,o,r){let s=dr(e),d=Rt(e.backgroundSize,","),u=Rt(e.backgroundPosition,","),l=Rt(e.backgroundRepeat,",");for(let c=s.length-1;c>=0;c--){let b=s[c];if(!b)continue;let f=null,M=n.w,T=n.h;if(b.kind==="url"){if(f=wa(b.src),!Wn(f,r)||!Nt(f))continue;M=f.naturalWidth,T=f.naturalHeight}let L=d[c%d.length]??"auto";if(L==="cover"||L==="contain"){let j=(L==="cover"?Math.max:Math.min)(n.w/M,n.h/T);M*=j,T*=j}else{let[j="auto",Z="auto"]=Rt(L," "),te=M/T;j!=="auto"&&(M=en(j,n.w)),Z!=="auto"&&(T=en(Z,n.h)),f&&j!=="auto"&&Z==="auto"&&(T=M/te),f&&j==="auto"&&Z!=="auto"&&(M=T*te)}if(!(M>=.5&&T>=.5))continue;let[B,N]=In(u[c%u.length]??"0% 0%",n.w-M,n.h-T),F=l[c%l.length]??"repeat",[S,v=S]=F.split(" "),R=F!=="repeat-y"&&S!=="no-repeat",y=F!=="repeat-x"&&v!=="no-repeat",U=n.x+B,X=n.y+N,W=R?Math.floor((o.x-U)/M):0,K=R?Math.floor((o.x+o.w-U-.01)/M):0,re=y?Math.floor((o.y-X)/T):0,se=y?Math.floor((o.y+o.h-X-.01)/T):0;if(!((K-W+1)*(se-re+1)>400))try{for(let j=re;j<=se;j++)for(let Z=W;Z<=K;Z++)t.save(),t.translate(U+Z*M,X+j*T),f?t.drawImage(f,0,0,M,T):fr(t,b,M,T),t.restore()}catch{t.restore()}}}function pr(t,e,n,o,r,s,d,u){let l=e.textContent??"",c=l.replace(/\s+/g," ").trim();if(!c)return;u.selectNodeContents(e);let b=[...u.getClientRects()].filter(v=>v.width>.5);if(!b.some(d))return;let f=n.textTransform;f==="uppercase"?c=c.toLocaleUpperCase(s):f==="lowercase"?c=c.toLocaleLowerCase(s):f==="capitalize"&&(c=c.replace(/(^|\s)(\S)/g,(v,R,y)=>R+y.toUpperCase()));let M=n.direction==="rtl";t.font=`${n.fontStyle} ${n.fontWeight} ${n.fontSize} ${n.fontFamily}`,"letterSpacing"in t&&(t.letterSpacing=n.letterSpacing==="normal"?"0px":n.letterSpacing),t.direction=M?"rtl":"ltr",t.textAlign="left",t.fillStyle=n.color,t.textBaseline="alphabetic";let T=t.measureText("Hg\u0130\u015F"),L=T.fontBoundingBoxAscent,B=T.fontBoundingBoxDescent,N=t.measureText(" ").width,F=c.split(" "),S=0;b.forEach((v,R)=>{let y="";if(R===b.length-1)y=F.slice(S).join(" ");else for(;S<F.length;){let W=y?`${y} ${F[S]}`:F[S];if(y&&t.measureText(W).width>v.width+1)break;y=W,S++}if(!y||!d(v))return;let U=R===0&&!M&&/^\s/.test(l)&&v.width-t.measureText(y).width>N*.5?N:0,X=v.top-r+(v.height-(L+B))/2+L;t.fillText(y,v.left-o+U,X)})}var wt;function gr(t,e,n,o){let r=t.getTransform(),s=r.a,d=r.d,u=Math.max(0,Math.floor(e.x*s+r.e)),l=Math.max(0,Math.floor(e.y*d+r.f)),c=Math.min(t.canvas.width,Math.ceil((e.x+e.w)*s+r.e))-u,b=Math.min(t.canvas.height,Math.ceil((e.y+e.h)*d+r.f))-l;if(c<1||b<1)return;let f=Math.ceil(o*s*3);wt??(wt=document.createElement("canvas")),wt.width=c+2*f,wt.height=b+2*f;let M=wt.getContext("2d");M&&(M.imageSmoothingEnabled=!1,M.drawImage(t.canvas,u,l,c,b,f,f,c,b),M.drawImage(wt,f,f,1,b,0,f,f,b),M.drawImage(wt,f+c-1,f,1,b,f+c,f,f,b),M.drawImage(wt,0,f,c+2*f,1,0,0,c+2*f,f),M.drawImage(wt,0,f+b-1,c+2*f,1,0,f+b,c+2*f,f),t.save(),t.beginPath(),t.roundRect(e.x,e.y,e.w,e.h,n),t.clip(),t.setTransform(1,0,0,1,0,0),t.globalAlpha=1,t.clearRect(u,l,c,b),t.filter=`blur(${o*s}px)`,t.drawImage(wt,u-f,l-f),t.restore())}function br(t,e){let n=t.position!=="static",o=(n||e)&&t.zIndex!=="auto"&&parseInt(t.zIndex,10)||0;return o?[o<0?0:3,o]:[n||t.opacity!=="1"||t.transform!=="none"||t.filter!=="none"||t.isolation==="isolate"||(t.backdropFilter||"none")!=="none"?2:1,0]}function wr(t,e){if(!t||t==="none")return null;let n=/^path\((?:[a-z-]+\s*,\s*)?["'](.*)["']\)$/s.exec(t);if(n){let B=new Path2D;return B.addPath(new Path2D(n[1]),new DOMMatrix().translate(e.x,e.y)),B}let o=/^inset\((.*)\)$/s.exec(t);if(!o)return null;let[r,s=""]=o[1].split(/\s+round\s+/),d=(B,N)=>B.endsWith("%")?parseFloat(B)/100*N:parseFloat(B)||0,u=r.trim().split(/\s+/),l=d(u[0],e.h),c=d(u[1]??u[0],e.w),b=d(u[2]??u[0],e.h),f=d(u[3]??u[1]??u[0],e.w),M=Math.max(0,e.w-f-c),T=Math.max(0,e.h-l-b),L=new Path2D;return L.roundRect(e.x+f,e.y+l,M,T,Math.min(s?d(s.trim().split(/\s+/)[0],Math.min(M,T)):0,M/2,T/2)),L}var ba=t=>t.width<=0||t.height<=0||t.width<=1&&t.height<=1,Nn;function xr(t){if(Nn?.of===t)return Nn.is;let e;try{e=Intl.getCanonicalLocales(t)[0]}catch{}return Nn={of:t,is:e},e}function yn(t,e,n){let{origin:o,region:r,pinnedIn:s,skip:d,onStale:u,cacheKey:l=document.documentElement.className,found:c}=n,b=o.left,f=o.top,M=[],T=S=>!r||S.right>r.left&&S.left<r.right&&S.bottom>r.top&&S.top<r.bottom,L=xr(document.documentElement.lang),B=document.createRange(),N=(S,v,R=!1,y=getComputedStyle(S),U)=>{if(d?.(S)||y.display==="none"||y.visibility==="hidden")return;let X=v*Number(y.opacity);if(X<.01)return;if(!R&&S!==e&&(y.position==="fixed"||y.position==="sticky")){M.push({element:S,opacity:v}),c?.pinned.push(S);return}let W=()=>{let j=/flex|grid/.test(y.display),Z=[];if(y.contentVisibility==="hidden")return;let te=S instanceof HTMLDetailsElement&&!S.open?S.querySelector(":scope > summary"):void 0;for(let ee of S.childNodes){if(te!==void 0&&ee!==te)continue;if(!(ee instanceof Element)){Z.push({node:ee,childStyle:null,layer:1,z:0});continue}let I=getComputedStyle(ee),ce;if(I.position!=="fixed"&&I.position!=="sticky"&&I.display!=="contents"&&(ce=ee.getBoundingClientRect(),ba(ce)||!T(ce)))continue;let[ye,O]=br(I,j);Z.push({node:ee,childStyle:I,layer:ye,z:O,rect:ce})}Z.sort((ee,I)=>ee.layer-I.layer||ee.z-I.z);for(let{node:ee,childStyle:I,rect:ce}of Z)I?N(ee,X,!1,I,ce):ee.nodeType===Node.TEXT_NODE&&(t.globalAlpha=X,pr(t,ee,y,b,f,L,T,B))};if(y.display==="contents"){W();return}let K=U??S.getBoundingClientRect();if(ba(K)||!T(K))return;if(c){if(R)c.touched=!0;else if(!c.loose){let j=S.style;c.loose=y.animationName!=="none"||y.backgroundImage!=="none"&&y.backgroundAttachment.includes("fixed")||!!j&&!!(j.transform||j.translate||j.rotate||j.scale)}}let re={x:K.left-b,y:K.top-f,w:K.width,h:K.height},se=wr(y.clipPath,re);se&&(t.save(),t.clip(se));try{F(S,y,K,re,X,W)}finally{se&&t.restore()}},F=(S,v,R,y,U,X)=>{let W=Math.min(parseFloat(v.borderTopLeftRadius)||0,R.width/2,R.height/2),K=/blur\(([\d.]+)px\)/.exec(v.backdropFilter);K&&gr(t,y,W,Number(K[1])),t.globalAlpha=U;let re=v.backgroundClip!=="text";if(re&&Qt(v.backgroundColor)&&(t.beginPath(),t.roundRect(y.x,y.y,y.w,y.h,W),t.fillStyle=v.backgroundColor,t.fill()),re&&v.backgroundImage!=="none"){let Z={...y};r&&(Z.x=Math.max(y.x,r.left-b),Z.y=Math.max(y.y,r.top-f),Z.w=Math.min(y.x+y.w,r.right-b)-Z.x,Z.h=Math.min(y.y+y.h,r.bottom-f)-Z.y);let te=v.backgroundAttachment.includes("fixed")?{x:-b,y:-f,w:innerWidth,h:innerHeight}:y;t.save(),t.beginPath(),t.roundRect(y.x,y.y,y.w,y.h,W),t.clip(),mr(t,v,te,Z,u),t.restore()}let se=parseFloat(v.borderTopWidth)||0;if(se>0&&v.borderTopStyle!=="none"&&Qt(v.borderTopColor)&&(t.beginPath(),t.roundRect(y.x+se/2,y.y+se/2,y.w-se,y.h-se,Math.max(0,W-se/2)),t.lineWidth=se,t.strokeStyle=v.borderTopColor,t.setLineDash(v.borderTopStyle==="dashed"?[4,3]:[]),t.stroke(),t.setLineDash([])),S instanceof SVGSVGElement){cr(t,S,v.color,y,u,l);return}if(S instanceof HTMLCanvasElement){S.width&&S.height&&Nt(S)&&t.drawImage(S,y.x,y.y,y.w,y.h);return}if(S instanceof HTMLImageElement){let Z=S.currentSrc||S.src;if(!Z)return;let te=S.complete&&S.naturalWidth&&Nt(S,Z)?S:wa(Z);Wn(te,u)&&Nt(te,Z)&&ha(t,te,te.naturalWidth,te.naturalHeight,y,W,v);return}if(S instanceof HTMLVideoElement){S.readyState>=2&&S.videoWidth&&Nt(S,S.currentSrc)&&ha(t,S,S.videoWidth,S.videoHeight,y,W,v);return}let j=S!==e&&v.overflow!=="visible"&&S!==document.body&&S!==document.documentElement;j&&(t.save(),t.beginPath(),t.roundRect(y.x,y.y,y.w,y.h,W),t.clip()),X(),j&&t.restore()};N(e,1);for(let S=0;S<M.length;S++){if(s){let v=M[S].element.getBoundingClientRect();if(!(v.right>s.left&&v.left<s.right&&v.bottom>s.top&&v.top<s.bottom))continue}N(M[S].element,M[S].opacity,!0)}t.globalAlpha=1}function tn(t,e,{omega:n,zeta:o},r){let s=t.x-e;if(o>.9995){let l=t.v+n*s,c=Math.exp(-n*r);t.x=e+(s+l*r)*c,t.v=(t.v-n*l*r)*c}else{let l=n*Math.sqrt(1-o*o),c=(t.v+o*n*s)/l,b=Math.exp(-o*n*r),f=Math.cos(l*r),M=Math.sin(l*r),T=(s*f+c*M)*b;t.x=e+T,t.v=b*l*(c*f-s*M)-o*n*T}let d=Math.max(1,Math.abs(e)),u=Math.abs(t.x-e)<5e-4*d&&Math.abs(t.v)<.005*d;return u&&(t.x=e,t.v=0),!u}var nn={amount:3.55,stack:3,select:.45,selectReach:1.6,selectSpread:1.2,selectLeave:.5,reach:1.65,spread:3,hold:.2,riseSpeed:60,fadeSpeed:5.5,spreadSpeed:5,cover:.9,coverUntil:.1,coverFadeSpeed:10,halo:.35},ue={line:1,band:.7,depth:.58,fall:1,soft:1,gain:1.8,dim:.65,under:.08,underFull:.24,reach:.55,reachMin:24,reachMax:96,near:.25,mid:.35,far:.4,bounce:.6,tint:1},Hn={...nn,reach:.7,spread:.7,riseSpeed:24,coverUntil:.5},vr={hold:.05,riseSpeed:90,fadeSpeed:11,spreadSpeed:10},xa={...nn,stack:3.5,hold:.5},co={...Hn,stack:xa.stack,hold:xa.hold},Ye={on:!0,strength:.3,strengthDark:.16,press:1,size:.9,sizeMin:36,sizeMax:180,rise:.24,riseBounce:.2,fade:.42};var Se={on:!0,smallUntil:72,smallReach:4,smallReachPerPx:.15,reach:3,reachPerPx:.04,reachMax:10,resistance:.55,follow:.18,followPerPx:5e-4,release:.5,releaseBounce:.42,stretch:.5,stretchPerSpeed:7e-5,stretchPerDrift:5e-5,smallStretchMax:.2,stretchMax:.12,driftIn:12,driftOut:10},ft={on:!0,reach:1.2,reachMin:2,reachMax:6,light:.07,lightFade:1};function yr(t){return ft.on?Math.min(Math.max(ft.reach*t,ft.reachMin),Math.max(ft.reachMin,ft.reachMax)):0}var On=new WeakSet;function va(t,e,n=.55){return e>0?Math.sign(t)*e*(1-1/(Math.abs(t)*n/e+1)):0}var ya=(t,e,n)=>t+(e-t)*n,z=(t,e=0,n=1)=>Math.max(e,Math.min(n,t)),Mn=(t,e,n)=>{let o=z((n-t)/(e-t));return o*o*(3-2*o)};var Mr=t=>!!t&&t!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(t)&&!/\/\s*0\)$/.test(t);function En(t){for(let e=t;e;e=e.parentElement){let n=getComputedStyle(e).backgroundColor;if(Mr(n))return n}return getComputedStyle(document.documentElement).colorScheme.includes("dark")?"black":"white"}var Sr=120,Ma=["uDrops[0]","uDrops[1]","uDrops[2]","uDrops[3]"],Er=`#version 300 es
in vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`,Rr=`#version 300 es
precision highp float;
uniform vec2 uSize, uCenter, uHalf, uLightDir;
uniform float uUnit, uDevicePx, uRadius, uBevel, uBodyX, uBand, uFieldRadius;
// The body's four corners, where they differ (GlassLens.corners): top left, top right, bottom
// right, bottom left. uCorners is their radius, uFieldCorners the radius the bend follows at each
// (as uRadius and uFieldRadius, which all four equal on every other glass).
uniform vec4 uCorners, uFieldCorners;
uniform vec3 uDrop;
// More droplets (GlassLens.droplets), four at most: centre, radius, bridge softness.
uniform vec4 uDrops[4];
uniform float uDropCount;
uniform vec4 uBlob;
uniform vec2 uBlobShape, uBlobNeck, uBlobFade;
uniform float uRim, uCaustic, uInner, uTopRefl, uTopBase, uRimWidth, uFresnel;
uniform float uShadow, uShadowSoft, uShadowOffset, uShadowFlush;
uniform float uLightMix, uEdgeClear;
uniform vec3 uSurface, uColor, uBorder;
uniform float uBorderWidth, uBorderAlpha;
// An outline (GlassLens.outline): its colour and opacity, and its width.
uniform vec4 uOutline;
uniform float uOutlineWidth;
uniform sampler2D uBack, uFront;
uniform float uTextured, uRefract, uMag, uDisp, uBlurCenter, uBlurEdge, uBlurShift, uFrost, uFrostBlur, uFrostMix;
uniform float uFrostEdge, uSaturation, uBendCurve, uEdgeBand;
uniform vec2 uRadial;
uniform vec4 uBezel;
uniform float uBezelShine;
uniform vec4 uGlow;
uniform vec2 uGlowHalo;
uniform float uGlowBlob;
uniform vec4 uLight;
uniform vec4 uBlobMat;
uniform vec4 uBlobLine;
uniform vec4 uBlobLook;
// The frost of large glass, worked out beforehand at a fraction of the size (FROST_PASS in the
// engine). uFrostPass.x: 0 = no such picture, the frost is worked out here as ever; 1 = this draw
// is that picture; 2 = this draw reads it. Then how many pixels one of its texels covers each
// way, and 1 / (that x the picture's size), to find a pixel in it.
uniform sampler2D uFrostPic;
uniform vec4 uFrostPass;
// How many halvings smaller the picture of the page was painted (BACK_SKIP in the engine): its
// mip levels are read that many lower.
uniform float uBackSkip;
uniform float uCssPx;
uniform sampler2D uAround;
uniform vec4 uAroundBox;
uniform float uAroundScale, uReach;
uniform vec4 uMirror, uSeen;
uniform vec2 uBounce;
uniform float uFall, uSoft;
uniform vec2 uUnder;
// The glass this one melts into (COHESION), up to four, in this glass's design units. uNear: centre
// (from the lens centre) and half size. uNearShape: corner radius, the radius its bend follows (as
// uFieldRadius), the bridge's softness, bevel. What the two share across the bridge: uNearTint
// (tint colour and how much of it covers clear glass, or the colour of tinted glass), uNearLine
// (rim line colour and opacity), uNearLook (bend, 1 = clear, rim line width, cursor light angle),
// uNearShade (shadow, its softness and offset, its design unit in this glass's), uNearMirror (as
// uMirror.z, uReach and uSoft, and how much it mirrors, \xD7 this glass's) and the light of a press,
// uNearGlow and uNearLight (as uGlow and uLight).
// uNearPair: 1 = that glass's canvas lies over this one's; how joined the two are (0 = apart, 1 =
// the bridge between them has some body: the light of a press on either fills both).
uniform float uNearCount;
uniform vec4 uNear[4], uNearShape[4], uNearTint[4], uNearLine[4], uNearLook[4], uNearShade[4], uNearMirror[4], uNearGlow[4], uNearLight[4];
uniform vec2 uNearPair[4];
// How far the light of a press runs into the glass it reaches before it has faded (\xD7 its half height).
uniform float uNearFade;
out vec4 outColor;

// design units -> texture uv (textures are uploaded flipped: top row at v = 1)
vec2 toUv(vec2 d) {
  vec2 q = d * uUnit;
  return clamp(vec2(q.x / uSize.x, 1.0 - q.y / uSize.y), vec2(0.0005), vec2(0.9995));
}
vec3 backdrop(vec2 st, float lod) {
  vec4 c = textureLod(uBack, st, max(lod - uBackSkip, 0.0));
  return c.rgb + (1.0 - c.a) * uSurface;
}
// What surrounds the glass (GlassLens.reflection), at a point of the canvas in design units and
// blurred over spread. Where the picture is empty, or there is none, it is the surface colour.
vec3 around(vec2 d, float spread) {
  vec2 st = clamp((d - uAroundBox.xy) / uAroundBox.zw, vec2(0.002), vec2(0.998));
  vec4 c = textureLod(uAround, vec2(st.x, 1.0 - st.y), log2(max(spread * uAroundScale, 1.0)));
  return c.rgb + (1.0 - c.a) * uSurface;
}
// Frosted glass: the backdrop under a gaussian blur of deviation sigma (design units),
// gathered from 32 taps on a golden-angle spiral out to 2.5 deviations. Each tap reads a
// mip about as wide as the gap between taps, so the frost stays smooth while the backdrop moves.
vec3 frosted(vec2 p, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    float w = exp(-0.5 * r * r / (sigma * sigma));
    sum += backdrop(toUv(p + r * vec2(cos(a), sin(a))), lod) * w;
    total += w;
  }
  return sum / total;
}
// The sharp bend: the backdrop at p pushed by bend, its colours split slightly.
vec3 bent(vec2 p, vec2 bend, float split, float lod) {
  return vec3(
    backdrop(toUv(p + bend * (1.0 + split)), lod).r,
    backdrop(toUv(p + bend), lod).g,
    backdrop(toUv(p + bend * (1.0 - split)), lod).b);
}
float roundRect(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}
// The body: a rounded box with a radius of its own in each corner. (The four distances agree
// where the quadrants meet: away from a corner, a rounded box does not depend on its radius.)
float bodyRect(vec2 p, vec4 r) {
  return roundRect(p, uHalf, p.x < 0.0 ? (p.y < 0.0 ? r.x : r.w) : (p.y < 0.0 ? r.y : r.z));
}
float melt(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (a - b) / k, 0.0, 1.0);
  return mix(a, b, h) - k * h * (1.0 - h);
}
// The glass shape: a pill body, smoothly unioned with a separating droplet.
float bodyShape(vec2 p) {
  float body = bodyRect(p - vec2(uBodyX, 0.0), uCorners);
  if (uDrop.y > 0.0) {
    float d = length(p - vec2(uDrop.x, 0.0)) - uDrop.y;
    float k = max(uDrop.z, 1e-3);
    float h = clamp(0.5 + 0.5 * (d - body) / k, 0.0, 1.0);
    body = mix(d, body, h) - k * h * (1.0 - h);
  }
  // A row of droplets: each melts into the body and the droplets before it, so they leave as a chain.
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uDropCount) break;
    body = melt(length(p - uDrops[i].xy) - uDrops[i].z, body, max(uDrops[i].w, 1e-3));
  }
  return body;
}
// ...and with the optional second box (uBlobShape.y = its bridge softness, 0 = none).
float blobSoft(vec2 p) {
  float k = uBlobShape.y;
  if (uBlobNeck.y > 0.0) {
    float n = (p.x - uBlobNeck.x) / uBlobNeck.y;
    // A peaked falloff: as the softness drops, the bridge thins into a thread before it breaks.
    k *= exp(0.2 - sqrt(n * n + 0.04));
  }
  // On a small body the bridge belongs to the side that faces the second box: towards the far
  // edge the softness fades out (uBlobFade: how much, and how far in), or it raises a ridge there.
  if (uBlobFade.x > 0.0) {
    float back = smoothstep(-uHalf.y, -uHalf.y + 2.0 * uHalf.y * max(uBlobFade.y, 0.01), p.y * sign(uBlob.y));
    k *= mix(1.0, back, uBlobFade.x);
  }
  return max(k, 1e-3);
}
// The glass's own shape: the body, its droplet and its blob.
float selfShape(vec2 p) {
  float s = bodyShape(p);
  if (uBlobShape.y <= 0.0) return s;
  return melt(roundRect(p - uBlob.xy, uBlob.zw, uBlobShape.x), s, blobSoft(p));
}
// A glass this one melts into (COHESION): a rounded box.
float nearBox(int i, vec2 p) {
  return roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].x);
}
// The shape: its own, melted into every glass within reach.
float shape(vec2 p) {
  float s = selfShape(p);
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uNearCount) break;
    s = melt(nearBox(i, p), s, max(uNearShape[i].z, 1e-3));
  }
  return s;
}
// What casts the drop shadow: the body alone once a blob has a glass of its own.
float caster(vec2 p) {
  return uBlobShape.y > 0.0 && uBlobLine.z > 0.5 ? bodyShape(p) : shape(p);
}
// The body with corners at least as round as the bend is deep (see uBand in main).
float field(vec2 p) {
  float f = bodyRect(p - vec2(uBodyX, 0.0), uFieldCorners);
  if (uBlobShape.y > 0.0) f = melt(roundRect(p - uBlob.xy, uBlob.zw, uBlobShape.x), f, blobSoft(p));
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uNearCount) break;
    f = melt(roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].y), f, max(uNearShape[i].z, 1e-3));
  }
  return f;
}
// The reference darkens linear colour; on sRGB values the same factor is k^(1/2.2).
float dim(float k) { return pow(clamp(k, 0.0, 1.0), 1.0 / 2.2); }
vec3 dim(vec3 k) { return pow(clamp(k, 0.0, 1.0), vec3(1.0 / 2.2)); }
float height(vec2 p, float bevel) {
  float t = pow(clamp(-shape(p) / bevel, 0.0, 1.0), 1.0 / 1.4);
  return sqrt(1.0 - (1.0 - t) * (1.0 - t));
}
// Radial bend (the SVG card's): towards the centre, strongest at the rim, fading over the
// half size. uRadial is the full bend per axis (design units); uEdgeBand / 0.35 = bendDepth.
float radialRatio(float d) {
  return clamp(1.0 - abs(d) / (min(uHalf.x, uHalf.y) * uEdgeBand / 0.35), 0.0, 1.0);
}
// d = shape(q): the caller has it already.
vec2 radialBend(vec2 q, float d) {
  vec2 c = q - vec2(uBodyX, 0.0);
  float k = pow(radialRatio(d), uBendCurve) * smoothstep(1.5 * uCssPx, -0.5 * uCssPx, d);
  return -c / max(length(c), 1e-4) * k * uRadial;
}
// Frost after the bend: every tap is bent on its own, and taps outside the glass are left
// out (the SVG filter saw nothing beyond the card), so the rim keeps its colour.
vec3 frostedRadial(vec2 q, float dq, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    vec2 t = q + r * vec2(cos(a), sin(a));
    // One shape per tap: it masks the tap and bends it.
    float dt = shape(t);
    float w = exp(-0.5 * r * r / (sigma * sigma)) * step(dt, 0.0);
    sum += backdrop(toUv(uCenter + t + radialBend(t, dt)), lod) * w;
    total += w;
  }
  return total > 1e-4 ? sum / total : backdrop(toUv(uCenter + q + radialBend(q, dq)), lod);
}
// How much of the frost this deep in the glass is read from the picture (0 = worked out here).
// Within four of the picture's texels of the rim it is worked out in full: it changes too fast
// there for a smaller picture. The picture fades in over the inner half of that band.
float frostDeep(float d) {
  if (uFrostPass.x < 1.5) return 0.0;
  float band = 4.0 * uFrostPass.y * uDevicePx;
  return 1.0 - smoothstep(-band, -0.5 * band, d);
}
vec3 frostPicture() {
  return texture(uFrostPic, gl_FragCoord.xy * uFrostPass.zw).rgb;
}

void main() {
  // The frost's own pass draws one texel for every uFrostPass.y pixels each way, and a little
  // past the rim, so that a pixel on the rim finds its neighbours in the picture.
  bool pre = uFrostPass.x > 0.5 && uFrostPass.x < 1.5;
  vec2 fc = pre ? gl_FragCoord.xy * uFrostPass.y : gl_FragCoord.xy;
  float frostReach = pre ? 1.0 + 2.0 * uFrostPass.y * uDevicePx : 1.0;
  vec2 px = vec2(fc.x, uSize.y - fc.y);
  vec2 local = px / uUnit - uCenter;
  float dist = shape(local);

  // Melted into other glass (COHESION), both canvases draw one body: each its own side of the line
  // where the two glasses are as near (side: how much nearer the nearest neighbour is here). What
  // the look depends on is shared across the bridge: a neighbour takes r / (1 + \u03A3 r) of it, none
  // deep in this glass, half on that line, all of it deep in its own glass. Both canvases work out
  // the same values on the line, so it does not show. Without neighbours, each is this glass's own.
  float side = -1.0;
  float share = 1.0;
  float mine = dist;
  float nearTotal = 1.0;
  float nearT[4] = float[4](0.0, 0.0, 0.0, 0.0);
  float nearD[4] = float[4](0.0, 0.0, 0.0, 0.0);
  float scale = 1.0;
  float bevel = uBevel;
  float refract = uRefract;
  float blurShift = uBlurShift;
  float shadowAmount = uShadow;
  float shadowSoft = uShadowSoft;
  float shadowOffset = uShadowOffset;
  float ny = local.y / uHalf.y;
  float nx = (local.x - uBodyX) / uHalf.x;
  float ly = local.y;
  vec2 lightDir = uLightDir;
  vec3 lineColor = uBorder;
  float lineAlpha = step(1e-4, uBorderWidth) * uBorderAlpha;
  float lineWidth = uBorderWidth;
  vec3 mirrorShape = vec3(uMirror.z, uReach, uSoft);
  float glowNear = 0.0;
  float lightNear = 0.0;
  float ownLight = 1.0;
  if (uNearCount > 0.0) {
    mine = selfShape(local);
    float nearest = 1e9;
    float sumScale = 1.0;
    float sumBevel = uBevel;
    float sumRefract = uRefract;
    vec3 sumShadow = vec3(uShadow, uShadowSoft, uShadowOffset);
    vec3 sumPlace = vec3(ny, nx, ly);
    vec2 sumDir = uLightDir;
    vec3 sumLine = uBorder * lineAlpha;
    float sumAlpha = lineAlpha;
    float sumWidth = uBorderWidth * lineAlpha;
    vec3 sumMirror = mirrorShape;
    float apartAll = 0.0;
    float glowJoined = 0.0;
    float lightJoined = 0.0;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      float d = nearBox(i, local);
      nearD[i] = d;
      nearest = min(nearest, d);
      // How far this point has gone over to the neighbour: 0 to 1 across the bridge's softness.
      float t = clamp(0.5 + (mine - d) / max(uNearShape[i].z, 1e-3), 0.0, 1.0);
      nearT[i] = t;
      float r = t / max(1.0 - t, 1e-4);
      nearTotal += r;
      vec4 n = uNear[i];
      sumScale += r * uNearShade[i].w;
      sumBevel += r * uNearShape[i].w;
      sumRefract += r * uNearLook[i].x;
      sumShadow += r * uNearShade[i].xyz;
      sumPlace += r * vec3((local.y - n.y) / n.w, (local.x - n.x) / n.z, local.y - n.y);
      sumDir += r * vec2(cos(uNearLook[i].w), sin(uNearLook[i].w));
      float a = uNearLine[i].w;
      sumLine += r * a * uNearLine[i].rgb;
      sumAlpha += r * a;
      sumWidth += r * a * uNearLook[i].z;
      sumMirror += r * uNearMirror[i].xyz;
      // The light of a press on either glass: shared like the rest while they are apart, and all of
      // it everywhere once they are joined, so it runs on through the whole body.
      // ...fading as it goes deeper into this glass from the line between them, as a reflection would.
      float join = uNearPair[i].y * exp(-max(d - mine, 0.0) / max(uHalf.y * uNearFade, 0.5));
      float apart = r * (1.0 - join);
      apartAll += apart;
      vec2 gd = (local - uNearGlow[i].xy) / max(uNearGlow[i].z, 1.0);
      float glow = uNearGlow[i].w * exp(-dot(gd, gd));
      float light = uNearLight[i].w * max(1.0 - length(local - uNearLight[i].xy) / max(uNearLight[i].z, 1e-3), 0.0);
      glowNear += apart * glow;
      lightNear += apart * light;
      glowJoined += join * glow;
      lightJoined += join * light;
    }
    side = mine - nearest;
    share = clamp(0.5 - side / (4.0 * uDevicePx), 0.0, 1.0);
    // Lengths built into the look (in design units) follow the shared design unit.
    scale = sumScale / nearTotal;
    bevel = sumBevel / nearTotal;
    refract = sumRefract / nearTotal;
    blurShift = uBlurShift + log2(max(scale, 1e-3));
    shadowAmount = sumShadow.x / nearTotal;
    shadowSoft = sumShadow.y / nearTotal;
    shadowOffset = sumShadow.z / nearTotal;
    ny = sumPlace.x / nearTotal;
    nx = sumPlace.y / nearTotal;
    ly = sumPlace.z / nearTotal;
    if (dot(sumDir, sumDir) > 1e-6) lightDir = normalize(sumDir);
    lineAlpha = sumAlpha / nearTotal;
    if (sumAlpha > 1e-4) {
      lineColor = sumLine / sumAlpha;
      lineWidth = sumWidth / sumAlpha;
    }
    mirrorShape = sumMirror / nearTotal;
    glowNear = glowNear / nearTotal + glowJoined;
    lightNear = lightNear / nearTotal + lightJoined;
    ownLight = 1.0 - apartAll / nearTotal;
  }

  // Drop shadow: tight + ambient, kept near the glass, faded before the canvas edge.
  float vFade = smoothstep(-0.1, 0.9, ny) * 0.92 + 0.08;
  // (uShadowFlush: the shadow is whole from the edge on, with no lighter band between it and the glass.)
  float outside = mix(smoothstep(-4.0 * scale, 14.0 * scale, dist), 1.0, uShadowFlush);
  float near = 1.0 - smoothstep(-6.0 * scale, shadowSoft, caster(local - vec2(0.0, shadowOffset)));
  float far = 1.0 - smoothstep(-10.0 * scale, shadowSoft * 1.5, caster(local - vec2(0.0, shadowOffset * 1.6)));
  float border = min(min(px.x, px.y), min(uSize.x - px.x, uSize.y - px.y));
  float sh = clamp((near + far) * shadowAmount * vFade * outside, 0.0, 0.85) * smoothstep(0.0, 14.0, border);
  vec4 outsideCol = vec4(0.0, 0.0, 0.0, 1.0 - dim(1.0 - sh));

  // Glow (see below): its strength here. It stays inside the glass unless a halo is asked for
  // (uGlowHalo: 1 = around the body, 2 = around the blob; and how much).
  float glowAt = 0.0;
  if (uGlow.w > 0.0) {
    vec2 gd = (local - uGlow.xy) / max(uGlow.z, 1.0);
    glowAt = uGlow.w * exp(-dot(gd, gd));
    if (uGlowHalo.x > 0.5) {
      // Past that edge it brightens the page the same way: the page's own colour at its
      // brightest, laid over just thick enough to lift the surface colour to L^(1 / (1 + halo)).
      float edgeDist = uGlowHalo.x > 1.5 ? roundRect(local - uBlob.xy, uBlob.zw, uBlobShape.x) : bodyRect(local - vec2(uBodyX, 0.0), uCorners);
      float halo = glowAt * uGlowHalo.y * exp(-max(edgeDist, 0.0) / 28.0) * smoothstep(0.0, 14.0, border);
      float pageL = max(dot(uSurface, vec3(0.2126, 0.7152, 0.0722)), 1e-4);
      float pageMax = max(max(uSurface.r, uSurface.g), uSurface.b);
      float cover = clamp((pow(pageL, 1.0 / (1.0 + halo)) / pageL - 1.0) * pageMax / max(1.0 - pageMax, 1e-3), 0.0, 1.0);
      outsideCol = vec4(uSurface / max(pageMax, 1e-3) * cover, cover + outsideCol.a * (1.0 - cover));
    }
  }

  // Outside the glass the shadow (and the halo) is the whole pixel: about half of every canvas
  // stops here, before the bevel, the bend and the light are worked out.
  float aa = max(fwidth(dist), 1e-4);
  float mask = 1.0 - smoothstep(-aa, aa, dist);
  // Past the line, the neighbour's own canvas draws the body: here only this glass's share of the
  // shadow the two cast together. Along the line the two canvases cross-fade over a few px: the
  // one beneath draws its glass a little past the line, and the one above fades in over it, so
  // what little the two pictures differ by (each blurs its own picture of the page) does not show
  // as a line. cover: how much of the glass this canvas draws here.
  float cover = 1.0;
  if (uNearCount > 0.0) {
    outsideCol *= share;
    float fade = 4.0 * uCssPx;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      float s = mine - nearD[i];
      if (uNearPair[i].x > 0.5) cover *= step(s, fade + 2.0 * uDevicePx);
      else cover *= smoothstep(fade, -fade, s);
    }
    if (cover <= 0.0 && !pre) {
      outColor = outsideCol * (1.0 - mask);
      return;
    }
  }
  if (mask <= 0.0 && !pre) {
    outColor = outsideCol;
    return;
  }

  // The lighting belongs to the body. A melted blob takes none of it (no reflection, inner
  // shading, rim light or caustic): its face stays flat, and the light fades out where it begins.
  float lit = 1.0;
  if (uBlobShape.y > 0.0) lit = 1.0 - smoothstep(-2.0, 8.0, bodyRect(local - vec2(uBodyX, 0.0), uCorners));
  // A blob with a glass of its own: its tint, frost and bend take over where the light leaves.
  float own = (1.0 - lit) * uBlobLine.z;
  float frostCover = mix(uFrost, uBlobMat.x, own);
  float frostBlur = mix(uFrostBlur, uBlobMat.y, own);
  float bendCurve = mix(uBendCurve, uBlobMat.z, own);
  float edgeBand = mix(uEdgeBand, uBlobMat.w, own);

  // Surface normal from the bevel height field.
  float e = 1.25 * scale;
  float h = height(local, bevel);
  vec2 grad = vec2(height(local + vec2(e, 0.0), bevel) - h, height(local + vec2(0.0, e), bevel) - h) / e;
  vec3 normal = normalize(vec3(-grad * 42.0 * scale, 1.0));
  float depth = clamp(1.0 - h, 0.0, 1.0);
  float edge = 1.0 - smoothstep(0.0, bevel * edgeBand, -dist);
  vec2 dir = normalize(vec2(shape(local + vec2(e, 0.0)) - dist, shape(local + vec2(0.0, e)) - dist) + 1e-6);

  vec3 glass;
  if (uTextured > 0.5 && uBezel.x > 0.0) {
    // Bezel bend (Glisse's optics, MIT). uBezel: the bevel's width, the pull at the very edge
    // (design units), the zoom, and how far apart the colours are read along the pull.
    // The way in from the rim turns smoothly round each corner: that of a shape whose corners
    // are at least as round as the bevel is wide (the field; see uFieldRadius).
    float fd = field(local);
    vec2 way = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);
    float x = clamp(-dist / uBezel.x, 0.0, 1.0);
    float pull = uBezel.y * (1.0 - sqrt((2.0 - x) * x));
    vec2 middle = uCenter + vec2(uBodyX, 0.0);
    vec2 base = middle + (local - vec2(uBodyX, 0.0)) / uBezel.z - way * pull;
    vec2 spread = way * pull * uBezel.w;
    // (Read apart by under a fifth of a device px, the colours are one reading.)
    bool split = dot(spread, spread) * uUnit * uUnit >= 0.04;
    if (frostBlur > 0.0 && dist < frostReach) {
      // Frosted: each colour gathers its own patch, where the weight of its readings lies.
      // (Deep in large glass it is read from the frost's own picture, as on every other bend.)
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) {
        vec3 here = split
          ? vec3(frosted(base + spread * 0.7778, frostBlur).r, frosted(base, frostBlur).g, frosted(base - spread * 0.7778, frostBlur).b)
          : frosted(base, frostBlur);
        frost = mix(here, frost, deep);
      }
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = frost;
    } else if (split) {
      // Seven readings along the bend: red weighted to the far end, blue to the near, green
      // between, each as soft as the readings are apart, so the colours run into each other.
      float wide = max(log2(max(length(spread) * uUnit / 3.0, 1.0)), 0.0);
      vec3 a = backdrop(toUv(base + spread), wide);
      vec3 b = backdrop(toUv(base + spread * 0.6667), wide);
      vec3 c = backdrop(toUv(base + spread * 0.3333), wide);
      vec3 d = backdrop(toUv(base), wide);
      vec3 f = backdrop(toUv(base - spread * 0.3333), wide);
      vec3 g = backdrop(toUv(base - spread * 0.6667), wide);
      vec3 k = backdrop(toUv(base - spread), wide);
      glass = vec3(
        (a.r + b.r * 0.6667 + c.r * 0.3333) * 0.5,
        (b.g * 0.3333 + c.g * 0.6667 + d.g + f.g * 0.6667 + g.g * 0.3333) / 3.0,
        (f.b * 0.3333 + g.b * 0.6667 + k.b) * 0.5);
    } else {
      glass = backdrop(toUv(base), 0.0);
    }
    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);
  } else if (uTextured > 0.5 && (uRadial.x > 0.0 || uRadial.y > 0.0)) {
    // Radial bend, then frost: the old SVG card's rim.
    float ratio = radialRatio(dist);
    float sharpLod = max(uBlurShift, 0.0);
    if (uFrostBlur > 0.0 && dist < frostReach) {
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) frost = mix(frostedRadial(local, dist, uFrostBlur * mix(1.0, uFrostEdge, pow(ratio, 1.3))), frost, deep);
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = uFrostMix < 1.0 ? mix(bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod), frost, uFrostMix) : frost;
    } else {
      glass = bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod);
    }
    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);
  } else if (uTextured > 0.5) {
    // Refraction: magnify the middle, bend inwards at the rim, split colours slightly.
    // A lens with square corners (uBand > 0) bends deeper than its corner radius. The
    // bend then follows a shape whose corners are at least that round: on the real
    // shape its direction would break along the diagonals. Mask and light keep the real shape.
    float bendEdge = edge;
    vec2 bendDir = dir;
    if (uBand > 0.0) {
      float fd = field(local);
      bendDir = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);
      bendEdge = 1.0 - smoothstep(0.0, uBand, -fd);
    }
    vec2 magnified = local / (uMag * h + 1.0);
    vec2 bend = -bendDir * refract * pow(bendEdge, bendCurve);
    float split = uDisp * 0.35 * (1.0 - own);
    float lod = max(mix(uBlurCenter, uBlurEdge, pow(bendEdge, 1.3)) + blurShift, 0.0);
    vec2 at = uCenter + magnified;
    if (frostBlur > 0.0 && dist < frostReach) {
      // Frosted (inside the glass only: outside, nothing of it shows). The frost hides the
      // colour split, so one bent point is enough; uFrostMix lets the sharp bend show through.
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) frost = mix(frosted(at + bend, frostBlur * mix(1.0, uFrostEdge, pow(bendEdge, 1.3))), frost, deep);
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = uFrostMix < 1.0 ? mix(bent(at, bend, split, lod), frost, uFrostMix) : frost;
    } else {
      glass = bent(at, bend, split, lod);
    }
    // Vibrancy: what shows through, more (or less) saturated; a blob's own glass has its own.
    float vivid = mix(uSaturation, uBlobLook.w, own);
    if (vivid != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, vivid), 0.0);
  } else {
    // Tinted glass: its own colour in the middle, thinning towards the rim.
    glass = mix(uSurface, uColor, 1.0 - edge * uEdgeClear);
  }

  // (The frost's own pass ends here: where there is no frost, its picture is empty.)
  if (pre) {
    outColor = vec4(0.0);
    return;
  }

  // Top reflection.
  float top = ((1.0 - smoothstep(-0.05, 0.75, ny)) * (1.0 - nx * 0.12) * uTopRefl * 0.6 + uTopBase) * lit;
  vec3 topDim = dim(1.0 - vec3(1.0, 1.0, 0.72) * top);
  glass *= topDim;
  vec3 seenThrough = glass;

  // Frosted resting state: a still lens is the flat highlight colour.
  glass = mix(glass, mix(uColor, uBlobLook.rgb, own), frostCover * step(0.5, uTextured));
  // Melted into a neighbour (COHESION), the glass turns into that one's tint or colour across the
  // bridge. Clear glass beside tinted turns all the way by the line, for the tinted side cannot
  // draw what lies behind: that one keeps its own look, and the clear side meets it there.
  float mirrorShare = 1.0;
  if (uNearCount > 0.0) {
    vec3 sumLook = glass;
    float sumW = 1.0;
    float sumMirrors = 1.0;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      bool clearNear = uNearLook[i].y > 0.5;
      float t = clearNear == (uTextured > 0.5) ? nearT[i] : (clearNear ? 0.0 : min(1.0, 2.0 * nearT[i]));
      float w = t / max(1.0 - t, 1e-4);
      vec3 look = clearNear ? mix(seenThrough, uNearTint[i].rgb, uNearTint[i].a) : mix(uSurface, uNearTint[i].rgb, 1.0 - edge * uEdgeClear) * topDim;
      sumLook += w * look;
      sumW += w;
      sumMirrors += w * uNearMirror[i].w;
    }
    glass = sumLook / sumW;
    // What it mirrors is shared the same way: towards tinted glass, which mirrors nothing, it fades
    // out. Each canvas mirrors its own picture of the surroundings, so the mirror fades out across
    // the bridge too, to nothing on the line: the middle of one body mirrors nothing anyway.
    mirrorShare = sumMirrors / sumW;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      mirrorShare *= 1.0 - 4.0 * nearT[i] * (1.0 - nearT[i]);
    }
  }

  // Inner shading: just inside the rim, a wide band on the left, a deep ring.
  float up = clamp(-dir.y, 0.0, 1.0);
  float right = clamp(dir.x, 0.0, 1.0);
  float left = clamp(-dir.x, 0.0, 1.0);
  float down = clamp(dir.y, 0.0, 1.0);
  float inner = uInner * lit;
  float innerBand = smoothstep(bevel * -0.19, bevel * -0.024, dist);
  glass *= dim(1.0 - innerBand * (up + left * 0.6 + right * 0.3 + down * 0.15) * inner * 2.2);
  float deepBand = smoothstep(bevel * -0.73, bevel * -0.13, dist);
  glass *= dim(1.0 - deepBand * left * inner * 2.0);
  float hx = (dist + bevel * 0.45) / (bevel * 0.26);
  float ring = exp(-hx * hx);
  glass *= dim(1.0 - ring * (right * 0.9 + up * 0.5 + left * 0.4 + down * 0.3) * inner * 1.5);

  // Rim light + fresnel; leans a little towards the cursor when there is one.
  float fresnel = pow(clamp(1.0 - normal.z, 0.0, 1.0), 6.0);
  float rimW = max(uDevicePx * 1.1, scale) * uRimWidth;
  float rimLine = 1.0 - smoothstep(0.0, rimW * 1.6, abs(dist + rimW * 1.8));
  float fall = exp(-(ly / (30.0 * scale)) * (ly / (30.0 * scale)));
  float studio = right * right * fall * 0.9 + down * down * 0.2 + left * left * 0.55;
  float lightCos = dot(dir, lightDir);
  float facing = clamp(lightCos, 0.0, 1.0);
  float away = clamp(-lightCos, 0.0, 1.0);
  float aimed = facing * facing * 0.9 + away * away * 0.55;
  float lean = uLightMix * 0.4;
  float rimDir = mix(studio, aimed, lean);
  float front = mix(right, facing, lean);
  float back = mix(left, away, lean);
  // What this point of the glass mirrors. The bevel is a curved mirror: its very edge looks far
  // out, the way the rim faces there, and the look shortens with depth, down to nothing at the
  // band's inner end (uMirror.z). So a neighbour's picture is squeezed into the rim, deepest
  // where it is nearest and thinner as the rim turns away from it: a crescent on a round glass,
  // on a pill a band that tapers round the ends. Each point gathers a soft patch of the
  // surroundings (uSoft wide) at three places along its look, so the picture has no hard edge.
  // What the glass lies on is gathered the same way on the rim's inner side, as far in as the
  // look goes out (no further than the glass's shorter half): the mirror shows what differs from
  // that, so a picture the glass lies on is not taken for a neighbour. It counts once it differs
  // from the page's surface by more than a neighbour's colour can reach in through those soft
  // patches (uUnder: from where, and where in full): on a plain page it is the surface itself.
  float into = clamp(-dist / mirrorShape.x, 0.0, 1.0);
  float look = mirrorShape.y * (1.0 - into);
  vec2 rimAt = uCenter + local - dir * dist;
  vec2 across = vec2(-dir.y, dir.x) * mirrorShape.z * 0.7;
  bool mirrors = uMirror.x + uMirror.y > 0.0 && into < 1.0;
  float inside = min(uHalf.x, uHalf.y);
  vec3 seen = vec3(0.0);
  vec3 under = mirrors ? vec3(0.0) : uSurface;
  for (int i = 0; i < 3; i++) {
    float ahead = look * (0.4 + 0.3 * float(i));
    vec2 at = rimAt + dir * ahead;
    seen += (around(at, mirrorShape.z) * 0.4 + around(at + across, mirrorShape.z) * 0.3 + around(at - across, mirrorShape.z) * 0.3) * uSeen[i];
    if (mirrors) {
      vec2 below = rimAt - dir * min(ahead, inside);
      under += (around(below, mirrorShape.z) * 0.4 + around(below + across, mirrorShape.z) * 0.3 + around(below - across, mirrorShape.z) * 0.3) * uSeen[i];
    }
  }
  vec3 lies = abs(under - uSurface);
  under = mix(uSurface, under, smoothstep(uUnder.x, uUnder.y, max(max(lies.r, lies.g), lies.b)));
  // The light is white where it lands; the far side and the bottom are lit by what bounces back
  // from the surroundings, and take their colour (white from anything dark or grey).
  float seenMax = max(max(seen.r, seen.g), seen.b);
  vec3 bounce = mix(vec3(1.0), seen / max(seenMax, 1e-3), smoothstep(0.08, 0.5, seenMax) * uBounce.y);
  vec3 rimCol = mix(vec3(1.0), bounce, down * 0.6);
  rimCol = mix(rimCol, bounce * uBounce.x, back * 0.85);
  glass += rimCol * (rimLine * rimDir * uRim + fresnel * front * uFresnel * step(0.001, uRim)) * lit;

  // Reflection: the rim mirrors what differs from what the glass lies on (the page's surface, or
  // the picture under it). A neighbour of another colour shows on the rim that faces it; a darker
  // one dims it a little. What lies under the glass itself shows through it and is mirrored
  // nowhere: the tint covers the glass to its edge.
  // (uMirror: on the line, in the band inside it, that band's depth, the dimming. uSeen.w: the gain.)
  // much: how far what is seen differs from what is under; hue: that difference at full strength.
  vec3 differs = (seen - under) * uSeen.w;
  float much = max(max(abs(differs.r), abs(differs.g)), abs(differs.b));
  vec3 hue = differs / max(much, 1e-4);
  much = min(much, 1.0);
  // On the rim it is the rim light's own line, no thicker; the band begins inside that line.
  float band = pow(1.0 - into, uFall) * uMirror.y * smoothstep(0.0, rimW * 1.8, -dist);
  float mirror = min(lit * max(rimLine * uMirror.x, band), 1.0) * much * mirrorShare;
  // What it lacks of the colour under the glass is taken out of the glass; then the glass is
  // lifted towards the neighbour's colour: dark glass mirrors it on any page.
  glass *= 1.0 - max(-hue, 0.0) * mirror * uMirror.w;
  glass += max(clamp(under + hue, 0.0, 1.0) - glass, 0.0) * mirror;

  // Glow: light let in at one point, fading smoothly with distance. It brightens whatever glass
  // is near, evenly from the middle to the rim, a melted blob included (the halo is above),
  // unless the light is kept to the body (uGlowBlob: how much of it the blob takes).
  // Melted, the light of a press on a neighbour runs on into this side of the bridge.
  float glassL = max(dot(glass, vec3(0.2126, 0.7152, 0.0722)), 1e-4);
  float glowHere = glowAt * mix(uGlowBlob, 1.0, lit);
  if (uNearCount > 0.0) glowHere = glowHere * ownLight + glowNear;
  glass *= pow(glassL, 1.0 / (1.0 + glowHere)) / glassL;

  // Pointer light (LIGHT): white laid over the glass, strongest where the press landed and falling
  // off evenly to nothing at its radius. (uLight: its centre, its radius, how white.)
  float white = uLight.w > 0.0 ? uLight.w * max(1.0 - length(local - uLight.xy) / max(uLight.z, 1e-3), 0.0) : 0.0;
  if (uNearCount > 0.0) white = white * ownLight + lightNear;
  if (white > 0.0) glass = mix(glass, vec3(1.0), min(white, 1.0));

  // Caustic: warm light gathering inside the bottom edge.
  glass += vec3(1.0, 0.92, 0.86) * smoothstep(0.72, 0.98, depth) * down * uCaustic * lit;

  // Bordered body (outline buttons): a flat line just inside the edge.
  glass = mix(glass, lineColor, smoothstep(-lineWidth - aa, -lineWidth + aa, dist) * lineAlpha);
  // An outline on the very edge, over that line: what is left of the line shows just inside it.
  if (uOutlineWidth > 0.0) glass = mix(glass, uOutline.rgb, smoothstep(-uOutlineWidth - aa, -uOutlineWidth + aa, dist) * uOutline.a);
  // The light on a bezel's rim (Glisse's, as iOS draws it): a line brightest at the very edge
  // and gone 1.22px in, slightly bowed. A light from the upper left lights the left side and the
  // top, its echo the right side and the bottom; it fades out over the corners between and is a
  // little wider on the two it faces.
  if (uBezelShine > 0.0) {
    float toLight = abs(dir.x + dir.y);
    float along = max(-dist, 0.0) / (1.22 * uCssPx * sqrt(max(1.0, toLight)));
    if (along < 1.0) glass = mix(glass, vec3(1.0), uBezelShine * pow(min(1.0, toLight), 1.5) * (1.0 - pow(along, 1.5)));
  }
  // ...and the line of a blob with its own glass, in its own shade.
  glass = mix(glass, vec3(uBlobLine.w), smoothstep(-uBlobLine.x - aa, -uBlobLine.x + aa, dist) * uBlobLine.y * own);
  vec4 col = mix(outsideCol, vec4(clamp(glass, 0.0, 1.0), 1.0), mask * cover);
  // Front layer (selected labels) sits on the frosted pill and fades as the lens clears.
  vec4 fg = texture(uFront, gl_FragCoord.xy / uSize) * mask * cover * uFrost * step(0.5, uTextured);
  outColor = fg + col * (1.0 - fg.a);
}
`;function Tr(){let t=document.createElement("canvas"),e=t.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1});if(!e)return null;let n=(a,i)=>{let g=e.createShader(a);return g?(e.shaderSource(g,i),e.compileShader(g),g):null},o=n(e.VERTEX_SHADER,Er),r=n(e.FRAGMENT_SHADER,Rr),s=e.createProgram();if(!o||!r||!s)return null;if(e.attachShader(s,o),e.attachShader(s,r),e.linkProgram(s),!e.getProgramParameter(s,e.LINK_STATUS)){for(let a of[o,r])e.getShaderParameter(a,e.COMPILE_STATUS)||console.warn("[liquid-glass] shader failed to compile",e.getShaderInfoLog(a));return null}e.useProgram(s),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW);let d=e.getAttribLocation(s,"a");e.enableVertexAttribArray(d),e.vertexAttribPointer(d,2,e.FLOAT,!1,0,0);let u=()=>{let a=document.createElement("canvas");return{canvas:a,ctx:a.getContext("2d")}},l=a=>{e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,a?e.LINEAR_MIPMAP_LINEAR:e.LINEAR)},c=a=>{let i=e.createTexture();return e.bindTexture(e.TEXTURE_2D,i),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array(4)),l(a),a&&e.generateMipmap(e.TEXTURE_2D),i},b=u(),f=(a,i,g,p)=>{let h=i.width,m=i.height;if(!a.tex||a.w!==h||a.h!==m?(a.tex&&e.deleteTexture(a.tex),a.tex=e.createTexture(),e.bindTexture(e.TEXTURE_2D,a.tex),l(g),e.texStorage2D(e.TEXTURE_2D,g?Math.floor(Math.log2(Math.max(h,m)))+1:1,e.RGBA8,h,m),a.w=h,a.h=m,p=null):e.bindTexture(e.TEXTURE_2D,a.tex),p&&b.ctx){let x=Math.min(h,Math.max(b.canvas.width,p.w)),A=Math.min(m,Math.max(b.canvas.height,p.h));(b.canvas.width!==x||b.canvas.height!==A)&&(b.canvas.width=x,b.canvas.height=A),p={x:Math.min(p.x,h-x),y:Math.min(p.y,m-A),w:x,h:A};let k=b.ctx;k.globalCompositeOperation="copy",k.imageSmoothingEnabled=!1,k.drawImage(i,p.x,p.y,p.w,p.h,0,0,p.w,p.h),e.texSubImage2D(e.TEXTURE_2D,0,p.x,m-p.y-p.h,e.RGBA,e.UNSIGNED_BYTE,b.canvas)}else p=null,e.texSubImage2D(e.TEXTURE_2D,0,0,0,e.RGBA,e.UNSIGNED_BYTE,i);return g&&e.generateMipmap(e.TEXTURE_2D),p??null},M=u(),T=u();if(!M.ctx||!T.ctx)return null;let L=12,B=new Map,N=0,F=(a,i)=>{let g=u();return g.canvas.width=a,g.canvas.height=i,g},S=(a,i,g,p)=>{let h=`${a}x${i}|${g}x${p}`,m=B.get(h);if(!m){if(B.size>=L){let x="",A=1/0;for(let[D,E]of B)E.used<A&&([x,A]=[D,E.used]);let k=B.get(x);for(let D of k?[k.back,k.front]:[])D&&(D.canvas.width=D.canvas.height=0);B.delete(x)}B.set(h,m={back:F(a,i),front:null,used:0})}return g&&!m.front&&(m.front=F(g,p)),m.used=++N,m},v={most:2},R=(a,i)=>{let g=a.refraction;if(!g||a.blob?.material||z(g.blurMix??1)<1)return 0;let p=Math.max(0,g.blur??0)*Math.min(1,Math.max(.05,a.tune?.frostEdge??1))*i;return p>0?z(Math.floor(Math.log2(p*.8)-.5),0,v.most):0},y=new Map,U=u();if(!U.ctx)return null;let X=[],W=new Map,K=.5,re=400,se=2e3,j=!1,Z=!1,te={back:c(!0),front:c(!1)};e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,te.front),e.activeTexture(e.TEXTURE0);let ee=120;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!0),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),e.uniform1i(e.getUniformLocation(s,"uBack"),0),e.uniform1i(e.getUniformLocation(s,"uFront"),1),e.uniform1i(e.getUniformLocation(s,"uAround"),2);let I={area:15e4,sigma:5,texel:2.5,most:3};e.uniform1i(e.getUniformLocation(s,"uFrostPic"),3);let ce=e.getUniformLocation(s,"uFrostPass"),ye=0,O={tex:null,fbo:null,w:0,h:0,broken:!1},We=(a,i)=>{if(O.broken)return!1;if(O.tex&&O.w>=a&&O.h>=i)return!0;let g=Math.max(O.w,a),p=Math.max(O.h,i);return O.tex&&e.deleteTexture(O.tex),O.tex=e.createTexture(),e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,O.tex),l(!1),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA8,g,p),O.fbo??(O.fbo=e.createFramebuffer()),e.bindFramebuffer(e.FRAMEBUFFER,O.fbo),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,O.tex,0),O.broken=e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE,e.bindFramebuffer(e.FRAMEBUFFER,null),O.w=g,O.h=p,!O.broken},we=new Map,Oe=a=>(we.has(a)||we.set(a,e.getUniformLocation(s,a)),we.get(a)??null),_=[],ne=[],ge=[],w=(a,i,g,p,h)=>{ne.push(a),ge.push(g===void 0?1:p===void 0?2:h===void 0?3:4),_.push(i,g??0,p??0,h??0)},le=new Map,Re=()=>{for(let a=0;a<ne.length;a++){let i=a*4,g=_[i],p=_[i+1],h=_[i+2],m=_[i+3],x=le.get(ne[a]);if(x&&x[0]===g&&x[1]===p&&x[2]===h&&x[3]===m)continue;x?[x[0],x[1],x[2],x[3]]=[g,p,h,m]:le.set(ne[a],x=[g,p,h,m]);let A=Oe(ne[a]);ge[a]===1?e.uniform1f(A,g):ge[a]===2?e.uniform2f(A,g,p):ge[a]===3?e.uniform3f(A,g,p,h):e.uniform4f(A,g,p,h,m)}},me=new WeakMap,ze=new Set,pe=window.matchMedia("(prefers-reduced-motion: reduce)"),He=!1,Je=document.createElement("canvas");Je.width=Je.height=1;let tt=Je.getContext("2d",{willReadFrequently:!0}),xt=/^(?:#[0-9a-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^()]*\)|black|white|transparent)$/i,ct=new Map,kt=a=>{if(!tt)return[1,1,1,1];let i=xt.test(a)&&!/currentcolor/i.test(a),g=i?ct.get(a):void 0;if(g)return[g[0],g[1],g[2],g[3]];let p=document.createElement("span");p.style.color=a,document.body.appendChild(p);let h=getComputedStyle(p).color;p.remove(),tt.clearRect(0,0,1,1),tt.fillStyle=h,tt.fillRect(0,0,1,1);let[m,x,A,k]=tt.getImageData(0,0,1,1).data;return i&&(ct.size>400&&ct.clear(),ct.set(a,[m/255,x/255,A/255,k/255])),[m/255,x/255,A/255,k/255]},oe={x:0,y:0,active:!1,moved:!1,mix:0},fe={x:0,y:0,over:null,id:-1},_e=new Map,Fe=!1,De=a=>a.canvas.parentElement,mt=a=>!!a.blob&&Math.abs(fe.x-(a.sx-a.bodyX+a.blob.x))<=a.blob.hx&&Math.abs(fe.y-(a.sy+a.blob.y))<=a.blob.hy,Qe=(a,i)=>{if((Math.abs(fe.x-i.sx)>i.hx||Math.abs(fe.y-i.sy)>i.hy)&&!mt(i))return!1;if(i.free)return!0;let g=De(a);return!!g&&fe.over instanceof Node&&g.contains(fe.over)&&!g.matches(':disabled, [data-disabled], [aria-disabled="true"]')},ht=a=>{let i=De(a);for(let[g,p]of _e){let h=De(g);if(g!==a&&!p.free&&g.visible&&i&&h&&h!==i&&i.contains(h)&&Qe(g,p))return!1}return!0},ot=(a,i,g)=>{let p=_e.get(a);if(!p)return!1;let h=p.press||p.key,m=Ye.on&&h?Ye.press:0;if(g){let x=p.glow.x!==m;return p.glow.x=m,p.glow.v=0,x}return tn(p.glow,m,h?{omega:2*Math.PI/Math.max(Ye.rise,.01),zeta:z(1-Ye.riseBounce,.05,1)}:{omega:2*Math.PI/Math.max(Ye.fade,.01),zeta:1},i)},nt=":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])",Be=new Map,at=(a,i=!1)=>{if(i)return{...at(a),...vr};if(a<=0)return nn;if(a>=1)return Hn;let g={...nn};for(let p of Object.keys(g))g[p]=ya(nn[p],Hn[p],a);return g},Ue=(a,i,g,p,h,m=!1,x=!1)=>{let A=De(a);if(!A)return null;let k=Be.get(a);k||Be.set(a,k={glow:{x:0,v:0},spread:{x:0,v:0},x:0,y:0,hold:0,level:0,small:0,height:0,by:-1,key:!1,choice:!1,halo:!1,brief:!1});let D=A.getBoundingClientRect();k.glow.x<.08&&(k.spread.x=k.spread.v=0),k.x=i===void 0?0:z(i-(D.left+D.width/2),-D.width/2,D.width/2),k.y=g===void 0?0:z(g-(D.top+D.height/2),-D.height/2,D.height/2),k.choice=!!p,k.halo=m,k.brief=x,k.height=(p??h??A).offsetHeight,k.small=p?0:1-Mn(2,2.4,(h??A).offsetWidth/Math.max(k.height,1));let E=at(k.small,k.brief);return k.level=Math.min(Math.max(k.glow.x,0)+(p?E.select:1),E.stack),k.hold=E.hold,Te(),k},vt=(a,i,g)=>{let p=Be.get(a);if(!p)return!1;if(g){let D=p.glow.x!==0;return p.glow.x=p.glow.v=p.spread.x=p.spread.v=p.hold=0,D}let h=p.by!==-1||p.key||p.hold>0,m=p.hold>0;p.hold=Math.max(0,p.hold-i);let x=at(p.small,p.brief),A=tn(p.glow,h?p.level:0,{omega:h?x.riseSpeed:x.fadeSpeed,zeta:1},i),k=tn(p.spread,h||p.glow.x>.004?1:0,{omega:x.spreadSpeed,zeta:1},i);return m||A||k&&p.glow.x>.004},dt=a=>{let i=Be.get(a);if(!i||i.glow.x<=.004)return;let g=at(i.small,i.brief),p=Math.max(.5,a.grow??1),h=z(i.spread.x),m=i.choice?g.selectReach+g.selectSpread*h:g.reach+g.spread*h;return{x:i.x/p,y:i.y/p,r:i.height*m,amount:Math.max(0,i.glow.x)*g.amount,blob:1,halo:i.halo?{around:"body",amount:g.halo}:void 0}},Xe=new Map,At=a=>{let i=Xe.get(a);return i||Xe.set(a,i={x:{x:0,v:0},y:{x:0,v:0},by:null,driftX:0,driftY:0,own:null,moved:"",scaled:""}),i},yt=(a,i)=>{let g=a.getBoundingClientRect();return{x:g.left+g.width/2-i.x.x,y:g.top+g.height/2-i.y.x}},Mt=(a,i)=>{i.by=null,a.held=!1},zt=(a,i,g)=>{let p=Xe.get(a);if(!p&&a.grow===void 0)return!1;let h=De(a);if(!h)return!1;let m=p??At(a);m.by&&(a.pull!==!0||!Se.on)&&Mt(a,m);let x=1,A=1,k=!1;if(g)m.x.x=m.x.v=m.y.x=m.y.v=m.driftX=m.driftY=0;else if(m.by||m.x.x!==0||m.y.x!==0||m.x.v!==0||m.y.v!==0||m.driftX!==0||m.driftY!==0){let Ne=Math.max(h.offsetWidth,1),Ge=Math.max(h.offsetHeight,1),Ae=Math.max(Ne,Ge),Le=Ae<=Se.smallUntil,it=0,St=0,ie=m.by;if(ie){let Pe=yt(h,m),_t=Le?ie.nowX-ie.x-(Pe.x-ie.cx):ie.nowX-z(ie.nowX,Pe.x-Ne/2,Pe.x+Ne/2),Ee=Le?ie.nowY-ie.y-(Pe.y-ie.cy):ie.nowY-z(ie.nowY,Pe.y-Ge/2,Pe.y+Ge/2),rt=Le?Se.smallReach+Se.smallReachPerPx*Ae:Math.min(Se.reachMax,Se.reach+Se.reachPerPx*Ae);it=va(_t,rt,Se.resistance),St=va(Ee,rt,Se.resistance),i>0&&(m.driftX+=((Pe.x-ie.lastX)/i-m.driftX)*Math.min(1,i*Se.driftIn),m.driftY+=((Pe.y-ie.lastY)/i-m.driftY)*Math.min(1,i*Se.driftIn)),ie.lastX=Pe.x,ie.lastY=Pe.y}else m.driftX=Math.abs(m.driftX)<1?0:m.driftX*Math.exp(-i*Se.driftOut),m.driftY=Math.abs(m.driftY)<1?0:m.driftY*Math.exp(-i*Se.driftOut);let st=ie?{omega:2*Math.PI/(Se.follow+Se.followPerPx*ie.size),zeta:1}:{omega:2*Math.PI/Se.release,zeta:1-Se.releaseBounce},mn=tn(m.x,it,st,i),Pt=tn(m.y,St,st,i),pn=Le?Se.smallStretchMax:Se.stretchMax,Kt=(Pe,_t,Ee)=>Math.min(pn,Se.stretch*Math.abs(Pe.x)/_t+Se.stretchPerSpeed*Math.abs(Pe.v)+Se.stretchPerDrift*Math.abs(Ee)),jt=Kt(m.x,Ne,m.driftX),Zt=Kt(m.y,Ge,m.driftY);x=(1+jt)/Math.sqrt(1+Zt),A=(1+Zt)/Math.sqrt(1+jt),k=!!ie||mn||Pt||m.driftX!==0||m.driftY!==0}let D=Math.abs(m.x.x)>.01||Math.abs(m.y.x)>.01,E=`${m.x.x.toFixed(3)}px`,Y=`${m.y.x.toFixed(3)}px`,H=D?m.own?`calc(${m.own[0]} + ${E}) calc(${m.own[1]??"0px"} + ${Y})`:`${E} ${Y}`:"",G=a.grow??1,he=Math.abs(x-1)<1e-4&&Math.abs(A-1)<1e-4,ke=he?G===1?"":G.toFixed(4):`${(G*x).toFixed(5)} ${(G*A).toFixed(5)}`;(H!==m.moved||ke!==m.scaled)&&(k=!0),H!==m.moved&&(h.style.translate=m.moved=H),ke!==m.scaled&&(h.style.scale=m.scaled=ke);let xe=a.pulled??(a.pulled={x:0,y:0,sx:1,sy:1});return xe.x=D?m.x.x:0,xe.y=D?m.y.x:0,xe.sx=he?1:x,xe.sy=he?1:A,k},C=a=>{let i=oe.x-a.screenX,g=oe.y-a.screenY,p=Math.hypot(i,g),h=a.cursorLight?oe.mix:0;return{aim:h>0&&p>.5?Math.round(Math.atan2(g,i)*(360/Math.PI))*Math.PI/360:-Math.PI/2,mix:h}},$=(a,i)=>{let g=Ye.on&&i.pointerLight!==!1?z(a.glow.x):0;if(g<=0)return null;let p=.2126*i.surface[0]+.7152*i.surface[1]+.0722*i.surface[2],h=a.onBlob&&a.blob?Math.max(a.blob.hx,a.blob.hy):Math.max(i.hx,i.hy),m=z(Ye.size*2*h,Ye.sizeMin,Math.max(Ye.sizeMin,Ye.sizeMax));return[a.x,a.y,m,g*z(ya(Ye.strengthDark,Ye.strength,Mn(.25,.6,p)))]},V=4,ae=Array.from({length:V},(a,i)=>["uNear","uNearShape","uNearTint","uNearLine","uNearLook","uNearShade","uNearMirror","uNearGlow","uNearLight"].map(g=>`${g}[${i}]`)),be=Array.from({length:V},(a,i)=>`uNearPair[${i}]`),de=ae[0].length*4+2,Q=a=>a.refraction?a.strength*Math.max(0,a.tune?.mirror??1)*z((1-a.refraction.frost)/.4):0,q=a=>{let i=a.reflection?z(a.reflection.height*ue.reach,ue.reachMin,Math.max(ue.reachMin,ue.reachMax)):0;return{deep:Math.max(.01,ue.depth)*Math.max(1,Math.min(a.hx,a.hy,i||1/0)),reach:Q(a)>0&&a.reflection?i:0,soft:Math.max(0,ue.soft)*i}},J=new Map,Me=new Set,je=!1,Ct=(a,i)=>{let g=De(a);if(!g||!i||i.width<2||i.height<2)return null;let p=i.scale&&i.scale>0?i.scale:1,h=Math.max(0,Math.min(i.radius,i.hx-.5,i.hy-.5)),m=i.refraction?(i.band??0)*i.unit:0;return{v:a,m:i,host:g,g:p,sx:i.screenX,sy:i.screenY,x:i.screenX+i.bodyX*p,y:i.screenY,hx:Math.max(i.hx,.5*i.unit)*p,hy:Math.max(i.hy,.5*i.unit)*p,r:h*p,fr:Math.min(Math.max(h,m),Math.max(0,Math.min(i.hx,i.hy)-.5))*p,rest:Sr*i.unit*p,du:i.unit*p}},Lt=(a,i,g,p,h)=>{let m=1/a.du,x=i.m,A=x.refraction,k=x.border?Math.max(0,x.borderWidth??1):0,D=x.border??x.color;h.push((i.x-a.sx)*m,(i.y-a.sy)*m,i.hx*m,i.hy*m),h.push(i.r*m,i.fr*m,Math.max(g*m,.001),Math.max(x.bevel,2)*i.du*m),h.push(x.color[0],x.color[1],x.color[2],A?z(A.frost):0),h.push(D[0],D[1],D[2],k>0?z(x.borderAlpha??1):0),h.push((A?.refract??0)*i.du*m,A?1:0,k*i.g*m,C(x).aim),h.push(x.shadow*x.strength,x.shadowSoftness*i.du*m,x.shadowOffset*i.du*m,i.du*m);let E=q(x),Y=Q(a.m);h.push(E.deep*i.g*m,E.reach*i.g*m,E.soft*i.g*m,Y>0?Q(x)/Y:0);let H=x.glow??dt(i.v);H?h.push((i.sx+H.x*i.g-a.sx)*m,(i.sy+H.y*i.g-a.sy)*m,H.r*i.g*m,Math.max(0,H.amount)):h.push(0,0,1,0);let G=_e.get(i.v),he=G?$(G,x):null;he?h.push((i.sx+he[0]*i.g-a.sx)*m,(i.sy+he[1]*i.g-a.sy)*m,he[2]*i.g*m,he[3]):h.push(0,0,1,0),h.push(a.host.compareDocumentPosition(i.host)&Node.DOCUMENT_POSITION_FOLLOWING?1:0,p)},on=a=>{let i=[],g=new Set;for(let x of ze){if(x.button!==!0||!x.visible)continue;g.add(x);let A=a.get(x);A===void 0&&a.set(x,A=x.lens(!1));let k=Ct(x,A);k&&i.push(k)}Me=g;let p=new Set,h=new Set,m=new Set;for(let x of i){let A=[];for(let H of i){if(H===x||x.host.contains(H.host)||H.host.contains(x.host))continue;let G=yr(Math.min(x.rest,H.rest));if(G<=0)continue;let he=Math.max(Math.abs(H.x-x.x)-x.hx-H.hx,Math.abs(H.y-x.y)-x.hy-H.hy),ke=G*(1-Mn(.5,1,he/G));ke>.05&&A.push({b:H,gap:he,k:ke,join:(1-Mn(G/4,G/2,he))*z(ft.light)})}A.sort((H,G)=>H.gap-G.gap);let k=[],D=[];for(let{b:H,k:G,join:he}of A.slice(0,V))Lt(x,H,G,he,k),D.push(H.host);let E=J.get(x.v);((E?.length??0)!==k.length||k.some((H,G)=>H!==E[G]))&&p.add(x.v),k.length?(J.set(x.v,k),m.add(x.v)):J.delete(x.v);let Y=x.v.near??[];(Y.length!==D.length||D.some(H=>!Y.includes(H)))&&(x.v.near=D.length?D:void 0,h.add(x.v))}for(let x of[...J.keys()])m.has(x)||(J.delete(x),p.add(x));return{changed:p,regrouped:h}},$t={grain:32,most:.85},sn=(a,i,g,p,h,m)=>{let x=i.refraction;if(!x?.part||m||(x.blur??0)>0||(x.radial??0)>0||x.bezel&&x.bezel.depth>0||x.magnify<=-1||i.blob||i.droplet&&i.droplet.r>0||i.droplets?.length||a.button===!0&&ft.on&&J.get(a)?.length)return null;let A=i.unit,k=x.magnify>=0?1:1/(1+x.magnify),D=Math.max(i.hx,A/2)+2,E=Math.max(i.hy,A/2)+2,Y=Math.abs(x.refract)*(1+.35*Math.abs(x.dispersion))*A,H=Math.max(x.blurCenter,x.blurEdge)+Math.log2(Math.max(A*g/2.27,.001)),G=2**(Math.ceil(Math.max(H,0))+2)+4,he=(Ae,Le,it)=>{let St=Math.max(0,Math.floor(z(Ae*g,0,it)-G)),ie=Math.min(it,Math.ceil(z(Le*g,0,it)+G)),st=Math.min(it,Math.ceil((ie-St)/$t.grain)*$t.grain);return[Math.max(0,Math.min(St,it-st)),st]},[ke,xe]=he(i.cx+Math.min(0,k*(i.bodyX-D))-Y,i.cx+Math.max(0,k*(i.bodyX+D))+Y,p),[Ne,Ge]=he(i.cy-k*E-Y,i.cy+k*E+Y,h);return xe*Ge<$t.most*p*h?{x:ke,y:Ne,w:xe,h:Ge}:null},ln=(a,i)=>!a||!!i&&a.x<=i.x&&a.y<=i.y&&a.x+a.w>=i.x+i.w&&a.y+a.h>=i.y+i.h,Vt={pad:3,most:.85},Ja=(a,i,g,p,h,m)=>{if(h||m||a.blob||a.droplet&&a.droplet.r>0||a.droplets?.length)return null;let x=a.unit,A=Math.max(a.hx/x,.5),k=Math.max(a.hy/x,.5),D=A,E=k,Y=k;if(a.shadow*a.strength>0){let Ae=a.shadowSoftness,Le=a.shadowOffset;if(!(Ae>0)||!Number.isFinite(Le))return null;D=A+1.5*Ae,E=k+Math.max(0,Ae-Le,1.5*Ae-1.6*Le),Y=k+Math.max(0,Ae+Le,1.5*Ae+1.6*Le)}let H=x*i,G=(a.cx+a.bodyX)/x,he=a.cy/x,ke=Math.max(0,Math.floor((G-D)*H)-Vt.pad),xe=Math.min(g,Math.ceil((G+D)*H)+Vt.pad),Ne=Math.max(0,Math.floor((he-E)*H)-Vt.pad),Ge=Math.min(p,Math.ceil((he+Y)*H)+Vt.pad);return xe>ke&&Ge>Ne&&(xe-ke)*(Ge-Ne)<Vt.most*g*p?{x:ke,y:Ne,w:xe-ke,h:Ge-Ne}:null},Bn=(a,i,g,p)=>{let h=p!==void 0?p:a.lens(i),m=me.get(a);if(m||me.set(a,m={sent:[],box:""}),!h||h.width<2||h.height<2){a.ctx.clearRect(0,0,a.canvas.width,a.canvas.height),m.sent.length=0;return}let x=`${h.left}|${h.top}|${h.width}|${h.height}`;if(x!==m.box){m.box=x;let P=a.canvas.style;P.left=`${h.left}px`,P.top=`${h.top}px`,P.width=`${h.width}px`,P.height=`${h.height}px`}let A=Math.min(window.devicePixelRatio||1,2),k=Math.max(2,Math.round(h.width*A)),D=Math.max(2,Math.round(h.height*A));(a.canvas.width!==k||a.canvas.height!==D)&&(a.canvas.width=k,a.canvas.height=D,m.sent.length=0);let E=h.unit,Y=h.refraction,H=!0,G,he,ke=!!Y&&Y.paint.length>1,xe=R(h,A),Ne=Y?.part?sn(a,h,A,k,D,xe):null;if(Y){G=y.get(a),G||y.set(a,G={back:{tex:null,w:0,h:0},front:{tex:null,w:0,h:0},w:0,h:0,skip:0,at:0,held:null});let P=performance.now(),qe=G.w===k&&G.h===D&&G.skip===xe,$e=ln(G.held,Ne);if(H=!g&&qe&&$e&&P-G.at<ee,!H){let et=xe?Math.max(2,Math.ceil(k/2**xe)):k,bt=xe?Math.max(2,Math.ceil(D/2**xe)):D,Ve=S(et,bt,ke?k:0,ke?D:0);Ve.back.ctx.setTransform(1,0,0,1,0,0),Ve.back.ctx.clearRect(0,0,et,bt),xe?Ve.back.ctx.setTransform(et/h.width,0,0,bt/h.height,0,0):Ve.back.ctx.setTransform(A,0,0,A,0,0),ke&&Ve.front&&(Ve.front.ctx.setTransform(1,0,0,1,0,0),Ve.front.ctx.clearRect(0,0,k,D),Ve.front.ctx.setTransform(A,0,0,A,0,0)),H=Y.paint(Ve.back.ctx,(Ve.front??T).ctx)===!1&&qe&&$e,H||(he=Ve,G.w=k,G.h=D,G.skip=xe,G.at=P)}}_.length=ne.length=ge.length=0;let Ge=Y?z((1-Y.frost)/.4):0,Ae=h.strength*Math.max(0,h.tune?.mirror??1)*Ge,Le=Ae>.001?h.reflection:void 0;if(i&&h.reflection&&!Le){let P=W.get(a);P&&(P.due=!0)}let it;if(Le){let P=W.get(a);P||W.set(a,P={pic:{tex:null,w:0,h:0},w:0,h:0,at:0,left:0,top:0,reach:0,due:!0,timer:0,busy:!1});let qe=P,$e=z(Le.height*ue.reach,ue.reachMin,Math.max(ue.reachMin,ue.reachMax)),et=Math.max(2,Math.ceil((h.width+2*$e)*K)),bt=Math.max(2,Math.ceil((h.height+2*$e)*K)),Ve=performance.now();if((i||Le.live&&g||P.w!==et||P.h!==bt||P.reach!==$e)&&(P.due=!0),P.due&&P.w&&j&&!Le.live&&Ve-P.at<se)P.busy=!0;else if(P.due&&P.w&&Ve-P.at<re)P.timer||(P.timer=window.setTimeout(()=>{qe.timer=0,W.get(a)===qe&&(a.repaint=!0,Te())},re-(Ve-P.at)));else if(P.due){P.due=!1,(U.canvas.width!==et||U.canvas.height!==bt)&&(U.canvas.width=et,U.canvas.height=bt);let bn=U.ctx;bn.setTransform(1,0,0,1,0,0),bn.clearRect(0,0,et,bt),bn.setTransform(K,0,0,K,$e*K,$e*K),Le.paint(bn,$e),it=P,P.w=et,P.h=bt,P.at=Ve,P.left=h.left,P.top=h.top,P.reach=$e,X.push(P),H=!1}w("uAroundBox",(P.left-h.left-P.reach)/E,(P.top-h.top-P.reach)/E,P.w/K/E,P.h/K/E),w("uAroundScale",K*E),w("uReach",$e/E)}else w("uAroundBox",0,0,1,1),w("uAroundScale",1),w("uReach",0);w("uTextured",Y?1:0),w("uRefract",Y?.refract??0),w("uMag",Y?.magnify??0),w("uDisp",Y?.dispersion??0),w("uBlurCenter",Y?.blurCenter??0),w("uBlurEdge",Y?.blurEdge??0),w("uBlurShift",Math.log2(Math.max(E*A/2.27,.001))),w("uFrost",Y?.frost??0),w("uBackSkip",xe),w("uFrostBlur",Math.max(0,Y?.blur??0)/E),w("uFrostMix",z(Y?.blurMix??1));let St=Math.max(0,Y?.radial??0);w("uRadial",St*window.innerWidth/E,St*window.innerHeight/E);let ie=Y?.bezel&&Y.bezel.depth>0?Y.bezel:void 0;w("uBezel",ie?ie.depth/E:0,ie?ie.bend/E:0,ie?z(ie.zoom??1,.25,8):1,ie?Math.max(0,ie.split??0):0),w("uBezelShine",ie?z(ie.shine??0):0),w("uCssPx",1/E),w("uSize",k,D),w("uUnit",E*A),w("uDevicePx",1/(E*A)),w("uCenter",h.cx/E,h.cy/E),w("uHalf",Math.max(h.hx/E,.5),Math.max(h.hy/E,.5));let st=Math.max(0,Math.min(h.radius,h.hx-.5,h.hy-.5)/E);w("uRadius",st);let mn=Y?ie?ie.depth/E:h.band??0:0;w("uBand",mn);let Pt=P=>Math.min(Math.max(P,mn),Math.max(0,(Math.min(h.hx,h.hy)-.5)/E));w("uFieldRadius",Pt(st));let[pn,Kt,jt,Zt]=h.corners?h.corners.map(P=>Math.max(0,Math.min(P,h.hx-.5,h.hy-.5)/E)):[st,st,st,st];w("uCorners",pn,Kt,jt,Zt),w("uFieldCorners",Pt(pn),Pt(Kt),Pt(jt),Pt(Zt)),w("uBodyX",h.bodyX/E),w("uDrop",(h.droplet?.x??0)/E,(h.droplet?.r??0)/E,(h.droplet?.k??0)/E);let Pe=h.droplets,_t=Pe?Math.min(Ma.length,Pe.length):0;w("uDropCount",_t);for(let P=0;P<_t;P++)w(Ma[P],Pe[P].x/E,Pe[P].y/E,Pe[P].r/E,Pe[P].k/E);let Ee=h.blob;w("uBlob",(Ee?.x??0)/E,(Ee?.y??0)/E,(Ee?.hx??0)/E,(Ee?.hy??0)/E),w("uBlobShape",(Ee?.r??0)/E,(Ee?.k??0)/E),w("uBlobNeck",(Ee?.neck?.x??0)/E,(Ee?.neck?.w??0)/E),w("uBlobFade",Ee?.fade?.amount??0,Ee?.fade?.reach??.5);let rt=Ee?.material;w("uBlobMat",z(rt?.frost??0),Math.max(0,rt?.blur??0)/E,Math.max(.05,rt?.bendCurve??1.6),.35*Math.max(.05,rt?.bendDepth??1)),w("uBlobLine",Math.max(0,rt?.borderWidth??0)/E,z(rt?.borderAlpha??0),rt?1:0,z(rt?.borderShade??1));let Gn=rt?.color??h.color;w("uBlobLook",Gn[0],Gn[1],Gn[2],Math.max(0,rt?.saturation??h.tune?.saturation??1)),w("uBevel",Math.max(h.bevel,2));let lt=h.tune??{};w("uRim",.55*h.strength*(lt.rim??1)),w("uCaustic",.08*h.strength*(lt.caustic??1)),w("uInner",.1*h.strength*(lt.inner??1)),w("uTopRefl",.3*h.strength*(lt.reflection??1)),w("uTopBase",.02*h.strength*(lt.reflection??1)),w("uRimWidth",Math.max(.05,lt.rimWidth??1)),w("uFresnel",.02*(lt.fresnel??1));let oa=h.reflection?z(h.reflection.height*ue.reach,ue.reachMin,Math.max(ue.reachMin,ue.reachMax)):0,er=Math.max(.01,ue.depth)*Math.max(1,Math.min(h.hx,h.hy,oa||1/0))/E;w("uMirror",z(ue.line)*Ae,ue.band*Ae,er,z(ue.dim)),w("uSoft",Math.max(0,ue.soft)*oa/E);let zn=Math.max(ue.near+ue.mid+ue.far,.001);w("uSeen",ue.near/zn,ue.mid/zn,ue.far/zn,Math.max(0,ue.gain)),w("uBounce",Math.max(0,ue.bounce),z(ue.tint)*Ge),w("uFall",Math.max(.05,ue.fall)),w("uUnder",Math.max(0,ue.under),Math.max(ue.under+.001,ue.underFull)),w("uBendCurve",Math.max(.05,lt.bendCurve??1.6)),w("uEdgeBand",.35*Math.max(.05,lt.bendDepth??1)),w("uSaturation",Math.max(0,lt.saturation??1)),w("uFrostEdge",Math.max(.05,lt.frostEdge??1)),w("uShadow",h.shadow*h.strength),w("uShadowSoft",h.shadowSoftness),w("uShadowOffset",h.shadowOffset),w("uShadowFlush",h.shadowFlush?1:0),w("uSurface",...h.surface),w("uColor",...h.color),w("uEdgeClear",h.edgeClear),w("uBorder",...h.border??h.color);let _n=h.outline&&h.outline.alpha>0?Math.max(0,h.outline.width):0;w("uBorderWidth",h.border?(Math.max(0,h.borderWidth??1)+_n)/E:0),w("uOutline",...h.outline?.color??h.color,_n?z(h.outline.alpha):0),w("uOutlineWidth",_n/E),w("uBorderAlpha",z(h.borderAlpha??1));let{aim:ia,mix:tr}=C(h);w("uLightDir",Math.cos(ia),Math.sin(ia)),w("uLightMix",tr);let pt=h.glow??dt(a);w("uGlow",(pt?.x??0)/E,(pt?.y??0)/E,(pt?.r??0)/E,Math.max(0,pt?.amount??0)),w("uGlowHalo",pt?.halo?pt.halo.around==="blob"&&Ee?2:1:0,z(pt?.halo?.amount??0)),w("uGlowBlob",z(pt?.blob??1));let ve=_e.get(a),Ft=h.lightOf&&h.lightOf!==a?_e.get(h.lightOf):void 0;if(Ft)ve={...Ft,x:Ft.x+Ft.sx-Ft.bodyX-h.screenX,y:Ft.y+Ft.sy-h.screenY};else if(Ye.on&&h.pointerLight!==!1){if(!ve){let qe=De(a);ve={glow:{x:0,v:0},x:0,y:0,press:!1,key:!1,free:!!qe&&getComputedStyle(qe).pointerEvents==="none",sx:0,sy:0,hx:0,hy:0,bodyX:0,blob:null,onBlob:!1},_e.set(a,ve)}ve.sx=h.screenX+h.bodyX,ve.sy=h.screenY,ve.hx=h.hx,ve.hy=h.hy,ve.bodyX=h.bodyX,ve.blob=Ee?{x:Ee.x,y:Ee.y,hx:Ee.hx,hy:Ee.hy}:null;let P=ve.press||fe.id!==-1&&Qe(a,ve)&&ht(a);P!==ve.press&&(Fe=!0,P&&(ve.x=fe.x-h.screenX,ve.y=fe.y-h.screenY,ve.onBlob=mt(ve)&&(Math.abs(fe.x-ve.sx)>ve.hx||Math.abs(fe.y-ve.sy)>ve.hy))),ve.press=P}let Jt=ve?$(ve,h):null;Jt?w("uLight",Jt[0]/E,Jt[1]/E,Jt[2]/E,Jt[3]):w("uLight",0,0,1,0);let Et=a.button===!0&&ft.on?J.get(a):void 0,gn=Et?Math.min(V,Et.length/de):0;w("uNearCount",gn),gn&&w("uNearFade",Math.max(.01,ft.lightFade));for(let P=0;P<gn;P++){let qe=ae[P];for(let $e=0;$e<qe.length;$e++){let et=P*de+$e*4;w(qe[$e],Et[et],Et[et+1],Et[et+2],Et[et+3])}w(be[P],Et[P*de+de-2],Et[P*de+de-1])}if(H&&m.sent.length===_.length&&_.every((P,qe)=>P===m.sent[qe]))return;m.sent=_.slice(),(t.width<k||t.height<D)&&(t.width=Math.max(t.width,k),t.height=Math.max(t.height,D)),e.viewport(0,0,k,D),e.activeTexture(e.TEXTURE0),G&&he?G.held=f(G.back,he.back.canvas,!0,Ne):e.bindTexture(e.TEXTURE_2D,G?.back.tex??te.back),e.activeTexture(e.TEXTURE1),G&&he?.front&&ke?f(G.front,he.front.canvas,!1):e.bindTexture(e.TEXTURE_2D,ke&&G?.front.tex||te.front),e.activeTexture(e.TEXTURE2),it?f(it.pic,U.canvas,!0):e.bindTexture(e.TEXTURE_2D,Le&&W.get(a)?.pic.tex||te.back),Re();let sa=Y&&!Ee?.material?Math.max(0,Y.blur??0)*Math.min(1,Math.max(.05,lt.frostEdge??1))*A:0,gt=sa>=I.sigma&&4*h.hx*h.hy*A*A>=I.area?Math.min(I.most,Math.floor(sa/I.texel)):0,la=gt>=2?Math.ceil(k/gt)+1:0,ua=gt>=2?Math.ceil(D/gt)+1:0;if(gt>=2&&We(la,ua)){let P=1/(gt*O.w),qe=1/(gt*O.h);e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,te.front),e.bindFramebuffer(e.FRAMEBUFFER,O.fbo),e.invalidateFramebuffer(e.FRAMEBUFFER,[e.COLOR_ATTACHMENT0]),e.viewport(0,0,la,ua),e.uniform4f(ce,1,gt,P,qe),e.drawArrays(e.TRIANGLES,0,3),e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,k,D),e.bindTexture(e.TEXTURE_2D,O.tex),e.uniform4f(ce,2,gt,P,qe),ye=2}else ye&&(e.uniform4f(ce,0,1,0,0),ye=0);let Ze=Ja(h,A,k,D,gn,!!pt?.halo);Ze&&(e.enable(e.SCISSOR_TEST),e.scissor(Ze.x,D-Ze.y-Ze.h,Ze.w,Ze.h)),e.drawArrays(e.TRIANGLES,0,3),a.ctx.clearRect(0,0,k,D),Ze?(e.disable(e.SCISSOR_TEST),a.ctx.drawImage(t,Ze.x,t.height-D+Ze.y,Ze.w,Ze.h,Ze.x,Ze.y,Ze.w,Ze.h)):a.ctx.drawImage(t,0,t.height-D,k,D,0,0,k,D),a.drawn?.()},Yt=new Set,Zn=a=>{let i=!1;for(let g of[...Yt])g(a)?i=!0:Yt.delete(g);return i},un=!1,cn=0,Jn=a=>{let i=cn?Math.min((a-cn)/1e3,.03333333333333333):.016666666666666666;cn=a,un=Zn(i),un?requestAnimationFrame(Jn):cn=0},Qn=()=>{un||!Yt.size||(un=!0,requestAnimationFrame(Jn))},hn=0,dn=0,Qa=a=>{if(hn=0,He)return;let i=dn?Math.min((a-dn)/1e3,1/30):1/60;dn=a;let g=pe.matches,p=oe.active&&!g?1:0,h=oe.mix;oe.mix+=(p-oe.mix)*Math.min(1,i*6),Math.abs(oe.mix-p)<.002&&(oe.mix=p);let m=oe.moved||oe.mix!==h;oe.moved=!1;let x=oe.mix!==p;j=Z||x,Zn(i)&&(x=j=!0);let A=ft.on;if(!A&&J.size){for(let E of J.keys())E.near=void 0,E.dirty=!0;J.clear()}let k=[],D=je;je=!1;for(let E of ze){let Y=E.step(i,g),H=zt(E,i,g),G=Y||H,he=ot(E,i,g),ke=vt(E,i,g),xe=he||ke;(G||xe)&&(x=j=!0);let Ne=A&&E.button===!0;if(Ne&&E.visible!==Me.has(E)&&(D=!0),!E.visible)continue;let Ge=E.repaint===!0;if(G||xe||E.dirty||Ge||m){let Ae=E.dirty;E.dirty=!1,E.repaint=!1,Ne?k.push({v:E,refresh:Ae,repaint:G||Ae||Ge}):Bn(E,Ae,G||Ae||Ge)}}if(A&&(k.length||D)){let E=new Map;for(let G of k)E.set(G.v,G.v.lens(G.refresh));let{changed:Y,regrouped:H}=on(E);for(let G of k)Bn(G.v,G.refresh,G.repaint||H.has(G.v),E.get(G.v));for(let G of Y)G.visible&&!k.some(he=>he.v===G)&&Bn(G,!1,H.has(G),E.get(G))}if(Fe&&(x=!0),Fe=!1,x)for(let E of X)E.busy=!0;if(X.length=0,Z=x,x)Te();else{hn||(dn=0);let E=!1;for(let[Y,H]of W)H.busy&&(H.busy=!1,H.due=!0,H.at=0,Y.repaint=!0,E=!0);E&&Te()}},Te=()=>{!hn&&!He&&(hn=requestAnimationFrame(Qa))},fn=()=>{for(let a of ze)a.dirty=!0;Te()};window.addEventListener("pointermove",a=>{a.pointerType==="mouse"&&(oe.x=a.clientX,oe.y=a.clientY,oe.active=!0,oe.moved=!0,Te())},{passive:!0}),document.documentElement.addEventListener("pointerleave",()=>{oe.active=!1,oe.moved=!0,Te()}),window.addEventListener("pointerdown",a=>{if(!Se.on||a.button!==0||pe.matches||!(a.target instanceof Node)||On.has(a))return;let i=null,g=null;for(let m of ze){let x=De(m);if(!(m.pull!==!0||!x||!x.contains(a.target)||x.matches(':disabled, [data-disabled], [aria-disabled="true"]'))){if(Xe.get(m)?.by)return;(!g||g.contains(x))&&(i=m,g=x)}}if(!i||!g)return;let p=At(i);if(!p.moved){let m=getComputedStyle(g).translate;p.own=!m||m==="none"?null:m.split(" ")}let h=yt(g,p);p.by={id:a.pointerId,x:a.clientX,y:a.clientY,nowX:a.clientX,nowY:a.clientY,cx:h.x,cy:h.y,lastX:h.x,lastY:h.y,size:Math.max(g.offsetWidth,g.offsetHeight)},p.driftX=p.driftY=0,i.held=!0,Te()},{passive:!0,capture:!0}),window.addEventListener("pointermove",a=>{for(let i of Xe.values())i.by?.id===a.pointerId&&(i.by.nowX=a.clientX,i.by.nowY=a.clientY,Te())},{passive:!0,capture:!0});let ea=a=>{for(let[i,g]of Xe)g.by?.id===a.pointerId&&(Mt(i,g),Te())};window.addEventListener("pointerup",ea,{passive:!0,capture:!0}),window.addEventListener("pointercancel",ea,{passive:!0,capture:!0});let Dn=()=>{oe.moved=!0,Te()};window.addEventListener("pointermove",a=>{!Ye.on||a.pointerId!==fe.id||(fe.x=a.clientX,fe.y=a.clientY,fe.over=a.target,Dn())},{passive:!0,capture:!0}),window.addEventListener("pointerdown",a=>{!Ye.on||a.button!==0||On.has(a)||(fe.x=a.clientX,fe.y=a.clientY,fe.over=a.target,fe.id=a.pointerId,Dn())},{passive:!0,capture:!0});let ta=a=>{if(a.pointerId===fe.id){fe.id=-1;for(let i of _e.values())i.press=!1;Dn()}};window.addEventListener("pointerup",ta,{passive:!0,capture:!0}),window.addEventListener("pointercancel",ta,{passive:!0,capture:!0}),window.addEventListener("pointerdown",a=>{if(a.button!==0||On.has(a)||!(a.target instanceof Node))return;let i=a.target instanceof Element?a.target.closest(nt):null,g=i&&!i.matches('[data-disabled], [aria-disabled="true"]')?i:null,p=null,h=null;for(let x of ze){let A=De(x);!A||A.matches(':disabled, [data-disabled], [aria-disabled="true"]')||(x.button===!0?!(x.pressArea??A).contains(a.target):!g||x.choices===!1||!x.visible||!A.contains(g))||(!h||h.contains(A))&&(p=x,h=A)}let m=p&&Ue(p,a.clientX,a.clientY,p.button===!0?void 0:g??void 0);m&&(m.by=a.pointerId)},{passive:!0,capture:!0});let na=a=>{for(let i of Be.values())i.by===a.pointerId&&(i.by=-1,Te())};window.addEventListener("pointerup",na,{passive:!0,capture:!0}),window.addEventListener("pointercancel",na,{passive:!0,capture:!0});let aa=a=>{if(a.key!==" "&&a.key!=="Enter")return;let i=a.type==="keydown";if(i&&a.repeat)return;if(!i){for(let A of Be.values())A.key=!1;return Te()}let g=document.activeElement;if(!g)return;let p=g.closest(nt),h=p&&!p.matches('[data-disabled], [aria-disabled="true"]')?p:null,m=null,x=null;for(let A of ze){let k=De(A);if(!(!k||k.matches(':disabled, [data-disabled], [aria-disabled="true"]')))if(A.button===!0){if(!g.contains(A.canvas))continue;let D=Ue(A);D&&(D.key=!0)}else h&&A.choices!==!1&&A.visible&&k.contains(h)&&(!x||x.contains(k))&&(m=A,x=k)}if(m&&h){let A=h.getBoundingClientRect(),k=Ue(m,A.left+A.width/2,A.top+A.height/2,h);k&&(k.key=!0)}Te()};window.addEventListener("keydown",aa,!0),window.addEventListener("keyup",aa,!0),window.addEventListener("focusout",()=>{for(let a of Be.values())a.key=!1;Te()},!0);let ra=a=>{if(a.key!==" "&&a.key!=="Enter")return;let i=a.type==="keydown";if(i&&(!Ye.on||a.repeat))return;let g=document.activeElement;for(let[p,h]of _e){let m=i&&!h.free&&!!g&&g.contains(p.canvas);m&&!h.key&&!h.press&&(h.x=h.bodyX,h.y=0),h.key=m}Te()};return window.addEventListener("keydown",ra,!0),window.addEventListener("keyup",ra,!0),window.addEventListener("focusout",()=>{for(let a of _e.values())a.key=!1;Te()},!0),new MutationObserver(fn).observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-theme","style"]}),new MutationObserver(fn).observe(document.body,{attributes:!0,attributeFilter:["data-theme"],subtree:!0}),window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",fn),window.addEventListener("resize",fn,{passive:!0}),t.addEventListener("webglcontextlost",()=>{He=!0;for(let a of ze)a.lost(),a.ctx.clearRect(0,0,a.canvas.width,a.canvas.height);for(let[a,i]of Xe){let g=De(a);a.held=!1,g&&i.moved&&(g.style.translate=""),g&&i.scaled&&(g.style.scale="")}Xe.clear(),Qn(),Sn=void 0}),{add:a=>{ze.add(a),je=!0,Te()},remove:a=>{ze.delete(a),_e.delete(a),Be.delete(a),a.button===!0&&(je=!0,Te()),J.delete(a),Me.delete(a),a.near=void 0;let i=Xe.get(a);if(i){Xe.delete(a),a.held=!1;let h=De(a);h&&i.moved&&(h.style.translate=""),h&&i.scaled&&(h.style.scale="")}let g=W.get(a);g&&(W.delete(a),clearTimeout(g.timer),e.deleteTexture(g.pic.tex));let p=y.get(a);p&&(y.delete(a),e.deleteTexture(p.back.tex),e.deleteTexture(p.front.tex))},wake:Te,light:(a,i)=>{a.button===!0||i?.press?Ue(a,void 0,void 0,void 0,i?.on,i?.press===!0&&a.button!==!0,i?.brief):Ue(a,void 0,void 0,i?.on??De(a)??void 0,void 0,!1,i?.brief)},lit:a=>(Be.get(a)?.glow.x??0)>.004||(_e.get(a)?.glow.x??0)>.004,drive:a=>(Yt.add(a),He?Qn():Te(),()=>void Yt.delete(a)),resolveColor:kt}}var Sn;function It(){return typeof window>"u"?null:(Sn===void 0&&(Sn=Tr()),Sn)}var Ie={span:420,reach:1.15,in:360,release:220,run:1100,ramp:140,ringIn:120,peek:.08,tight:28,pull:.16,falloff:.45,haze:16,crest:22,trough:8,wake:14,split:2},kr=120,Ar=`#version 300 es
in vec2 aPos;
out vec2 vUV;
void main() {
  vUV = aPos * 0.5 + 0.5;
  vUV.y = 1.0 - vUV.y;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,Cr=`#version 300 es
precision highp float;
in vec2 vUV;
out vec4 outColor;
uniform sampler2D uPage;
uniform vec2  uRes;     // the field, CSS px
uniform float uDpr;
uniform vec2  uO;       // the point, CSS px from the field's top left
uniform float uSpan;    // the length the lean is measured by, CSS px
uniform float uReach;   // where the field ends, CSS px from the point
uniform float uScale;   // 0..1, how hard the page moves, by the span
uniform float uGather;  // 0..1, pull towards the point (a lean its caller drives: up to 2)
uniform float uHaze;    // 0..1, how much the gather softens
uniform float uFront;   // the crest, CSS px from the point
uniform float uWidth;   // crest half-width, CSS px
uniform float uRing;    // 0..1, ripple strength (fades as it travels)
uniform vec2  uLean;    // the pull at the point, and the share of the span it fades over
uniform vec4  uWave;    // the haze, the crest, the trough and the wake, CSS px
uniform float uSplit;   // how far apart the colours are read at the crest, CSS px
uniform vec4  uKeep;    // what is left as it is: its centre and its half size, CSS px (no size: nothing is)
uniform float uKeepR;   // its corner radius, CSS px

vec4 page(vec2 p, float lod) {
  return textureLod(uPage, clamp(p / uRes, vec2(0.0), vec2(1.0)), lod);
}

vec4 soft(vec2 p, float r) {
  if (r < 0.4) return page(p, 0.0);
  float lod = max(0.0, log2(r * uDpr / 5.0));
  vec4 acc = page(p, lod);
  for (int i = 1; i < 16; i++) {
    float fi = float(i);
    float a = fi * 2.39996;
    acc += page(p + vec2(cos(a), sin(a)) * sqrt(fi / 16.0) * r, lod);
  }
  return acc / 16.0;
}

void main() {
  vec2 px = vUV * uRes;
  vec2 d = px - uO;
  float dist = length(d);
  vec2 dir = dist > 0.001 ? d / dist : vec2(0.0);
  // The field ends where nothing is moved any more: past it the page itself shows.
  float within = 1.0 - smoothstep(0.6 * uReach, uReach, dist);

  // Gather: read further out near the point, so the page there is drawn in towards it. The
  // softening rings it: the point is where something is about to stand, and the blur comes in around it.
  float near = exp(-dist / (uLean.y * uSpan));
  vec2 move = d * uGather * uLean.x * near;
  float blur = uHaze * uWave.x * uScale * near * near * smoothstep(48.0, 48.0 + 0.22 * uSpan, dist);

  // The crest pushes the page on as it passes and a weaker trough behind it pulls back, so the
  // surface ripples and springs flat. It runs out of the point, every way alike.
  float u = (dist - uFront) / uWidth;
  float crest = exp(-u * u);
  float trough = exp(-pow((u + 2.6) / 1.4, 2.0));
  move -= dir * (crest * uWave.y - trough * uWave.z) * uRing * uScale;
  // Heaviest just behind the crest, easing out ahead of it and over a longer run behind.
  blur += uWave.w * uScale * uRing * exp(-pow((u * 0.5 + 0.2) / 0.9, 2.0));

  move *= within;
  blur *= within;

  // The picture shows only where it differs from the page under it.
  float shown = smoothstep(0.2, 1.2, length(move) + blur);
  // What was pressed is left as it is, live: the page leans in around it.
  if (uKeep.z > 0.0) {
    vec2 q = abs(px - uKeep.xy) - uKeep.zw + uKeepR;
    shown *= smoothstep(-0.5, 0.5, length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - uKeepR);
  }
  // Where it does not show, the picture is not read at all. (Only this: the lines above stay as
  // they are written. Keeping the ripple's own lines for when a ripple runs would spare three
  // exponentials a pixel, and the compiler then rounds one value in two million another way.)
  if (shown <= 0.0) {
    outColor = vec4(0.0);
    return;
  }

  vec2 sp = px + move;
  vec4 col = soft(sp, blur);

  // A hairline of colour either side of the crest, as soft as the page around it.
  float split = crest * uRing * uSplit * uScale * within;
  if (split > 0.3) {
    float lod = max(0.0, log2(blur * uDpr / 5.0));
    col.r = page(sp + dir * split, lod).r;
    col.b = page(sp - dir * split, lod).b;
  }

  outColor = vec4(col.rgb * shown, shown);
}`,Rn=.19;function Lr(t,e,n,o){let r=u=>u*t*Math.exp(-u/n)+e*Math.exp(-2*u/n);if(t*n/Math.E+e*Math.exp(-96/n)<Rn)return 0;if(r(o)>=Rn)return o;let s=Math.min(n,o);if(r(s)<Rn)return s;let d=o;for(let u=0;u<24;u++){let l=(s+d)/2;r(l)>=Rn?s=l:d=l}return d}var Wt;function Ea(){if(Wt!==void 0)return Wt;Wt=null;let t=document.createElement("canvas"),e=t.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1}),n=document.createElement("canvas"),o=n.getContext("2d");if(!e||!o)return null;let r=(b,f)=>{let M=e.createShader(b);return M?(e.shaderSource(M,f),e.compileShader(M),M):null},s=r(e.VERTEX_SHADER,Ar),d=r(e.FRAGMENT_SHADER,Cr),u=e.createProgram();if(!s||!d||!u)return null;if(e.attachShader(u,s),e.attachShader(u,d),e.linkProgram(u),!e.getProgramParameter(u,e.LINK_STATUS)){for(let b of[s,d])e.getShaderParameter(b,e.COMPILE_STATUS)||console.warn("[liquid-glass] gather shader failed to compile",e.getShaderInfoLog(b));return null}e.useProgram(u),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW);let l=e.getAttribLocation(u,"aPos");e.enableVertexAttribArray(l),e.vertexAttribPointer(l,2,e.FLOAT,!1,0,0),e.uniform1i(e.getUniformLocation(u,"uPage"),0);let c={};for(let b of["uRes","uDpr","uO","uSpan","uReach","uScale","uGather","uHaze","uFront","uWidth","uRing","uLean","uWave","uSplit","uKeep","uKeepR"])c[b]=e.getUniformLocation(u,b);return t.setAttribute("aria-hidden","true"),t.setAttribute("data-glass-skip",""),t.setAttribute("data-glass-gather",""),t.style.cssText="position:fixed;z-index:2147482999;pointer-events:none;margin:0",t.addEventListener("webglcontextlost",()=>{Bt?.end(),Wt=null}),Wt={canvas:t,gl:e,at:c,tex:null,tw:0,th:0,picture:n,ctx:o},Wt}var Bt=null;function Ra(t,e,n,o){if(!Pr())return null;let r=It(),s=Ea();if(!r||!s)return null;let{canvas:d,gl:u,at:l,picture:c,ctx:b}=s,f=Math.max(120,e.span??Ie.span),M=f*Ie.reach,T=Math.max(0,Math.floor(t.x-M)),L=Math.max(0,Math.ceil(e.above??0),Math.floor(t.y-M)),B=Math.min(innerWidth,Math.ceil(t.x+M)),N=Math.min(innerHeight,Math.ceil(t.y+M)),F=B-T,S=N-L;if(F<8||S<8)return null;let v=Math.min(2,devicePixelRatio||1),R=Bt?.gather??0;Bt?.end();let y=w=>w.hasAttribute("data-glass-skip")||!!e.skip?.(w),U=!1,X=()=>{U=!1,b.setTransform(v,0,0,v,0,0),b.fillStyle=En(document.body),b.fillRect(0,0,F,S),yn(b,document.body,{origin:{left:T,top:L},region:{left:T,top:L,right:B,bottom:N},skip:y,onStale:()=>void(U=!0)}),u.texSubImage2D(u.TEXTURE_2D,0,0,0,u.RGBA,u.UNSIGNED_BYTE,c),u.generateMipmap(u.TEXTURE_2D)},W=()=>document.getAnimations().some(w=>{if(w.playState!=="running")return!1;let le=w.effect?.target;if(!le)return!1;for(let me=le;me;me=me.parentElement)if(y(me))return!1;let Re=le.getBoundingClientRect();return Re.width>0&&Re.height>0&&Re.right>T&&Re.left<B&&Re.bottom>L&&Re.top<N});c.width=Math.round(F*v),c.height=Math.round(S*v),d.width=c.width,d.height=c.height,d.style.left=`${T}px`,d.style.top=`${L}px`,d.style.width=`${F}px`,d.style.height=`${S}px`,u.viewport(0,0,d.width,d.height),u.activeTexture(u.TEXTURE0),!s.tex||s.tw!==c.width||s.th!==c.height?(s.tex&&u.deleteTexture(s.tex),s.tex=u.createTexture(),u.bindTexture(u.TEXTURE_2D,s.tex),u.texParameteri(u.TEXTURE_2D,u.TEXTURE_WRAP_S,u.CLAMP_TO_EDGE),u.texParameteri(u.TEXTURE_2D,u.TEXTURE_WRAP_T,u.CLAMP_TO_EDGE),u.texParameteri(u.TEXTURE_2D,u.TEXTURE_MAG_FILTER,u.LINEAR),u.texParameteri(u.TEXTURE_2D,u.TEXTURE_MIN_FILTER,u.LINEAR_MIPMAP_LINEAR),u.texStorage2D(u.TEXTURE_2D,Math.floor(Math.log2(Math.max(c.width,c.height)))+1,u.RGBA8,c.width,c.height),s.tw=c.width,s.th=c.height):u.bindTexture(u.TEXTURE_2D,s.tex),X();let K=performance.now(),re=z(f/600,.25,1),se=.5*M/Math.sqrt(Ie.tight);u.uniform2f(l.uRes,F,S),u.uniform1f(l.uDpr,v),u.uniform2f(l.uO,t.x-T,t.y-L),u.uniform1f(l.uSpan,f),u.uniform1f(l.uReach,M),u.uniform1f(l.uScale,re),u.uniform1f(l.uWidth,se);let j=Ie.pull,Z=Ie.falloff*f,te=(e.haze??Ie.haze)*re;u.uniform2f(l.uLean,j,Ie.falloff),u.uniform4f(l.uWave,e.haze??Ie.haze,Ie.crest,Ie.trough,Ie.wake),u.uniform1f(l.uSplit,Ie.split);let ee=e.keep&&parseFloat(getComputedStyle(e.keep).borderTopLeftRadius)||0,I="",ce=()=>{let w=e.keep?.getBoundingClientRect(),le=w?`${w.left},${w.top},${w.width},${w.height}`:"";!w||le===I||(I=le,u.uniform4f(l.uKeep,w.left+w.width/2-T,w.top+w.height/2-L,w.width/2,w.height/2),u.uniform1f(l.uKeepR,Math.min(w.width/2,w.height/2,ee)))};u.uniform4f(l.uKeep,0,0,0,0),u.uniform1f(l.uKeepR,0),ce();let ye=performance.now(),O=!1,We=()=>{},we=()=>{O||(O=!0,We(),removeEventListener("scroll",Oe,{capture:!0}),removeEventListener("resize",we),d.remove(),Bt===_&&(Bt=null))},Oe=()=>{o?.()||we()},_={end:we,gather:R};Bt=_;let ne=!0,ge=()=>{if(O)return!1;let w=performance.now();o?.()||(U?X():w-K>=kr&&(K=w,W()&&X())),e.keep?.isConnected&&!o?.()&&ce();let le=n(w-ye,R,M);if(!le)return we(),!1;_.gather=le.gather;let Re=le.ring>0?M:Lr(Math.abs(le.gather)*j,Math.abs(le.haze)*te,Z,M);if(Re<=0)return ne||(ne=!0,u.clearColor(0,0,0,0),u.clear(u.COLOR_BUFFER_BIT)),!0;ne=!1,u.uniform1f(l.uGather,le.gather),u.uniform1f(l.uHaze,le.haze),u.uniform1f(l.uFront,le.front),u.uniform1f(l.uRing,le.ring),u.clearColor(0,0,0,0),u.clear(u.COLOR_BUFFER_BIT);let me=Math.max(0,Math.floor((t.x-T-Re-1)*v)),ze=Math.min(d.width,Math.ceil((t.x-T+Re+1)*v)),pe=Math.max(0,Math.floor((t.y-L-Re-1)*v)),He=Math.min(d.height,Math.ceil((t.y-L+Re+1)*v)),Je=ze-me<d.width||He-pe<d.height;return Je&&(u.enable(u.SCISSOR_TEST),u.scissor(me,d.height-He,Math.max(0,ze-me),Math.max(0,He-pe))),u.drawArrays(u.TRIANGLES,0,3),Je&&u.disable(u.SCISSOR_TEST),!0};return addEventListener("scroll",Oe,{capture:!0,passive:!0}),addEventListener("resize",we),u.clearColor(0,0,0,0),u.clear(u.COLOR_BUFFER_BIT),document.body.appendChild(d),We=r.drive(ge),{end:we,canvas:d}}function Pr(){return typeof window>"u"||document.hidden||matchMedia("(prefers-reduced-motion: reduce)").matches?!1:!!It()&&!!Ea()}function Ta(t,e={}){Bt||Ra(t,e,()=>null)?.end()}var Sa=2;function ka(t,e={}){let n=0,o=0,r=0,s=0,d=!1,u=Ra(t,e,(l,c,b)=>({gather:n,haze:o,front:r*b,ring:s}),()=>d);return u&&{lean:(l,c=l)=>{n=z(l,0,Sa),o=z(c)},ripple:(l,c)=>{r=z(l),s=z(c,0,Sa)},still:()=>void(d=!0),end:u.end,canvas:u.canvas}}var Aa={colorful:{colors:[[255,201,21],[126,196,255],[180,40,230],[235,100,160],[255,176,122],[154,160,255],[127,217,238]],ahead:[255,122,182],behind:[90,190,255]},green:{colors:[[53,186,0],[140,235,90],[0,196,110],[190,250,130],[40,160,60],[110,225,160],[90,210,40]],ahead:[196,255,120],behind:[0,150,70]},ocean:{colors:[[40,120,255],[90,200,255],[20,80,200],[120,230,240],[60,150,255],[150,180,255],[0,180,220]],ahead:[150,230,255],behind:[30,70,220]},sunset:{colors:[[255,140,60],[255,90,120],[255,200,80],[240,70,90],[255,170,120],[220,90,200],[255,120,80]],ahead:[255,220,120],behind:[200,60,160]},mono:{colors:[[240,240,245],[200,205,215],[255,255,255],[170,175,190],[225,228,235],[190,195,205],[245,245,250]],ahead:[255,255,255],behind:[160,165,180]}};function Pa(t){let e={type:t,anticipation:.5,travel:2.28,launchGap:0,linger:-.35,rimFade:3.03,returnSpeed:1.45,pull:24,inhale:56,gatherGlow:.33,gatherDots:1,amplitude:34,lensWidth:150,aberration:.78,swell:22,blur:18,blurAhead:90,blurBehind:240,lead:130,tail:300,strength:.92,rimWidth:14,rimUnevenness:1,rimStrength:.82,rimSoftness:343,cornerRadius:62,rimPulse:.6,hairlineWidth:1.5,hairlineOpacity:.9,hairlineWhite:.95,hairlineLinger:.47,hairlineFade:3,orientation:.5,particleCount:64,particleSize:1.8,particleReach:150,particleFlight:30,particleGap:24,particleLife:2.19,particleSpread:1,palette:Aa.colorful};return t!=="center"?e:{...e,anticipation:.25,travel:3.43,rimFade:2.51,hairlineLinger:.96,strength:.6,rimStrength:.6,aberration:0,gatherGlow:0,gatherDots:0,particleCount:89,particleLife:3.93,particleSpread:.64,palette:Aa.green,cornerRadius:48,pull:14.4,inhale:33.6,amplitude:20.4,lensWidth:90,swell:13.2,blur:10.8,blurAhead:54,blurBehind:144,lead:78,tail:180,rimSoftness:205.8,particleReach:90,particleFlight:18,particleGap:11}}function qn(t){return t.anticipation+Math.max(t.travel*.6,t.linger+t.rimFade,t.linger+t.hairlineLinger+t.hairlineFade,t.particleLife)}function $n(t,e,n,o){let r=(s,d,u)=>{let l=1-s;return 3*l*l*s*d+3*l*s*s*u+s*s*s};return s=>{if(s<=0)return 0;if(s>=1)return 1;let d=0,u=1;for(let l=0;l<24;l++){let c=(d+u)/2;r(c,t,n)<s?d=c:u=c}return r((d+u)/2,e,o)}}var Fa=$n(.22,1,.36,1),an=[.22,1,.36,1],Ca=Fa;function Fr(t){let e=t.easeX1??.22,n=t.easeY1??1,o=t.easeX2??.36,r=t.easeY2??1;return e===.22&&n===1&&o===.36&&r===1?Fa:((e!==an[0]||n!==an[1]||o!==an[2]||r!==an[3])&&(an=[e,n,o,r],Ca=$n(Math.min(Math.max(e,0),1),n,Math.min(Math.max(o,0),1),r)),Ca)}var La=$n(.42,0,.58,1),Ke=(t,e,n)=>{let o=Math.min(Math.max((n-t)/(e-t),0),1);return o*o*(3-2*o)};function Vn(){return{ox:0,oy:0,tilt:0,spine:0,radius:0,moved:0,squash:1,time:0,energy:0,swell:0,width:0,height:0,gravity:0,glow:0,clearRadius:0,hairClearRadius:0,rim:0,sparkle:0,flying:0,launched:!1,hasCleared:!1,ring:!1,sideways:!1,hold:0}}var Ot=60,Br=1.4,Dr=.22,Gr=.5,zr=100,_r=.45,Ur=.2,Nr=.55;function Ba(t,e,n,o,r,s,d){let u=qn(r),l=Math.min(Math.max(t,0),1)*u,c=l-r.anticipation,b=Ke(0,Math.max(r.anticipation,.001),l),f=Math.min(Math.max(c/r.travel,0),1),M=Fr(r)(f),T=r.type==="center",L=r.type==="horizontal",B=T?1:Br,N=e.x+e.w/2,F=e.y+e.h/2,S=Math.min(e.w,e.h)/2,v=L?e.h:e.w,R=T?0:Math.max(0,v/2-S),y=L?Math.PI/2:0,U=Math.cos(y),X=Math.sin(y),W=0;if(!T&&s){let ge=L?s.y-F:s.x-N;W=Math.min(Math.max(ge/Math.max(v/2,1),-1),1)}let K=W*v/2*r.orientation,re=W*r.orientation*_r,se=y+re,j=Ke(0,.45,M),Z=Math.cos(se),te=Math.sin(se),ee=0;for(let ge=0;ge<4;ge++){let w=(ge&1?n:0)-N-K*U,le=(ge&2?o:0)-F-K*X;ee=Math.max(ee,Math.hypot((Z*w+te*le)*B,-te*w+Z*le))}let I=ee+(r.swell+Ot)*B,ce=1-Ke(Ur,Nr,f),ye=S+Math.max(r.launchGap,0),O=c<0?ye+r.inhale*(1-b):ye+(I+zr-ye)*M,We=Math.min(Gr*Math.max(r.gatherGlow,0),1),we=S-r.rimSoftness,Oe=ee+(r.rimSoftness+r.swell)*B,_=d??Vn(),ne=Ke(0,.1,M);return _.ox=N+K*ne*U,_.oy=F+K*ne*X,_.tilt=y+re*ne,_.spine=R*(1-j),_.radius=O,_.moved=M,_.squash=1+(B-1)*Ke(0,.5,M),_.time=l,_.energy=Ke(0,.05,f)*ce,_.swell=r.swell*Ke(0,.3,M),_.width=n,_.height=o,_.gravity=r.pull*b*(1-Ke(0,Dr,c)),_.glow=c<0?We*b:(We+(1-We)*Ke(0,.07,f))*ce,_.clearRadius=we+(Oe-we)*La((c-r.linger)/Math.max(r.rimFade,.01)),_.hairClearRadius=we+(Oe-we)*La((c-r.linger-r.hairlineLinger)/Math.max(r.hairlineFade,.01)),_.rim=r.rimStrength*Ke(0,.1,f)*(1-Ke(.9,1,l/u)),_.sparkle=Ke(0,Math.max(r.anticipation,.001)*.35,l),_.flying=Math.max(c,0),_.launched=c>0,_.hasCleared=O>I,_.ring=T,_.sideways=L,_.hold=T?S:0,_}var Dt=7,Ir=new Float32Array(Dt*3),Xn=(t,e,n)=>{let o=Math.sin(t*e+n)*43758.5453;return o-Math.floor(o)};function Da(t,e,n,o,r){let s=Math.max(e/2-o,0),d=Math.max(n/2-o,0),u=4*(s+d+.5*Math.PI*o),l=Ir;for(let c=0;c<Dt;c++){let b=Xn(c,12.9898,1.3),f=Xn(c,78.233,4.1),M=Xn(c,39.425,2.7),T=u*(c+.35*b)/Dt+t*(-22+44*f)*(1+2*r),L=u/Dt*(.2+.25*M),B=(.25+.3*r)*Math.sin(t*(1.1+1.2*b)*(1+r)+c*2.4);l[c*3]=T,l[c*3+1]=L,l[c*3+2]=(.2+2.6*f)*(1+B)}return l}var Wr=.22,Or=.3,Tn=(t,e,n)=>{let o=Math.sin(t*12.9898+e*78.233+n*37.719)*43758.5453;return o-Math.floor(o)};function Ga(t){let e=[];for(let n=0;n<Math.round(t.particleCount);n++){let o=n+1,r=d=>o*d%1,s=r(.5497004779);e.push({index:o,column:(r(.7548776662)*2-1)*.92,heading:r(.7548776662)*2*Math.PI,pace:.35+.72*Math.sqrt(r(.8191725134)),drift:15+50*r(.6710436067),sway:3+11*r(.4142135624),swayRate:2.5+3.5*r(.7320508076),twinkleRate:8+12*r(.2360679775),phase:r(.6180339887)*2*Math.PI,life:t.particleLife*(.4+.6*r(.6457513111)),size:t.particleSize*(.55+.45*s*s),brightness:.3+.7*r(.6055512755),hop:.16+.14*r(.1231056256),hopOffset:r(.472135955)})}return e}function za(t,e,n,o,r={x:0,y:0,a:0}){let s=.5+.5*Math.sin(e.time*t.twinkleRate+t.phase),d=t.brightness*(.7+.3*s),u=Math.min(Math.max(o.particleSpread,0),1),l=n.x+n.w/2,c=n.y+n.h/2;if(!e.launched){let v=e.time/t.hop+t.hopOffset,R=Math.floor(v),y=v-R,U=Ke(0,.25,y)*(1-Ke(.55,1,y)),X=1-Ke(o.anticipation*.75,o.anticipation,e.time),W=e.sparkle*U*X*d*o.gatherDots;if(e.ring){let _=Tn(t.index,R,1)*2*Math.PI,ne=Math.min(n.w,n.h)/2+o.particleGap+o.particleFlight,w=ne+Math.max(o.particleReach-ne,0)*Tn(t.index,R,2)-o.particleFlight*y*y;return r.x=l+Math.cos(_)*w,r.y=c+Math.sin(_)*w,r.a=W,r}let K=(e.sideways?n.h:n.w)/2,re=(e.sideways?n.w:n.h)/2,se=(Tn(t.index,R,1)*2-1)*(K+24),j=o.particleGap+o.particleFlight,Z=j+Math.max(o.particleReach-j,0)*Tn(t.index,R,2),te=Math.min(n.w,n.h)/2,ee=re+Z,I=Math.min(Math.max(se,-K+te),K-te),ce=e.sideways?l+ee:l+se,ye=e.sideways?c+se:c-ee,O=(e.sideways?l+re:l+I)-ce,We=(e.sideways?c+I:c-re)-ye,we=Math.max(Math.hypot(O,We),1),Oe=o.particleFlight*y*y;return r.x=ce+O/we*Oe,r.y=ye+We/we*Oe,r.a=W,r}let f=(1-Ke(t.life*.55,t.life,e.flying))*d,M=t.sway*Math.sin(t.swayRate*e.flying+t.phase)*Math.min(e.flying/.25,1);if(e.ring){let v=Math.min(n.w,n.h)/2,R=v+((e.radius-v)*t.pace+t.drift*e.flying)*u,y=Math.cos(t.heading),U=Math.sin(t.heading);return r.x=e.ox+y*R-U*M,r.y=e.oy+U*R+y*M,r.a=f,r}let T=Math.min(n.w,n.h)/2,L=1+Wr*e.moved*t.pace*u,B=t.column*(e.sideways?n.h:n.w)/2*L+M,N=(T+(e.radius-T)*t.pace*u)*(1-Or*t.column*t.column)+t.drift*e.flying*u,F=Math.cos(e.tilt),S=Math.sin(e.tilt);return r.x=e.ox+F*B+S*N,r.y=e.oy+S*B-F*N,r.a=f,r}function kn(t){let e=l=>{let c=l/255;return c<=.04045?c/12.92:Math.pow((c+.055)/1.055,2.4)},[n,o,r]=[e(t[0]),e(t[1]),e(t[2])],s=Math.cbrt(.4122214708*n+.5363325363*o+.0514459929*r),d=Math.cbrt(.2119034982*n+.6806995451*o+.1073969566*r),u=Math.cbrt(.0883024619*n+.2817188376*o+.6299787005*r);return[.2104542553*s+.793617785*d-.0040720468*u,1.9779984951*s-2.428592205*d+.4505937099*u,.0259040371*s+.7827717662*d-.808675766*u]}var Yn=`#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,Hr=`#version 300 es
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
}`,Xr=`#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uTex;
uniform float uLod;
out vec4 outColor;
void main() { outColor = textureLod(uTex, vUv, uLod); }`,qr=`#version 300 es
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
uniform vec3 uLumps[${Dt}];
out vec4 outColor;

const float coverZone = ${Ot.toFixed(1)};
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
  for (int i = 0; i < ${Dt}; i++) {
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
}`,$r=`#version 300 es
in vec3 aDot;
uniform vec2 uSize;
uniform float uPoint;
out float vA;
void main() {
  vec2 clip = vec2(aDot.x / uSize.x * 2.0 - 1.0, 1.0 - aDot.y / uSize.y * 2.0);
  gl_Position = vec4(clip, 0.0, 1.0);
  gl_PointSize = uPoint;
  vA = aDot.z;
}`,Vr=`#version 300 es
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
}`;function _a(t,e,n){let o=t.createShader(e);if(t.shaderSource(o,n),t.compileShader(o),!t.getShaderParameter(o,t.COMPILE_STATUS))throw new Error(`${e===t.VERTEX_SHADER?"vertex":"fragment"} shader: ${t.isContextLost()?"context lost":t.getShaderInfoLog(o)}`);return o}function An(t,e,n){let o=t.createProgram();if(t.attachShader(o,_a(t,t.VERTEX_SHADER,e)),t.attachShader(o,_a(t,t.FRAGMENT_SHADER,n)),t.bindAttribLocation(o,0,"aPos"),t.bindAttribLocation(o,0,"aDot"),t.linkProgram(o),!t.getProgramParameter(o,t.LINK_STATUS))throw new Error(t.getProgramInfoLog(o)||"link");let r=new Map;return{p:o,loc:d=>(r.has(d)||r.set(d,t.getUniformLocation(o,d)),r.get(d))}}var Yr=["uC0","uC1","uC2","uR0","uR1","uR2"],Gt=7;function Ua(t){let e=t;return{w:e.naturalWidth||e.videoWidth||e.displayWidth||e.width||1,h:e.naturalHeight||e.videoHeight||e.displayHeight||e.height||1}}var Cn=class{constructor(e,n={}){this.canvas=e;Ce(this,"gl");Ce(this,"quad");Ce(this,"dots");Ce(this,"main");Ce(this,"blur");Ce(this,"copy");Ce(this,"dot");Ce(this,"screens",{content:null,revealed:null});Ce(this,"blank",null);Ce(this,"sizePt",{w:1,h:1});Ce(this,"farBlur",-1);Ce(this,"field",new Float32Array(19));Ce(this,"dotsSize",0);Ce(this,"pal",new Float32Array(27));Ce(this,"palKey",null);Ce(this,"ahead",new Float32Array(3));Ce(this,"behind",new Float32Array(3));Ce(this,"alpha");Ce(this,"ok");Ce(this,"scratches",new Map);this.alpha=!!n.alpha;let o=e.getContext("webgl2",{antialias:!1,premultipliedAlpha:!0,alpha:this.alpha,depth:!1,stencil:!1,preserveDrawingBuffer:!1});if(this.ok=!!o,this.gl=o,!o){this.quad=this.dots=null,this.main=this.blur=this.copy=this.dot=null;return}this.main=An(o,Yn,qr),this.blur=An(o,Yn,Hr),this.copy=An(o,Yn,Xr),this.dot=An(o,$r,Vr),this.quad=o.createBuffer(),o.bindBuffer(o.ARRAY_BUFFER,this.quad),o.bufferData(o.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),o.STATIC_DRAW),this.dots=o.createBuffer()}get lost(){return!this.ok||this.gl.isContextLost()}get maxTextureSize(){return this.ok?this.gl.getParameter(this.gl.MAX_TEXTURE_SIZE):0}has(e){return!!this.screens[e]}texture(e,n,o,r=!1){let s=this.gl,d=s.createTexture();return s.bindTexture(s.TEXTURE_2D,d),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),o?s.texImage2D(s.TEXTURE_2D,0,s.RGBA,s.RGBA,s.UNSIGNED_BYTE,o):s.texImage2D(s.TEXTURE_2D,0,s.RGBA,e,n,0,s.RGBA,s.UNSIGNED_BYTE,null),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,r?s.LINEAR_MIPMAP_LINEAR:s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MAG_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),r&&s.generateMipmap(s.TEXTURE_2D),d}target(e,n){let o=this.gl,r=this.texture(e,n),s=o.createFramebuffer();return o.bindFramebuffer(o.FRAMEBUFFER,s),o.framebufferTexture2D(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,r,0),{tex:r,fb:s,w:e,h:n}}drop(e){e&&(this.gl.deleteTexture(e.tex),this.gl.deleteFramebuffer(e.fb))}quadDraw(e){let n=this.gl;n.useProgram(e.p),n.bindBuffer(n.ARRAY_BUFFER,this.quad),n.enableVertexAttribArray(0),n.vertexAttribPointer(0,2,n.FLOAT,!1,0,0),n.drawArrays(n.TRIANGLE_STRIP,0,4)}blurred(e,n,o,r,s){let d=this.gl,u=n/this.sizePt.w,l=r*u,c=Math.max(1,Math.round(l/5)),b=Math.max(1,Math.round(n/c)),f=Math.max(1,Math.round(o/c)),M=s;(!M||M.w!==b||M.h!==f)&&(this.drop(M),M=this.target(b,f));let T=this.scratch(b,f);d.viewport(0,0,b,f),d.bindFramebuffer(d.FRAMEBUFFER,M.fb),d.activeTexture(d.TEXTURE0),d.bindTexture(d.TEXTURE_2D,e),d.useProgram(this.copy.p),d.uniform1i(this.copy.loc("uTex"),0),d.uniform1f(this.copy.loc("uLod"),Math.log2(c)),this.quadDraw(this.copy);let L=l/c;return d.useProgram(this.blur.p),d.uniform1i(this.blur.loc("uTex"),0),d.uniform1f(this.blur.loc("uSigma"),Math.max(L,.01)),d.bindFramebuffer(d.FRAMEBUFFER,T.fb),d.bindTexture(d.TEXTURE_2D,M.tex),d.uniform2f(this.blur.loc("uStep"),1/b,0),this.quadDraw(this.blur),d.bindFramebuffer(d.FRAMEBUFFER,M.fb),d.bindTexture(d.TEXTURE_2D,T.tex),d.uniform2f(this.blur.loc("uStep"),0,1/f),this.quadDraw(this.blur),d.bindFramebuffer(d.FRAMEBUFFER,null),M}scratch(e,n){let o=`${e}x${n}`,r=this.scratches.get(o);return r||(r=this.target(e,n),this.scratches.set(o,r)),r}setScreen(e,n,o,r,s="content"){if(!this.ok)return;let d=this.gl,{w:u,h:l}=Ua(e);this.sizePt.w=n,this.sizePt.h=o;let c=this.screens[s];c&&(c.w!==u||c.h!==l)&&(this.dropScreen(c),c=null),c?(d.bindTexture(d.TEXTURE_2D,c.sharp),d.pixelStorei(d.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),d.texImage2D(d.TEXTURE_2D,0,d.RGBA,d.RGBA,d.UNSIGNED_BYTE,e),d.generateMipmap(d.TEXTURE_2D)):c={sharp:this.texture(u,l,e,!0),near:null,far:null,w:u,h:l},c.near=this.blurred(c.sharp,c.w,c.h,Gt,c.near),c.far=this.blurred(c.sharp,c.w,c.h,Math.max(r,Gt),c.far),this.screens[s]=c,this.farBlur=r}setSize(e,n){this.sizePt.w=Math.max(e,1),this.sizePt.h=Math.max(n,1)}clearScreen(e){this.ok&&(this.dropScreen(this.screens[e]),this.screens[e]=null)}dropScreen(e){e&&(this.gl.deleteTexture(e.sharp),this.drop(e.near),this.drop(e.far))}patchScreen(e,n,o,r){if(!this.ok)return;let s=this.screens[e];if(!s)return;let{w:d,h:u}=Ua(n);if(o<0||r<0||o+d>s.w||r+u>s.h)return;let l=this.gl;l.bindTexture(l.TEXTURE_2D,s.sharp),l.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),l.texSubImage2D(l.TEXTURE_2D,0,o,r,l.RGBA,l.UNSIGNED_BYTE,n),l.generateMipmap(l.TEXTURE_2D)}reblur(e){if(!this.ok)return;let n=this.screens[e];n&&(n.near=this.blurred(n.sharp,n.w,n.h,Gt,n.near),n.far=this.blurred(n.sharp,n.w,n.h,Math.max(this.farBlur,Gt),n.far))}setBlur(e){if(!(!this.ok||e===this.farBlur)){this.farBlur=e;for(let n of[this.screens.content,this.screens.revealed])n&&(n.far=this.blurred(n.sharp,n.w,n.h,Math.max(e,Gt),n.far))}}clear(){if(!this.ok)return;let e=this.gl;e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,this.canvas.width,this.canvas.height),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT)}blankTexture(){if(!this.blank){let e=this.gl;this.blank=e.createTexture(),e.bindTexture(e.TEXTURE_2D,this.blank),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array(4)),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST)}return this.blank}render(e,n,o,r,s={}){if(!this.ok)return;let d=this.screens.content;if(!d&&!this.alpha)return;if(!e&&this.alpha){this.clear();return}let u=s.same?d:this.screens.revealed??d,l=this.gl,c=this.canvas.width,b=this.canvas.height;l.bindFramebuffer(l.FRAMEBUFFER,null),l.viewport(0,0,c,b),l.disable(l.BLEND);let f=this.main;l.useProgram(f.p);let M=d?null:this.blankTexture();for(let R=0;R<6;R++){let y=R<3?d:u,U=y?R%3===0?y.sharp:R%3===1?y.near.tex:y.far.tex:M;l.activeTexture(l.TEXTURE0+R),l.bindTexture(l.TEXTURE_2D,U),l.uniform1i(f.loc(Yr[R]),R)}l.uniform2f(f.loc("uSize"),this.sizePt.w,this.sizePt.h),l.uniform2f(f.loc("uPx"),c,b);let T=!!e;if(l.uniform1i(f.loc("uLive"),T?1:0),!e){l.uniform1i(f.loc("uRevealed"),0),this.quadDraw(f);return}let L=d?Math.min(Math.max(s.gain??1,0),1):0,B=e.energy*L,N=e.gravity*L,F=this.field;F[0]=e.ox,F[1]=e.oy,F[2]=e.spine,F[3]=e.radius,F[4]=e.squash,F[5]=e.time,F[6]=B,F[7]=e.swell,F[8]=e.width,F[9]=e.height,F[10]=N,F[11]=e.glow,F[12]=e.clearRadius,F[13]=e.rim,F[14]=e.tilt,F[15]=e.ring?1:0,F[16]=e.hold,F[17]=e.launched?1:0,F[18]=e.hairClearRadius,l.uniform1fv(f.loc("uF"),F);let S=B>0;l.uniform1i(f.loc("uContent"),e.hasCleared?0:1),l.uniform1i(f.loc("uRevealed"),e.launched?1:0),l.uniform1i(f.loc("uLens"),S||N>0?1:0),l.uniform1i(f.loc("uSame"),s.same||u===d?1:0),l.uniform1i(f.loc("uRound"),s.round?1:0),l.uniform1f(f.loc("uFloor"),Math.min(Math.max(s.floor??(this.alpha?0:1),0),1)),l.uniform1f(f.loc("uRelease"),Math.max(s.release??0,0)),l.uniform1f(f.loc("uAmplitude"),n.amplitude),l.uniform1f(f.loc("uLensWidth"),n.lensWidth),l.uniform1f(f.loc("uAberration"),n.aberration),l.uniform1f(f.loc("uBlur"),S?Math.max(n.blur,Gt):0),l.uniform1f(f.loc("uBlurAhead"),n.blurAhead),l.uniform1f(f.loc("uBlurBehind"),n.blurBehind),l.uniform1f(f.loc("uNear"),Gt);let v=Math.min(n.palette.colors.length,9);if(this.palKey!==n.palette){this.palKey=n.palette;for(let R=0;R<v;R++)this.pal.set(kn(n.palette.colors[R]),R*3);this.ahead.set(kn(n.palette.ahead)),this.behind.set(kn(n.palette.behind))}if(l.uniform3fv(f.loc("uPal"),this.pal),l.uniform1i(f.loc("uPalCount"),Math.max(v,1)),l.uniform3fv(f.loc("uAhead"),this.ahead),l.uniform3fv(f.loc("uBehind"),this.behind),l.uniform1f(f.loc("uLead"),n.lead),l.uniform1f(f.loc("uTail"),n.tail),l.uniform1f(f.loc("uStrength"),n.strength),l.uniform1f(f.loc("uRimWidth"),n.rimWidth),l.uniform1f(f.loc("uRimSoftness"),n.rimSoftness),l.uniform1f(f.loc("uCorner"),n.cornerRadius),l.uniform1f(f.loc("uUneven"),n.rimUnevenness),l.uniform1f(f.loc("uPulse"),n.rimPulse),l.uniform1f(f.loc("uHairW"),n.hairlineWidth),l.uniform1f(f.loc("uHairO"),n.hairlineOpacity),l.uniform1f(f.loc("uHairWhite"),n.hairlineWhite),l.uniform3fv(f.loc("uLumps"),o),this.quadDraw(f),r&&r.count>0){let R=this.dot;l.enable(l.BLEND),l.blendFunc(l.ONE,l.ONE_MINUS_SRC_ALPHA),l.useProgram(R.p),l.uniform2f(R.loc("uSize"),this.sizePt.w,this.sizePt.h);let y=c/this.sizePt.w;l.uniform1f(R.loc("uScale"),y),l.uniform1f(R.loc("uPoint"),Math.ceil((n.particleSize+1)*y)+2),l.bindBuffer(l.ARRAY_BUFFER,this.dots),this.dotsSize<r.data.length&&(l.bufferData(l.ARRAY_BUFFER,r.data.byteLength,l.DYNAMIC_DRAW),this.dotsSize=r.data.length),l.bufferSubData(l.ARRAY_BUFFER,0,r.data,0,r.count*3),l.enableVertexAttribArray(0),l.vertexAttribPointer(0,3,l.FLOAT,!1,0,0),l.drawArrays(l.POINTS,0,r.count),l.disable(l.BLEND)}}prime(e,n,o,r,s={}){if(!this.ok)return;let d=this.gl;d.enable(d.SCISSOR_TEST),d.scissor(0,0,1,1),this.render(e,n,o,r,s),d.disable(d.SCISSOR_TEST),this.clear()}dispose(){if(!this.ok)return;let e=this.gl;this.dropScreen(this.screens.content),this.dropScreen(this.screens.revealed),this.screens={content:null,revealed:null},this.blank&&e.deleteTexture(this.blank),this.blank=null;for(let n of this.scratches.values())this.drop(n);this.scratches.clear();for(let n of[this.main,this.blur,this.copy,this.dot])e.deleteProgram(n.p);e.deleteBuffer(this.quad),e.deleteBuffer(this.dots)}};var Kr=["top","bottom","left","right","center"],qt={look:"wave",wave:{},letGo:240,from:"top",colors:null,edge:0,tones:1,soft:0,dusk:0,wake:600,line:30,dots:.5,linger:.5,drag:.2,dragCurve:3,dragHaze:1,warm:3e3,gather:1500,hold:1.35,strike:1.8,sink:0,beat:0,snap:700,ripple:1,rippleRun:900,release:1200,run:1700,ramp:140,peek:.08,tight:15,curve:.4,alpha:1.1,brightness:1.8,dim:1.8,swell:.3,palette:{a:[.3868,.4775,.9051],b:[.3987,.2431,.0931],c:[.5,.5,.5],d:[.4333,.0268,.7671]}},jr=`
html[data-sweep] { view-transition-name: root !important; }
html[data-sweep] [data-sweep-unnamed] { view-transition-name: none !important; }
html[data-sweep] [data-glass-gather] { view-transition-name: sweep-lean !important; }
html[data-sweep] [data-sweep-band] { view-transition-name: sweep-band !important; }
html[data-sweep] [data-sweep-kept] { view-transition-name: sweep-keep !important; }
@keyframes sweep-hold { from { opacity: 1; } to { opacity: 1; } }
html[data-sweep]::view-transition { pointer-events: none; }
html[data-sweep]::view-transition-group(*) { animation: sweep-hold 86400s linear both; }
html[data-sweep]::view-transition-image-pair(*) { isolation: auto; }
html[data-sweep]::view-transition-old(*),
html[data-sweep]::view-transition-new(*) { animation: none; mix-blend-mode: normal; opacity: 1; }
html[data-sweep]::view-transition-old(root) { z-index: 2; }
html[data-sweep]::view-transition-new(root) { z-index: 1; }
html[data-sweep]::view-transition-group(sweep-lean) { z-index: 2147483645; }
html[data-sweep]::view-transition-group(sweep-band) { z-index: 2147483646; }
html[data-sweep]::view-transition-group(sweep-keep) { z-index: 2147483647; }
html[data-sweep]::view-transition-old(sweep-lean),
html[data-sweep]::view-transition-old(sweep-band),
html[data-sweep]::view-transition-old(sweep-keep) { display: none; }
html[data-sweep]::view-transition-old(sweep-keep):only-child { display: block; }
`,Na=200,Pn=["pointerdown","wheel","keydown"],Zr=`
attribute vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }`,Jr=`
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
}`,Ht;function Ia(){if(Ht!==void 0)return Ht;Ht=null;let t=document.createElement("canvas"),e=t.getContext("webgl",{alpha:!0,antialias:!1,premultipliedAlpha:!0});if(!e)return null;let n=(l,c)=>{let b=e.createShader(l);return b?(e.shaderSource(b,c),e.compileShader(b),b):null},o=n(e.VERTEX_SHADER,Zr),r=n(e.FRAGMENT_SHADER,Jr),s=e.createProgram();if(!o||!r||!s)return null;if(e.attachShader(s,o),e.attachShader(s,r),e.linkProgram(s),!e.getProgramParameter(s,e.LINK_STATUS))return console.warn("[sweep] the band shader failed to compile",e.getShaderInfoLog(r)),null;e.useProgram(s),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW);let d=e.getAttribLocation(s,"a");e.enableVertexAttribArray(d),e.vertexAttribPointer(d,2,e.FLOAT,!1,0,0);let u={};for(let l of["uRes","uTime","uProgress","uAlpha","uTight","uTravel","uHue","uBrightness","uSwell","uCurve","uCenter","uFrom","uOrigin","uEdge","uWake","uLine","uDots","uDpr","uLinger","uUnder","uUnderR","uUnderA","uDusk","uTones","uStops","uC0","uC1","uC2","uC3","uPalA","uPalB","uPalC","uPalD"])u[l]=e.getUniformLocation(s,l);return t.setAttribute("aria-hidden","true"),t.setAttribute("data-glass-skip",""),t.setAttribute("data-sweep-band",""),t.style.cssText="position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;margin:0",t.addEventListener("webglcontextlost",()=>{t.remove(),Ht=void 0}),Wa(),Ht={canvas:t,gl:e,at:u,hue:Math.random()*.4,born:performance.now()},Ht}function Wa(){if(document.querySelector("style[data-sweep-css]"))return;let t=document.createElement("style");t.setAttribute("data-sweep-css",""),t.textContent=jr,document.head.appendChild(t)}function Fn(t){let e=document.createTreeWalker(document.documentElement,NodeFilter.SHOW_ELEMENT),n=e.nextNode();for(;n;){let o=!0;if(!t.has(n)&&!n.hasAttribute("data-glass-gather")&&!n.hasAttribute("data-sweep-band")){let r=getComputedStyle(n),s=r.getPropertyValue("view-transition-name");s&&s!=="none"&&(n.setAttribute("data-sweep-unnamed",""),t.add(n)),o=r.display!=="none"}n=o?e.nextNode():Qr(e)}}function Qr(t){do if(t.nextSibling())return t.currentNode;while(t.parentNode());return null}function Oa(t){for(let e of t)e.removeAttribute("data-sweep-unnamed");t.clear()}var rn,eo=393*852,to=9e6,no={anticipation:0,pull:0,inhale:0,gatherGlow:0,gatherDots:0};function Ha(){if(rn!==void 0)return rn;rn=null;let t=document.createElement("canvas"),e=new Cn(t,{alpha:!0});if(!e.ok)return null;t.setAttribute("aria-hidden","true"),t.setAttribute("data-glass-skip",""),t.setAttribute("data-sweep-band",""),t.style.cssText="position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;margin:0";let n=()=>{let r=document.createElement("canvas");return r.setAttribute("aria-hidden","true"),r.setAttribute("data-glass-skip",""),r.style.cssText="position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;pointer-events:none",r},o={canvas:t,renderer:e,pictures:[n(),n()],cut:null};t.addEventListener("webglcontextlost",()=>{t.remove();for(let r of o.pictures)r.remove();rn=void 0}),Wa();try{let r=document.createElement("style");r.setAttribute("data-sweep-cut",""),document.head.appendChild(r);let s=r.sheet;s&&(s.insertRule("html[data-sweep]::view-transition-old(root) {}",0),s.insertRule("html[data-sweep]::view-transition-new(sweep-lean) {}",1),o.cut=[s.cssRules[0],s.cssRules[1]])}catch{}return rn=o,o}var ao=t=>{let[e,n,o]=qa(t);return[e*255,n*255,o*255]},Ln=(t,e,n)=>[t[0]+(e[0]-t[0])*n,t[1]+(e[1]-t[1])*n,t[2]+(e[2]-t[2])*n];function ro(t,e){if(t){let[o,r,s,d]=[0,1,2,3].map(u=>ao(t[u%t.length]));return{colors:[r,s,o,d,r,Ln(s,d,.5),Ln(r,o,.5)],ahead:d,behind:o}}let n=o=>[0,1,2].map(r=>z(e.a[r]+e.b[r]*Math.cos(2*Math.PI*(e.c[r]*o+e.d[r])))*255);return{colors:[0,1,2,3,4,5,6].map(o=>n(o/7)),ahead:Ln(n(.2),[255,255,255],.45),behind:Ln(n(.7),[0,0,0],.3)}}function oo({point:t,keep:e,under:n,span:o,above:r,work:s,change:d,S:u,from:l,colors:c,taken:b,engine:f,w:M}){Tt=!0;let T=e instanceof HTMLElement?e:null,L=T?.contains(document.activeElement)?document.activeElement:null;T&&(T.inert=!0);let B=()=>{!T||!T.inert||(T.inert=!1,L?.isConnected&&document.activeElement===document.body&&L.focus({preventScroll:!0}))},{canvas:N,renderer:F,pictures:S}=M,v=document.documentElement,R=innerWidth,y=innerHeight,U=b?.lean.canvas.isConnected?b:null,X=U?U.lean:Ya(t,o,e,r),W=U?.gather??0,K=U?.haze??0,re=Ka(e,t,u.sink,W),se=()=>u.beat>0?Xt(u.beat):void 0,j=l==="center",Z=j?"center":l==="left"||l==="right"?"horizontal":"vertical",te=l==="right",ee=l==="top",I=z(Math.sqrt(R*y/eo),.6,2.2),ce=R/I,ye=y/I,O=Pa(Z),We=O;for(let[C,$]of Object.entries({...no,...u.wave}))typeof $=="number"&&Number.isFinite($)&&(We[C]=$);O.palette=ro(c,u.palette),O.cornerRadius=0,O.hairlineWidth/=Math.sqrt(I),O.particleSize/=Math.sqrt(I);let we=qn(O),Oe=Ga(O),_={data:new Float32Array(Oe.length*3),count:0},ne=Vn(),ge={x:0,y:0,a:0},w=j&&n?.isConnected?n.getBoundingClientRect():null,le=te?R-t.x:t.x,Re=ee?y-t.y:t.y,me;if(j)me=w&&w.width>0?{x:w.left,y:w.top,w:w.width,h:w.height}:{x:le-29*I,y:Re-29*I,w:58*I,h:58*I};else if(Z==="horizontal"){let C=Math.min(y*.5,240*I);me={x:-20*I,y:Re-C/2,w:40*I,h:C}}else{let C=Math.min(R-48*I,345*I);me={x:le-C/2,y:y-20*I,w:C,h:40*I}}let ze={x:me.x/I,y:me.y/I,w:me.w/I,h:me.h/I},pe=Math.min(2,devicePixelRatio||1,Math.sqrt(to/(R*y))),He=Math.max(1,Math.round(R*pe)),Je=Math.max(1,Math.round(y*pe)),tt=C=>C.hasAttribute("data-glass-skip")||C===e,xt=(C,$)=>{let V=S[C];V.isConnected||document.body.appendChild(V),(V.width!==He||V.height!==Je)&&(V.width=He,V.height=Je);let ae=V.getContext("2d");return ae?(ae.setTransform(te?-pe:pe,0,0,ee?-pe:pe,te?He:0,ee?Je:0),ae.globalAlpha=1,ae.fillStyle=En(document.body),ae.fillRect(0,0,R,y),yn(ae,document.body,{origin:{left:0,top:0},region:{left:0,top:0,right:R,bottom:y},skip:tt}),F.setScreen(V,ce,ye,O.blur,$),!0):!1};N.width=He,N.height=Je,N.style.width=`${R}px`,N.style.height=`${y}px`,N.style.transform=te||ee?`scale(${te?-1:1}, ${ee?-1:1})`:"",F.clear();let ct=(C=0,$=0)=>{let V=ne.radius-Ot;if(V<=0)return"none";let ae=[],be=(q,J)=>ae.push(`${(q-C).toFixed(1)}px ${(J-$).toFixed(1)}px`);for(let[q,J]of[[-.02,-.02],[1.02,-.02],[1.02,1.02],[-.02,1.02],[-.02,-.02]])be(q*R,J*y);let de=Math.cos(ne.tilt),Q=Math.sin(ne.tilt);for(let q=0;q<=56;q++){let J=q/56*Math.PI*2,Me=((Math.cos(J)>=0?ne.spine:-ne.spine)+V*Math.cos(J))/ne.squash,je=V*Math.sin(J),Ct=(ne.ox+de*Me-Q*je)*I,Lt=(ne.oy+Q*Me+de*je)*I;be(te?R-Ct:Ct,ee?y-Lt:Lt)}return`polygon(evenodd, ${ae.join(", ")})`},kt=Ot+O.swell+12,oe="waiting",fe=performance.now(),_e=0,Fe=0,De=0,mt=1,Qe={gather:W,haze:K},ht=!1,ot=null,nt=null,Be=new Set,at=()=>{for(let C of M.cut??[])C.style.clipPath=""},Ue=()=>{let C=!!ot&&!ne.hasCleared;ot?.skipTransition(),X?.end(),X=null,B(),C&&ht&&(ht=!1,xt(1,"content"))},vt=C=>{Ue(),C instanceof PointerEvent&&C.isPrimary&&C.button===0&&$a(C)},dt=()=>{ot=null,nt?.cancel(),nt=null,at();for(let C of Pn)removeEventListener(C,vt,!0);v.removeAttribute("data-sweep"),Oa(Be),e?.removeAttribute("data-sweep-kept"),oe==="run"&&Ue()},Xe=()=>{De=performance.now(),mt=Qe.gather,oe="run"},At=C=>C.catch(()=>{}).then(()=>{Ue(),ht=!1,xt(0,"content"),requestAnimationFrame(Xe)}),yt=()=>{oe="turn",X?.still(),xt(0,"content"),document.body.appendChild(N),Fn(Be),v.setAttribute("data-sweep",""),w&&e?.setAttribute("data-sweep-kept","");let C=Promise.resolve(),$=!1,V=document.startViewTransition(async()=>{C=Promise.resolve().then(d),$=!await Promise.race([C.then(()=>!0,()=>!0),Xt(Na).then(()=>!1)]),$||(ht=xt(1,"revealed"),Fn(Be))});ot=V,V.finished.catch(()=>{}).then(dt),V.ready.then(()=>{if($){V.skipTransition(),At(C);return}if(w)try{nt=v.animate({opacity:[1,0]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:"::view-transition-old(sweep-keep)"}),nt.pause()}catch{}for(let ae of Pn)addEventListener(ae,vt,{capture:!0,passive:!0});Xe()},()=>void At(C))},Mt=()=>{X?.end(),X=null,re.end(),ot?.skipTransition(),at(),F.lost||F.clear(),N.remove(),Tt=!1,B()};Promise.all([s,Xt(u.gather)]).then(se).then(()=>{_e=performance.now(),Fe=Qe.gather,oe="snap"},Mt);let zt=w?Math.max(...[w.left,w.right].flatMap(C=>[w.top,w.bottom].map($=>Math.hypot(C-(w.left+w.width/2),$-(w.top+w.height/2))))):0;return f.drive(()=>{if(!Tt)return!1;let C=performance.now(),{gather:$,haze:V}=Qe;if(oe==="waiting"||oe==="snap"){let ae=z((C-fe)/(u.gather+u.beat));if($=W+Math.max(0,u.hold-W)*ut(ae)*ae,V=K,oe==="snap"){let be=Math.max(u.strike,Fe),de=be>0?u.snap*(1-Fe/be):0,Q=de>0?z((C-_e)/de):1;if($=Fe+(be-Fe)*Xa(Q),V=K+(1-K)*ut(Q),Q>=1)return Qe={gather:$,haze:V},X?.lean($,V),re.to($),yt(),!0}}else if(oe==="run"){if(F.lost)return Mt(),!1;let ae=C-De,be=z(ae/(we*1e3)),de=Math.max(0,1-ae/Math.max(1,u.letGo))**2;if($=mt*de,V=Math.min(1,mt)*de,be>=1)return Mt(),!1;if(Ba(be,ze,ce,ye,O,null,ne),ot){if(ne.hasCleared)Ue();else if(M.cut){M.cut[0].style.clipPath=ct();let q=X?.canvas.getBoundingClientRect();M.cut[1].style.clipPath=q?ct(q.left,q.top):""}nt&&(nt.currentTime=ut(z((ne.radius*I-zt-24)/(.3*y)))*1e3)}let Q=0;for(let q of Oe)za(q,ne,ze,O,ge),!(ge.a<=.002)&&(_.data[Q*3]=ge.x,_.data[Q*3+1]=ge.y,_.data[Q*3+2]=Math.floor(q.size*10)+Math.min(ge.a,.999),Q++);_.count=Q,F.setSize(ce,ye),F.setBlur(O.blur),F.render(ne,O,Da(be*we,ce,ye,0,O.rimPulse),_,{floor:0,gain:1,round:!0,same:!ht,release:ht?kt:0})}return Qe={gather:$,haze:V},X?.lean($,V),re.to($),!0}),!0}var ut=t=>t*t*(3-2*t),Xa=t=>1-(1-t)**3,qa=t=>{let e=t.replace("#",""),n=parseInt(e.length===3?e.replace(/./g,"$&$&"):e,16)||0;return[(n>>16)/255,(n>>8&255)/255,(n&255)/255]},Xt=t=>new Promise(e=>setTimeout(e,t));function $a(t){let e=r=>{if(o(),r.target!==document.documentElement)return;let s=document.elementFromPoint(t.clientX,t.clientY);!(s instanceof HTMLElement)||s===document.documentElement||(r.stopImmediatePropagation(),s.closest("a[href], button, input, select, textarea, summary, [tabindex]")?.focus({preventScroll:!0}),s.click())},n=setTimeout(()=>o(),1500),o=()=>{clearTimeout(n),removeEventListener("click",e,!0)};addEventListener("click",e,!0)}function io({zone:t,along:e,lag:n,center:o,sideways:r,far:s}){let l=n+t,c=Math.ceil((l+t+1.5*e)/4),b=c*4,f=document.createElement("canvas");f.width=r?c:96,f.height=r?96:c;let M=f.getContext("2d");if(!M)return null;let T=M.createImageData(f.width,f.height);for(let N=0;N<96;N++){let F=z(((N+.5)/96-o)/.5,-1,1),S=l-n*F*F;for(let v=0;v<c;v++){let R=z(((v+.5)*4-S+t)/(2*t)),y=s?c-1-v:v;T.data[(r?N*f.width+y:y*f.width+N)*4+3]=Math.round(255*R*R*(3-2*R))}}M.putImageData(T,0,0);let L=f.toDataURL("image/png"),B=new Image;return B.src=L,B.decode?.().catch(()=>{}),{url:L,length:b,crest:l,read:B}}var Tt=!1,Va=()=>typeof document<"u"&&!document.hidden&&typeof document.startViewTransition=="function"&&!matchMedia("(prefers-reduced-motion: reduce)").matches,Ya=(t,e,n,o)=>ka(t,{span:e??Math.min(innerWidth,innerHeight),keep:n,above:o,skip:n&&(r=>r===n)});function Ka(t,e,n,o){let r=n>0&&t instanceof HTMLElement?t:null;if(!r)return{to:u=>{},end:()=>{}};let s=r.getBoundingClientRect(),d={origin:r.style.transformOrigin,transform:r.style.transform};return r.style.transformOrigin=`${e.x-s.left}px ${e.y-s.top}px`,{to:u=>void(r.style.transform=`scale(${(1/(1+n*Ie.pull*Math.max(0,u-o))).toFixed(4)})`),end:()=>{r.style.transformOrigin=d.origin,r.style.transform=d.transform}}}var Kn=null;function ja({at:t,keep:e,under:n=e,span:o,above:r,tune:s,work:d,change:u,...l}){let c={...qt,...s},b=l.from??c.from,f=l.colors!==void 0?l.colors:c.colors,M=Kn;Kn=null;let T=Va()&&!Tt?It():null,L=T&&c.look==="wave"?Ha():null;if(T&&L)return oo({point:t,keep:e,under:n,span:o,above:r,work:d,change:u,S:c,from:b,colors:f?.length?f:null,taken:M,engine:T,w:L});let B=T&&Ia();if(!T||!B)return M?.lean.end(),!1;Tt=!0;let N=e instanceof HTMLElement?e:null,F=N?.contains(document.activeElement)?document.activeElement:null;N&&(N.inert=!0);let{canvas:S,gl:v,at:R}=B,y=document.documentElement,U=innerWidth,X=innerHeight,W=Math.min(2,devicePixelRatio||1),K=M?.lean.canvas.isConnected?M:null,re=K?K.lean:Ya(t,o,e,r),se=K?.gather??0,j=K?.haze??0,Z=Ka(e,t,c.sink,se),te=()=>c.beat>0?Xt(c.beat):void 0,ee=f?.length?f:null,I=b==="center",ce=b==="left"||b==="right",ye=b==="bottom"||b==="right",O=c.wake>0&&!!ee,We=Math.max(.2,c.linger),we=O?We:Math.max(.2,Math.sqrt(4.6/c.tight)),Oe=Math.hypot(Math.max(t.x,U-t.x),Math.max(t.y,X-t.y))/X,_=I?{start:0,end:Oe+we}:{start:-.2,end:1+we+c.curve},ne=z(ce?t.y/X:t.x/U),ge=(C,$)=>{let V=ye?1-$:$;return ce?[V*U,C*X]:[C*U,V*X]},w=(C,$=0,V=0)=>{let ae=_.start+(_.end-_.start)*C,be=[],de=(Q,q)=>be.push(`${(Q-$).toFixed(1)}px ${(q-V).toFixed(1)}px`);if(I){let Q=[[-.02,-.02],[1.02,-.02],[1.02,1.02],[-.02,1.02],[-.02,-.02]];for(let[q,J]of Q)de(q*U,J*X);for(let q=0;q<=48;q++){let J=q/48*Math.PI*2;de(t.x+Math.cos(J)*ae*X,t.y+Math.sin(J)*ae*X)}return`polygon(evenodd, ${be.join(", ")})`}for(let Q=0;Q<=32;Q++){let q=-.02+1.04*Q/32,J=z((q-ne)/.5,-1,1);de(...ge(q,ae-c.curve*J*J))}return de(...ge(1.02,ae+3)),de(...ge(-.02,ae+3)),`polygon(${be.join(", ")})`},le=ce?U:X,Re=I?0:Math.max(0,c.soft)*.5*le/Math.sqrt(c.tight),me=Re>0?io({zone:Re,along:le,lag:c.curve*le,center:ne,sideways:ce,far:ye}):null,ze=((I?Oe:1+c.curve+Re/le)-_.start)/(_.end-_.start);S.width=Math.round(U*W),S.height=Math.round(X*W),S.style.width=`${U}px`,S.style.height=`${X}px`,v.viewport(0,0,S.width,S.height),v.uniform2f(R.uRes,S.width,S.height),v.uniform1f(R.uTight,c.tight),v.uniform2f(R.uTravel,_.start,_.end),v.uniform1f(R.uHue,B.hue),v.uniform1f(R.uBrightness,y.getAttribute("data-theme")==="dark"?c.dim:c.brightness),v.uniform1f(R.uSwell,c.swell),v.uniform1f(R.uCurve,c.curve),v.uniform1f(R.uCenter,ne),v.uniform1f(R.uFrom,Kr.indexOf(b)),v.uniform2f(R.uOrigin,t.x*W,t.y*W),v.uniform1f(R.uEdge,c.edge*W),v.uniform1f(R.uTones,c.tones),v.uniform1f(R.uWake,c.wake*W),v.uniform1f(R.uLine,Math.max(.5,c.line)*W),v.uniform1f(R.uDots,c.dots),v.uniform1f(R.uDpr,W),v.uniform1f(R.uLinger,We);let pe=I&&n?n.getBoundingClientRect():null,He=()=>{let C=n?.isConnected?n.getBoundingClientRect():null;if(!n||!C||C.width<=0)return;let $=Math.min(C.width/2,C.height/2,parseFloat(getComputedStyle(n).borderTopLeftRadius)||0);v.uniform4f(R.uUnder,(C.left+C.width/2)*W,(C.top+C.height/2)*W,C.width/2*W,C.height/2*W),v.uniform1f(R.uUnderR,$*W)};v.uniform4f(R.uUnder,0,0,0,0),pe&&He();let Je=pe?Math.max(Math.hypot(pe.left-t.x,pe.top-t.y),Math.hypot(pe.right-t.x,pe.top-t.y),Math.hypot(pe.left-t.x,pe.bottom-t.y),Math.hypot(pe.right-t.x,pe.bottom-t.y)):0,tt=[(Je+24)/(_.end*X),(Je+24)/(_.end*X)+.3/_.end].map(C=>z(C,0,.98)),xt=C=>1-ut(z((C-tt[0])/Math.max(.001,tt[1]-tt[0])));if(v.uniform1f(R.uStops,ee?1:0),ee)for(let C=0;C<4;C++)v.uniform3f(R[`uC${C}`],...qa(ee[C%ee.length]));let{a:ct,b:kt,c:oe,d:fe}=c.palette;v.uniform3f(R.uPalA,ct[0],ct[1],ct[2]),v.uniform3f(R.uPalB,kt[0],kt[1],kt[2]),v.uniform3f(R.uPalC,oe[0],oe[1],oe[2]),v.uniform3f(R.uPalD,fe[0],fe[1],fe[2]),v.clearColor(0,0,0,0),v.clear(v.COLOR_BUFFER_BIT),document.body.appendChild(S);let _e=c.hold>=c.strike,Fe="waiting",De=performance.now(),mt=0,Qe=0,ht=0,ot=1,nt=1,Be={gather:se,haze:j,progress:0,strength:0},at=null,Ue=[],vt=new Set,dt=()=>{at?.skipTransition(),re?.end(),re=null},Xe=C=>{dt(),C instanceof PointerEvent&&C.isPrimary&&C.button===0&&$a(C)},At=()=>{at=null;for(let C of Ue)C.cancel();Ue=[];for(let C of Pn)removeEventListener(C,Xe,!0);y.removeAttribute("data-sweep"),Oa(vt),e?.removeAttribute("data-sweep-kept"),Fe==="run"&&dt()},yt=()=>{ht=performance.now(),ot=Be.strength,nt=Be.gather,Fe="run"},Mt=()=>{Fe="turn",re?.still(),Fn(vt),y.setAttribute("data-sweep",""),pe&&e?.setAttribute("data-sweep-kept","");let C=Promise.resolve(),$=!1,V=document.startViewTransition(async()=>{C=Promise.resolve().then(u),$=!await Promise.race([C.then(()=>!0,()=>!0),Xt(Na).then(()=>!1)]),$||Fn(vt)});at=V,V.finished.catch(()=>{}).then(At),V.ready.then(()=>{if($){V.skipTransition(),C.catch(()=>{}).then(()=>{dt(),requestAnimationFrame(yt)});return}let ae=(q,J=0,Me=0)=>{try{let je=y.animate({clipPath:[w(0,J,Me),w(1,J,Me)]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:q});je.pause(),Ue.push(je)}catch{}},be=(q,J=0,Me=0)=>{if(!me)return!1;try{let je=$t=>{let sn=(_.start+(_.end-_.start)*$t)*le-me.crest,ln=ye?le-sn-me.length:sn;return ce?`${(ln-J).toFixed(1)}px ${-Me}px`:`${-J}px ${(ln-Me).toFixed(1)}px`},Ct=ce?`${me.length}px ${X}px`:`${U}px ${me.length}px`,Lt=`url("${me.url}")`,on=y.animate({maskImage:[Lt,Lt],maskSize:[Ct,Ct],maskRepeat:["no-repeat","no-repeat"],maskPosition:[je(0),je(1)]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:q});return on.pause(),Ue.push(on),!0}catch{return!1}},de=(q,J=0,Me=0)=>void(be(q,J,Me)||ae(q,J,Me));de("::view-transition-old(root)");let Q=re?.canvas.getBoundingClientRect();if(Q&&de("::view-transition-new(sweep-lean)",Q.left,Q.top),pe)try{let q=y.animate({opacity:[1,1,0,0],offset:[0,tt[0],tt[1],1]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:"::view-transition-old(sweep-keep)"});q.pause(),Ue.push(q)}catch{}for(let q of Pn)addEventListener(q,Xe,{capture:!0,passive:!0});yt()},()=>C.catch(()=>{}).then(()=>{dt(),yt()}))},zt=()=>{re?.end(),re=null,Z.end(),at?.skipTransition(),S.remove(),Tt=!1,N&&(N.inert=!1,F?.isConnected&&document.activeElement===document.body&&F.focus({preventScroll:!0}))};return Promise.all([d,Xt(c.gather)]).then(te).then(()=>{mt=performance.now(),Qe=Be.gather,Fe="snap"},zt),T.drive(()=>{if(!Tt)return!1;let C=performance.now(),{gather:$,haze:V,progress:ae,strength:be}=Be,de={along:0,ring:0};if(Fe==="waiting"||Fe==="snap"){let Q=z((C-De)/(c.gather+c.beat));if($=se+Math.max(0,c.hold-se)*ut(Q)*Q,V=_e?Math.max(j,Math.min(1,$)):j,be=(_e?1:.55)*ut(Q),ae=c.peek*ut(Q),Fe==="snap"){let q=Math.max(c.strike,Qe),J=q>0?c.snap*(1-Qe/q):0,Me=J>0?z((C-mt)/J):1;$=Qe+(q-Qe)*Xa(Me),V=j+(1-j)*ut(Me),be=Math.max(be,ut(Me)),Me>=1&&Mt()}}else if(Fe==="run"){let Q=C-ht,q=z(Q/c.run),J=Math.max(0,1-Q/c.release)**2;$=nt*J,V=Math.min(1,nt)*J;let Me=c.rippleRun>0?z(Q/c.rippleRun):1;de={along:Ie.peek+(1-Ie.peek)*(1-(1-Me)**2.4),ring:c.ripple*(1-Me)**1.2*ut(z(Q/c.ramp))},ae=c.peek+(1-c.peek)*(1-(1-q)**2.4),be=(O?1-ut(z((q-.7)/.3)):(1-q)**1.2)*(ot+(1-ot)*ut(z(Q/c.ramp)));for(let je of Ue)je.currentTime=z(ae)*1e3;if(at&&ae>=ze&&dt(),q>=1)return zt(),!1}return Be={gather:$,haze:V,progress:ae,strength:be},re?.lean($,V),Z.to($),re?.ripple(de.along,de.ring),v.uniform1f(R.uTime,(C-B.born)/1e3),v.uniform1f(R.uProgress,ae),v.uniform1f(R.uAlpha,z(be*c.alpha,0,1.5)),v.uniform1f(R.uUnderA,Fe==="run"?xt(ae):1),v.uniform1f(R.uDusk,z(c.dusk)*z($)),pe&&He(),v.clear(v.COLOR_BUFFER_BIT),v.drawArrays(v.TRIANGLE_STRIP,0,4),!0}),!0}function jn(t,e=qt.from){let n=t.getBoundingClientRect(),o=e==="center"&&t.matches('[role="slider"]'),r={x:o?n.right-n.height/2:n.left+n.width/2,y:n.top+n.height/2},s=0;for(let b of document.querySelectorAll("[data-sweep-above]"))s=Math.max(s,b.getBoundingClientRect().bottom);let d=s<r.y?s:0,u=e==="top"?{x:r.x,y:d}:e==="bottom"?{x:r.x,y:innerHeight}:e==="left"?{x:0,y:r.y}:e==="right"?{x:innerWidth,y:r.y}:r,l=e==="center"&&s<r.y?(r.y-s)/Ie.reach:1/0,c=o&&t.querySelector('[data-glass-slide="disc"]')||t;return{at:u,keep:t.closest("[data-sweep-keep]")??t,under:c,span:Math.min(innerWidth,innerHeight,l),above:d,from:e}}function Za(t,e=qt.from){if(typeof window>"u")return()=>{};let n=0,o=0,r=!1,s=[()=>{if(!t?.isConnected)return;let{at:l,keep:c,span:b,above:f}=jn(t,e);Ta(l,{span:b??Math.min(innerWidth,innerHeight),keep:c,above:f,skip:c&&(M=>M===c)})},()=>void(qt.look==="wave"&&Ha()?null:Ia())],d=()=>{if(r)return;let l=!Tt&&!Kn&&Va()&&It()?s.shift():void 0;if(l){try{l()}catch{}s.length&&u()}},u=()=>{typeof requestIdleCallback=="function"?o=requestIdleCallback(d,{timeout:2e3}):n=window.setTimeout(d,120)};return u(),()=>{r=!0,window.clearTimeout(n),o&&typeof cancelIdleCallback=="function"&&cancelIdleCallback(o)}}return lr(so);})();

/* Liquid Glass for the HarrisonCN profile: the shared core.
   The page turn is sweepPage from bilalgursen/liquid-glass (MIT), bundled as LGSweep.
   The backdrop follows Motionary's <mo-grid-glow>: a line grid that lights up where the light is. */
var LiquidGlass = (function () {
  "use strict";

  var DAWN = ["#5a3fd8", "#e0559e", "#ff8a5b", "#ffd9c2"];   // into glass: deep, vivid, light, pale
  var TIDE = ["#1f3a8a", "#3ea8f5", "#9fd8ff", "#eaf7ff"];   // back to the original
  var TURN = { edge: 30, tones: 0.15, linger: 0.3 };         // the docs landing page's own turn
  var GRID = 32;

  var CSS = [
    ":root{--lg-tint:rgba(255,255,255,.30);--lg-tint2:rgba(255,255,255,.08);--lg-hi:#fff;--lg-lo:rgba(255,255,255,.45);",
    "--lg-side:rgba(255,255,255,.6);--lg-sheen:rgba(255,255,255,.85);--lg-bounce:rgba(255,255,255,.45);--lg-edge:rgba(20,20,40,.10);",
    "--lg-shadow:0 30px 60px -28px rgba(40,30,90,.38),0 3px 10px -3px rgba(40,30,90,.14);--lg-line:rgba(20,20,40,.075);--lg-base:#eceef6;--lg-ink:#1d1d1f;--lg-aura:.42;--lg-flowop:.95}",
    "html.lg-dark{--lg-tint:rgba(255,255,255,.09);--lg-tint2:rgba(255,255,255,.015);--lg-hi:rgba(255,255,255,.75);--lg-lo:rgba(255,255,255,.18);",
    "--lg-side:rgba(255,255,255,.22);--lg-sheen:rgba(255,255,255,.3);--lg-bounce:rgba(255,255,255,.10);--lg-edge:rgba(0,0,0,.6);",
    "--lg-shadow:0 34px 70px -26px rgba(0,0,0,.85),0 3px 12px -3px rgba(0,0,0,.55);--lg-line:rgba(255,255,255,.06);--lg-base:#04040a;--lg-ink:#f5f5f7;--lg-aura:.26;--lg-flowop:1}",

    /* the button */
    ".lg-anchor{position:relative;display:block}",
    ".lg-anchor.lg-dock{position:fixed;right:24px;bottom:24px;z-index:2147483000}",
    ".lg-dock .lg-toggle{position:static}",
    ".lg-toggle{position:absolute;z-index:3;top:var(--lg-inset,18px);right:var(--lg-inset,18px);display:inline-flex;align-items:center;gap:8px;",
    "height:38px;padding:0 16px 0 13px;border-radius:999px;cursor:pointer;font:600 13px/1 -apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;",
    "letter-spacing:.01em;color:#fff;background:linear-gradient(160deg,rgba(255,255,255,.26),rgba(255,255,255,.06));",
    "-webkit-backdrop-filter:blur(16px) saturate(190%);backdrop-filter:blur(16px) saturate(190%);border:0;",
    "box-shadow:inset 0 1.5px 0 rgba(255,255,255,.75),inset 0 -1px 0 rgba(255,255,255,.18),inset 1px 0 0 rgba(255,255,255,.3),inset -1px 0 0 rgba(255,255,255,.3),",
    "inset 0 10px 16px -12px rgba(255,255,255,.5),0 0 0 .5px rgba(0,0,0,.4),0 10px 26px -10px rgba(0,0,0,.65);",
    "text-shadow:0 1px 2px rgba(0,0,0,.35);transition:transform .25s cubic-bezier(.2,.9,.3,1.3)}",
    ".lg-toggle.lg-on-light{color:#1d1d1f;text-shadow:none;background:linear-gradient(160deg,rgba(255,255,255,.8),rgba(255,255,255,.4));",
    "box-shadow:inset 0 1.5px 0 #fff,inset 0 -1px 0 rgba(255,255,255,.6),inset 0 10px 16px -12px #fff,0 0 0 .5px rgba(20,20,40,.14),0 10px 26px -12px rgba(40,30,90,.4)}",
    ".lg-toggle:hover{transform:scale(1.04)}",
    ".lg-toggle:active{transform:scale(.96)}",
    ".lg-toggle:focus-visible{outline:2px solid #3ea8f5;outline-offset:3px}",
    ".lg-toggle svg{width:16px;height:16px;flex:none}",
    ".lg-toggle[aria-busy=true]{cursor:progress}",
    /* on a card that draws its own button, the real one sits exactly over the drawn one */
    ".lg-toggle.lg-fit{left:var(--lg-x);top:var(--lg-y);right:auto;width:var(--lg-w);height:var(--lg-h);padding:0;justify-content:center;",
    "font-size:var(--lg-fs);gap:calc(var(--lg-fs) * .5)}",
    ".lg-anchor.lg-inline{display:inline-block;vertical-align:top}",
    ".lg-anchor.lg-inline>*{display:block}",
    ".lg-toggle.lg-cover{inset:0;width:auto;height:auto;padding:0;opacity:0;border-radius:var(--lg-cr,24px);background:none;box-shadow:none;-webkit-backdrop-filter:none;backdrop-filter:none}",
    ".lg-toggle.lg-cover:focus-visible{opacity:1;background:none;outline:3px solid #3ea8f5;outline-offset:-3px}",
    ".lg-toggle.lg-fit svg{width:calc(var(--lg-fs) * 1.15);height:calc(var(--lg-fs) * 1.15)}",

    /* the backdrop: colour far behind, a line grid, and light that flows along the grid */
    ".lg-bg{display:none}",
    "html.lg-on .lg-bg{display:block;position:fixed;inset:0;z-index:-1;pointer-events:none;overflow:hidden;background:var(--lg-base)}",
    ".lg-aura{position:absolute;inset:0;opacity:var(--lg-aura)}",
    ".lg-aura i{position:absolute;border-radius:50%;filter:blur(100px)}",
    ".lg-aura i:nth-child(1){width:48vmax;height:48vmax;left:-12vmax;top:-14vmax;background:#ff8a5b}",
    ".lg-aura i:nth-child(2){width:44vmax;height:44vmax;right:-14vmax;top:16vh;background:#7b6cf6}",
    ".lg-aura i:nth-child(3){width:40vmax;height:40vmax;left:22vw;bottom:-20vmax;background:#e0559e}",
    ".lg-aura i:nth-child(4){width:30vmax;height:30vmax;right:8vw;bottom:-10vmax;background:#3ea8f5}",
    ".lg-grid{position:absolute;inset:0;background-image:linear-gradient(to right,var(--lg-line) 1px,transparent 1px),linear-gradient(to bottom,var(--lg-line) 1px,transparent 1px);",
    "background-size:" + GRID + "px " + GRID + "px;background-position:center}",
    ".lg-flow,.lg-bloom{position:absolute;inset:0;opacity:var(--lg-flowop);",
    "-webkit-mask-image:radial-gradient(var(--lg-pr,260px) circle at var(--lg-px,50%) var(--lg-py,40%),#000,transparent 70%),radial-gradient(var(--lg-ar,34vmax) circle at var(--lg-ax,30%) var(--lg-ay,30%),rgba(0,0,0,.9),transparent 70%),radial-gradient(var(--lg-br,26vmax) circle at var(--lg-bx,70%) var(--lg-by,70%),rgba(0,0,0,.75),transparent 70%);",
    "mask-image:radial-gradient(var(--lg-pr,260px) circle at var(--lg-px,50%) var(--lg-py,40%),#000,transparent 70%),radial-gradient(var(--lg-ar,34vmax) circle at var(--lg-ax,30%) var(--lg-ay,30%),rgba(0,0,0,.9),transparent 70%),radial-gradient(var(--lg-br,26vmax) circle at var(--lg-bx,70%) var(--lg-by,70%),rgba(0,0,0,.75),transparent 70%)}",
    ".lg-bloom{filter:blur(5px);opacity:calc(var(--lg-flowop) * .9)}",
    ".lg-lines{position:absolute;inset:0;background:linear-gradient(115deg,#ff8a5b,#e0559e,#7b6cf6,#3ea8f5,#7b6cf6,#e0559e,#ff8a5b);background-size:300% 300%;",
    "-webkit-mask-image:linear-gradient(to right,#000 1px,transparent 1px),linear-gradient(to bottom,#000 1px,transparent 1px);mask-image:linear-gradient(to right,#000 1px,transparent 1px),linear-gradient(to bottom,#000 1px,transparent 1px);",
    "-webkit-mask-size:" + GRID + "px " + GRID + "px;mask-size:" + GRID + "px " + GRID + "px;-webkit-mask-position:center;mask-position:center}",
    ".lg-bloom .lg-lines{-webkit-mask-image:linear-gradient(to right,#000 2px,transparent 2px),linear-gradient(to bottom,#000 2px,transparent 2px);mask-image:linear-gradient(to right,#000 2px,transparent 2px),linear-gradient(to bottom,#000 2px,transparent 2px)}",
    "@media (prefers-reduced-motion:no-preference){",
    "html.lg-on .lg-aura i{animation:lg-drift 28s ease-in-out infinite alternate}",
    "html.lg-on .lg-aura i:nth-child(2){animation-duration:34s;animation-delay:-8s}",
    "html.lg-on .lg-aura i:nth-child(3){animation-duration:31s;animation-delay:-15s}",
    "html.lg-on .lg-aura i:nth-child(4){animation-duration:37s;animation-delay:-4s}",
    "html.lg-on .lg-lines{animation:lg-hue 16s linear infinite}",
    "@keyframes lg-drift{to{transform:translate(6vmax,4vmax) scale(1.12)}}",
    "@keyframes lg-hue{to{background-position:300% 0}}}",

    /* the material */
    "html.lg-on .lg-glass{border-radius:var(--lg-r,22px)!important;border-color:transparent!important;",
    "background:radial-gradient(130% 90% at var(--mx,28%) var(--my,-8%),rgba(255,255,255,.26),transparent 52%),linear-gradient(158deg,var(--lg-tint),var(--lg-tint2) 60%,var(--lg-tint))!important;",
    "-webkit-backdrop-filter:blur(12px) saturate(210%) brightness(1.05);backdrop-filter:blur(12px) saturate(210%) brightness(1.05);",
    "box-shadow:inset 0 2px 0 -.5px var(--lg-hi),inset 0 -1.5px 0 -.5px var(--lg-lo),inset 1.5px 0 0 -.5px var(--lg-side),inset -1.5px 0 0 -.5px var(--lg-side),",
    "inset 10px 12px 22px -16px rgba(255,138,91,.55),inset -10px -12px 22px -16px rgba(62,168,245,.55),inset 0 0 0 1px rgba(255,255,255,.06),",
    "inset 0 30px 44px -32px var(--lg-sheen),inset 0 -36px 46px -38px var(--lg-bounce),0 0 0 .5px var(--lg-edge),var(--lg-shadow)!important;",
    "transition:background-position .3s ease}",
    "html.lg-on img.lg-glass{transform:translateZ(0)}"
  ].join("\n");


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

  /* Card SVGs lose their solid fill so the glass shows through. */
  function glassify(svg) {
    var vb = /viewBox="0 0 ([\d.]+) ([\d.]+)"/.exec(svg);
    var out = svg.replace(/(<g clip-path="url\(#tile\)">\s*<rect width="[\d.]+" height="[\d.]+" )fill="[^"]*"/, '$1fill="none"')
      .replace(/"#e3e3e8"/g, '"rgba(29,29,31,.08)"')
      .replace(/"#(?:1c1c1e|1f1f23)"/g, '"rgba(255,255,255,.09)"');
    return { uri: "data:image/svg+xml;charset=utf-8," + encodeURIComponent(out), w: vb ? +vb[1] : 1280 };
  }

  /* ---------------------------------------------------------------- refraction
     A displacement map per size: inside a bezel along the rounded edge the backdrop is
     sampled further in, so whatever is behind bends at the rim, the way a thick lens does.
     Three passes at slightly different strengths split red, green and blue at the edge. */
  var refractOK = !!(navigator.userAgentData && navigator.userAgentData.brands &&
    navigator.userAgentData.brands.some(function (b) { return /Chromium|Chrome|Edge/.test(b.brand); }));
  var defs = null, filters = new Map();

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

  function dispMap(w, h, r, bezel) {
    var k = Math.min(1, 420 / Math.max(w, h));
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
        var i = (y * W + x) * 4;
        d[i] = 128 - nx * m * 127; d[i + 1] = 128 - ny * m * 127; d[i + 2] = 128; d[i + 3] = 255;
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
    var NS = "http://www.w3.org/2000/svg";
    var f = document.createElementNS(NS, "filter");
    f.setAttribute("id", id);
    f.setAttribute("x", "0"); f.setAttribute("y", "0"); f.setAttribute("width", w); f.setAttribute("height", h);
    f.setAttribute("filterUnits", "userSpaceOnUse");
    f.setAttribute("color-interpolation-filters", "sRGB");
    var M = function (t, at) { f.appendChild(el(t, at, null, SVGNS)); };
    var RED = "1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0", GREEN = "0 0 0 0 0 0 1 0 0 0 0 0 0 0 0 0 0 0 1 0", BLUE = "0 0 0 0 0 0 0 0 0 0 0 0 1 0 0 0 0 0 1 0";
    M("feImage", { href: dispMap(w, h, r, bezel), x: "0", y: "0", width: w, height: h, preserveAspectRatio: "none", result: "map" });
    M("feDisplacementMap", { in: "SourceGraphic", in2: "map", scale: s.toFixed(1), xChannelSelector: "R", yChannelSelector: "G", result: "dr" });
    M("feColorMatrix", { in: "dr", type: "matrix", values: RED, result: "r" });
    M("feDisplacementMap", { in: "SourceGraphic", in2: "map", scale: (s * 0.86).toFixed(1), xChannelSelector: "R", yChannelSelector: "G", result: "dg" });
    M("feColorMatrix", { in: "dg", type: "matrix", values: GREEN, result: "g" });
    M("feDisplacementMap", { in: "SourceGraphic", in2: "map", scale: (s * 0.72).toFixed(1), xChannelSelector: "R", yChannelSelector: "G", result: "db" });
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
    var id = filterFor(w, h, r);
    el.style.setProperty("backdrop-filter", "blur(8px) saturate(210%) brightness(1.06) url(#" + id + ")");
  }

  /* ---------------------------------------------------------------- the light */
  function Light(bg) {
    var px = innerWidth / 2, py = innerHeight * 0.4, tx = px, ty = py, id = 0, t0 = performance.now();
    var still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    function move(e) { tx = e.clientX; ty = e.clientY; }
    function frame(now) {
      id = requestAnimationFrame(frame);
      if (document.hidden) return;
      var t = (now - t0) / 1000, W = innerWidth, H = innerHeight;
      px += (tx - px) * 0.12; py += (ty - py) * 0.12;
      var ax = W * (0.5 + 0.38 * Math.sin(t * 0.13)), ay = H * (0.5 + 0.34 * Math.sin(t * 0.21 + 1.3));
      var bx = W * (0.5 + 0.4 * Math.cos(t * 0.09 + 2.1)), by = H * (0.5 + 0.36 * Math.cos(t * 0.17));
      var s = bg.style;
      s.setProperty("--lg-px", px.toFixed(1) + "px"); s.setProperty("--lg-py", py.toFixed(1) + "px");
      s.setProperty("--lg-ax", ax.toFixed(1) + "px"); s.setProperty("--lg-ay", ay.toFixed(1) + "px");
      s.setProperty("--lg-bx", bx.toFixed(1) + "px"); s.setProperty("--lg-by", by.toFixed(1) + "px");
      s.setProperty("--lg-pr", (240 + 30 * Math.sin(t * 1.7)).toFixed(0) + "px");
    }
    return {
      start: function () {
        if (still || id) return;
        addEventListener("pointermove", move, { passive: true });
        id = requestAnimationFrame(frame);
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
    var on = false, busy = false, saved = [], ro = null, btn = null, bg = null, light = null, glassed = [];
    var cache = new Map();
    var sweep = cfg.sweep || (typeof LGSweep !== "undefined" ? LGSweep : null);

    function load(url) {
      if (!cache.has(url)) cache.set(url, cfg.get(url).then(glassify).then(function (g) {
        var im = new Image(); im.src = g.uri;
        return (im.decode ? im.decode() : Promise.resolve()).then(function () { return g; }, function () { return g; });
      }));
      return cache.get(url);
    }

    function ensureBg() {
      if (bg && bg.isConnected) return bg;
      bg = document.createElement("div");
      bg.className = "lg-bg"; bg.setAttribute("aria-hidden", "true");
      bg.appendChild(el("div", { class: "lg-aura" }, [el("i"), el("i"), el("i"), el("i")]));
      bg.appendChild(el("div", { class: "lg-grid" }));
      bg.appendChild(el("div", { class: "lg-bloom" }, [el("div", { class: "lg-lines" })]));
      bg.appendChild(el("div", { class: "lg-flow" }, [el("div", { class: "lg-lines" })]));
      document.body.prepend(bg);
      light = Light(bg);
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
      var r = el.dataset.lgR != null ? +el.dataset.lgR : radiusOf(el, vbw);
      if (vbw) el.style.setProperty("--lg-r", r.toFixed(1) + "px");
      else if (r < 12) { r = Math.min(18, el.offsetHeight / 2); el.style.setProperty("--lg-r", r.toFixed(1) + "px"); }
      else el.style.setProperty("--lg-r", r.toFixed(1) + "px");
      refract(el, r);
    }

    /* Fetch, glassify and decode every card before the page turns. Never rejects. */
    function prepare() {
      var jobs = cfg.cards().map(function (img) {
        return Promise.all(cfg.items(img).map(function (it) {
          var url = cfg.urlOf(it.el.getAttribute(it.attr));
          return url ? load(url).then(function (g) { return { el: it.el, attr: it.attr, g: g, img: img }; }, function () { return null; }) : null;
        }));
      });
      return Promise.all(jobs).then(function (rows) { return [].concat.apply([], rows).filter(Boolean); }, function () { return []; });
    }

    function apply(ready) {
      root.classList.toggle("lg-dark", cfg.isDark());
      ensureBg();
      var cardEls = cfg.cards(), waits = [];
      (ready || []).forEach(function (d) {
        saved.push({ el: d.el, attr: d.attr, old: d.el.getAttribute(d.attr) });
        d.el.setAttribute(d.attr, d.g.uri);
        if (d.el === d.img) d.img.dataset.lgVbw = d.g.w;
        if (d.el === d.img && d.img.decode) waits.push(d.img.decode().catch(function () {}));
      });
      var els = cardEls.concat(cfg.chrome ? cfg.chrome() : []);
      els.forEach(function (el) {
        el.classList.add("lg-glass");
        el.addEventListener("pointermove", track);
        glassed.push(el);
      });
      root.classList.add("lg-on");
      on = true;
      ro = new ResizeObserver(function (es) { es.forEach(function (e) { shape(e.target); }); });
      glassed.forEach(function (el) { shape(el); ro.observe(el); });
      light.start();
      sync();
      return Promise.race([Promise.all(waits), new Promise(function (r) { setTimeout(r, 180); })]);
    }

    function restore() {
      saved.forEach(function (d) { d.el.setAttribute(d.attr, d.old); });
      saved = [];
      if (ro) { ro.disconnect(); ro = null; }
      glassed.forEach(function (el) {
        el.classList.remove("lg-glass"); el.removeEventListener("pointermove", track);
        ["--lg-r", "--mx", "--my", "backdrop-filter"].forEach(function (p) { el.style.removeProperty(p); });
        delete el.dataset.lgVbw;
      });
      glassed = [];
      if (light) light.stop();
      root.classList.remove("lg-on", "lg-dark");
      on = false;
      sync();
    }

    function sync() {
      if (!btn) return;
      btn.setAttribute("aria-pressed", String(on));
      btn.querySelector("span").textContent = on ? "Original" : "Liquid Glass";
      btn.title = on ? "Back to the original look" : "Turn this page into Liquid Glass (only in this tab)";
      btn.classList.toggle("lg-on-light", on ? !cfg.isDark() : !!cfg.firstIsLight());
    }

    /* The turn: the page leans in towards the button, a wave of colour opens from it
       across the whole screen, and the page on the other side is the other look. */
    function toggle(animated) {
      if (busy) return;
      busy = true;
      if (btn) btn.setAttribute("aria-busy", "true");
      var going = !on, ready = null;
      var work = going ? prepare().then(function (r) { ready = r; }) : Promise.resolve();
      var done = function () {
        var p = going ? apply(ready) : (restore(), undefined);
        busy = false;
        if (btn) btn.removeAttribute("aria-busy");
        return p;
      };
      var played = false;
      if (animated !== false && sweep && btn) {
        try {
          var f = sweep.sweepFrom(btn, "center");
          played = sweep.sweepPage({ at: f.at, keep: f.keep, under: f.under, span: f.span, above: f.above, from: "center",
            colors: going ? DAWN : TIDE, tune: TURN, work: work, change: done });
        } catch (e) { console.warn("[Liquid Glass] the turn could not play", e); played = false; }
      }
      if (!played) work.then(done);
    }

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
      var spot = typeof cfg.spot === "function" ? cfg.spot(first) : cfg.spot;
      if (spot) btn.classList.add(spot.cover ? "lg-cover" : "lg-fit");
      var inset = function () {
        var cw = first.clientWidth;
        anchor.style.setProperty("--lg-inset", Math.max(10, cw * 0.022).toFixed(0) + "px");
        if (!spot || !cw || spot.cover) return;
        var a = anchor.getBoundingClientRect(), r = first.getBoundingClientRect(), ch = first.clientHeight || cw * spot.ratio;
        var st = anchor.style;
        st.setProperty("--lg-x", (r.left - a.left + spot.x * cw).toFixed(1) + "px");
        st.setProperty("--lg-y", (r.top - a.top + spot.y * ch).toFixed(1) + "px");
        st.setProperty("--lg-w", (spot.w * cw).toFixed(1) + "px");
        st.setProperty("--lg-h", (spot.h * ch).toFixed(1) + "px");
        st.setProperty("--lg-fs", Math.max(11, spot.fs * cw).toFixed(1) + "px");
      };
      inset();
      new ResizeObserver(inset).observe(first);
      first.addEventListener("load", function () { inset(); sync(); });
      btn.addEventListener("click", function (e) { e.preventDefault(); e.stopPropagation(); toggle(); });
      btn.addEventListener("pointerenter", warm);
      btn.addEventListener("focus", warm);
      if (sweep && sweep.warmSweep) { try { sweep.warmSweep(btn, "center"); } catch (e) {} }
      sync();
    }

    /* Glass whatever the page adds while it is on (GitHub loads parts of the profile late). */
    function adopt(els) {
      if (!on) return;
      els.forEach(function (el) {
        if (glassed.indexOf(el) >= 0) return;
        el.classList.add("lg-glass"); el.addEventListener("pointermove", track);
        glassed.push(el); shape(el); if (ro) ro.observe(el);
      });
    }

    /* Do the slow part of the first press ahead of time: fetch and glass every card, decode the
       pictures and build the hidden background, so a press only has to swap them in. */
    var warming = null;
    function warm() {
      if (warming) return warming;
      if (on || busy) return Promise.resolve();
      ensureBg();
      warming = prepare().then(function () { warming = null; }, function () { warming = null; });
      return warming;
    }

    return {
      mount: mount, toggle: toggle, restore: restore, adopt: adopt, sync: sync, warm: warm,
      isOn: function () { return on; },
      reapply: function () { if (!on) return; restore(); prepare().then(apply); },
      button: function () { return btn; }
    };
  }

  return { create: create, CSS: CSS };
})();

/* The GitHub side: finds the README cards on github.com/HarrisonCN and glasses GitHub's own page. */
(function () {
  "use strict";
  var OWNER = "harrisoncn";
  /* On the hero card the button sits just right of the round download button drawn into the card,
     as fractions of the card, so the two keep their places at any width. */
  var VERSION = "2.7.0";
  /* the round download button drawn into the hero (1280x720): centre and radius, as fractions of the picture */
  var DL = { cx: 1006 / 1280, cy: 64 / 720, r: 28 / 1280 };
  var HERO = { x: 0.81875, y: 0.05, w: 0.153125, h: 0.077778, fs: 0.015625, ratio: 0.5625 };
  var onProfile = function () { return location.pathname.replace(/\/+$/, "").toLowerCase() === "/" + OWNER; };

  var PAGE = [
    "html.lg-on,html.lg-on body{background:transparent!important}",
    "html.lg-on[data-color-mode],html.lg-on [data-color-mode]{",
    "--bgColor-default:transparent!important;--bgColor-muted:var(--lg-tint2)!important;--bgColor-inset:transparent!important;",
    "--color-canvas-default:transparent!important;--color-canvas-subtle:var(--lg-tint2)!important;--color-canvas-inset:transparent!important;",
    "--borderColor-default:var(--lg-lo)!important;--borderColor-muted:var(--lg-lo)!important;--color-border-default:var(--lg-lo)!important;--color-border-muted:var(--lg-lo)!important;",
    "--button-default-bgColor-rest:var(--lg-tint)!important;--button-default-bgColor-hover:var(--lg-tint)!important;--button-default-borderColor-rest:var(--lg-lo)!important;",
    "--header-bgColor:transparent!important;--overlay-bgColor:var(--lg-base)!important}",
    /* small parts: glass by CSS alone */
    "html.lg-on .btn,html.lg-on .Counter,html.lg-on .Label,html.lg-on .AppHeader-button,html.lg-on .AppHeader-search-whenNarrow,html.lg-on .UnderlineNav-item.selected{",
    "background:linear-gradient(158deg,var(--lg-tint),var(--lg-tint2))!important;-webkit-backdrop-filter:blur(12px) saturate(180%);backdrop-filter:blur(12px) saturate(180%);",
    "border-color:transparent!important;box-shadow:inset 0 1px 0 var(--lg-hi),inset 0 -1px 0 var(--lg-lo),0 0 0 .5px var(--lg-edge)!important}",
    "html.lg-on .avatar-user{box-shadow:0 0 0 1px var(--lg-lo),0 0 0 7px var(--lg-tint2),0 0 0 7.5px var(--lg-side),var(--lg-shadow)!important}",
    "html.lg-on .Box-header,html.lg-on .Box-row,html.lg-on .Box-body,html.lg-on .markdown-body{background:transparent!important;border-color:var(--lg-lo)!important}",
    "html.lg-on .markdown-body,html.lg-on .markdown-body p{color:var(--lg-ink)}",
    "html.lg-on .Box:has(article.markdown-body){background:transparent!important;border-color:transparent!important;box-shadow:none!important}",
    "html.lg-on .AppHeader.lg-glass,html.lg-on header.Header.lg-glass{position:relative;z-index:30}"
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
  function urlOfImg(i) { return rawUrl(i.getAttribute("data-canonical-src")) || rawUrl(i.getAttribute("src")) || rawUrl(i.currentSrc); }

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

  var css = LiquidGlass.CSS + "\n" + PAGE;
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
    t0 = Date.now(); place(); mark();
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
  function mark() {
    var a = document.querySelector('article.markdown-body a[href$="liquid-glass.user.js"]');
    if (a && !a.hasAttribute("data-lg-running")) {
      a.setAttribute("data-lg-running", VERSION);
      a.title = "Liquid Glass " + VERSION + " is running. The round button reinstalls or updates it.";
    }
  }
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
