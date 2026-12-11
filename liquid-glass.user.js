// ==UserScript==
// @name         HarrisonCN · Liquid Glass
// @namespace    https://github.com/HarrisonCN
// @version      4.4.0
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
 * bundled below as LGTurn, the kit's own code taken whole (one change: a page that moves is pictured once, not again
 * every 120 ms): its numbers and its lean (glass-sweep.ts, glass-gather.ts, dom-snapshot.ts, engine.ts), and the wave it crosses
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
var LGTurn=(()=>{var Pn=Object.defineProperty;var li=Object.getOwnPropertyDescriptor;var ui=Object.getOwnPropertyNames;var ci=Object.prototype.hasOwnProperty;var hi=(t,e,a)=>e in t?Pn(t,e,{enumerable:!0,configurable:!0,writable:!0,value:a}):t[e]=a;var di=(t,e)=>{for(var a in e)Pn(t,a,{get:e[a],enumerable:!0})},fi=(t,e,a,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of ui(e))!ci.call(t,r)&&r!==a&&Pn(t,r,{get:()=>e[r],enumerable:!(i=li(e,r))||i.enumerable});return t};var mi=t=>fi(Pn({},"__esModule",{value:!0}),t);var $e=(t,e,a)=>hi(t,typeof e!="symbol"?e+"":e,a);var xs={};di(xs,{canTurn:()=>Zo,turnPage:()=>bs,warm:()=>ws});var pi=["TopLeft","TopRight","BottomRight","BottomLeft"];function gi(t,e,a){let i=t.borderTopLeftRadius;return!i.includes("%")&&!i.includes(" ")&&i===t.borderTopRightRadius&&i===t.borderBottomRightRadius&&i===t.borderBottomLeftRadius?Math.min(parseFloat(i)||0,e/2,a/2):pi.map(r=>{let[s="0",d=s]=t[`border${r}Radius`].split(" ");return{x:Math.max(0,Kt(s,e)),y:Math.max(0,Kt(d,a))}})}var ho=t=>typeof t=="number"?t>0:t.some(e=>e.x>0&&e.y>0),bi=(t,e)=>typeof t=="number"?Math.max(0,t-e):t.map(a=>({x:Math.max(0,a.x-e),y:Math.max(0,a.y-e)})),xn=t=>!!t&&t!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(t)&&!/\/\s*0\)$/.test(t);function Gt(t,e){let a=[],i=0,r=0;for(let s=0;s<t.length;s++){let d=t[s];d==="("?i++:d===")"?i--:d===e&&i===0&&(a.push(t.slice(r,s)),r=s+1)}return a.push(t.slice(r)),a.map(s=>s.trim()).filter(Boolean)}var Kt=(t,e)=>t.endsWith("%")?e*parseFloat(t)/100:parseFloat(t)||0;function tn(t,e){if(!t)return e/2;let a=/^calc\(([-\d.]+)% ([+-]) ([\d.]+)px\)$/.exec(t);return a?e*Number(a[1])/100+(a[2]==="-"?-1:1)*Number(a[3]):/^-?[\d.]/.test(t)?Kt(t,e):t==="left"||t==="top"?0:t==="right"||t==="bottom"?e:e/2}function oa(t,e,a){let[i,r,s,d]=Gt(t," ");return d?[i==="right"?e-tn(r,e):tn(r,e),s==="bottom"?a-tn(d,a):tn(d,a)]:((i==="top"||i==="bottom"||r==="left"||r==="right")&&([i,r]=[r,i]),[tn(i,e),tn(r,a)])}var ao=new WeakMap;function an(t,e=""){let a=ao.get(t);if(a&&a.key===e)return a.ok;let i=!1;try{let r=document.createElement("canvas");r.width=r.height=1;let s=r.getContext("2d",{willReadFrequently:!0});s&&(s.drawImage(t,0,0,1,1),s.getImageData(0,0,1,1),i=!0)}catch{}return ao.set(t,{key:e,ok:i}),i}var aa=new WeakMap;function ia(t,e){if(t.complete)return t.naturalWidth>0;if(!e)return!1;let a=aa.get(t);if(!a){let i=a=new Set;aa.set(t,i),t.addEventListener("load",()=>{aa.delete(t),i.forEach(r=>r())},{once:!0})}return a.add(e),!1}var wi=t=>{try{let e=new URL(t,location.href);return e.protocol==="data:"||e.protocol==="blob:"||e.origin===location.origin}catch{return!1}},Bn=new Map;function fo(t){let e=Bn.get(t);return e||(Bn.size>200&&Bn.clear(),e=new Image,wi(t)||(e.crossOrigin="anonymous"),e.decoding="async",e.src=t,Bn.set(t,e)),e}function ro(t,e,a,i,r,s,d){let u=d.objectFit,l=r.w,c=r.h;if(u!=="fill"){let L=Math.min(r.w/a,r.h/i),F=u==="cover"?Math.max(r.w/a,r.h/i):u==="none"?1:u==="scale-down"?Math.min(1,L):L;l=a*F,c=i*F}let[g,p]=oa(d.objectPosition,r.w-l,r.h-c),v=ho(s)||l>r.w+.5||c>r.h+.5;v&&(t.save(),t.beginPath(),t.roundRect(r.x,r.y,r.w,r.h,s),t.clip()),t.drawImage(e,r.x+g,r.y+p,l,c),v&&t.restore()}var oo=new WeakMap,io=!1;function xi(t,e,a,i,r,s){if(io)return;let d=`${a}|${s}|${Math.round(i.w)}x${Math.round(i.h)}`,u=oo.get(e);if(!u||u.key!==d){let l=e.cloneNode(!0),c=[e,...e.querySelectorAll("*")],g=[l,...l.querySelectorAll("*")];c.forEach((v,L)=>{let F=getComputedStyle(v),G=g[L];G.removeAttribute("class"),G.style.fill=F.fill,G.style.stroke=F.stroke,G.style.animation="none"}),l.setAttribute("xmlns","http://www.w3.org/2000/svg"),l.setAttribute("width",String(i.w)),l.setAttribute("height",String(i.h)),l.style.color=a;let p=new Image;p.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(l))}`,u={key:d,image:p},oo.set(e,u)}ia(u.image,r)&&(an(u.image)?t.drawImage(u.image,i.x,i.y,i.w,i.h):io=!0)}function so(t,e){let a=[];for(let i of t){let r=Gt(i," "),s=[];for(;r.length&&/^-?[\d.]+(%|px)$/.test(r[r.length-1]);)s.unshift(r.pop());if(!r.length)continue;let d=r.join(" ").replace(/currentcolor/gi,e);s.length||a.push({color:d,at:null,px:!1});for(let u of s)a.push({color:d,at:parseFloat(u),px:u.endsWith("px")})}return a.length>1?a:null}function mo(t,e){var F,G,z,B,E;let a=/^url\((['"]?)(.*)\1\)$/.exec(t);if(a)return{kind:"url",src:a[2]};let i=/^(repeating-)?(linear|radial)-gradient\(([\s\S]*)\)$/.exec(t);if(!i)return null;let r=!!i[1],s=Gt(i[3],","),d=(F=s[0])!=null?F:"",u=d.replace(/\bin\s+[\w-]+(\s+\w+\s+hue)?/i,"").trim(),l=u===""&&d!=="";if(i[2]==="linear"){let y=Math.PI,T="",w=l;if(/^to\s/.test(u)){let A=/top/.test(u)?"t":/bottom/.test(u)?"b":"",U=/left/.test(u)?"l":/right/.test(u)?"r":"";A&&U?T=A+U:y=(G={t:0,r:Math.PI/2,b:Math.PI,l:Math.PI*1.5}[A||U])!=null?G:Math.PI,w=!0}else if(/^-?[\d.]+(deg|grad|rad|turn)$/.test(u)){let A=parseFloat(u);y=u.endsWith("turn")?A*Math.PI*2:u.endsWith("grad")?A*Math.PI/200:u.endsWith("rad")?A:A*Math.PI/180,w=!0}let N=so(w?s.slice(1):s,e);return N&&{kind:"linear",repeating:r,stops:N,angle:y,corner:T}}let c=l||/^(circle|ellipse|closest-|farthest-|at\s|-?[\d.]+(px|%))/.test(u),[g="",p="center"]=c?u.split(/\s*\bat\s+/):[],v=(z=g.match(/-?[\d.]+(px|%)/g))!=null?z:[],L=so(c?s.slice(1):s,e);return L&&{kind:"radial",repeating:r,stops:L,circle:/circle/.test(g)||v.length===1,extent:(E=(B=/(closest|farthest)-(side|corner)/.exec(g))==null?void 0:B[0])!=null?E:"farthest-corner",size:v,at:p}}var Dn=new Map;function vi(t){let e=t.backgroundImage,a=/currentcolor/i.test(e)?`${e}|${t.color}`:e,i=Dn.get(a);return i||(Dn.size>300&&Dn.clear(),i=Gt(e,",").map(r=>mo(r,t.color)),Dn.set(a,i)),i}function lo(t){let e=/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/.exec(t);if(e)return`rgba(${e[1]}, ${e[2]}, ${e[3]}, 0)`;let a=/^([a-z-]+\([^/)]+?)\s*(\/[^)]*)?\)$/.exec(t);return a?`${a[1]} / 0)`:t}function uo(t,e,a,i=1){let r=t.map(g=>g.at===null?null:g.px?g.at/Math.max(e,1e-6):g.at/100);r[0]===null&&(r[0]=0),r[r.length-1]===null&&(r[r.length-1]=1);for(let g=1;g<r.length;g++){if(r[g]===null){let p=g;for(;r[p]===null;)p++;let v=r[g-1],L=Math.max(r[p],v);for(let F=g;F<p;F++)r[F]=v+(L-v)*(F-g+1)/(p-g+1)}r[g]=Math.max(r[g],r[g-1])}let s=[];t.forEach((g,p)=>{let v=r[p],L=t[p-1],F=t[p+1],G=!xn(g.color),z=G&&!!L&&xn(L.color),B=G&&!!F&&xn(F.color);z&&s.push([v,lo(L.color)]),B&&s.push([v,lo(F.color)]),!z&&!B&&s.push([v,g.color])});let d=s[0][0],u=s[s.length-1][0],l=u-d;if(a&&l>1e-4){let g=Math.floor(-d/l),p=Math.ceil((i-d)/l)-g;if(p>200)return null;let v=s;s=[];for(let L=g;L<g+p;L++)for(let[F,G]of v)s.push([F+L*l,G]);d+=g*l,u=d+p*l}let c=Math.max(u-d,.02/Math.max(e,1e-6));return{from:d,to:d+c,stops:s.map(([g,p])=>[Math.min(1,Math.max(0,(g-d)/c)),p])}}function po(t,e,a,i){var F;if(e.kind==="linear"){let G=e.angle;if(e.corner){let A=Math.atan2(i,a);G=(F={tr:A,br:Math.PI-A,bl:Math.PI+A,tl:-A}[e.corner])!=null?F:A}let z=Math.sin(G),B=Math.cos(G),E=Math.abs(a*z)+Math.abs(i*B),y=uo(e.stops,E,e.repeating);if(!y)return;let T=A=>a/2+z*E*(A-.5),w=A=>i/2-B*E*(A-.5),N=t.createLinearGradient(T(y.from),w(y.from),T(y.to),w(y.to));for(let[A,U]of y.stops)N.addColorStop(A,U);t.fillStyle=N,t.fillRect(0,0,a,i);return}let[r,s]=oa(e.at,a,i),d=[Math.abs(r),Math.abs(a-r)],u=[Math.abs(s),Math.abs(i-s)],l=e.extent.startsWith("closest")?Math.min:Math.max,c=l(...d),g=l(...u);if(e.size.length?(c=Kt(e.size[0],a),g=e.size[1]?Kt(e.size[1],i):c):e.circle?c=g=e.extent.endsWith("corner")?Math.hypot(c,g):l(c,g):e.extent.endsWith("corner")&&(c*=Math.SQRT2,g*=Math.SQRT2),c<.01||g<.01)return;let p=uo(e.stops,c,e.repeating,Math.hypot(Math.max(...d)/c,Math.max(...u)/g));if(!p)return;let v=Math.max(0,c*p.from),L=t.createRadialGradient(0,0,v,0,0,Math.max(c*p.to,v+.001));for(let[G,z]of p.stops)L.addColorStop(G,z);t.save(),t.translate(r,s),t.scale(1,g/c),t.fillStyle=L,t.fillRect(-r,-s*c/g,a,i*c/g),t.restore()}function yi(t,e,a,i,r){var c,g,p;let s=vi(e),d=Gt(e.backgroundSize,","),u=Gt(e.backgroundPosition,","),l=Gt(e.backgroundRepeat,",");for(let v=s.length-1;v>=0;v--){let L=s[v];if(!L)continue;let F=null,G=a.w,z=a.h;if(L.kind==="url"){if(F=fo(L.src),!ia(F,r)||!an(F))continue;G=F.naturalWidth,z=F.naturalHeight}let B=(c=d[v%d.length])!=null?c:"auto";if(B==="cover"||B==="contain"){let $=(B==="cover"?Math.max:Math.min)(a.w/G,a.h/z);G*=$,z*=$}else{let[$="auto",W="auto"]=Gt(B," "),se=G/z;$!=="auto"&&(G=Kt($,a.w)),W!=="auto"&&(z=Kt(W,a.h)),F&&$!=="auto"&&W==="auto"&&(z=G/se),F&&$==="auto"&&W!=="auto"&&(G=z*se)}if(!(G>=.5&&z>=.5))continue;let[E,y]=oa((g=u[v%u.length])!=null?g:"0% 0%",a.w-G,a.h-z),T=(p=l[v%l.length])!=null?p:"repeat",[w,N=w]=T.split(" "),A=T!=="repeat-y"&&w!=="no-repeat",U=T!=="repeat-x"&&N!=="no-repeat",I=a.x+E,X=a.y+y,ge=A?Math.floor((i.x-I)/G):0,V=A?Math.floor((i.x+i.w-I-.01)/G):0,ce=U?Math.floor((i.y-X)/z):0,fe=U?Math.floor((i.y+i.h-X-.01)/z):0;if(!((V-ge+1)*(fe-ce+1)>400))try{for(let $=ce;$<=fe;$++)for(let W=ge;W<=V;W++)t.save(),t.translate(I+W*G,X+$*z),F?t.drawImage(F,0,0,G,z):po(t,L,G,z),t.restore()}catch{t.restore()}}}function Mi(t,e,a,i,r,s,d,u){var y;let l=(y=e.textContent)!=null?y:"",c=l.replace(/\s+/g," ").trim();if(!c)return;u.selectNodeContents(e);let g=[...u.getClientRects()].filter(T=>T.width>.5);if(!g.some(d))return;let p=a.textTransform;p==="uppercase"?c=c.toLocaleUpperCase(s):p==="lowercase"?c=c.toLocaleLowerCase(s):p==="capitalize"&&(c=c.replace(/(^|\s)(\S)/g,(T,w,N)=>w+N.toUpperCase()));let v=a.direction==="rtl";t.font=`${a.fontStyle} ${a.fontWeight} ${a.fontSize} ${a.fontFamily}`,"letterSpacing"in t&&(t.letterSpacing=a.letterSpacing==="normal"?"0px":a.letterSpacing),t.direction=v?"rtl":"ltr",t.textAlign="left",t.fillStyle=a.color,t.textBaseline="alphabetic";let L=t.measureText("Hg\u0130\u015F"),F=L.fontBoundingBoxAscent,G=L.fontBoundingBoxDescent,z=t.measureText(" ").width,B=c.split(" "),E=0;g.forEach((T,w)=>{let N="";if(w===g.length-1)N=B.slice(E).join(" ");else for(;E<B.length;){let I=N?`${N} ${B[E]}`:B[E];if(N&&t.measureText(I).width>T.width+1)break;N=I,E++}if(!N||!d(T))return;let A=w===0&&!v&&/^\s/.test(l)&&T.width-t.measureText(N).width>z*.5?z:0,U=T.top-r+(T.height-(F+G))/2+F;t.fillText(N,T.left-i+A,U)})}var kt;function Si(t,e,a,i){let r=t.getTransform(),s=r.a,d=r.d,u=Math.max(0,Math.floor(e.x*s+r.e)),l=Math.max(0,Math.floor(e.y*d+r.f)),c=Math.min(t.canvas.width,Math.ceil((e.x+e.w)*s+r.e))-u,g=Math.min(t.canvas.height,Math.ceil((e.y+e.h)*d+r.f))-l;if(c<1||g<1)return;let p=Math.ceil(i*s*3);kt!=null||(kt=document.createElement("canvas")),kt.width=c+2*p,kt.height=g+2*p;let v=kt.getContext("2d");v&&(v.imageSmoothingEnabled=!1,v.drawImage(t.canvas,u,l,c,g,p,p,c,g),v.drawImage(kt,p,p,1,g,0,p,p,g),v.drawImage(kt,p+c-1,p,1,g,p+c,p,p,g),v.drawImage(kt,0,p,c+2*p,1,0,0,c+2*p,p),v.drawImage(kt,0,p+g-1,c+2*p,1,0,p+g,c+2*p,p),t.save(),t.beginPath(),t.roundRect(e.x,e.y,e.w,e.h,a),t.clip(),t.setTransform(1,0,0,1,0,0),t.globalAlpha=1,t.clearRect(u,l,c,g),t.filter=`blur(${i*s}px)`,t.drawImage(kt,u-p,l-p),t.restore())}function Ei(t,e){let a=t.maskImage||t.webkitMaskImage;if(!a||a==="none"||!a.includes("gradient(")||Gt(a,",").length!==1)return null;let i=t.maskSize||"auto",r=t.maskPosition||"0% 0%";if(i!=="auto"&&i!=="auto auto"||!/^(0%|0px) (0%|0px)$/.test(r))return null;let d=/gradient\(\s*(to\s+(left|right)\s*,|(90|270|-90)deg)/.test(a)?e.w:e.h,u=a.replace(/calc\(\s*(-?[\d.]+)%\s*([+-])\s*([\d.]+)px\s*\)/g,(c,g,p,v)=>`${d*Number(g)/100+(p==="-"?-1:1)*Number(v)}px`);if(u.includes("calc("))return null;let l=mo(u,t.color);return l&&l.kind!=="url"?l:null}var ra=[],bn=0;function Ri(t,e,a,i){var L;let r=t.getTransform(),s=Math.max(0,Math.floor(e.x*r.a+r.e)),d=Math.max(0,Math.floor(e.y*r.d+r.f)),u=Math.min(t.canvas.width,Math.ceil((e.x+e.w)*r.a+r.e))-s,l=Math.min(t.canvas.height,Math.ceil((e.y+e.h)*r.d+r.f))-d;if(u<1||l<1)return;let c=(L=ra[bn])!=null?L:ra[bn]=[document.createElement("canvas"),document.createElement("canvas")],g=c.map(F=>(F.width=u,F.height=l,F.getContext("2d"))),[p,v]=g;if(!p||!v)return void i();p.drawImage(t.canvas,s,d,u,l,0,0,u,l),t.save(),t.beginPath(),t.rect(e.x,e.y,e.w,e.h),t.clip(),bn++;try{i()}finally{bn--,t.restore()}v.drawImage(t.canvas,s,d,u,l,0,0,u,l);try{for(let[F,G]of[[p,"destination-out"],[v,"destination-in"]])F.globalCompositeOperation=G,F.setTransform(r.a,0,0,r.d,r.e-s+e.x*r.a,r.f-d+e.y*r.d),po(F,a,e.w,e.h),F.setTransform(1,0,0,1,0,0),F.globalCompositeOperation="source-over"}catch{return}t.save(),t.setTransform(1,0,0,1,0,0),t.globalAlpha=1,t.filter="none",t.clearRect(s,d,u,l),t.drawImage(c[0],s,d),t.globalCompositeOperation="lighter",t.drawImage(c[1],s,d),t.restore()}function Ti(t,e){let a=t.position!=="static",i=(a||e)&&t.zIndex!=="auto"&&parseInt(t.zIndex,10)||0;return i?[i<0?0:3,i]:[a||t.opacity!=="1"||t.transform!=="none"||t.filter!=="none"||t.isolation==="isolate"||(t.backdropFilter||"none")!=="none"?2:1,0]}function ki(t,e){var G,z,B,E;if(!t||t==="none")return null;let a=/^path\((?:[a-z-]+\s*,\s*)?["'](.*)["']\)$/s.exec(t);if(a){let y=new Path2D;return y.addPath(new Path2D(a[1]),new DOMMatrix().translate(e.x,e.y)),y}let i=/^inset\((.*)\)$/s.exec(t);if(!i)return null;let[r,s=""]=i[1].split(/\s+round\s+/),d=(y,T)=>y.endsWith("%")?parseFloat(y)/100*T:parseFloat(y)||0,u=r.trim().split(/\s+/),l=d(u[0],e.h),c=d((G=u[1])!=null?G:u[0],e.w),g=d((z=u[2])!=null?z:u[0],e.h),p=d((E=(B=u[3])!=null?B:u[1])!=null?E:u[0],e.w),v=Math.max(0,e.w-p-c),L=Math.max(0,e.h-l-g),F=new Path2D;return F.roundRect(e.x+p,e.y+l,v,L,Math.min(s?d(s.trim().split(/\s+/)[0],Math.min(v,L)):0,v/2,L/2)),F}var Ai=["Top","Right","Bottom","Left"],nn=(t,e)=>[2*t[0]-e[0],2*t[1]-e[1]],co=t=>t.width<=0||t.height<=0||t.width<=1&&t.height<=1,wn;function Ci(t){if((wn==null?void 0:wn.of)===t)return wn.is;let e;try{e=Intl.getCanonicalLocales(t)[0]}catch{}return wn={of:t,is:e},e}function Gn(t,e,a){let{origin:i,region:r,pinnedIn:s,skip:d,onStale:u,cacheKey:l=document.documentElement.className,found:c}=a,g=i.left,p=i.top,v=[],L=E=>!r||E.right>r.left&&E.left<r.right&&E.bottom>r.top&&E.top<r.bottom,F=Ci(document.documentElement.lang),G=document.createRange(),z=(E,y,T=!1,w=getComputedStyle(E),N)=>{if(d!=null&&d(E)||w.display==="none"||w.visibility==="hidden")return;let A=y*Number(w.opacity);if(A<.01)return;if(!T&&E!==e&&(w.position==="fixed"||w.position==="sticky")){v.push({element:E,opacity:y}),c==null||c.pinned.push(E);return}let U=()=>{let V=/flex|grid/.test(w.display),ce=[];if(w.contentVisibility==="hidden")return;let fe=E instanceof HTMLDetailsElement&&!E.open?E.querySelector(":scope > summary"):void 0;for(let $ of E.childNodes){if(fe!==void 0&&$!==fe)continue;if(!($ instanceof Element)){ce.push({node:$,childStyle:null,layer:1,z:0});continue}let W=getComputedStyle($),se;if(W.position!=="fixed"&&W.position!=="sticky"&&W.display!=="contents"&&(se=$.getBoundingClientRect(),co(se)||!L(se)))continue;let[we,he]=Ti(W,V);ce.push({node:$,childStyle:W,layer:we,z:he,rect:se})}ce.sort(($,W)=>$.layer-W.layer||$.z-W.z);for(let{node:$,childStyle:W,rect:se}of ce)W?z($,A,!1,W,se):$.nodeType===Node.TEXT_NODE&&(t.globalAlpha=A,Mi(t,$,w,g,p,F,L,G))};if(w.display==="contents"){U();return}let I=N!=null?N:E.getBoundingClientRect();if(co(I)||!L(I))return;if(c){if(T)c.touched=!0;else if(!c.loose){let V=E.style;c.loose=w.animationName!=="none"||w.backgroundImage!=="none"&&w.backgroundAttachment.includes("fixed")||!!V&&!!(V.transform||V.translate||V.rotate||V.scale)}}let X={x:I.left-g,y:I.top-p,w:I.width,h:I.height},ge=ki(w.clipPath,X);ge&&(t.save(),t.clip(ge));try{let V=Ei(w,X);V?Ri(t,X,V,()=>B(E,w,I,X,A,U)):B(E,w,I,X,A,U)}finally{ge&&t.restore()}},B=(E,y,T,w,N,A)=>{let U=gi(y,T.width,T.height),I=/blur\(([\d.]+)px\)/.exec(y.backdropFilter);I&&Si(t,w,U,Number(I[1])),t.globalAlpha=N;let X=y.backgroundClip!=="text";if(X&&xn(y.backgroundColor)&&(t.beginPath(),t.roundRect(w.x,w.y,w.w,w.h,U),t.fillStyle=y.backgroundColor,t.fill()),X&&y.backgroundImage!=="none"){let V={...w};r&&(V.x=Math.max(w.x,r.left-g),V.y=Math.max(w.y,r.top-p),V.w=Math.min(w.x+w.w,r.right-g)-V.x,V.h=Math.min(w.y+w.h,r.bottom-p)-V.y);let ce=y.backgroundAttachment.includes("fixed")?{x:-g,y:-p,w:innerWidth,h:innerHeight}:w;t.save(),t.beginPath(),t.roundRect(w.x,w.y,w.w,w.h,U),t.clip(),yi(t,y,ce,V,u),t.restore()}if(y.borderWidth!=="0px"){let V=Ai.map(re=>({width:parseFloat(y[`border${re}Width`])||0,line:y[`border${re}Style`],color:y[`border${re}Color`]})),[ce,fe,$,W]=V.map(re=>re.width),se=V.every(re=>re.width===ce&&re.line===V[0].line&&re.color===V[0].color),we=[[w.x,w.y],[w.x+w.w,w.y],[w.x+w.w,w.y+w.h],[w.x,w.y+w.h]],he=[[w.x+W,w.y+ce],[w.x+w.w-fe,w.y+ce],[w.x+w.w-fe,w.y+w.h-$],[w.x+W,w.y+w.h-$]];V.forEach(({width:re,line:We,color:Ce},q)=>{if(!(!(re>0)||We==="none"||!xn(Ce)||se&&q>0)){if(t.save(),t.beginPath(),se)t.roundRect(w.x+re/2,w.y+re/2,w.w-re,w.h-re,bi(U,re/2));else{let[oe,xe,te,Xe]=[we[q],we[(q+1)%4],he[(q+1)%4],he[q]];ho(U)&&(t.roundRect(w.x,w.y,w.w,w.h,U),t.clip(),t.beginPath());for(let[mt,ve]of[nn(oe,Xe),nn(xe,te),nn(te,xe),nn(Xe,oe)])t.lineTo(mt,ve);t.clip(),t.beginPath();let ot=[(oe[0]+Xe[0])/2,(oe[1]+Xe[1])/2],Le=[(xe[0]+te[0])/2,(xe[1]+te[1])/2];t.moveTo(...nn(ot,Le)),t.lineTo(...nn(Le,ot))}t.lineWidth=re,t.strokeStyle=Ce,t.setLineDash(We==="dashed"?[4,3]:[]),t.stroke(),t.restore()}})}if(E instanceof SVGSVGElement){xi(t,E,y.color,w,u,l);return}if(E instanceof HTMLCanvasElement){E.width&&E.height&&an(E)&&t.drawImage(E,w.x,w.y,w.w,w.h);return}if(E instanceof HTMLImageElement){let V=E.currentSrc||E.src;if(!V)return;let ce=E.complete&&E.naturalWidth&&an(E,V)?E:fo(V);ia(ce,u)&&an(ce,V)&&ro(t,ce,ce.naturalWidth,ce.naturalHeight,w,U,y);return}if(E instanceof HTMLVideoElement){E.readyState>=2&&E.videoWidth&&an(E,E.currentSrc)&&ro(t,E,E.videoWidth,E.videoHeight,w,U,y);return}let ge=E!==e&&y.overflow!=="visible"&&E!==document.body&&E!==document.documentElement;ge&&(t.save(),t.beginPath(),t.roundRect(w.x,w.y,w.w,w.h,U),t.clip()),A(),ge&&t.restore()};z(e,1);for(let E=0;E<v.length;E++){if(s){let y=v[E].element.getBoundingClientRect();if(!(y.right>s.left&&y.left<s.right&&y.bottom>s.top&&y.top<s.bottom))continue}z(v[E].element,v[E].opacity,!0)}t.globalAlpha=1}function vn(t,e,{omega:a,zeta:i},r){let s=t.x-e;if(i>.9995){let l=t.v+a*s,c=Math.exp(-a*r);t.x=e+(s+l*r)*c,t.v=(t.v-a*l*r)*c}else{let l=a*Math.sqrt(1-i*i),c=(t.v+i*a*s)/l,g=Math.exp(-i*a*r),p=Math.cos(l*r),v=Math.sin(l*r),L=(s*p+c*v)*g;t.x=e+L,t.v=g*l*(c*p-s*v)-i*a*L}let d=Math.max(1,Math.abs(e)),u=Math.abs(t.x-e)<5e-4*d&&Math.abs(t.v)<.005*d;return u&&(t.x=e,t.v=0),!u}var yn={amount:3.55,stack:3,select:.45,selectReach:1.6,selectSpread:1.2,selectLeave:.5,reach:1.65,spread:3,hold:.2,riseSpeed:60,fadeSpeed:5.5,spreadSpeed:5,cover:.9,coverUntil:.1,coverFadeSpeed:10,halo:.35},ue={line:1,band:.7,depth:.58,fall:1,soft:1,gain:1.8,dim:.65,under:.08,underFull:.24,reach:.55,reachMin:24,reachMax:96,near:.25,mid:.35,far:.4,bounce:.6,tint:1,fade:600},la={...yn,reach:.7,spread:.7,riseSpeed:24,coverUntil:.5},Li={hold:.05,riseSpeed:90,fadeSpeed:11,spreadSpeed:10},go={...yn,stack:3.5,hold:.5},Ms={...la,stack:go.stack,hold:go.hold},lt={on:!0,strength:.3,strengthDark:.16,press:1,size:.9,sizeMin:36,sizeMax:180,rise:.24,riseBounce:.2,fade:.42};var Oe={on:!0,smallUntil:72,smallReach:4,smallReachPerPx:.15,reach:3,reachPerPx:.04,reachMax:10,resistance:.55,follow:.18,followPerPx:5e-4,release:.5,releaseBounce:.42,stretch:.5,stretchPerSpeed:7e-5,stretchPerDrift:5e-5,smallStretchMax:.2,stretchMax:.12,driftIn:12,driftOut:10},Ft={on:!0,reach:1.2,reachMin:2,reachMax:6,light:.07,lightFade:1};function Fi(t){return Ft.on?Math.min(Math.max(Ft.reach*t,Ft.reachMin),Math.max(Ft.reachMin,Ft.reachMax)):0}var sa=new WeakSet;function bo(t,e,a=.55){return e>0?Math.sign(t)*e*(1-1/(Math.abs(t)*a/e+1)):0}var wo=(t,e,a)=>t+(e-t)*a,O=(t,e=0,a=1)=>Math.max(e,Math.min(a,t)),zn=(t,e,a)=>{let i=O((a-t)/(e-t));return i*i*(3-2*i)};var Pi=t=>!!t&&t!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(t)&&!/\/\s*0\)$/.test(t);function _n(t){for(let e=t;e;e=e.parentElement){let a=getComputedStyle(e).backgroundColor;if(Pi(a))return a}return getComputedStyle(document.documentElement).colorScheme.includes("dark")?"black":"white"}var Bi=120,xo=["uDrops[0]","uDrops[1]","uDrops[2]","uDrops[3]"],Di=`#version 300 es
in vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`,Gi=`#version 300 es
precision highp float;
uniform sampler2D uWas, uNext;
uniform vec4 uMix;
out vec4 o;
void main() {
  vec2 st = gl_FragCoord.xy / vec2(textureSize(uNext, 0)) + uMix.xy;
  o = mix(textureLod(uWas, st, 0.0), texelFetch(uNext, ivec2(gl_FragCoord.xy), 0), uMix.z);
}
`,zi=`#version 300 es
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
  // One glass over the other, the upper one's shadow falls across the line between the two, onto
  // the lower one's side, and the shared place (ny) there says "above my middle: no shadow": the
  // shadow would stop at the line. So stacked glasses each cast their own shadow whole, on both
  // sides of the line, as two that have not melted do (see share below). stacked: 0 for glasses
  // side by side, where nothing of this is done, to 1 for one right over the other.
  float stacked = 0.0;
  if (uNearCount > 0.0) {
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      vec4 n = uNear[i];
      float gapX = abs(n.x - uBodyX) - uHalf.x - n.z;
      float gapY = abs(n.y) - uHalf.y - n.w;
      stacked = max(stacked, smoothstep(0.0, 1.0, (gapY - gapX) / max(min(uHalf.y, n.w), 1e-3)));
    }
    if (stacked > 0.0) {
      bool alone = uBlobShape.y > 0.0 && uBlobLine.z > 0.5;
      vec2 nearAt = local - vec2(0.0, uShadowOffset);
      vec2 farAt = local - vec2(0.0, uShadowOffset * 1.6);
      float ownNear = 1.0 - smoothstep(-6.0, uShadowSoft, alone ? bodyShape(nearAt) : selfShape(nearAt));
      float ownFar = 1.0 - smoothstep(-10.0, uShadowSoft * 1.5, alone ? bodyShape(farAt) : selfShape(farAt));
      float ownFade = smoothstep(-0.1, 0.9, local.y / uHalf.y) * 0.92 + 0.08;
      float ownOutside = mix(smoothstep(-4.0, 14.0, mine), 1.0, uShadowFlush);
      float own = clamp((ownNear + ownFar) * uShadow * ownFade * ownOutside, 0.0, 0.85) * smoothstep(0.0, 14.0, border);
      sh = mix(sh, own, stacked);
    }
  }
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
    // (Stacked, each casts its own shadow on both sides: see stacked above.)
    outsideCol *= stacked > 0.0 ? mix(share, 1.0, stacked) : share;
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
`;function Ui(){let t=document.createElement("canvas"),e=t.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1});if(!e)return null;let a=(n,o)=>{let f=e.createShader(n);return f?(e.shaderSource(f,o),e.compileShader(f),f):null},i=a(e.VERTEX_SHADER,Di),r=a(e.FRAGMENT_SHADER,zi),s=e.createProgram();if(!i||!r||!s)return null;if(e.attachShader(s,i),e.attachShader(s,r),e.linkProgram(s),!e.getProgramParameter(s,e.LINK_STATUS)){for(let n of[i,r])e.getShaderParameter(n,e.COMPILE_STATUS)||console.warn("[liquid-glass] shader failed to compile",e.getShaderInfoLog(n));return null}e.useProgram(s),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW);let d=e.getAttribLocation(s,"a");e.enableVertexAttribArray(d),e.vertexAttribPointer(d,2,e.FLOAT,!1,0,0);let u=()=>{let n=document.createElement("canvas");return{canvas:n,ctx:n.getContext("2d")}},l=n=>{e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,n?e.LINEAR_MIPMAP_LINEAR:e.LINEAR)},c=n=>{let o=e.createTexture();return e.bindTexture(e.TEXTURE_2D,o),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array(4)),l(n),n&&e.generateMipmap(e.TEXTURE_2D),o},g=u(),p=(n,o,f,m)=>n.tex&&n.w===o&&n.h===f?(e.bindTexture(e.TEXTURE_2D,n.tex),!1):(n.tex&&e.deleteTexture(n.tex),n.tex=e.createTexture(),e.bindTexture(e.TEXTURE_2D,n.tex),l(m),e.texStorage2D(e.TEXTURE_2D,m?Math.floor(Math.log2(Math.max(o,f)))+1:1,e.RGBA8,o,f),n.w=o,n.h=f,!0),v=(n,o,f,m)=>{let x=o.width,b=o.height;if(p(n,x,b,f)&&(m=null),m&&g.ctx){let h=Math.min(x,Math.max(g.canvas.width,m.w)),C=Math.min(b,Math.max(g.canvas.height,m.h));(g.canvas.width!==h||g.canvas.height!==C)&&(g.canvas.width=h,g.canvas.height=C),m={x:Math.min(m.x,x-h),y:Math.min(m.y,b-C),w:h,h:C};let M=g.ctx;M.globalCompositeOperation="copy",M.imageSmoothingEnabled=!1,M.drawImage(o,m.x,m.y,m.w,m.h,0,0,m.w,m.h),e.texSubImage2D(e.TEXTURE_2D,0,m.x,b-m.y-m.h,e.RGBA,e.UNSIGNED_BYTE,g.canvas)}else m=null,e.texSubImage2D(e.TEXTURE_2D,0,0,0,e.RGBA,e.UNSIGNED_BYTE,o);return f&&e.generateMipmap(e.TEXTURE_2D),m!=null?m:null},L=u(),F=u();if(!L.ctx||!F.ctx)return null;let G=12,z=new Map,B=0,E=(n,o)=>{let f=u();return f.canvas.width=n,f.canvas.height=o,f},y=(n,o,f,m)=>{let x=`${n}x${o}|${f}x${m}`,b=z.get(x);if(!b){if(z.size>=G){let h="",C=1/0;for(let[H,K]of z)K.used<C&&([h,C]=[H,K.used]);let M=z.get(h);for(let H of M?[M.back,M.front]:[])H&&(H.canvas.width=H.canvas.height=0);z.delete(h)}z.set(x,b={back:E(n,o),front:null,used:0})}return f&&!b.front&&(b.front=E(f,m)),b.used=++B,b},T={most:2},w=(n,o)=>{var x,b,h,C,M;let f=n.refraction;if(!f||(x=n.blob)!=null&&x.material||O((b=f.blurMix)!=null?b:1)<1)return 0;let m=Math.max(0,(h=f.blur)!=null?h:0)*Math.min(1,Math.max(.05,(M=(C=n.tune)==null?void 0:C.frostEdge)!=null?M:1))*o;return m>0?O(Math.floor(Math.log2(m*.8)-.5),0,T.most):0},N=new Map,A=u();if(!A.ctx)return null;let U=[],I=new Map,X=.5,ge=new Set,V=.25,ce=2,fe=document.createElement("canvas"),$=fe.getContext("2d",{willReadFrequently:!0}),W=n=>{if(!$)return null;let o=Math.max(1,Math.round(n.width*V)),f=Math.max(1,Math.round(n.height*V));return(fe.width<o||fe.height<f)&&(fe.width=Math.max(fe.width,o),fe.height=Math.max(fe.height,f)),$.globalCompositeOperation="copy",$.imageSmoothingQuality="high",$.drawImage(n,0,0,n.width,n.height,0,0,o,f),$.getImageData(0,0,o,f).data},se=(n,o)=>{if(n.length!==o.length)return!0;for(let f=0;f<n.length;f++)if(Math.abs(n[f]-o[f])>ce)return!0;return!1},we,he=()=>{if(we!==void 0)return we;we=null;let n=a(e.FRAGMENT_SHADER,Gi),o=e.createProgram(),f=e.createFramebuffer();return!n||!o||!f||(e.attachShader(o,i),e.attachShader(o,n),e.bindAttribLocation(o,d,"a"),e.linkProgram(o),!e.getProgramParameter(o,e.LINK_STATUS))?null:(e.useProgram(o),e.uniform1i(e.getUniformLocation(o,"uWas"),4),e.uniform1i(e.getUniformLocation(o,"uNext"),5),e.useProgram(s),we={program:o,at:e.getUniformLocation(o,"uMix"),fbo:f,sure:!1})},re=n=>{[n.pic,n.next]=[n.next,n.pic],n.since=0},We=(n,o,f,m)=>{let x=he();if(!x)return re(n);if(e.activeTexture(e.TEXTURE4),e.bindTexture(e.TEXTURE_2D,n.was.tex),e.activeTexture(e.TEXTURE5),e.bindTexture(e.TEXTURE_2D,n.next.tex),e.activeTexture(e.TEXTURE2),p(n.pic,n.w,n.h,!0),e.bindFramebuffer(e.FRAMEBUFFER,x.fbo),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,n.pic.tex,0),!x.sure&&(x.sure=!0,e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE))return e.bindFramebuffer(e.FRAMEBUFFER,null),we=null,re(n);e.viewport(0,0,n.w,n.h),e.useProgram(x.program),e.uniform4f(x.at,n.dx,n.dy,o,0),e.drawArrays(e.TRIANGLES,0,3),e.bindFramebuffer(e.FRAMEBUFFER,null),e.useProgram(s),e.viewport(0,0,f,m),e.generateMipmap(e.TEXTURE_2D)},Ce=400,q=2e3,oe=!1,xe=!1,te={back:c(!0),front:c(!1)};e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,te.front),e.activeTexture(e.TEXTURE0);let Xe=120,ot={reach:48,after:600};e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!0),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),e.uniform1i(e.getUniformLocation(s,"uBack"),0),e.uniform1i(e.getUniformLocation(s,"uFront"),1),e.uniform1i(e.getUniformLocation(s,"uAround"),2);let Le={area:15e4,sigma:5,texel:2.5,most:3};e.uniform1i(e.getUniformLocation(s,"uFrostPic"),3);let mt=e.getUniformLocation(s,"uFrostPass"),ve=0,de={tex:null,fbo:null,w:0,h:0,broken:!1},xt=(n,o)=>{var x;if(de.broken)return!1;if(de.tex&&de.w>=n&&de.h>=o)return!0;let f=Math.max(de.w,n),m=Math.max(de.h,o);return de.tex&&e.deleteTexture(de.tex),de.tex=e.createTexture(),e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,de.tex),l(!1),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA8,f,m),(x=de.fbo)!=null||(de.fbo=e.createFramebuffer()),e.bindFramebuffer(e.FRAMEBUFFER,de.fbo),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,de.tex,0),de.broken=e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE,e.bindFramebuffer(e.FRAMEBUFFER,null),de.w=f,de.h=m,!de.broken},le=new Map,Me=n=>{var o;return le.has(n)||le.set(n,e.getUniformLocation(s,n)),(o=le.get(n))!=null?o:null},pe=[],Ie=[],ke=[],k=(n,o,f,m,x)=>{Ie.push(n),ke.push(f===void 0?1:m===void 0?2:x===void 0?3:4),pe.push(o,f!=null?f:0,m!=null?m:0,x!=null?x:0)},vt=new Map,Ve=()=>{for(let n=0;n<Ie.length;n++){let o=n*4,f=pe[o],m=pe[o+1],x=pe[o+2],b=pe[o+3],h=vt.get(Ie[n]);if(h&&h[0]===f&&h[1]===m&&h[2]===x&&h[3]===b)continue;h?[h[0],h[1],h[2],h[3]]=[f,m,x,b]:vt.set(Ie[n],h=[f,m,x,b]);let C=Me(Ie[n]);ke[n]===1?e.uniform1f(C,f):ke[n]===2?e.uniform2f(C,f,m):ke[n]===3?e.uniform3f(C,f,m,x):e.uniform4f(C,f,m,x,b)}},At=new WeakMap,Je=new Set,ht=window.matchMedia("(prefers-reduced-motion: reduce)"),dt=!1,Ke=document.createElement("canvas");Ke.width=Ke.height=1;let je=Ke.getContext("2d",{willReadFrequently:!0}),St=/^(?:#[0-9a-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^()]*\)|black|white|transparent)$/i,Qe=new Map,pt=n=>{if(!je)return[1,1,1,1];let o=St.test(n)&&!/currentcolor/i.test(n),f=o?Qe.get(n):void 0;if(f)return[f[0],f[1],f[2],f[3]];let m=document.createElement("span");m.style.color=n,document.body.appendChild(m);let x=getComputedStyle(m).color;m.remove(),je.clearRect(0,0,1,1),je.fillStyle=x,je.fillRect(0,0,1,1);let[b,h,C,M]=je.getImageData(0,0,1,1).data;return o&&(Qe.size>400&&Qe.clear(),Qe.set(n,[b/255,h/255,C/255,M/255])),[b/255,h/255,C/255,M/255]},be={x:0,y:0,active:!1,moved:!1,mix:0},ye={x:0,y:0,over:null,id:-1},et=new Map,zt=!1,Ye=n=>n.canvas.parentElement,Ut=n=>!!n.blob&&Math.abs(ye.x-(n.sx-n.bodyX+n.blob.x))<=n.blob.hx&&Math.abs(ye.y-(n.sy+n.blob.y))<=n.blob.hy,Xt=(n,o)=>{if((Math.abs(ye.x-o.sx)>o.hx||Math.abs(ye.y-o.sy)>o.hy)&&!Ut(o))return!1;if(o.free)return!0;let f=Ye(n);return!!f&&ye.over instanceof Node&&f.contains(ye.over)&&!f.matches(':disabled, [data-disabled], [aria-disabled="true"]')},Ht=n=>{let o=Ye(n);for(let[f,m]of et){let x=Ye(f);if(f!==n&&!m.free&&f.visible&&o&&x&&x!==o&&o.contains(x)&&Xt(f,m))return!1}return!0},qt=(n,o,f)=>{let m=et.get(n);if(!m)return!1;let x=m.press||m.key,b=lt.on&&x?lt.press:0;if(f){let h=m.glow.x!==b;return m.glow.x=b,m.glow.v=0,h}return vn(m.glow,b,x?{omega:2*Math.PI/Math.max(lt.rise,.01),zeta:O(1-lt.riseBounce,.05,1)}:{omega:2*Math.PI/Math.max(lt.fade,.01),zeta:1},o)},J=":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])",P=new Map,j=(n,o=!1)=>{if(o)return{...j(n),...Li};if(n<=0)return yn;if(n>=1)return la;let f={...yn};for(let m of Object.keys(f))f[m]=wo(yn[m],la[m],n);return f},ae=(n,o,f,m,x,b=!1,h=!1)=>{var Z;let C=Ye(n);if(!C)return null;let M=P.get(n);M||P.set(n,M={glow:{x:0,v:0},spread:{x:0,v:0},x:0,y:0,hold:0,level:0,small:0,height:0,by:-1,key:!1,choice:!1,halo:!1,brief:!1});let H=C.getBoundingClientRect();M.glow.x<.08&&(M.spread.x=M.spread.v=0),M.x=o===void 0?0:O(o-(H.left+H.width/2),-H.width/2,H.width/2),M.y=f===void 0?0:O(f-(H.top+H.height/2),-H.height/2,H.height/2),M.choice=!!m,M.halo=b,M.brief=h,M.height=((Z=m!=null?m:x)!=null?Z:C).offsetHeight,M.small=m?0:1-zn(2,2.4,(x!=null?x:C).offsetWidth/Math.max(M.height,1));let K=j(M.small,M.brief);return M.level=Math.min(Math.max(M.glow.x,0)+(m?K.select:1),K.stack),M.hold=K.hold,ze(),M},Se=(n,o,f)=>{let m=P.get(n);if(!m)return!1;if(f){let H=m.glow.x!==0;return m.glow.x=m.glow.v=m.spread.x=m.spread.v=m.hold=0,H}let x=m.by!==-1||m.key||m.hold>0,b=m.hold>0;m.hold=Math.max(0,m.hold-o);let h=j(m.small,m.brief),C=vn(m.glow,x?m.level:0,{omega:x?h.riseSpeed:h.fadeSpeed,zeta:1},o),M=vn(m.spread,x||m.glow.x>.004?1:0,{omega:h.spreadSpeed,zeta:1},o);return b||C||M&&m.glow.x>.004},De=n=>{var h;let o=P.get(n);if(!o||o.glow.x<=.004)return;let f=j(o.small,o.brief),m=Math.max(.5,(h=n.grow)!=null?h:1),x=O(o.spread.x),b=o.choice?f.selectReach+f.selectSpread*x:f.reach+f.spread*x;return{x:o.x/m,y:o.y/m,r:o.height*b,amount:Math.max(0,o.glow.x)*f.amount,blob:1,halo:o.halo?{around:"body",amount:f.halo}:void 0}},ie=new Map,ne=n=>{let o=ie.get(n);return o||ie.set(n,o={x:{x:0,v:0},y:{x:0,v:0},by:null,driftX:0,driftY:0,own:null,moved:"",scaled:""}),o},Q=(n,o)=>{let f=n.getBoundingClientRect();return{x:f.left+f.width/2-o.x.x,y:f.top+f.height/2-o.y.x}},Ee=(n,o)=>{o.by=null,n.held=!1},He=(n,o,f)=>{var Ue,Te,tt;let m=ie.get(n);if(!m&&n.grow===void 0)return!1;let x=Ye(n);if(!x)return!1;let b=m!=null?m:ne(n);b.by&&(n.pull!==!0||!Oe.on)&&Ee(n,b);let h=1,C=1,M=!1;if(f)b.x.x=b.x.v=b.y.x=b.y.v=b.driftX=b.driftY=0;else if(b.by||b.x.x!==0||b.y.x!==0||b.x.v!==0||b.y.v!==0||b.driftX!==0||b.driftY!==0){let _e=Math.max(x.offsetWidth,1),Ae=Math.max(x.offsetHeight,1),Ne=Math.max(_e,Ae),Fe=Ne<=Oe.smallUntil,Ct=0,Ze=0,Pe=b.by;if(Pe){let it=Q(x,b),en=Fe?Pe.nowX-Pe.x-(it.x-Pe.cx):Pe.nowX-O(Pe.nowX,it.x-_e/2,it.x+_e/2),Lt=Fe?Pe.nowY-Pe.y-(it.y-Pe.cy):Pe.nowY-O(Pe.nowY,it.y-Ae/2,it.y+Ae/2),pn=Fe?Oe.smallReach+Oe.smallReachPerPx*Ne:Math.min(Oe.reachMax,Oe.reach+Oe.reachPerPx*Ne);Ct=bo(en,pn,Oe.resistance),Ze=bo(Lt,pn,Oe.resistance),o>0&&(b.driftX+=((it.x-Pe.lastX)/o-b.driftX)*Math.min(1,o*Oe.driftIn),b.driftY+=((it.y-Pe.lastY)/o-b.driftY)*Math.min(1,o*Oe.driftIn)),Pe.lastX=it.x,Pe.lastY=it.y}else b.driftX=Math.abs(b.driftX)<1?0:b.driftX*Math.exp(-o*Oe.driftOut),b.driftY=Math.abs(b.driftY)<1?0:b.driftY*Math.exp(-o*Oe.driftOut);let Vt=Pe?{omega:2*Math.PI/(Oe.follow+Oe.followPerPx*Pe.size),zeta:1}:{omega:2*Math.PI/Oe.release,zeta:1-Oe.releaseBounce},nt=vn(b.x,Ct,Vt,o),Nt=vn(b.y,Ze,Vt,o),Ln=Fe?Oe.smallStretchMax:Oe.stretchMax,Ot=(it,en,Lt)=>Math.min(Ln,Oe.stretch*Math.abs(it.x)/en+Oe.stretchPerSpeed*Math.abs(it.v)+Oe.stretchPerDrift*Math.abs(Lt)),fn=Ot(b.x,_e,b.driftX),mn=Ot(b.y,Ae,b.driftY);h=(1+fn)/Math.sqrt(1+mn),C=(1+mn)/Math.sqrt(1+fn),M=!!Pe||nt||Nt||b.driftX!==0||b.driftY!==0}let H=Math.abs(b.x.x)>.01||Math.abs(b.y.x)>.01,K=`${b.x.x.toFixed(3)}px`,Z=`${b.y.x.toFixed(3)}px`,S=H?b.own?`calc(${b.own[0]} + ${K}) calc(${(Ue=b.own[1])!=null?Ue:"0px"} + ${Z})`:`${K} ${Z}`:"",_=(Te=n.grow)!=null?Te:1,Y=Math.abs(h-1)<1e-4&&Math.abs(C-1)<1e-4,D=Y?_===1?"":_.toFixed(4):`${(_*h).toFixed(5)} ${(_*C).toFixed(5)}`;(S!==b.moved||D!==b.scaled)&&(M=!0),S!==b.moved&&(x.style.translate=b.moved=S),D!==b.scaled&&(x.style.scale=b.scaled=D);let me=(tt=n.pulled)!=null?tt:n.pulled={x:0,y:0,sx:1,sy:1};return me.x=H?b.x.x:0,me.y=H?b.y.x:0,me.sx=Y?1:h,me.sy=Y?1:C,M},gt=n=>{let o=be.x-n.screenX,f=be.y-n.screenY,m=Math.hypot(o,f),x=n.cursorLight?be.mix:0;return{aim:x>0&&m>.5?Math.round(Math.atan2(f,o)*(360/Math.PI))*Math.PI/360:-Math.PI/2,mix:x}},_t=(n,o)=>{let f=lt.on&&o.pointerLight!==!1?O(n.glow.x):0;if(f<=0)return null;let m=.2126*o.surface[0]+.7152*o.surface[1]+.0722*o.surface[2],x=n.onBlob&&n.blob?Math.max(n.blob.hx,n.blob.hy):Math.max(o.hx,o.hy),b=O(lt.size*2*x,lt.sizeMin,Math.max(lt.sizeMin,lt.sizeMax));return[n.x,n.y,b,f*O(wo(lt.strengthDark,lt.strength,zn(.25,.6,m)))]},$t=4,cn=Array.from({length:$t},(n,o)=>["uNear","uNearShape","uNearTint","uNearLine","uNearLook","uNearShade","uNearMirror","uNearGlow","uNearLight"].map(f=>`${f}[${o}]`)),Yn=Array.from({length:$t},(n,o)=>`uNearPair[${o}]`),Bt=cn[0].length*4+2,Qt=n=>{var o,f;return n.refraction?n.strength*Math.max(0,(f=(o=n.tune)==null?void 0:o.mirror)!=null?f:1)*O((1-n.refraction.frost)/.4):0},Jo=n=>{let o=n.reflection?O(n.reflection.height*ue.reach,ue.reachMin,Math.max(ue.reachMin,ue.reachMax)):0;return{deep:Math.max(.01,ue.depth)*Math.max(1,Math.min(n.hx,n.hy,o||1/0)),reach:Qt(n)>0&&n.reflection?o:0,soft:Math.max(0,ue.soft)*o}},Et=new Map,Kn=new Set,En=!1,Qo=(n,o)=>{var h;let f=Ye(n);if(!f||!o||o.width<2||o.height<2)return null;let m=o.scale&&o.scale>0?o.scale:1,x=Math.max(0,Math.min(o.radius,o.hx-.5,o.hy-.5)),b=o.refraction?((h=o.band)!=null?h:0)*o.unit:0;return{v:n,m:o,host:f,g:m,sx:o.screenX,sy:o.screenY,x:o.screenX+o.bodyX*m,y:o.screenY,hx:Math.max(o.hx,.5*o.unit)*m,hy:Math.max(o.hy,.5*o.unit)*m,r:x*m,fr:Math.min(Math.max(x,b),Math.max(0,Math.min(o.hx,o.hy)-.5))*m,rest:Bi*o.unit*m,du:o.unit*m}},ba=n=>Number.parseInt(getComputedStyle(n).zIndex)||0,ei=(n,o,f,m,x)=>{var Ue,Te,tt,_e,Ae;let b=1/n.du,h=o.m,C=h.refraction,M=h.border?Math.max(0,(Ue=h.borderWidth)!=null?Ue:1):0,H=(Te=h.border)!=null?Te:h.color;x.push((o.x-n.sx)*b,(o.y-n.sy)*b,o.hx*b,o.hy*b),x.push(o.r*b,o.fr*b,Math.max(f*b,.001),Math.max(h.bevel,2)*o.du*b),x.push(h.color[0],h.color[1],h.color[2],C?O(C.frost):0),x.push(H[0],H[1],H[2],M>0?O((tt=h.borderAlpha)!=null?tt:1):0),x.push(((_e=C==null?void 0:C.refract)!=null?_e:0)*o.du*b,C?1:0,M*o.g*b,gt(h).aim),x.push(h.shadow*h.strength,h.shadowSoftness*o.du*b,h.shadowOffset*o.du*b,o.du*b);let K=Jo(h),Z=Qt(n.m);x.push(K.deep*o.g*b,K.reach*o.g*b,K.soft*o.g*b,Z>0?Qt(h)/Z:0);let S=(Ae=h.glow)!=null?Ae:De(o.v);S?x.push((o.sx+S.x*o.g-n.sx)*b,(o.sy+S.y*o.g-n.sy)*b,S.r*o.g*b,Math.max(0,S.amount)):x.push(0,0,1,0);let _=et.get(o.v),Y=_?_t(_,h):null;Y?x.push((o.sx+Y[0]*o.g-n.sx)*b,(o.sy+Y[1]*o.g-n.sy)*b,Y[2]*o.g*b,Y[3]):x.push(0,0,1,0);let[D,me]=[ba(n.host),ba(o.host)];x.push((D!==me?me>D:n.host.compareDocumentPosition(o.host)&Node.DOCUMENT_POSITION_FOLLOWING)?1:0,m)},ti=n=>{var h,C;let o=[],f=new Set;for(let M of Je){if(M.button!==!0||!M.visible)continue;f.add(M);let H=n.get(M);H===void 0&&n.set(M,H=M.lens(!1));let K=Qo(M,H);K&&o.push(K)}Kn=f;let m=new Set,x=new Set,b=new Set;for(let M of o){let H=[];for(let Y of o){if(Y===M||M.host.contains(Y.host)||Y.host.contains(M.host))continue;let D=Fi(Math.min(M.rest,Y.rest));if(D<=0)continue;let me=Math.max(Math.abs(Y.x-M.x)-M.hx-Y.hx,Math.abs(Y.y-M.y)-M.hy-Y.hy),Ue=D*(1-zn(.5,1,me/D));Ue>.05&&H.push({b:Y,gap:me,k:Ue,join:(1-zn(D/4,D/2,me))*O(Ft.light)})}H.sort((Y,D)=>Y.gap-D.gap);let K=[],Z=[];for(let{b:Y,k:D,join:me}of H.slice(0,$t))ei(M,Y,D,me,K),Z.push(Y.host);let S=Et.get(M.v);(((h=S==null?void 0:S.length)!=null?h:0)!==K.length||K.some((Y,D)=>Y!==S[D]))&&m.add(M.v),K.length?(Et.set(M.v,K),b.add(M.v)):Et.delete(M.v);let _=(C=M.v.near)!=null?C:[];(_.length!==Z.length||Z.some(Y=>!_.includes(Y)))&&(M.v.near=Z.length?Z:void 0,x.add(M.v))}for(let M of[...Et.keys()])b.has(M)||(Et.delete(M),m.add(M));return{changed:m,regrouped:x}},jn={grain:32,most:.85},ni=(n,o,f,m,x,b)=>{var tt,_e,Ae,Ne;let h=o.refraction;if(!(h!=null&&h.part)||b||((tt=h.blur)!=null?tt:0)>0||((_e=h.radial)!=null?_e:0)>0||h.bezel&&h.bezel.depth>0||h.magnify<=-1||o.blob||o.droplet&&o.droplet.r>0||(Ae=o.droplets)!=null&&Ae.length||n.button===!0&&Ft.on&&((Ne=Et.get(n))!=null&&Ne.length))return null;let C=o.unit,M=h.magnify>=0?1:1/(1+h.magnify),H=Math.max(o.hx,C/2)+2,K=Math.max(o.hy,C/2)+2,Z=Math.abs(h.refract)*(1+.35*Math.abs(h.dispersion))*C,S=Math.max(h.blurCenter,h.blurEdge)+Math.log2(Math.max(C*f/2.27,.001)),_=2**(Math.ceil(Math.max(S,0))+2)+4,Y=(Fe,Ct,Ze)=>{let Pe=Math.max(0,Math.floor(O(Fe*f,0,Ze)-_)),Vt=Math.min(Ze,Math.ceil(O(Ct*f,0,Ze)+_)),nt=Math.min(Ze,Math.ceil((Vt-Pe)/jn.grain)*jn.grain);return[Math.max(0,Math.min(Pe,Ze-nt)),nt]},[D,me]=Y(o.cx+Math.min(0,M*(o.bodyX-H))-Z,o.cx+Math.max(0,M*(o.bodyX+H))+Z,m),[Ue,Te]=Y(o.cy-M*K-Z,o.cy+M*K+Z,x);return me*Te<jn.most*m*x?{x:D,y:Ue,w:me,h:Te}:null},ai=(n,o)=>!n||!!o&&n.x<=o.x&&n.y<=o.y&&n.x+n.w>=o.x+o.w&&n.y+n.h>=o.y+o.h,hn={pad:3,most:.85},ri=(n,o,f,m,x,b)=>{var tt;if(x||b||n.blob||n.droplet&&n.droplet.r>0||(tt=n.droplets)!=null&&tt.length)return null;let h=n.unit,C=Math.max(n.hx/h,.5),M=Math.max(n.hy/h,.5),H=C,K=M,Z=M;if(n.shadow*n.strength>0){let _e=n.shadowSoftness,Ae=n.shadowOffset;if(!(_e>0)||!Number.isFinite(Ae))return null;H=C+1.5*_e,K=M+Math.max(0,_e-Ae,1.5*_e-1.6*Ae),Z=M+Math.max(0,_e+Ae,1.5*_e+1.6*Ae)}let S=h*o,_=(n.cx+n.bodyX)/h,Y=n.cy/h,D=Math.max(0,Math.floor((_-H)*S)-hn.pad),me=Math.min(f,Math.ceil((_+H)*S)+hn.pad),Ue=Math.max(0,Math.floor((Y-K)*S)-hn.pad),Te=Math.min(m,Math.ceil((Y+Z)*S)+hn.pad);return me>D&&Te>Ue&&(me-D)*(Te-Ue)<hn.most*f*m?{x:D,y:Ue,w:me-D,h:Te-Ue}:null},Zn=(n,o,f,m,x=!1,b=!1)=>{var Ba,Da,Ga,za,Ua,_a,Na,Oa,Ia,Wa,Xa,Ha,qa,$a,Va,Ya,Ka,ja,Za,Ja,Qa,er,tr,nr,ar,rr,or,ir,sr,lr,ur,cr,hr,dr,fr,mr,pr,gr,br,wr,xr,vr,yr,Mr,Sr,Er,Rr,Tr,kr,Ar,Cr,Lr,Fr,Pr,Br,Dr,Gr,zr,Ur,_r,Nr,Or,Ir,Wr,Xr,Hr,qr,$r,Vr,Yr,Kr,jr,Zr,Jr,Qr,eo;let h=m!==void 0?m:n.lens(o),C=At.get(n);if(C||At.set(n,C={sent:[],box:""}),!h||h.width<2||h.height<2){n.ctx.clearRect(0,0,n.canvas.width,n.canvas.height),C.sent.length=0;return}let M=`${h.left}|${h.top}|${h.width}|${h.height}`;if(M!==C.box){C.box=M;let R=n.canvas.style;R.left=`${h.left}px`,R.top=`${h.top}px`,R.width=`${h.width}px`,R.height=`${h.height}px`}let H=Math.min(window.devicePixelRatio||1,2),K=Math.max(2,Math.round(h.width*H)),Z=Math.max(2,Math.round(h.height*H));(n.canvas.width!==K||n.canvas.height!==Z)&&(n.canvas.width=K,n.canvas.height=Z,C.sent.length=0);let S=h.unit,_=h.refraction,Y=!0,D,me,Ue=!!_&&_.paint.length>1,Te=w(h,H),tt=_!=null&&_.part?ni(n,h,H,K,Z,Te):null;if(_){D=N.get(n),D||N.set(n,D={back:{tex:null,w:0,h:0},front:{tex:null,w:0,h:0},w:0,h:0,skip:0,at:0,held:null,near:-1/0});let R=performance.now(),st=D.w===K&&D.h===Z&&D.skip===Te,at=ai(D.held,tt);be.active&&Math.abs(be.x-h.screenX)<=h.width/2+ot.reach&&Math.abs(be.y-h.screenY)<=h.height/2+ot.reach&&(D.near=R);let ft=b&&R-D.near>ot.after;if(Y=!f&&st&&at&&(x||ft||R-D.at<Xe),!Y){let Rt=Te?Math.max(2,Math.ceil(K/2**Te)):K,Tt=Te?Math.max(2,Math.ceil(Z/2**Te)):Z,qe=y(Rt,Tt,Ue?K:0,Ue?Z:0);qe.back.ctx.setTransform(1,0,0,1,0,0),qe.back.ctx.clearRect(0,0,Rt,Tt),Te?qe.back.ctx.setTransform(Rt/h.width,0,0,Tt/h.height,0,0):qe.back.ctx.setTransform(H,0,0,H,0,0),Ue&&qe.front&&(qe.front.ctx.setTransform(1,0,0,1,0,0),qe.front.ctx.clearRect(0,0,K,Z),qe.front.ctx.setTransform(H,0,0,H,0,0)),Y=_.paint(qe.back.ctx,((Ba=qe.front)!=null?Ba:F).ctx)===!1&&st&&at,Y||(me=qe,D.w=K,D.h=Z,D.skip=Te,D.at=R)}}pe.length=Ie.length=ke.length=0;let _e=_?O((1-_.frost)/.4):0,Ae=h.strength*Math.max(0,(Ga=(Da=h.tune)==null?void 0:Da.mirror)!=null?Ga:1)*_e,Ne=Ae>.001?h.reflection:void 0;if(o&&h.reflection&&!Ne){let R=I.get(n);R&&(R.due=!0)}let Fe,Ct=!1,Ze,Pe=-1;if(Ne){let R=I.get(n);R||(ue.fade>0&&he(),I.set(n,R={pic:{tex:null,w:0,h:0},was:{tex:null,w:0,h:0},next:{tex:null,w:0,h:0},since:0,over:0,even:!1,dx:0,dy:0,glance:null,w:0,h:0,at:0,left:0,top:0,reach:0,due:!0,timer:0,busy:!1})),Ze=R;let st=R,at=O(Ne.height*ue.reach,ue.reachMin,Math.max(ue.reachMin,ue.reachMax)),ft=Math.max(2,Math.ceil((h.width+2*at)*X)),Rt=Math.max(2,Math.ceil((h.height+2*at)*X)),Tt=performance.now();if((o||Ne.live&&f||R.w!==ft||R.h!==Rt||R.reach!==at)&&(R.due=!0),!(R.due&&R.w&&n.around==="moving"&&!Ne.live)){if(R.due&&R.w&&oe&&!Ne.live&&Tt-R.at<q)R.busy=!0;else if(R.due&&R.w&&Tt-R.at<Ce)R.timer||(R.timer=window.setTimeout(()=>{st.timer=0,I.get(n)===st&&(n.repaint=!0,ze())},Ce-(Tt-R.at)));else if(R.due){R.due=!1,(A.canvas.width!==ft||A.canvas.height!==Rt)&&(A.canvas.width=ft,A.canvas.height=Rt);let qe=A.ctx;qe.setTransform(1,0,0,1,0,0),qe.clearRect(0,0,ft,Rt),qe.setTransform(X,0,0,X,at*X,at*X),Ne.paint(qe,at),Fe=R,R.since&&Tt-R.since>=R.over&&re(R);let to=Math.max(0,Ne.live?Math.min(ue.fade,Ce):ue.fade),no=R.pic.tex!==null&&R.w===ft&&R.h===Rt&&R.reach===at,na=to>0?W(A.canvas):null;no&&na&&R.glance&&se(na,R.glance)&&he()?(Ct=!0,R.since=Tt,R.over=to,R.even=!!Ne.live,R.dx=(h.left-R.left)*X/ft,R.dy=-(h.top-R.top)*X/Rt):no||(R.since=0),R.glance=na,R.w=ft,R.h=Rt,R.at=Tt,R.left=h.left,R.top=h.top,R.reach=at,U.push(R),Y=!1}}if(R.since){Y=!1;let qe=(Tt-R.since)/R.over;Pe=qe>=1?1:R.even?qe:.5-.5*Math.cos(Math.PI*qe),qe<1&&ge.add(n)}k("uAroundBox",(R.left-h.left-R.reach)/S,(R.top-h.top-R.reach)/S,R.w/X/S,R.h/X/S),k("uAroundScale",X*S),k("uReach",at/S)}else k("uAroundBox",0,0,1,1),k("uAroundScale",1),k("uReach",0);k("uTextured",_?1:0),k("uRefract",(za=_==null?void 0:_.refract)!=null?za:0),k("uMag",(Ua=_==null?void 0:_.magnify)!=null?Ua:0),k("uDisp",(_a=_==null?void 0:_.dispersion)!=null?_a:0),k("uBlurCenter",(Na=_==null?void 0:_.blurCenter)!=null?Na:0),k("uBlurEdge",(Oa=_==null?void 0:_.blurEdge)!=null?Oa:0),k("uBlurShift",Math.log2(Math.max(S*H/2.27,.001))),k("uFrost",(Ia=_==null?void 0:_.frost)!=null?Ia:0),k("uBackSkip",Te),k("uFrostBlur",Math.max(0,(Wa=_==null?void 0:_.blur)!=null?Wa:0)/S),k("uFrostMix",O((Xa=_==null?void 0:_.blurMix)!=null?Xa:1));let Vt=Math.max(0,(Ha=_==null?void 0:_.radial)!=null?Ha:0);k("uRadial",Vt*window.innerWidth/S,Vt*window.innerHeight/S);let nt=_!=null&&_.bezel&&_.bezel.depth>0?_.bezel:void 0;k("uBezel",nt?nt.depth/S:0,nt?nt.bend/S:0,nt?O((qa=nt.zoom)!=null?qa:1,.25,8):1,nt?Math.max(0,($a=nt.split)!=null?$a:0):0),k("uBezelShine",nt?O((Va=nt.shine)!=null?Va:0):0),k("uCssPx",1/S),k("uSize",K,Z),k("uUnit",S*H),k("uDevicePx",1/(S*H)),k("uCenter",h.cx/S,h.cy/S),k("uHalf",Math.max(h.hx/S,.5),Math.max(h.hy/S,.5));let Nt=Math.max(0,Math.min(h.radius,h.hx-.5,h.hy-.5)/S);k("uRadius",Nt);let Ln=_?nt?nt.depth/S:(Ya=h.band)!=null?Ya:0:0;k("uBand",Ln);let Ot=R=>Math.min(Math.max(R,Ln),Math.max(0,(Math.min(h.hx,h.hy)-.5)/S));k("uFieldRadius",Ot(Nt));let[fn,mn,it,en]=h.corners?h.corners.map(R=>Math.max(0,Math.min(R,h.hx-.5,h.hy-.5)/S)):[Nt,Nt,Nt,Nt];k("uCorners",fn,mn,it,en),k("uFieldCorners",Ot(fn),Ot(mn),Ot(it),Ot(en)),k("uBodyX",h.bodyX/S),k("uDrop",((ja=(Ka=h.droplet)==null?void 0:Ka.x)!=null?ja:0)/S,((Ja=(Za=h.droplet)==null?void 0:Za.r)!=null?Ja:0)/S,((er=(Qa=h.droplet)==null?void 0:Qa.k)!=null?er:0)/S);let Lt=h.droplets,pn=Lt?Math.min(xo.length,Lt.length):0;k("uDropCount",pn);for(let R=0;R<pn;R++)k(xo[R],Lt[R].x/S,Lt[R].y/S,Lt[R].r/S,Lt[R].k/S);let ee=h.blob;k("uBlob",((tr=ee==null?void 0:ee.x)!=null?tr:0)/S,((nr=ee==null?void 0:ee.y)!=null?nr:0)/S,((ar=ee==null?void 0:ee.hx)!=null?ar:0)/S,((rr=ee==null?void 0:ee.hy)!=null?rr:0)/S),k("uBlobShape",((or=ee==null?void 0:ee.r)!=null?or:0)/S,((ir=ee==null?void 0:ee.k)!=null?ir:0)/S),k("uBlobNeck",((lr=(sr=ee==null?void 0:ee.neck)==null?void 0:sr.x)!=null?lr:0)/S,((cr=(ur=ee==null?void 0:ee.neck)==null?void 0:ur.w)!=null?cr:0)/S),k("uBlobFade",(dr=(hr=ee==null?void 0:ee.fade)==null?void 0:hr.amount)!=null?dr:0,(mr=(fr=ee==null?void 0:ee.fade)==null?void 0:fr.reach)!=null?mr:.5);let Re=ee==null?void 0:ee.material;k("uBlobMat",O((pr=Re==null?void 0:Re.frost)!=null?pr:0),Math.max(0,(gr=Re==null?void 0:Re.blur)!=null?gr:0)/S,Math.max(.05,(br=Re==null?void 0:Re.bendCurve)!=null?br:1.6),.35*Math.max(.05,(wr=Re==null?void 0:Re.bendDepth)!=null?wr:1)),k("uBlobLine",Math.max(0,(xr=Re==null?void 0:Re.borderWidth)!=null?xr:0)/S,O((vr=Re==null?void 0:Re.borderAlpha)!=null?vr:0),Re?1:0,O((yr=Re==null?void 0:Re.borderShade)!=null?yr:1));let Qn=(Mr=Re==null?void 0:Re.color)!=null?Mr:h.color;k("uBlobLook",Qn[0],Qn[1],Qn[2],Math.max(0,(Rr=(Er=Re==null?void 0:Re.saturation)!=null?Er:(Sr=h.tune)==null?void 0:Sr.saturation)!=null?Rr:1)),k("uBevel",Math.max(h.bevel,2));let yt=(Tr=h.tune)!=null?Tr:{};k("uRim",.55*h.strength*((kr=yt.rim)!=null?kr:1)),k("uCaustic",.08*h.strength*((Ar=yt.caustic)!=null?Ar:1)),k("uInner",.1*h.strength*((Cr=yt.inner)!=null?Cr:1)),k("uTopRefl",.3*h.strength*((Lr=yt.reflection)!=null?Lr:1)),k("uTopBase",.02*h.strength*((Fr=yt.reflection)!=null?Fr:1)),k("uRimWidth",Math.max(.05,(Pr=yt.rimWidth)!=null?Pr:1)),k("uFresnel",.02*((Br=yt.fresnel)!=null?Br:1));let Aa=h.reflection?O(h.reflection.height*ue.reach,ue.reachMin,Math.max(ue.reachMin,ue.reachMax)):0,ii=Math.max(.01,ue.depth)*Math.max(1,Math.min(h.hx,h.hy,Aa||1/0))/S;k("uMirror",O(ue.line)*Ae,ue.band*Ae,ii,O(ue.dim)),k("uSoft",Math.max(0,ue.soft)*Aa/S);let ea=Math.max(ue.near+ue.mid+ue.far,.001);k("uSeen",ue.near/ea,ue.mid/ea,ue.far/ea,Math.max(0,ue.gain)),k("uBounce",Math.max(0,ue.bounce),O(ue.tint)*_e),k("uFall",Math.max(.05,ue.fall)),k("uUnder",Math.max(0,ue.under),Math.max(ue.under+.001,ue.underFull)),k("uBendCurve",Math.max(.05,(Dr=yt.bendCurve)!=null?Dr:1.6)),k("uEdgeBand",.35*Math.max(.05,(Gr=yt.bendDepth)!=null?Gr:1)),k("uSaturation",Math.max(0,(zr=yt.saturation)!=null?zr:1)),k("uFrostEdge",Math.max(.05,(Ur=yt.frostEdge)!=null?Ur:1)),k("uShadow",h.shadow*h.strength),k("uShadowSoft",h.shadowSoftness),k("uShadowOffset",h.shadowOffset),k("uShadowFlush",h.shadowFlush?1:0),k("uSurface",...h.surface),k("uColor",...h.color),k("uEdgeClear",h.edgeClear),k("uBorder",...(_r=h.border)!=null?_r:h.color);let ta=h.outline&&h.outline.alpha>0?Math.max(0,h.outline.width):0;k("uBorderWidth",h.border?(Math.max(0,(Nr=h.borderWidth)!=null?Nr:1)+ta)/S:0),k("uOutline",...(Ir=(Or=h.outline)==null?void 0:Or.color)!=null?Ir:h.color,ta?O(h.outline.alpha):0),k("uOutlineWidth",ta/S),k("uBorderAlpha",O((Wr=h.borderAlpha)!=null?Wr:1));let{aim:Ca,mix:si}=gt(h);k("uLightDir",Math.cos(Ca),Math.sin(Ca)),k("uLightMix",si);let Be=(Xr=h.glow)!=null?Xr:De(n);k("uGlow",((Hr=Be==null?void 0:Be.x)!=null?Hr:0)/S,((qr=Be==null?void 0:Be.y)!=null?qr:0)/S,(($r=Be==null?void 0:Be.r)!=null?$r:0)/S,Math.max(0,(Vr=Be==null?void 0:Be.amount)!=null?Vr:0)),k("uGlowHalo",Be!=null&&Be.halo?Be.halo.around==="blob"&&ee?2:1:0,O((Kr=(Yr=Be==null?void 0:Be.halo)==null?void 0:Yr.amount)!=null?Kr:0)),k("uGlowBlob",O((jr=Be==null?void 0:Be.blob)!=null?jr:1));let Ge=et.get(n),Yt=h.lightOf&&h.lightOf!==n?et.get(h.lightOf):void 0;if(Yt)Ge={...Yt,x:Yt.x+Yt.sx-Yt.bodyX-h.screenX,y:Yt.y+Yt.sy-h.screenY};else if(lt.on&&h.pointerLight!==!1){if(!Ge){let st=Ye(n);Ge={glow:{x:0,v:0},x:0,y:0,press:!1,key:!1,free:!!st&&getComputedStyle(st).pointerEvents==="none",sx:0,sy:0,hx:0,hy:0,bodyX:0,blob:null,onBlob:!1},et.set(n,Ge)}Ge.sx=h.screenX+h.bodyX,Ge.sy=h.screenY,Ge.hx=h.hx,Ge.hy=h.hy,Ge.bodyX=h.bodyX,Ge.blob=ee?{x:ee.x,y:ee.y,hx:ee.hx,hy:ee.hy}:null;let R=Ge.press||ye.id!==-1&&Xt(n,Ge)&&Ht(n);R!==Ge.press&&(zt=!0,R&&(Ge.x=ye.x-h.screenX,Ge.y=ye.y-h.screenY,Ge.onBlob=Ut(Ge)&&(Math.abs(ye.x-Ge.sx)>Ge.hx||Math.abs(ye.y-Ge.sy)>Ge.hy))),Ge.press=R}let gn=Ge?_t(Ge,h):null;gn?k("uLight",gn[0]/S,gn[1]/S,gn[2]/S,gn[3]):k("uLight",0,0,1,0);let It=n.button===!0&&Ft.on?Et.get(n):void 0,Fn=It?Math.min($t,It.length/Bt):0;k("uNearCount",Fn),Fn&&k("uNearFade",Math.max(.01,Ft.lightFade));for(let R=0;R<Fn;R++){let st=cn[R];for(let at=0;at<st.length;at++){let ft=R*Bt+at*4;k(st[at],It[ft],It[ft+1],It[ft+2],It[ft+3])}k(Yn[R],It[R*Bt+Bt-2],It[R*Bt+Bt-1])}if(Y&&C.sent.length===pe.length&&pe.every((R,st)=>R===C.sent[st]))return;C.sent=pe.slice(),(t.width<K||t.height<Z)&&(t.width=Math.max(t.width,K),t.height=Math.max(t.height,Z)),e.viewport(0,0,K,Z),e.activeTexture(e.TEXTURE0),D&&me?D.held=v(D.back,me.back.canvas,!0,tt):e.bindTexture(e.TEXTURE_2D,(Zr=D==null?void 0:D.back.tex)!=null?Zr:te.back),e.activeTexture(e.TEXTURE1),D&&(me!=null&&me.front)&&Ue?v(D.front,me.front.canvas,!1):e.bindTexture(e.TEXTURE_2D,Ue&&(D==null?void 0:D.front.tex)||te.front),Fe&&Ct?([Fe.pic,Fe.was]=[Fe.was,Fe.pic],e.activeTexture(e.TEXTURE5),v(Fe.next,A.canvas,!0)):Fe&&(e.activeTexture(Fe.since?e.TEXTURE5:e.TEXTURE2),v(Fe.since?Fe.next:Fe.pic,A.canvas,!0)),Ze!=null&&Ze.since&&(Pe>=1?re(Ze):We(Ze,Pe,K,Z)),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,(Ze==null?void 0:Ze.pic.tex)||te.back),Ve();let La=_&&!(ee!=null&&ee.material)?Math.max(0,(Jr=_.blur)!=null?Jr:0)*Math.min(1,Math.max(.05,(Qr=yt.frostEdge)!=null?Qr:1))*H:0,Dt=La>=Le.sigma&&4*h.hx*h.hy*H*H>=Le.area?Math.min(Le.most,Math.floor(La/Le.texel)):0,Fa=Dt>=2?Math.ceil(K/Dt)+1:0,Pa=Dt>=2?Math.ceil(Z/Dt)+1:0;if(Dt>=2&&xt(Fa,Pa)){let R=1/(Dt*de.w),st=1/(Dt*de.h);e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,te.front),e.bindFramebuffer(e.FRAMEBUFFER,de.fbo),e.invalidateFramebuffer(e.FRAMEBUFFER,[e.COLOR_ATTACHMENT0]),e.viewport(0,0,Fa,Pa),e.uniform4f(mt,1,Dt,R,st),e.drawArrays(e.TRIANGLES,0,3),e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,K,Z),e.bindTexture(e.TEXTURE_2D,de.tex),e.uniform4f(mt,2,Dt,R,st),ve=2}else ve&&(e.uniform4f(mt,0,1,0,0),ve=0);let ct=ri(h,H,K,Z,Fn,!!(Be!=null&&Be.halo));ct&&(e.enable(e.SCISSOR_TEST),e.scissor(ct.x,Z-ct.y-ct.h,ct.w,ct.h)),e.drawArrays(e.TRIANGLES,0,3),n.ctx.clearRect(0,0,K,Z),ct?(e.disable(e.SCISSOR_TEST),n.ctx.drawImage(t,ct.x,t.height-Z+ct.y,ct.w,ct.h,ct.x,ct.y,ct.w,ct.h)):n.ctx.drawImage(t,0,t.height-Z,K,Z,0,0,K,Z),(eo=n.drawn)==null||eo.call(n)},dn=new Set,wa=n=>{let o=!1;for(let f of[...dn])f(n)?o=!0:dn.delete(f);return o},Rn=!1,Tn=0,xa=n=>{let o=Tn?Math.min((n-Tn)/1e3,.03333333333333333):.016666666666666666;Tn=n,Rn=wa(o),Rn?requestAnimationFrame(xa):Tn=0},va=()=>{Rn||!dn.size||(Rn=!0,requestAnimationFrame(xa))},kn=0,An=0,oi=n=>{if(kn=0,dt)return;let o=An?Math.min((n-An)/1e3,1/30):1/60;An=n;let f=ht.matches,m=be.active&&!f?1:0,x=be.mix;be.mix+=(m-be.mix)*Math.min(1,o*6),Math.abs(be.mix-m)<.002&&(be.mix=m);let b=be.moved||be.mix!==x;be.moved=!1;let h=be.mix!==m;oe=xe||h,wa(o)&&(h=oe=!0);let C=Ft.on;if(!C&&Et.size){for(let S of Et.keys())S.near=void 0,S.dirty=!0;Et.clear()}let M=[],H=!1,K=!1,Z=En;En=!1;for(let S of Je){let _=S.step(o,f),Y=He(S,o,f),D=_||Y,me=qt(S,o,f),Ue=Se(S,o,f),Te=me||Ue;(D||Te)&&(h=oe=!0);let tt=C&&S.button===!0;tt&&S.visible!==Kn.has(S)&&(Z=!0);let _e=ge.delete(S);if(!S.visible)continue;let Ae=S.repaint===!0;if(S.around==="changed"){let Ne=I.get(S);Ne&&H?K=!0:(S.around=void 0,Ne&&(H=_e=Ne.due=!0))}if(D||Te||S.dirty||Ae||b||_e){let Ne=!(D||Te||S.dirty||Ae||b),Fe=S.dirty;S.dirty=!1,S.repaint=!1;let Ct=!(D||Te||Fe||Ae);tt?M.push({v:S,refresh:Fe,repaint:D||Fe||Ae,kept:Ne,lightOnly:Ct}):Zn(S,Fe,D||Fe||Ae,void 0,Ne,Ct)}}if(C&&(M.length||Z)){let S=new Map;for(let D of M)S.set(D.v,D.v.lens(D.refresh));let{changed:_,regrouped:Y}=ti(S);for(let D of M)Zn(D.v,D.refresh,D.repaint||Y.has(D.v),S.get(D.v),D.kept,D.lightOnly&&!_.has(D.v)&&!Y.has(D.v));for(let D of _)D.visible&&!M.some(me=>me.v===D)&&Zn(D,!1,Y.has(D),S.get(D))}if(zt&&(h=!0),zt=!1,h)for(let S of U)S.busy=!0;if(U.length=0,xe=h,h)ze();else{kn||(An=0);let S=!1;for(let[_,Y]of I)Y.busy&&(Y.busy=!1,Y.due=!0,Y.at=0,_.repaint=!0,S=!0);S&&ze()}(ge.size||K)&&ze()},ze=()=>{!kn&&!dt&&(kn=requestAnimationFrame(oi))},Cn=()=>{for(let n of Je)n.dirty=!0;ze()},ya=120,bt={at:0,timer:0,boxes:new Set,beside:new Set},Ma=()=>{let n=ya-(performance.now()-bt.at);if(n>1){bt.timer=window.setTimeout(Ma,n);return}bt.timer=0,bt.boxes.clear();let o=!1;for(let f of bt.beside)Je.has(f)&&(f.around="changed",o=!0);bt.beside.clear(),o&&ze()};window.addEventListener("scroll",n=>{let o=n.target instanceof Element?n.target:null;if(!(!o||!I.size)){if(!bt.boxes.has(o)){bt.boxes.add(o);let f;for(let[m,x]of I){if(!m.visible||!x.w||bt.beside.has(m)||o.contains(m.canvas))continue;f!=null||(f=o.getBoundingClientRect());let b=m.canvas.getBoundingClientRect();f.right>b.left-x.reach&&f.left<b.right+x.reach&&f.bottom>b.top-x.reach&&f.top<b.bottom+x.reach&&(bt.beside.add(m),m.around="moving")}}bt.at=n.timeStamp,bt.timer||(bt.timer=window.setTimeout(Ma,ya))}},{passive:!0,capture:!0}),window.addEventListener("pointermove",n=>{n.pointerType==="mouse"&&(be.x=n.clientX,be.y=n.clientY,be.active=!0,be.moved=!0,ze())},{passive:!0}),document.documentElement.addEventListener("pointerleave",()=>{be.active=!1,be.moved=!0,ze()}),window.addEventListener("pointerdown",n=>{var b;if(!Oe.on||n.button!==0||ht.matches||!(n.target instanceof Node)||sa.has(n))return;let o=null,f=null;for(let h of Je){let C=Ye(h);if(!(h.pull!==!0||!C||!C.contains(n.target)||C.matches(':disabled, [data-disabled], [aria-disabled="true"]'))){if((b=ie.get(h))!=null&&b.by)return;(!f||f.contains(C))&&(o=h,f=C)}}if(!o||!f)return;let m=ne(o);if(!m.moved){let h=getComputedStyle(f).translate;m.own=!h||h==="none"?null:h.split(" ")}let x=Q(f,m);m.by={id:n.pointerId,x:n.clientX,y:n.clientY,nowX:n.clientX,nowY:n.clientY,cx:x.x,cy:x.y,lastX:x.x,lastY:x.y,size:Math.max(f.offsetWidth,f.offsetHeight)},m.driftX=m.driftY=0,o.held=!0,ze()},{passive:!0,capture:!0}),window.addEventListener("pointermove",n=>{var o;for(let f of ie.values())((o=f.by)==null?void 0:o.id)===n.pointerId&&(f.by.nowX=n.clientX,f.by.nowY=n.clientY,ze())},{passive:!0,capture:!0});let Sa=n=>{var o;for(let[f,m]of ie)((o=m.by)==null?void 0:o.id)===n.pointerId&&(Ee(f,m),ze())};window.addEventListener("pointerup",Sa,{passive:!0,capture:!0}),window.addEventListener("pointercancel",Sa,{passive:!0,capture:!0});let Jn=()=>{be.moved=!0,ze()};window.addEventListener("pointermove",n=>{!lt.on||n.pointerId!==ye.id||(ye.x=n.clientX,ye.y=n.clientY,ye.over=n.target,Jn())},{passive:!0,capture:!0}),window.addEventListener("pointerdown",n=>{!lt.on||n.button!==0||sa.has(n)||(ye.x=n.clientX,ye.y=n.clientY,ye.over=n.target,ye.id=n.pointerId,Jn())},{passive:!0,capture:!0});let Ea=n=>{if(n.pointerId===ye.id){ye.id=-1;for(let o of et.values())o.press=!1;Jn()}};window.addEventListener("pointerup",Ea,{passive:!0,capture:!0}),window.addEventListener("pointercancel",Ea,{passive:!0,capture:!0}),window.addEventListener("pointerdown",n=>{var h;if(n.button!==0||sa.has(n)||!(n.target instanceof Node))return;let o=n.target instanceof Element?n.target.closest(J):null,f=o&&!o.matches('[data-disabled], [aria-disabled="true"]')?o:null,m=null,x=null;for(let C of Je){let M=Ye(C);!M||M.matches(':disabled, [data-disabled], [aria-disabled="true"]')||(C.button===!0?!((h=C.pressArea)!=null?h:M).contains(n.target):!f||C.choices===!1||!C.visible||!M.contains(f))||(!x||x.contains(M))&&(m=C,x=M)}let b=m&&ae(m,n.clientX,n.clientY,m.button===!0?void 0:f!=null?f:void 0);b&&(b.by=n.pointerId)},{passive:!0,capture:!0});let Ra=n=>{for(let o of P.values())o.by===n.pointerId&&(o.by=-1,ze())};window.addEventListener("pointerup",Ra,{passive:!0,capture:!0}),window.addEventListener("pointercancel",Ra,{passive:!0,capture:!0});let Ta=n=>{if(n.key!==" "&&n.key!=="Enter")return;let o=n.type==="keydown";if(o&&n.repeat)return;if(!o){for(let C of P.values())C.key=!1;return ze()}let f=document.activeElement;if(!f)return;let m=f.closest(J),x=m&&!m.matches('[data-disabled], [aria-disabled="true"]')?m:null,b=null,h=null;for(let C of Je){let M=Ye(C);if(!(!M||M.matches(':disabled, [data-disabled], [aria-disabled="true"]')))if(C.button===!0){if(!f.contains(C.canvas))continue;let H=ae(C);H&&(H.key=!0)}else x&&C.choices!==!1&&C.visible&&M.contains(x)&&(!h||h.contains(M))&&(b=C,h=M)}if(b&&x){let C=x.getBoundingClientRect(),M=ae(b,C.left+C.width/2,C.top+C.height/2,x);M&&(M.key=!0)}ze()};window.addEventListener("keydown",Ta,!0),window.addEventListener("keyup",Ta,!0),window.addEventListener("focusout",()=>{for(let n of P.values())n.key=!1;ze()},!0);let ka=n=>{if(n.key!==" "&&n.key!=="Enter")return;let o=n.type==="keydown";if(o&&(!lt.on||n.repeat))return;let f=document.activeElement;for(let[m,x]of et){let b=o&&!x.free&&!!f&&f.contains(m.canvas);b&&!x.key&&!x.press&&(x.x=x.bodyX,x.y=0),x.key=b}ze()};return window.addEventListener("keydown",ka,!0),window.addEventListener("keyup",ka,!0),window.addEventListener("focusout",()=>{for(let n of et.values())n.key=!1;ze()},!0),new MutationObserver(Cn).observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-theme","style"]}),new MutationObserver(Cn).observe(document.body,{attributes:!0,attributeFilter:["data-theme"],subtree:!0}),window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",Cn),window.addEventListener("resize",Cn,{passive:!0}),t.addEventListener("webglcontextlost",()=>{dt=!0;for(let n of Je)n.lost(),n.ctx.clearRect(0,0,n.canvas.width,n.canvas.height);for(let[n,o]of ie){let f=Ye(n);n.held=!1,f&&o.moved&&(f.style.translate=""),f&&o.scaled&&(f.style.scale="")}ie.clear(),va(),Un=void 0}),{add:n=>{Je.add(n),En=!0,ze()},remove:n=>{Je.delete(n),et.delete(n),P.delete(n),n.button===!0&&(En=!0,ze()),Et.delete(n),Kn.delete(n),n.near=void 0;let o=ie.get(n);if(o){ie.delete(n),n.held=!1;let x=Ye(n);x&&o.moved&&(x.style.translate=""),x&&o.scaled&&(x.style.scale="")}let f=I.get(n);f&&(I.delete(n),ge.delete(n),clearTimeout(f.timer),e.deleteTexture(f.pic.tex),e.deleteTexture(f.was.tex),e.deleteTexture(f.next.tex));let m=N.get(n);m&&(N.delete(n),e.deleteTexture(m.back.tex),e.deleteTexture(m.front.tex))},wake:ze,light:(n,o)=>{var f,m;n.button===!0||o!=null&&o.press?ae(n,void 0,void 0,void 0,o==null?void 0:o.on,(o==null?void 0:o.press)===!0&&n.button!==!0,o==null?void 0:o.brief):ae(n,void 0,void 0,(m=(f=o==null?void 0:o.on)!=null?f:Ye(n))!=null?m:void 0,void 0,!1,o==null?void 0:o.brief)},lit:n=>{var o,f,m,x;return((f=(o=P.get(n))==null?void 0:o.glow.x)!=null?f:0)>.004||((x=(m=et.get(n))==null?void 0:m.glow.x)!=null?x:0)>.004},drive:n=>(dn.add(n),dt?va():ze(),()=>void dn.delete(n)),resolveColor:pt}}var Un;function rn(){return typeof window=="undefined"?null:(Un===void 0&&(Un=Ui()),Un)}var rt={span:420,reach:1.15,in:360,release:220,run:1100,ramp:140,ringIn:120,peek:.08,tight:28,pull:.16,falloff:.45,haze:16,crest:22,trough:8,wake:14,split:2};var _i=`#version 300 es
in vec2 aPos;
out vec2 vUV;
void main() {
  vUV = aPos * 0.5 + 0.5;
  vUV.y = 1.0 - vUV.y;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,Ni=`#version 300 es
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
uniform float uKeepSoft; // how far in from its edge the picture fades out, CSS px (0: at the edge)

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
  float trough = exp(-pow(abs((u + 2.6) / 1.4), 2.0));
  move -= dir * (crest * uWave.y - trough * uWave.z) * uRing * uScale;
  // Heaviest just behind the crest, easing out ahead of it and over a longer run behind.
  blur += uWave.w * uScale * uRing * exp(-pow(abs((u * 0.5 + 0.2) / 0.9), 2.0));

  move *= within;
  blur *= within;

  // The picture shows only where it differs from the page under it.
  float shown = smoothstep(0.2, 1.2, length(move) + blur);
  // What was pressed is left as it is, live: the page leans in around it.
  if (uKeep.z > 0.0) {
    vec2 q = abs(px - uKeep.xy) - uKeep.zw + uKeepR;
    // (A box of room around what was pressed lets the picture go softly, over its room: light
    // that reaches past the glass, a lit thumb's halo, fades there and is not cut off on a line.)
    shown *= smoothstep(-0.5 - uKeepSoft, 0.5, length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - uKeepR);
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
}`,Nn=.19;function Oi(t,e,a,i){let r=u=>u*t*Math.exp(-u/a)+e*Math.exp(-2*u/a);if(t*a/Math.E+e*Math.exp(-96/a)<Nn)return 0;if(r(i)>=Nn)return i;let s=Math.min(a,i);if(r(s)<Nn)return s;let d=i;for(let u=0;u<24;u++){let l=(s+d)/2;r(l)>=Nn?s=l:d=l}return d}var on;function yo(){if(on!==void 0)return on;on=null;let t=document.createElement("canvas"),e=t.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1}),a=document.createElement("canvas"),i=a.getContext("2d");if(!e||!i)return null;let r=(g,p)=>{let v=e.createShader(g);return v?(e.shaderSource(v,p),e.compileShader(v),v):null},s=r(e.VERTEX_SHADER,_i),d=r(e.FRAGMENT_SHADER,Ni),u=e.createProgram();if(!s||!d||!u)return null;if(e.attachShader(u,s),e.attachShader(u,d),e.linkProgram(u),!e.getProgramParameter(u,e.LINK_STATUS)){for(let g of[s,d])e.getShaderParameter(g,e.COMPILE_STATUS)||console.warn("[liquid-glass] gather shader failed to compile",e.getShaderInfoLog(g));return null}e.useProgram(u),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW);let l=e.getAttribLocation(u,"aPos");e.enableVertexAttribArray(l),e.vertexAttribPointer(l,2,e.FLOAT,!1,0,0),e.uniform1i(e.getUniformLocation(u,"uPage"),0);let c={};for(let g of["uRes","uDpr","uO","uSpan","uReach","uScale","uGather","uHaze","uFront","uWidth","uRing","uLean","uWave","uSplit","uKeep","uKeepR","uKeepSoft"])c[g]=e.getUniformLocation(u,g);return t.setAttribute("aria-hidden","true"),t.setAttribute("data-glass-skip",""),t.setAttribute("data-glass-gather",""),t.style.cssText="position:fixed;z-index:2147482999;pointer-events:none;margin:0",t.addEventListener("webglcontextlost",()=>{wt==null||wt.end(),on=null}),on={canvas:t,gl:e,at:c,tex:null,tw:0,th:0,picture:a,ctx:i},on}var wt=null;function Mo(t,e,a,i){var ot,Le,mt,ve,de,xt;if(!Ii())return null;let r=rn(),s=yo();if(!r||!s)return null;let{canvas:d,gl:u,at:l,picture:c,ctx:g}=s,p=Math.max(120,(ot=e.span)!=null?ot:rt.span),v=p*rt.reach,L=Math.max(0,Math.floor(t.x-v)),F=Math.max(0,Math.ceil((Le=e.above)!=null?Le:0),Math.floor(t.y-v)),G=Math.min(innerWidth,Math.ceil(t.x+v)),z=Math.min(innerHeight,Math.ceil(t.y+v)),B=G-L,E=z-F;if(B<8||E<8)return null;let y=Math.min(2,devicePixelRatio||1),T=(mt=wt==null?void 0:wt.gather)!=null?mt:0;wt==null||wt.end();let w=le=>{var Me;return le.hasAttribute("data-glass-skip")||!!((Me=e.skip)!=null&&Me.call(e,le))},N=!1,A=()=>{N=!1,g.setTransform(y,0,0,y,0,0),g.fillStyle=_n(document.body),g.fillRect(0,0,B,E),Gn(g,document.body,{origin:{left:L,top:F},region:{left:L,top:F,right:G,bottom:z},skip:w,onStale:()=>void(N=!0)}),u.texSubImage2D(u.TEXTURE_2D,0,0,0,u.RGBA,u.UNSIGNED_BYTE,c),u.generateMipmap(u.TEXTURE_2D)},U=()=>document.getAnimations().some(le=>{var Ie;if(le.playState!=="running")return!1;let Me=(Ie=le.effect)==null?void 0:Ie.target;if(!Me)return!1;for(let ke=Me;ke;ke=ke.parentElement)if(w(ke))return!1;let pe=Me.getBoundingClientRect();return pe.width>0&&pe.height>0&&pe.right>L&&pe.left<G&&pe.bottom>F&&pe.top<z});c.width=Math.round(B*y),c.height=Math.round(E*y),d.width=c.width,d.height=c.height,d.style.left=`${L}px`,d.style.top=`${F}px`,d.style.width=`${B}px`,d.style.height=`${E}px`,u.viewport(0,0,d.width,d.height),u.activeTexture(u.TEXTURE0),!s.tex||s.tw!==c.width||s.th!==c.height?(s.tex&&u.deleteTexture(s.tex),s.tex=u.createTexture(),u.bindTexture(u.TEXTURE_2D,s.tex),u.texParameteri(u.TEXTURE_2D,u.TEXTURE_WRAP_S,u.CLAMP_TO_EDGE),u.texParameteri(u.TEXTURE_2D,u.TEXTURE_WRAP_T,u.CLAMP_TO_EDGE),u.texParameteri(u.TEXTURE_2D,u.TEXTURE_MAG_FILTER,u.LINEAR),u.texParameteri(u.TEXTURE_2D,u.TEXTURE_MIN_FILTER,u.LINEAR_MIPMAP_LINEAR),u.texStorage2D(u.TEXTURE_2D,Math.floor(Math.log2(Math.max(c.width,c.height)))+1,u.RGBA8,c.width,c.height),s.tw=c.width,s.th=c.height):u.bindTexture(u.TEXTURE_2D,s.tex),A();let I=performance.now(),X=O(p/600,.25,1),ge=.5*v/Math.sqrt(rt.tight);u.uniform2f(l.uRes,B,E),u.uniform1f(l.uDpr,y),u.uniform2f(l.uO,t.x-L,t.y-F),u.uniform1f(l.uSpan,p),u.uniform1f(l.uReach,v),u.uniform1f(l.uScale,X),u.uniform1f(l.uWidth,ge);let V=rt.pull,ce=rt.falloff*p,fe=((ve=e.haze)!=null?ve:rt.haze)*X;u.uniform2f(l.uLean,V,rt.falloff),u.uniform4f(l.uWave,(de=e.haze)!=null?de:rt.haze,rt.crest,rt.trough,rt.wake),u.uniform1f(l.uSplit,rt.split);let $=e.keep&&parseFloat(getComputedStyle(e.keep).borderTopLeftRadius)||0,W=Math.max(0,(xt=e.soft)!=null?xt:0),se="",we=()=>{var Ie;let le=(Ie=e.keep)==null?void 0:Ie.getBoundingClientRect(),Me=le?`${le.left},${le.top},${le.width},${le.height}`:"";if(!le||Me===se)return;se=Me,u.uniform4f(l.uKeep,le.left+le.width/2-L,le.top+le.height/2-F,le.width/2,le.height/2),u.uniform1f(l.uKeepR,Math.min(le.width/2,le.height/2,$));let pe=e.keep instanceof HTMLElement&&e.keep.offsetWidth?le.width/e.keep.offsetWidth:1;u.uniform1f(l.uKeepSoft,W*pe)};u.uniform4f(l.uKeep,0,0,0,0),u.uniform1f(l.uKeepR,0),u.uniform1f(l.uKeepSoft,0),we();let he=performance.now(),re=!1,We=()=>{},Ce=()=>{re||(re=!0,We(),removeEventListener("scroll",q,{capture:!0}),removeEventListener("resize",Ce),d.remove(),wt===xe&&(wt=null))},q=()=>{i!=null&&i()||Ce()},oe=0,xe={end:Ce,gather:T};wt=xe;let te=!0,Xe=()=>{var At;if(re)return!1;let le=performance.now();i!=null&&i()||N&&oe++<1&&A(),(At=e.keep)!=null&&At.isConnected&&!(i!=null&&i())&&we();let Me=a(le-he,T,v);if(!Me)return Ce(),!1;xe.gather=Me.gather;let pe=Me.ring>0?v:Oi(Math.abs(Me.gather)*V,Math.abs(Me.haze)*fe,ce,v);if(pe<=0)return te||(te=!0,u.clearColor(0,0,0,0),u.clear(u.COLOR_BUFFER_BIT)),!0;te=!1,u.uniform1f(l.uGather,Me.gather),u.uniform1f(l.uHaze,Me.haze),u.uniform1f(l.uFront,Me.front),u.uniform1f(l.uRing,Me.ring),u.clearColor(0,0,0,0),u.clear(u.COLOR_BUFFER_BIT);let Ie=Math.max(0,Math.floor((t.x-L-pe-1)*y)),ke=Math.min(d.width,Math.ceil((t.x-L+pe+1)*y)),k=Math.max(0,Math.floor((t.y-F-pe-1)*y)),vt=Math.min(d.height,Math.ceil((t.y-F+pe+1)*y)),Ve=ke-Ie<d.width||vt-k<d.height;return Ve&&(u.enable(u.SCISSOR_TEST),u.scissor(Ie,d.height-vt,Math.max(0,ke-Ie),Math.max(0,vt-k))),u.drawArrays(u.TRIANGLES,0,3),Ve&&u.disable(u.SCISSOR_TEST),!0};return addEventListener("scroll",q,{capture:!0,passive:!0}),addEventListener("resize",Ce),u.clearColor(0,0,0,0),u.clear(u.COLOR_BUFFER_BIT),document.body.appendChild(d),We=r.drive(Xe),{end:Ce,canvas:d}}function Ii(){return typeof window=="undefined"||document.hidden||matchMedia("(prefers-reduced-motion: reduce)").matches?!1:!!rn()&&!!yo()}function So(t,e={}){var a;wt||(a=Mo(t,e,()=>null))==null||a.end()}var vo=2;function Eo(t,e={}){let a=0,i=0,r=0,s=0,d=!1,u=Mo(t,e,(l,c,g)=>({gather:a,haze:i,front:r*g,ring:s}),()=>d);return u&&{lean:(l,c=l)=>{a=O(l,0,vo),i=O(c)},ripple:(l,c)=>{r=O(l),s=O(c,0,vo)},still:()=>void(d=!0),end:u.end,canvas:u.canvas}}var Ro={colorful:{colors:[[255,201,21],[126,196,255],[180,40,230],[235,100,160],[255,176,122],[154,160,255],[127,217,238]],ahead:[255,122,182],behind:[90,190,255]},green:{colors:[[53,186,0],[140,235,90],[0,196,110],[190,250,130],[40,160,60],[110,225,160],[90,210,40]],ahead:[196,255,120],behind:[0,150,70]},ocean:{colors:[[40,120,255],[90,200,255],[20,80,200],[120,230,240],[60,150,255],[150,180,255],[0,180,220]],ahead:[150,230,255],behind:[30,70,220]},sunset:{colors:[[255,140,60],[255,90,120],[255,200,80],[240,70,90],[255,170,120],[220,90,200],[255,120,80]],ahead:[255,220,120],behind:[200,60,160]},mono:{colors:[[240,240,245],[200,205,215],[255,255,255],[170,175,190],[225,228,235],[190,195,205],[245,245,250]],ahead:[255,255,255],behind:[160,165,180]}};function Ao(t){let e={type:t,anticipation:.5,travel:2.28,launchGap:0,linger:-.35,rimFade:3.03,returnSpeed:1.45,pull:24,inhale:56,gatherGlow:.33,gatherDots:1,amplitude:34,lensWidth:150,aberration:.78,swell:22,blur:18,blurAhead:90,blurBehind:240,lead:130,tail:300,strength:.92,rimWidth:14,rimUnevenness:1,rimStrength:.82,rimSoftness:343,cornerRadius:62,rimPulse:.6,hairlineWidth:1.5,hairlineOpacity:.9,hairlineWhite:.95,hairlineLinger:.47,hairlineFade:3,orientation:.5,particleCount:64,particleSize:1.8,particleReach:150,particleFlight:30,particleGap:24,particleLife:2.19,particleSpread:1,palette:Ro.colorful};return t!=="center"?e:{...e,anticipation:.25,travel:3.43,rimFade:2.51,hairlineLinger:.96,strength:.6,rimStrength:.6,aberration:0,gatherGlow:0,gatherDots:0,particleCount:89,particleLife:3.93,particleSpread:.64,palette:Ro.green,cornerRadius:48,pull:14.4,inhale:33.6,amplitude:20.4,lensWidth:90,swell:13.2,blur:10.8,blurAhead:54,blurBehind:144,lead:78,tail:180,rimSoftness:205.8,particleReach:90,particleFlight:18,particleGap:11}}function ca(t){return t.anticipation+Math.max(t.travel*.6,t.linger+t.rimFade,t.linger+t.hairlineLinger+t.hairlineFade,t.particleLife)}function ha(t,e,a,i){let r=(s,d,u)=>{let l=1-s;return 3*l*l*s*d+3*l*s*s*u+s*s*s};return s=>{if(s<=0)return 0;if(s>=1)return 1;let d=0,u=1;for(let l=0;l<24;l++){let c=(d+u)/2;r(c,t,a)<s?d=c:u=c}return r((d+u)/2,e,i)}}var Co=ha(.22,1,.36,1),Mn=[.22,1,.36,1],To=Co;function Wi(t){var s,d,u,l;let e=(s=t.easeX1)!=null?s:.22,a=(d=t.easeY1)!=null?d:1,i=(u=t.easeX2)!=null?u:.36,r=(l=t.easeY2)!=null?l:1;return e===.22&&a===1&&i===.36&&r===1?Co:((e!==Mn[0]||a!==Mn[1]||i!==Mn[2]||r!==Mn[3])&&(Mn=[e,a,i,r],To=ha(Math.min(Math.max(e,0),1),a,Math.min(Math.max(i,0),1),r)),To)}var ko=ha(.42,0,.58,1),ut=(t,e,a)=>{let i=Math.min(Math.max((a-t)/(e-t),0),1);return i*i*(3-2*i)};function da(){return{ox:0,oy:0,tilt:0,spine:0,radius:0,moved:0,squash:1,time:0,energy:0,swell:0,width:0,height:0,gravity:0,glow:0,clearRadius:0,hairClearRadius:0,rim:0,sparkle:0,flying:0,launched:!1,hasCleared:!1,ring:!1,sideways:!1,hold:0}}var sn=60,Xi=1.4,Hi=.22,qi=.5,$i=100,Vi=.45,Yi=.2,Ki=.55;function Lo(t,e,a,i,r,s,d){let u=ca(r),l=Math.min(Math.max(t,0),1)*u,c=l-r.anticipation,g=ut(0,Math.max(r.anticipation,.001),l),p=Math.min(Math.max(c/r.travel,0),1),v=Wi(r)(p),L=r.type==="center",F=r.type==="horizontal",G=L?1:Xi,z=e.x+e.w/2,B=e.y+e.h/2,E=Math.min(e.w,e.h)/2,y=F?e.h:e.w,T=L?0:Math.max(0,y/2-E),w=F?Math.PI/2:0,N=Math.cos(w),A=Math.sin(w),U=0;if(!L&&s){let xe=F?s.y-B:s.x-z;U=Math.min(Math.max(xe/Math.max(y/2,1),-1),1)}let I=U*y/2*r.orientation,X=U*r.orientation*Vi,ge=w+X,V=ut(0,.45,v),ce=Math.cos(ge),fe=Math.sin(ge),$=0;for(let xe=0;xe<4;xe++){let te=(xe&1?a:0)-z-I*N,Xe=(xe&2?i:0)-B-I*A;$=Math.max($,Math.hypot((ce*te+fe*Xe)*G,-fe*te+ce*Xe))}let W=$+(r.swell+sn)*G,se=1-ut(Yi,Ki,p),we=E+Math.max(r.launchGap,0),he=c<0?we+r.inhale*(1-g):we+(W+$i-we)*v,re=Math.min(qi*Math.max(r.gatherGlow,0),1),We=E-r.rimSoftness,Ce=$+(r.rimSoftness+r.swell)*G,q=d!=null?d:da(),oe=ut(0,.1,v);return q.ox=z+I*oe*N,q.oy=B+I*oe*A,q.tilt=w+X*oe,q.spine=T*(1-V),q.radius=he,q.moved=v,q.squash=1+(G-1)*ut(0,.5,v),q.time=l,q.energy=ut(0,.05,p)*se,q.swell=r.swell*ut(0,.3,v),q.width=a,q.height=i,q.gravity=r.pull*g*(1-ut(0,Hi,c)),q.glow=c<0?re*g:(re+(1-re)*ut(0,.07,p))*se,q.clearRadius=We+(Ce-We)*ko((c-r.linger)/Math.max(r.rimFade,.01)),q.hairClearRadius=We+(Ce-We)*ko((c-r.linger-r.hairlineLinger)/Math.max(r.hairlineFade,.01)),q.rim=r.rimStrength*ut(0,.1,p)*(1-ut(.9,1,l/u)),q.sparkle=ut(0,Math.max(r.anticipation,.001)*.35,l),q.flying=Math.max(c,0),q.launched=c>0,q.hasCleared=he>W,q.ring=L,q.sideways=F,q.hold=L?E:0,q}var jt=7,ji=new Float32Array(jt*3),ua=(t,e,a)=>{let i=Math.sin(t*e+a)*43758.5453;return i-Math.floor(i)};function Fo(t,e,a,i,r){let s=Math.max(e/2-i,0),d=Math.max(a/2-i,0),u=4*(s+d+.5*Math.PI*i),l=ji;for(let c=0;c<jt;c++){let g=ua(c,12.9898,1.3),p=ua(c,78.233,4.1),v=ua(c,39.425,2.7),L=u*(c+.35*g)/jt+t*(-22+44*p)*(1+2*r),F=u/jt*(.2+.25*v),G=(.25+.3*r)*Math.sin(t*(1.1+1.2*g)*(1+r)+c*2.4);l[c*3]=L,l[c*3+1]=F,l[c*3+2]=(.2+2.6*p)*(1+G)}return l}var Zi=.22,Ji=.3,On=(t,e,a)=>{let i=Math.sin(t*12.9898+e*78.233+a*37.719)*43758.5453;return i-Math.floor(i)};function Po(t){let e=[];for(let a=0;a<Math.round(t.particleCount);a++){let i=a+1,r=d=>i*d%1,s=r(.5497004779);e.push({index:i,column:(r(.7548776662)*2-1)*.92,heading:r(.7548776662)*2*Math.PI,pace:.35+.72*Math.sqrt(r(.8191725134)),drift:15+50*r(.6710436067),sway:3+11*r(.4142135624),swayRate:2.5+3.5*r(.7320508076),twinkleRate:8+12*r(.2360679775),phase:r(.6180339887)*2*Math.PI,life:t.particleLife*(.4+.6*r(.6457513111)),size:t.particleSize*(.55+.45*s*s),brightness:.3+.7*r(.6055512755),hop:.16+.14*r(.1231056256),hopOffset:r(.472135955)})}return e}function Bo(t,e,a,i,r={x:0,y:0,a:0}){let s=.5+.5*Math.sin(e.time*t.twinkleRate+t.phase),d=t.brightness*(.7+.3*s),u=Math.min(Math.max(i.particleSpread,0),1),l=a.x+a.w/2,c=a.y+a.h/2;if(!e.launched){let y=e.time/t.hop+t.hopOffset,T=Math.floor(y),w=y-T,N=ut(0,.25,w)*(1-ut(.55,1,w)),A=1-ut(i.anticipation*.75,i.anticipation,e.time),U=e.sparkle*N*A*d*i.gatherDots;if(e.ring){let q=On(t.index,T,1)*2*Math.PI,oe=Math.min(a.w,a.h)/2+i.particleGap+i.particleFlight,te=oe+Math.max(i.particleReach-oe,0)*On(t.index,T,2)-i.particleFlight*w*w;return r.x=l+Math.cos(q)*te,r.y=c+Math.sin(q)*te,r.a=U,r}let I=(e.sideways?a.h:a.w)/2,X=(e.sideways?a.w:a.h)/2,ge=(On(t.index,T,1)*2-1)*(I+24),V=i.particleGap+i.particleFlight,ce=V+Math.max(i.particleReach-V,0)*On(t.index,T,2),fe=Math.min(a.w,a.h)/2,$=X+ce,W=Math.min(Math.max(ge,-I+fe),I-fe),se=e.sideways?l+$:l+ge,we=e.sideways?c+ge:c-$,he=(e.sideways?l+X:l+W)-se,re=(e.sideways?c+W:c-X)-we,We=Math.max(Math.hypot(he,re),1),Ce=i.particleFlight*w*w;return r.x=se+he/We*Ce,r.y=we+re/We*Ce,r.a=U,r}let p=(1-ut(t.life*.55,t.life,e.flying))*d,v=t.sway*Math.sin(t.swayRate*e.flying+t.phase)*Math.min(e.flying/.25,1);if(e.ring){let y=Math.min(a.w,a.h)/2,T=y+((e.radius-y)*t.pace+t.drift*e.flying)*u,w=Math.cos(t.heading),N=Math.sin(t.heading);return r.x=e.ox+w*T-N*v,r.y=e.oy+N*T+w*v,r.a=p,r}let L=Math.min(a.w,a.h)/2,F=1+Zi*e.moved*t.pace*u,G=t.column*(e.sideways?a.h:a.w)/2*F+v,z=(L+(e.radius-L)*t.pace*u)*(1-Ji*t.column*t.column)+t.drift*e.flying*u,B=Math.cos(e.tilt),E=Math.sin(e.tilt);return r.x=e.ox+B*G+E*z,r.y=e.oy+E*G-B*z,r.a=p,r}function In(t){let e=l=>{let c=l/255;return c<=.04045?c/12.92:Math.pow((c+.055)/1.055,2.4)},[a,i,r]=[e(t[0]),e(t[1]),e(t[2])],s=Math.cbrt(.4122214708*a+.5363325363*i+.0514459929*r),d=Math.cbrt(.2119034982*a+.6806995451*i+.1073969566*r),u=Math.cbrt(.0883024619*a+.2817188376*i+.6299787005*r);return[.2104542553*s+.793617785*d-.0040720468*u,1.9779984951*s-2.428592205*d+.4505937099*u,.0259040371*s+.7827717662*d-.808675766*u]}var fa=`#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,Qi=`#version 300 es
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
}`,es=`#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uTex;
uniform float uLod;
out vec4 outColor;
void main() { outColor = textureLod(uTex, vUv, uLod); }`,ts=`#version 300 es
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
uniform vec3 uLumps[${jt}];
out vec4 outColor;

const float coverZone = ${sn.toFixed(1)};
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
  for (int i = 0; i < ${jt}; i++) {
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
  lab = mix(lab, uAhead, 0.5 * exp(-pow(abs((d - 30.0) / 50.0), 2.0)));
  lab = mix(lab, uBehind, 0.5 * exp(-pow(abs((d + 84.0) / 72.0), 2.0)));
  lab.yz *= 1.22;
  lab = mix(lab, vec3(0.99, 0.0, 0.0), 0.7 * exp(-pow(abs((d + 8.0) / 26.0), 2.0)));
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
}`,ns=`#version 300 es
in vec3 aDot;
uniform vec2 uSize;
uniform float uPoint;
out float vA;
void main() {
  vec2 clip = vec2(aDot.x / uSize.x * 2.0 - 1.0, 1.0 - aDot.y / uSize.y * 2.0);
  gl_Position = vec4(clip, 0.0, 1.0);
  gl_PointSize = uPoint;
  vA = aDot.z;
}`,as=`#version 300 es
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
}`;function Do(t,e,a){let i=t.createShader(e);if(t.shaderSource(i,a),t.compileShader(i),!t.getShaderParameter(i,t.COMPILE_STATUS))throw new Error(`${e===t.VERTEX_SHADER?"vertex":"fragment"} shader: ${t.isContextLost()?"context lost":t.getShaderInfoLog(i)}`);return i}function Wn(t,e,a){let i=t.createProgram();if(t.attachShader(i,Do(t,t.VERTEX_SHADER,e)),t.attachShader(i,Do(t,t.FRAGMENT_SHADER,a)),t.bindAttribLocation(i,0,"aPos"),t.bindAttribLocation(i,0,"aDot"),t.linkProgram(i),!t.getProgramParameter(i,t.LINK_STATUS))throw new Error(t.getProgramInfoLog(i)||"link");let r=new Map;return{p:i,loc:d=>(r.has(d)||r.set(d,t.getUniformLocation(i,d)),r.get(d))}}var rs=["uC0","uC1","uC2","uR0","uR1","uR2"],Zt=7;function Go(t){let e=t;return{w:e.naturalWidth||e.videoWidth||e.displayWidth||e.width||1,h:e.naturalHeight||e.videoHeight||e.displayHeight||e.height||1}}var Xn=class{constructor(e,a={}){this.canvas=e;$e(this,"gl");$e(this,"quad");$e(this,"dots");$e(this,"main");$e(this,"blur");$e(this,"copy");$e(this,"dot");$e(this,"screens",{content:null,revealed:null});$e(this,"blank",null);$e(this,"sizePt",{w:1,h:1});$e(this,"farBlur",-1);$e(this,"field",new Float32Array(19));$e(this,"dotsSize",0);$e(this,"pal",new Float32Array(27));$e(this,"palKey",null);$e(this,"ahead",new Float32Array(3));$e(this,"behind",new Float32Array(3));$e(this,"alpha");$e(this,"ok");$e(this,"scratches",new Map);this.alpha=!!a.alpha;let i=e.getContext("webgl2",{antialias:!1,premultipliedAlpha:!0,alpha:this.alpha,depth:!1,stencil:!1,preserveDrawingBuffer:!1});if(this.ok=!!i,this.gl=i,!i){this.quad=this.dots=null,this.main=this.blur=this.copy=this.dot=null;return}this.main=Wn(i,fa,ts),this.blur=Wn(i,fa,Qi),this.copy=Wn(i,fa,es),this.dot=Wn(i,ns,as),this.quad=i.createBuffer(),i.bindBuffer(i.ARRAY_BUFFER,this.quad),i.bufferData(i.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),i.STATIC_DRAW),this.dots=i.createBuffer()}get lost(){return!this.ok||this.gl.isContextLost()}get maxTextureSize(){return this.ok?this.gl.getParameter(this.gl.MAX_TEXTURE_SIZE):0}has(e){return!!this.screens[e]}texture(e,a,i,r=!1){let s=this.gl,d=s.createTexture();return s.bindTexture(s.TEXTURE_2D,d),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i?s.texImage2D(s.TEXTURE_2D,0,s.RGBA,s.RGBA,s.UNSIGNED_BYTE,i):s.texImage2D(s.TEXTURE_2D,0,s.RGBA,e,a,0,s.RGBA,s.UNSIGNED_BYTE,null),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,r?s.LINEAR_MIPMAP_LINEAR:s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MAG_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),r&&s.generateMipmap(s.TEXTURE_2D),d}target(e,a){let i=this.gl,r=this.texture(e,a),s=i.createFramebuffer();return i.bindFramebuffer(i.FRAMEBUFFER,s),i.framebufferTexture2D(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,r,0),{tex:r,fb:s,w:e,h:a}}drop(e){e&&(this.gl.deleteTexture(e.tex),this.gl.deleteFramebuffer(e.fb))}quadDraw(e){let a=this.gl;a.useProgram(e.p),a.bindBuffer(a.ARRAY_BUFFER,this.quad),a.enableVertexAttribArray(0),a.vertexAttribPointer(0,2,a.FLOAT,!1,0,0),a.drawArrays(a.TRIANGLE_STRIP,0,4)}blurred(e,a,i,r,s){let d=this.gl,u=a/this.sizePt.w,l=r*u,c=Math.max(1,Math.round(l/5)),g=Math.max(1,Math.round(a/c)),p=Math.max(1,Math.round(i/c)),v=s;(!v||v.w!==g||v.h!==p)&&(this.drop(v),v=this.target(g,p));let L=this.scratch(g,p);d.viewport(0,0,g,p),d.bindFramebuffer(d.FRAMEBUFFER,v.fb),d.activeTexture(d.TEXTURE0),d.bindTexture(d.TEXTURE_2D,e),d.useProgram(this.copy.p),d.uniform1i(this.copy.loc("uTex"),0),d.uniform1f(this.copy.loc("uLod"),Math.log2(c)),this.quadDraw(this.copy);let F=l/c;return d.useProgram(this.blur.p),d.uniform1i(this.blur.loc("uTex"),0),d.uniform1f(this.blur.loc("uSigma"),Math.max(F,.01)),d.bindFramebuffer(d.FRAMEBUFFER,L.fb),d.bindTexture(d.TEXTURE_2D,v.tex),d.uniform2f(this.blur.loc("uStep"),1/g,0),this.quadDraw(this.blur),d.bindFramebuffer(d.FRAMEBUFFER,v.fb),d.bindTexture(d.TEXTURE_2D,L.tex),d.uniform2f(this.blur.loc("uStep"),0,1/p),this.quadDraw(this.blur),d.bindFramebuffer(d.FRAMEBUFFER,null),v}scratch(e,a){let i=`${e}x${a}`,r=this.scratches.get(i);return r||(r=this.target(e,a),this.scratches.set(i,r)),r}setScreen(e,a,i,r,s="content"){if(!this.ok)return;let d=this.gl,{w:u,h:l}=Go(e);this.sizePt.w=a,this.sizePt.h=i;let c=this.screens[s];c&&(c.w!==u||c.h!==l)&&(this.dropScreen(c),c=null),c?(d.bindTexture(d.TEXTURE_2D,c.sharp),d.pixelStorei(d.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),d.texImage2D(d.TEXTURE_2D,0,d.RGBA,d.RGBA,d.UNSIGNED_BYTE,e),d.generateMipmap(d.TEXTURE_2D)):c={sharp:this.texture(u,l,e,!0),near:null,far:null,w:u,h:l},c.near=this.blurred(c.sharp,c.w,c.h,Zt,c.near),c.far=this.blurred(c.sharp,c.w,c.h,Math.max(r,Zt),c.far),this.screens[s]=c,this.farBlur=r}setSize(e,a){this.sizePt.w=Math.max(e,1),this.sizePt.h=Math.max(a,1)}clearScreen(e){this.ok&&(this.dropScreen(this.screens[e]),this.screens[e]=null)}dropScreen(e){e&&(this.gl.deleteTexture(e.sharp),this.drop(e.near),this.drop(e.far))}patchScreen(e,a,i,r){if(!this.ok)return;let s=this.screens[e];if(!s)return;let{w:d,h:u}=Go(a);if(i<0||r<0||i+d>s.w||r+u>s.h)return;let l=this.gl;l.bindTexture(l.TEXTURE_2D,s.sharp),l.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),l.texSubImage2D(l.TEXTURE_2D,0,i,r,l.RGBA,l.UNSIGNED_BYTE,a),l.generateMipmap(l.TEXTURE_2D)}reblur(e){if(!this.ok)return;let a=this.screens[e];a&&(a.near=this.blurred(a.sharp,a.w,a.h,Zt,a.near),a.far=this.blurred(a.sharp,a.w,a.h,Math.max(this.farBlur,Zt),a.far))}setBlur(e){if(!(!this.ok||e===this.farBlur)){this.farBlur=e;for(let a of[this.screens.content,this.screens.revealed])a&&(a.far=this.blurred(a.sharp,a.w,a.h,Math.max(e,Zt),a.far))}}clear(){if(!this.ok)return;let e=this.gl;e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,this.canvas.width,this.canvas.height),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT)}blankTexture(){if(!this.blank){let e=this.gl;this.blank=e.createTexture(),e.bindTexture(e.TEXTURE_2D,this.blank),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array(4)),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST)}return this.blank}render(e,a,i,r,s={}){var T,w,N,A;if(!this.ok)return;let d=this.screens.content;if(!d&&!this.alpha)return;if(!e&&this.alpha){this.clear();return}let u=s.same?d:(T=this.screens.revealed)!=null?T:d,l=this.gl,c=this.canvas.width,g=this.canvas.height;l.bindFramebuffer(l.FRAMEBUFFER,null),l.viewport(0,0,c,g),l.disable(l.BLEND);let p=this.main;l.useProgram(p.p);let v=d?null:this.blankTexture();for(let U=0;U<6;U++){let I=U<3?d:u,X=I?U%3===0?I.sharp:U%3===1?I.near.tex:I.far.tex:v;l.activeTexture(l.TEXTURE0+U),l.bindTexture(l.TEXTURE_2D,X),l.uniform1i(p.loc(rs[U]),U)}l.uniform2f(p.loc("uSize"),this.sizePt.w,this.sizePt.h),l.uniform2f(p.loc("uPx"),c,g);let L=!!e;if(l.uniform1i(p.loc("uLive"),L?1:0),!e){l.uniform1i(p.loc("uRevealed"),0),this.quadDraw(p);return}let F=d?Math.min(Math.max((w=s.gain)!=null?w:1,0),1):0,G=e.energy*F,z=e.gravity*F,B=this.field;B[0]=e.ox,B[1]=e.oy,B[2]=e.spine,B[3]=e.radius,B[4]=e.squash,B[5]=e.time,B[6]=G,B[7]=e.swell,B[8]=e.width,B[9]=e.height,B[10]=z,B[11]=e.glow,B[12]=e.clearRadius,B[13]=e.rim,B[14]=e.tilt,B[15]=e.ring?1:0,B[16]=e.hold,B[17]=e.launched?1:0,B[18]=e.hairClearRadius,l.uniform1fv(p.loc("uF"),B);let E=G>0;l.uniform1i(p.loc("uContent"),e.hasCleared?0:1),l.uniform1i(p.loc("uRevealed"),e.launched?1:0),l.uniform1i(p.loc("uLens"),E||z>0?1:0),l.uniform1i(p.loc("uSame"),s.same||u===d?1:0),l.uniform1i(p.loc("uRound"),s.round?1:0),l.uniform1f(p.loc("uFloor"),Math.min(Math.max((N=s.floor)!=null?N:this.alpha?0:1,0),1)),l.uniform1f(p.loc("uRelease"),Math.max((A=s.release)!=null?A:0,0)),l.uniform1f(p.loc("uAmplitude"),a.amplitude),l.uniform1f(p.loc("uLensWidth"),a.lensWidth),l.uniform1f(p.loc("uAberration"),a.aberration),l.uniform1f(p.loc("uBlur"),E?Math.max(a.blur,Zt):0),l.uniform1f(p.loc("uBlurAhead"),a.blurAhead),l.uniform1f(p.loc("uBlurBehind"),a.blurBehind),l.uniform1f(p.loc("uNear"),Zt);let y=Math.min(a.palette.colors.length,9);if(this.palKey!==a.palette){this.palKey=a.palette;for(let U=0;U<y;U++)this.pal.set(In(a.palette.colors[U]),U*3);this.ahead.set(In(a.palette.ahead)),this.behind.set(In(a.palette.behind))}if(l.uniform3fv(p.loc("uPal"),this.pal),l.uniform1i(p.loc("uPalCount"),Math.max(y,1)),l.uniform3fv(p.loc("uAhead"),this.ahead),l.uniform3fv(p.loc("uBehind"),this.behind),l.uniform1f(p.loc("uLead"),a.lead),l.uniform1f(p.loc("uTail"),a.tail),l.uniform1f(p.loc("uStrength"),a.strength),l.uniform1f(p.loc("uRimWidth"),a.rimWidth),l.uniform1f(p.loc("uRimSoftness"),a.rimSoftness),l.uniform1f(p.loc("uCorner"),a.cornerRadius),l.uniform1f(p.loc("uUneven"),a.rimUnevenness),l.uniform1f(p.loc("uPulse"),a.rimPulse),l.uniform1f(p.loc("uHairW"),a.hairlineWidth),l.uniform1f(p.loc("uHairO"),a.hairlineOpacity),l.uniform1f(p.loc("uHairWhite"),a.hairlineWhite),l.uniform3fv(p.loc("uLumps"),i),this.quadDraw(p),r&&r.count>0){let U=this.dot;l.enable(l.BLEND),l.blendFunc(l.ONE,l.ONE_MINUS_SRC_ALPHA),l.useProgram(U.p),l.uniform2f(U.loc("uSize"),this.sizePt.w,this.sizePt.h);let I=c/this.sizePt.w;l.uniform1f(U.loc("uScale"),I),l.uniform1f(U.loc("uPoint"),Math.ceil((a.particleSize+1)*I)+2),l.bindBuffer(l.ARRAY_BUFFER,this.dots),this.dotsSize<r.data.length&&(l.bufferData(l.ARRAY_BUFFER,r.data.byteLength,l.DYNAMIC_DRAW),this.dotsSize=r.data.length),l.bufferSubData(l.ARRAY_BUFFER,0,r.data,0,r.count*3),l.enableVertexAttribArray(0),l.vertexAttribPointer(0,3,l.FLOAT,!1,0,0),l.drawArrays(l.POINTS,0,r.count),l.disable(l.BLEND)}}prime(e,a,i,r,s={}){if(!this.ok)return;let d=this.gl;d.enable(d.SCISSOR_TEST),d.scissor(0,0,1,1),this.render(e,a,i,r,s),d.disable(d.SCISSOR_TEST),this.clear()}dispose(){if(!this.ok)return;let e=this.gl;this.dropScreen(this.screens.content),this.dropScreen(this.screens.revealed),this.screens={content:null,revealed:null},this.blank&&e.deleteTexture(this.blank),this.blank=null;for(let a of this.scratches.values())this.drop(a);this.scratches.clear();for(let a of[this.main,this.blur,this.copy,this.dot])e.deleteProgram(a.p);e.deleteBuffer(this.quad),e.deleteBuffer(this.dots)}};var os=["top","bottom","left","right","center"],Jt={look:"wave",wave:{},letGo:240,from:"top",colors:null,edge:0,tones:1,soft:0,dusk:0,wake:600,line:30,dots:.5,linger:.5,drag:.2,dragCurve:3,dragHaze:1,warm:3e3,gather:1500,hold:1.35,strike:1.8,sink:0,beat:0,snap:700,ripple:1,rippleRun:900,release:1200,run:1700,ramp:140,peek:.08,tight:15,curve:.4,alpha:1.1,brightness:1.8,dim:1.8,swell:.3,palette:{a:[.3868,.4775,.9051],b:[.3987,.2431,.0931],c:[.5,.5,.5],d:[.4333,.0268,.7671]}},is=`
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
`,zo=200,qn=["pointerdown","wheel","keydown"],ss=`
attribute vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }`,ls=`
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
}`,ln;function Uo(){if(ln!==void 0)return ln;ln=null;let t=document.createElement("canvas"),e=t.getContext("webgl",{alpha:!0,antialias:!1,premultipliedAlpha:!0});if(!e)return null;let a=(l,c)=>{let g=e.createShader(l);return g?(e.shaderSource(g,c),e.compileShader(g),g):null},i=a(e.VERTEX_SHADER,ss),r=a(e.FRAGMENT_SHADER,ls),s=e.createProgram();if(!i||!r||!s)return null;if(e.attachShader(s,i),e.attachShader(s,r),e.linkProgram(s),!e.getProgramParameter(s,e.LINK_STATUS))return console.warn("[sweep] the band shader failed to compile",e.getShaderInfoLog(r)),null;e.useProgram(s),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW);let d=e.getAttribLocation(s,"a");e.enableVertexAttribArray(d),e.vertexAttribPointer(d,2,e.FLOAT,!1,0,0);let u={};for(let l of["uRes","uTime","uProgress","uAlpha","uTight","uTravel","uHue","uBrightness","uSwell","uCurve","uCenter","uFrom","uOrigin","uEdge","uWake","uLine","uDots","uDpr","uLinger","uUnder","uUnderR","uUnderA","uDusk","uTones","uStops","uC0","uC1","uC2","uC3","uPalA","uPalB","uPalC","uPalD"])u[l]=e.getUniformLocation(s,l);return t.setAttribute("aria-hidden","true"),t.setAttribute("data-glass-skip",""),t.setAttribute("data-sweep-band",""),t.style.cssText="position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;margin:0",t.addEventListener("webglcontextlost",()=>{t.remove(),ln=void 0}),_o(),ln={canvas:t,gl:e,at:u,hue:Math.random()*.4,born:performance.now()},ln}function _o(){if(document.querySelector("style[data-sweep-css]"))return;let t=document.createElement("style");t.setAttribute("data-sweep-css",""),t.textContent=is,document.head.appendChild(t)}function $n(t){let e=document.createTreeWalker(document.documentElement,NodeFilter.SHOW_ELEMENT),a=e.nextNode();for(;a;){let i=!0;if(!t.has(a)&&!a.hasAttribute("data-glass-gather")&&!a.hasAttribute("data-sweep-band")){let r=getComputedStyle(a),s=r.getPropertyValue("view-transition-name");s&&s!=="none"&&(a.setAttribute("data-sweep-unnamed",""),t.add(a)),i=r.display!=="none"}a=i?e.nextNode():us(e)}}function us(t){do if(t.nextSibling())return t.currentNode;while(t.parentNode());return null}function No(t){for(let e of t)e.removeAttribute("data-sweep-unnamed");t.clear()}var Sn,cs=393*852,hs=9e6,ds={anticipation:0,pull:0,inhale:0,gatherGlow:0,gatherDots:0};function Oo(){if(Sn!==void 0)return Sn;Sn=null;let t=document.createElement("canvas"),e=new Xn(t,{alpha:!0});if(!e.ok)return null;t.setAttribute("aria-hidden","true"),t.setAttribute("data-glass-skip",""),t.setAttribute("data-sweep-band",""),t.style.cssText="position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;margin:0";let a=()=>{let r=document.createElement("canvas");return r.setAttribute("aria-hidden","true"),r.setAttribute("data-glass-skip",""),r.style.cssText="position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;pointer-events:none",r},i={canvas:t,renderer:e,pictures:[a(),a()],cut:null};t.addEventListener("webglcontextlost",()=>{t.remove();for(let r of i.pictures)r.remove();Sn=void 0}),_o();try{let r=document.createElement("style");r.setAttribute("data-sweep-cut",""),document.head.appendChild(r);let s=r.sheet;s&&(s.insertRule("html[data-sweep]::view-transition-old(root) {}",0),s.insertRule("html[data-sweep]::view-transition-new(sweep-lean) {}",1),i.cut=[s.cssRules[0],s.cssRules[1]])}catch{}return Sn=i,i}var fs=t=>{let[e,a,i]=Wo(t);return[e*255,a*255,i*255]},Hn=(t,e,a)=>[t[0]+(e[0]-t[0])*a,t[1]+(e[1]-t[1])*a,t[2]+(e[2]-t[2])*a];function ms(t,e){if(t){let[i,r,s,d]=[0,1,2,3].map(u=>fs(t[u%t.length]));return{colors:[r,s,i,d,r,Hn(s,d,.5),Hn(r,i,.5)],ahead:d,behind:i}}let a=i=>[0,1,2].map(r=>O(e.a[r]+e.b[r]*Math.cos(2*Math.PI*(e.c[r]*i+e.d[r])))*255);return{colors:[0,1,2,3,4,5,6].map(i=>a(i/7)),ahead:Hn(a(.2),[255,255,255],.45),behind:Hn(a(.7),[0,0,0],.3)}}function ps({point:t,keep:e,under:a,span:i,above:r,work:s,change:d,S:u,from:l,colors:c,taken:g,engine:p,w:v}){var Ht,qt;Wt=!0;let L=e instanceof HTMLElement?e:null,F=L!=null&&L.contains(document.activeElement)?document.activeElement:null;L&&(L.inert=!0);let G=()=>{!L||!L.inert||(L.inert=!1,F!=null&&F.isConnected&&document.activeElement===document.body&&F.focus({preventScroll:!0}))},{canvas:z,renderer:B,pictures:E}=v,y=document.documentElement,T=innerWidth,w=innerHeight,N=g!=null&&g.lean.canvas.isConnected?g:null,A=N?N.lean:qo(t,i,e,r),U=(Ht=N==null?void 0:N.gather)!=null?Ht:0,I=(qt=N==null?void 0:N.haze)!=null?qt:0,X=Vo(e,t,u.sink,U),ge=()=>u.beat>0?un(u.beat):void 0,V=l==="center",ce=V?"center":l==="left"||l==="right"?"horizontal":"vertical",fe=l==="right",$=l==="top",W=O(Math.sqrt(T*w/cs),.6,2.2),se=T/W,we=w/W,he=Ao(ce),re=he;for(let[J,P]of Object.entries({...ds,...u.wave}))typeof P=="number"&&Number.isFinite(P)&&(re[J]=P);he.palette=ms(c,u.palette),he.cornerRadius=0,he.hairlineWidth/=Math.sqrt(W),he.particleSize/=Math.sqrt(W);let We=ca(he),Ce=Po(he),q={data:new Float32Array(Ce.length*3),count:0},oe=da(),xe={x:0,y:0,a:0},te=V&&(a!=null&&a.isConnected)?a.getBoundingClientRect():null,Xe=fe?T-t.x:t.x,ot=$?w-t.y:t.y,Le;if(V)Le=te&&te.width>0?{x:te.left,y:te.top,w:te.width,h:te.height}:{x:Xe-29*W,y:ot-29*W,w:58*W,h:58*W};else if(ce==="horizontal"){let J=Math.min(w*.5,240*W);Le={x:-20*W,y:ot-J/2,w:40*W,h:J}}else{let J=Math.min(T-48*W,345*W);Le={x:Xe-J/2,y:w-20*W,w:J,h:40*W}}let mt={x:Le.x/W,y:Le.y/W,w:Le.w/W,h:Le.h/W},ve=Math.min(2,devicePixelRatio||1,Math.sqrt(hs/(T*w))),de=Math.max(1,Math.round(T*ve)),xt=Math.max(1,Math.round(w*ve)),le=J=>J.hasAttribute("data-glass-skip")||J===e,Me=(J,P)=>{let j=E[J];j.isConnected||document.body.appendChild(j),(j.width!==de||j.height!==xt)&&(j.width=de,j.height=xt);let ae=j.getContext("2d");return ae?(ae.setTransform(fe?-ve:ve,0,0,$?-ve:ve,fe?de:0,$?xt:0),ae.globalAlpha=1,ae.fillStyle=_n(document.body),ae.fillRect(0,0,T,w),Gn(ae,document.body,{origin:{left:0,top:0},region:{left:0,top:0,right:T,bottom:w},skip:le}),B.setScreen(j,se,we,he.blur,P),!0):!1};z.width=de,z.height=xt,z.style.width=`${T}px`,z.style.height=`${w}px`,z.style.transform=fe||$?`scale(${fe?-1:1}, ${$?-1:1})`:"",B.clear();let pe=(J=0,P=0)=>{let j=oe.radius-sn;if(j<=0)return"none";let ae=[],Se=(ne,Q)=>ae.push(`${(ne-J).toFixed(1)}px ${(Q-P).toFixed(1)}px`);for(let[ne,Q]of[[-.02,-.02],[1.02,-.02],[1.02,1.02],[-.02,1.02],[-.02,-.02]])Se(ne*T,Q*w);let De=Math.cos(oe.tilt),ie=Math.sin(oe.tilt);for(let ne=0;ne<=56;ne++){let Q=ne/56*Math.PI*2,Ee=((Math.cos(Q)>=0?oe.spine:-oe.spine)+j*Math.cos(Q))/oe.squash,He=j*Math.sin(Q),gt=(oe.ox+De*Ee-ie*He)*W,_t=(oe.oy+ie*Ee+De*He)*W;Se(fe?T-gt:gt,$?w-_t:_t)}return`polygon(evenodd, ${ae.join(", ")})`},Ie=sn+he.swell+12,ke="waiting",k=performance.now(),vt=0,Ve=0,At=0,Je=1,ht={gather:U,haze:I},dt=!1,Ke=null,je=null,St=new Set,Qe=()=>{var J;for(let P of(J=v.cut)!=null?J:[])P.style.clipPath=""},pt=()=>{let J=!!Ke&&!oe.hasCleared;Ke==null||Ke.skipTransition(),A==null||A.end(),A=null,G(),J&&dt&&(dt=!1,Me(1,"content"))},be=J=>{pt(),J instanceof PointerEvent&&J.isPrimary&&J.button===0&&Xo(J)},ye=()=>{Ke=null,je==null||je.cancel(),je=null,Qe();for(let J of qn)removeEventListener(J,be,!0);y.removeAttribute("data-sweep"),No(St),e==null||e.removeAttribute("data-sweep-kept"),ke==="run"&&pt()},et=()=>{At=performance.now(),Je=ht.gather,ke="run"},zt=J=>J.catch(()=>{}).then(()=>{pt(),dt=!1,Me(0,"content"),requestAnimationFrame(et)}),Ye=()=>{ke="turn",A==null||A.still(),Me(0,"content"),document.body.appendChild(z),$n(St),y.setAttribute("data-sweep",""),te&&(e==null||e.setAttribute("data-sweep-kept",""));let J=Promise.resolve(),P=!1,j=document.startViewTransition(async()=>{J=Promise.resolve().then(d),P=!await Promise.race([J.then(()=>!0,()=>!0),un(zo).then(()=>!1)]),P||(dt=Me(1,"revealed"),$n(St))});Ke=j,j.finished.catch(()=>{}).then(ye),j.ready.then(()=>{if(P){j.skipTransition(),zt(J);return}if(te)try{je=y.animate({opacity:[1,0]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:"::view-transition-old(sweep-keep)"}),je.pause()}catch{}for(let ae of qn)addEventListener(ae,be,{capture:!0,passive:!0});et()},()=>void zt(J))},Ut=()=>{var J;A==null||A.end(),A=null,X.end(),Ke==null||Ke.skipTransition(),Qe(),B.lost||B.clear(),z.remove(),Wt=!1;try{(J=Pt.end)==null||J.call(Pt)}catch{}G()};Promise.all([s,un(u.gather)]).then(ge).then(()=>{vt=performance.now(),Ve=ht.gather,ke="snap"},Ut);let Xt=te?Math.max(...[te.left,te.right].flatMap(J=>[te.top,te.bottom].map(P=>Math.hypot(J-(te.left+te.width/2),P-(te.top+te.height/2))))):0;return p.drive(()=>{if(!Wt)return!1;let J=performance.now(),{gather:P,haze:j}=ht;if(ke==="waiting"||ke==="snap"){let ae=O((J-k)/(u.gather+u.beat));if(P=U+Math.max(0,u.hold-U)*Mt(ae)*ae,j=I,ke==="snap"){let Se=Math.max(u.strike,Ve),De=Se>0?u.snap*(1-Ve/Se):0,ie=De>0?O((J-vt)/De):1;if(P=Ve+(Se-Ve)*Io(ie),j=I+(1-I)*Mt(ie),ie>=1)return ht={gather:P,haze:j},A==null||A.lean(P,j),X.to(P),Ye(),!0}}else if(ke==="run"){if(B.lost)return Ut(),!1;let ae=J-At,Se=O(ae/(We*1e3)),De=Math.max(0,1-ae/Math.max(1,u.letGo))**2;if(P=Je*De,j=Math.min(1,Je)*De,Se>=1)return Ut(),!1;if(Lo(Se,mt,se,we,he,null,oe),Ke){if(oe.hasCleared)pt();else if(v.cut){v.cut[0].style.clipPath=pe();let ne=A==null?void 0:A.canvas.getBoundingClientRect();v.cut[1].style.clipPath=ne?pe(ne.left,ne.top):""}je&&(je.currentTime=Mt(O((oe.radius*W-Xt-24)/(.3*w)))*1e3)}let ie=0;for(let ne of Ce)Bo(ne,oe,mt,he,xe),!(xe.a<=.002)&&(q.data[ie*3]=xe.x,q.data[ie*3+1]=xe.y,q.data[ie*3+2]=Math.floor(ne.size*10)+Math.min(xe.a,.999),ie++);q.count=ie,B.setSize(se,we),B.setBlur(he.blur),B.render(oe,he,Fo(Se*We,se,we,0,he.rimPulse),q,{floor:0,gain:1,round:!0,same:!dt,release:dt?Ie:0})}return ht={gather:P,haze:j},A==null||A.lean(P,j),X.to(P),!0}),!0}var Mt=t=>t*t*(3-2*t),Io=t=>1-(1-t)**3,Wo=t=>{let e=t.replace("#",""),a=parseInt(e.length===3?e.replace(/./g,"$&$&"):e,16)||0;return[(a>>16)/255,(a>>8&255)/255,(a&255)/255]},un=t=>new Promise(e=>setTimeout(e,t));function Xo(t){let e=r=>{var d;if(i(),r.target!==document.documentElement)return;let s=document.elementFromPoint(t.clientX,t.clientY);!(s instanceof HTMLElement)||s===document.documentElement||(r.stopImmediatePropagation(),(d=s.closest("a[href], button, input, select, textarea, summary, [tabindex]"))==null||d.focus({preventScroll:!0}),s.click())},a=setTimeout(()=>i(),1500),i=()=>{clearTimeout(a),removeEventListener("click",e,!0)};addEventListener("click",e,!0)}function gs({zone:t,along:e,lag:a,center:i,sideways:r,far:s}){var z;let l=a+t,c=Math.ceil((l+t+1.5*e)/4),g=c*4,p=document.createElement("canvas");p.width=r?c:96,p.height=r?96:c;let v=p.getContext("2d");if(!v)return null;let L=v.createImageData(p.width,p.height);for(let B=0;B<96;B++){let E=O(((B+.5)/96-i)/.5,-1,1),y=l-a*E*E;for(let T=0;T<c;T++){let w=O(((T+.5)*4-y+t)/(2*t)),N=s?c-1-T:T;L.data[(r?B*p.width+N:N*p.width+B)*4+3]=Math.round(255*w*w*(3-2*w))}}v.putImageData(L,0,0);let F=p.toDataURL("image/png"),G=new Image;return G.src=F,(z=G.decode)==null||z.call(G).catch(()=>{}),{url:F,length:g,crest:l,read:G}}var Wt=!1,Pt={end:null},Ho=()=>typeof document!="undefined"&&!document.hidden&&typeof document.startViewTransition=="function"&&!matchMedia("(prefers-reduced-motion: reduce)").matches,qo=(t,e,a,i)=>Eo(t,{span:e!=null?e:Math.min(innerWidth,innerHeight),keep:a,soft:$o(a),above:i,skip:a&&(r=>r===a)}),$o=t=>{if(!(t!=null&&t.hasAttribute("data-sweep-keep")))return 0;let e=getComputedStyle(t);return Math.max(0,Math.min(parseFloat(e.paddingTop),parseFloat(e.paddingRight),parseFloat(e.paddingBottom),parseFloat(e.paddingLeft))||0)};function Vo(t,e,a,i){let r=a>0&&t instanceof HTMLElement?t:null;if(!r)return{to:u=>{},end:()=>{}};let s=r.getBoundingClientRect(),d={origin:r.style.transformOrigin,transform:r.style.transform};return r.style.transformOrigin=`${e.x-s.left}px ${e.y-s.top}px`,{to:u=>void(r.style.transform=`scale(${(1/(1+a*rt.pull*Math.max(0,u-i))).toFixed(4)})`),end:()=>{r.style.transformOrigin=d.origin,r.style.transform=d.transform}}}var ma=null;function Yo({at:t,keep:e,under:a=e,span:i,above:r,tune:s,work:d,change:u,...l}){var Ht,qt,J;let c={...Jt,...s},g=(Ht=l.from)!=null?Ht:c.from,p=l.colors!==void 0?l.colors:c.colors,v=ma;ma=null;let L=Ho()&&!Wt?rn():null,F=L&&c.look==="wave"?Oo():null;if(L&&F)return ps({point:t,keep:e,under:a,span:i,above:r,work:d,change:u,S:c,from:g,colors:p!=null&&p.length?p:null,taken:v,engine:L,w:F});let G=L&&Uo();if(!L||!G)return v==null||v.lean.end(),!1;Wt=!0;let z=e instanceof HTMLElement?e:null,B=z!=null&&z.contains(document.activeElement)?document.activeElement:null;z&&(z.inert=!0);let{canvas:E,gl:y,at:T}=G,w=document.documentElement,N=innerWidth,A=innerHeight,U=Math.min(2,devicePixelRatio||1),I=v!=null&&v.lean.canvas.isConnected?v:null,X=I?I.lean:qo(t,i,e,r),ge=(qt=I==null?void 0:I.gather)!=null?qt:0,V=(J=I==null?void 0:I.haze)!=null?J:0,ce=Vo(e,t,c.sink,ge),fe=()=>c.beat>0?un(c.beat):void 0,$=p!=null&&p.length?p:null,W=g==="center",se=g==="left"||g==="right",we=g==="bottom"||g==="right",he=c.wake>0&&!!$,re=Math.max(.2,c.linger),We=he?re:Math.max(.2,Math.sqrt(4.6/c.tight)),Ce=Math.hypot(Math.max(t.x,N-t.x),Math.max(t.y,A-t.y))/A,q=W?{start:0,end:Ce+We}:{start:-.2,end:1+We+c.curve},oe=O(se?t.y/A:t.x/N),xe=(P,j)=>{let ae=we?1-j:j;return se?[ae*N,P*A]:[P*N,ae*A]},te=(P,j=0,ae=0)=>{let Se=q.start+(q.end-q.start)*P,De=[],ie=(ne,Q)=>De.push(`${(ne-j).toFixed(1)}px ${(Q-ae).toFixed(1)}px`);if(W){let ne=[[-.02,-.02],[1.02,-.02],[1.02,1.02],[-.02,1.02],[-.02,-.02]];for(let[Q,Ee]of ne)ie(Q*N,Ee*A);for(let Q=0;Q<=48;Q++){let Ee=Q/48*Math.PI*2;ie(t.x+Math.cos(Ee)*Se*A,t.y+Math.sin(Ee)*Se*A)}return`polygon(evenodd, ${De.join(", ")})`}for(let ne=0;ne<=32;ne++){let Q=-.02+1.04*ne/32,Ee=O((Q-oe)/.5,-1,1);ie(...xe(Q,Se-c.curve*Ee*Ee))}return ie(...xe(1.02,Se+3)),ie(...xe(-.02,Se+3)),`polygon(${De.join(", ")})`},Xe=se?N:A,ot=W?0:Math.max(0,c.soft)*.5*Xe/Math.sqrt(c.tight),Le=ot>0?gs({zone:ot,along:Xe,lag:c.curve*Xe,center:oe,sideways:se,far:we}):null,mt=((W?Ce:1+c.curve+ot/Xe)-q.start)/(q.end-q.start);E.width=Math.round(N*U),E.height=Math.round(A*U),E.style.width=`${N}px`,E.style.height=`${A}px`,y.viewport(0,0,E.width,E.height),y.uniform2f(T.uRes,E.width,E.height),y.uniform1f(T.uTight,c.tight),y.uniform2f(T.uTravel,q.start,q.end),y.uniform1f(T.uHue,G.hue),y.uniform1f(T.uBrightness,w.getAttribute("data-theme")==="dark"?c.dim:c.brightness),y.uniform1f(T.uSwell,c.swell),y.uniform1f(T.uCurve,c.curve),y.uniform1f(T.uCenter,oe),y.uniform1f(T.uFrom,os.indexOf(g)),y.uniform2f(T.uOrigin,t.x*U,t.y*U),y.uniform1f(T.uEdge,c.edge*U),y.uniform1f(T.uTones,c.tones),y.uniform1f(T.uWake,c.wake*U),y.uniform1f(T.uLine,Math.max(.5,c.line)*U),y.uniform1f(T.uDots,c.dots),y.uniform1f(T.uDpr,U),y.uniform1f(T.uLinger,re);let ve=W&&a?a.getBoundingClientRect():null,de=()=>{let P=a!=null&&a.isConnected?a.getBoundingClientRect():null;if(!a||!P||P.width<=0)return;let j=Math.min(P.width/2,P.height/2,parseFloat(getComputedStyle(a).borderTopLeftRadius)||0);y.uniform4f(T.uUnder,(P.left+P.width/2)*U,(P.top+P.height/2)*U,P.width/2*U,P.height/2*U),y.uniform1f(T.uUnderR,j*U)};y.uniform4f(T.uUnder,0,0,0,0),ve&&de();let xt=ve?Math.max(Math.hypot(ve.left-t.x,ve.top-t.y),Math.hypot(ve.right-t.x,ve.top-t.y),Math.hypot(ve.left-t.x,ve.bottom-t.y),Math.hypot(ve.right-t.x,ve.bottom-t.y)):0,le=[(xt+24)/(q.end*A),(xt+24)/(q.end*A)+.3/q.end].map(P=>O(P,0,.98)),Me=P=>1-Mt(O((P-le[0])/Math.max(.001,le[1]-le[0])));if(y.uniform1f(T.uStops,$?1:0),$)for(let P=0;P<4;P++)y.uniform3f(T[`uC${P}`],...Wo($[P%$.length]));let{a:pe,b:Ie,c:ke,d:k}=c.palette;y.uniform3f(T.uPalA,pe[0],pe[1],pe[2]),y.uniform3f(T.uPalB,Ie[0],Ie[1],Ie[2]),y.uniform3f(T.uPalC,ke[0],ke[1],ke[2]),y.uniform3f(T.uPalD,k[0],k[1],k[2]),y.clearColor(0,0,0,0),y.clear(y.COLOR_BUFFER_BIT),document.body.appendChild(E);let vt=c.hold>=c.strike,Ve="waiting",At=performance.now(),Je=0,ht=0,dt=0,Ke=1,je=1,St={gather:ge,haze:V,progress:0,strength:0},Qe=null,pt=[],be=new Set,ye=()=>{Qe==null||Qe.skipTransition(),X==null||X.end(),X=null},et=P=>{ye(),P instanceof PointerEvent&&P.isPrimary&&P.button===0&&Xo(P)},zt=()=>{Qe=null;for(let P of pt)P.cancel();pt=[];for(let P of qn)removeEventListener(P,et,!0);w.removeAttribute("data-sweep"),No(be),e==null||e.removeAttribute("data-sweep-kept"),Ve==="run"&&ye()},Ye=()=>{dt=performance.now(),Ke=St.strength,je=St.gather,Ve="run"},Ut=()=>{Ve="turn",X==null||X.still(),$n(be),w.setAttribute("data-sweep",""),ve&&(e==null||e.setAttribute("data-sweep-kept",""));let P=Promise.resolve(),j=!1,ae=document.startViewTransition(async()=>{P=Promise.resolve().then(u),j=!await Promise.race([P.then(()=>!0,()=>!0),un(zo).then(()=>!1)]),j||$n(be)});Qe=ae,ae.finished.catch(()=>{}).then(zt),ae.ready.then(()=>{if(j){ae.skipTransition(),P.catch(()=>{}).then(()=>{ye(),requestAnimationFrame(Ye)});return}let Se=(Q,Ee=0,He=0)=>{try{let gt=w.animate({clipPath:[te(0,Ee,He),te(1,Ee,He)]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:Q});gt.pause(),pt.push(gt)}catch{}},De=(Q,Ee=0,He=0)=>{if(!Le)return!1;try{let gt=Yn=>{let Bt=(q.start+(q.end-q.start)*Yn)*Xe-Le.crest,Qt=we?Xe-Bt-Le.length:Bt;return se?`${(Qt-Ee).toFixed(1)}px ${-He}px`:`${-Ee}px ${(Qt-He).toFixed(1)}px`},_t=se?`${Le.length}px ${A}px`:`${N}px ${Le.length}px`,$t=`url("${Le.url}")`,cn=w.animate({maskImage:[$t,$t],maskSize:[_t,_t],maskRepeat:["no-repeat","no-repeat"],maskPosition:[gt(0),gt(1)]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:Q});return cn.pause(),pt.push(cn),!0}catch{return!1}},ie=(Q,Ee=0,He=0)=>void(De(Q,Ee,He)||Se(Q,Ee,He));ie("::view-transition-old(root)");let ne=X==null?void 0:X.canvas.getBoundingClientRect();if(ne&&ie("::view-transition-new(sweep-lean)",ne.left,ne.top),ve)try{let Q=w.animate({opacity:[1,1,0,0],offset:[0,le[0],le[1],1]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:"::view-transition-old(sweep-keep)"});Q.pause(),pt.push(Q)}catch{}for(let Q of qn)addEventListener(Q,et,{capture:!0,passive:!0});Ye()},()=>P.catch(()=>{}).then(()=>{ye(),Ye()}))},Xt=()=>{var P;X==null||X.end(),X=null,ce.end(),Qe==null||Qe.skipTransition(),E.remove(),Wt=!1;try{(P=Pt.end)==null||P.call(Pt)}catch{}z&&(z.inert=!1,B!=null&&B.isConnected&&document.activeElement===document.body&&B.focus({preventScroll:!0}))};return Promise.all([d,un(c.gather)]).then(fe).then(()=>{Je=performance.now(),ht=St.gather,Ve="snap"},Xt),L.drive(()=>{if(!Wt)return!1;let P=performance.now(),{gather:j,haze:ae,progress:Se,strength:De}=St,ie={along:0,ring:0};if(Ve==="waiting"||Ve==="snap"){let ne=O((P-At)/(c.gather+c.beat));if(j=ge+Math.max(0,c.hold-ge)*Mt(ne)*ne,ae=vt?Math.max(V,Math.min(1,j)):V,De=(vt?1:.55)*Mt(ne),Se=c.peek*Mt(ne),Ve==="snap"){let Q=Math.max(c.strike,ht),Ee=Q>0?c.snap*(1-ht/Q):0,He=Ee>0?O((P-Je)/Ee):1;j=ht+(Q-ht)*Io(He),ae=V+(1-V)*Mt(He),De=Math.max(De,Mt(He)),He>=1&&Ut()}}else if(Ve==="run"){let ne=P-dt,Q=O(ne/c.run),Ee=Math.max(0,1-ne/c.release)**2;j=je*Ee,ae=Math.min(1,je)*Ee;let He=c.rippleRun>0?O(ne/c.rippleRun):1;ie={along:rt.peek+(1-rt.peek)*(1-(1-He)**2.4),ring:c.ripple*(1-He)**1.2*Mt(O(ne/c.ramp))},Se=c.peek+(1-c.peek)*(1-(1-Q)**2.4),De=(he?1-Mt(O((Q-.7)/.3)):(1-Q)**1.2)*(Ke+(1-Ke)*Mt(O(ne/c.ramp)));for(let gt of pt)gt.currentTime=O(Se)*1e3;if(Qe&&Se>=mt&&ye(),Q>=1)return Xt(),!1}return St={gather:j,haze:ae,progress:Se,strength:De},X==null||X.lean(j,ae),ce.to(j),X==null||X.ripple(ie.along,ie.ring),y.uniform1f(T.uTime,(P-G.born)/1e3),y.uniform1f(T.uProgress,Se),y.uniform1f(T.uAlpha,O(De*c.alpha,0,1.5)),y.uniform1f(T.uUnderA,Ve==="run"?Me(Se):1),y.uniform1f(T.uDusk,O(c.dusk)*O(j)),ve&&de(),y.clear(y.COLOR_BUFFER_BIT),y.drawArrays(y.TRIANGLE_STRIP,0,4),!0}),!0}function pa(t,e=Jt.from){var g;let a=t.getBoundingClientRect(),i=e==="center"&&t.matches('[role="slider"]'),r={x:i?a.right-a.height/2:a.left+a.width/2,y:a.top+a.height/2},s=0;for(let p of document.querySelectorAll("[data-sweep-above]"))s=Math.max(s,p.getBoundingClientRect().bottom);let d=s<r.y?s:0,u=e==="top"?{x:r.x,y:d}:e==="bottom"?{x:r.x,y:innerHeight}:e==="left"?{x:0,y:r.y}:e==="right"?{x:innerWidth,y:r.y}:r,l=e==="center"&&s<r.y?(r.y-s)/rt.reach:1/0,c=i&&t.querySelector('[data-glass-slide="disc"]')||t;return{at:u,keep:(g=t.closest("[data-sweep-keep]"))!=null?g:t,under:c,span:Math.min(innerWidth,innerHeight,l),above:d,from:e}}function Ko(t,e=Jt.from){if(typeof window=="undefined")return()=>{};let a=0,i=0,r=!1,s=[()=>{if(!(t!=null&&t.isConnected))return;let{at:l,keep:c,span:g,above:p}=pa(t,e);So(l,{span:g!=null?g:Math.min(innerWidth,innerHeight),keep:c,soft:$o(c),above:p,skip:c&&(v=>v===c)})},()=>void(Jt.look==="wave"&&Oo()?null:Uo())],d=()=>{if(r)return;let l=!Wt&&!ma&&Ho()&&rn()?s.shift():void 0;if(l){try{l()}catch{}s.length&&u()}},u=()=>{typeof requestIdleCallback=="function"?i=requestIdleCallback(d,{timeout:2e3}):a=window.setTimeout(d,120)};return u(),()=>{r=!0,window.clearTimeout(a),i&&typeof cancelIdleCallback=="function"&&cancelIdleCallback(i)}}var ga="center",jo=["#0a2a7a","#2f6bff","#8ccfff","#eaf7ff"];Jt.from=ga;Jt.colors=jo;var Vn=!1;function Zo(){return!Vn&&typeof document!="undefined"&&!document.hidden&&typeof document.startViewTransition=="function"&&!matchMedia("(prefers-reduced-motion: reduce)").matches}function bs(t){if(!Zo())return!1;let e=!1,a=()=>{var s;if(!e){e=!0,Vn=!1,Pt.end=null,clearTimeout(i);try{(s=t.done)==null||s.call(t)}catch{}}};Pt.end=a;let i=setTimeout(a,12e3);Vn=!0;let r=!1;try{r=Yo({...pa(t.from,ga),colors:jo,work:Promise.resolve(),change:t.change})}catch(s){console.warn("[Liquid Glass] the sweep could not play",s)}return r||(Vn=!1,Pt.end=null,clearTimeout(i)),r}function ws(t){try{return Ko(t,ga)}catch{return()=>{}}}return mi(xs);})();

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
    "--lg-tint:rgba(255,255,255,.035);--lg-tint2:rgba(255,255,255,0);--lg-hi:rgba(255,255,255,.95);--lg-lo:rgba(255,255,255,.40);--lg-side:rgba(255,255,255,.6);",
    "--lg-edge:rgba(10,12,16,.09);--lg-line:rgba(10,12,16,.045);--lg-line5:rgba(10,12,16,.10);--lg-halo:rgba(248,249,251,.9);",
    "--lg-shadow:0 18px 40px -22px rgba(10,12,16,.30),0 12px 30px -16px rgba(31,79,216,.14);--lg-glow:rgba(31,79,216,.075);--lg-rim1:rgba(255,255,255,.95);--lg-rim2:rgba(255,255,255,.2);--lg-rim3:rgba(255,255,255,.06);--lg-rim4:rgba(255,255,255,.6);--lg-f1:rgba(143,211,255,.55);--lg-f2:rgba(110,226,206,.42);--lg-f3:rgba(255,196,146,.38)}",
    "html.lg-dark{--lg-base:#050608;--lg-ink:#f3f5f8;--lg-pane:rgba(14,16,21,.58);--lg-pane2:rgba(14,16,21,.40);",
    "--lg-tint:rgba(255,255,255,.018);--lg-tint2:rgba(255,255,255,0);--lg-hi:rgba(255,255,255,.55);--lg-lo:rgba(255,255,255,.10);--lg-side:rgba(255,255,255,.22);",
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

    /* the material: a clear pane of glass, almost no white and only a breath of blur, with a bright rim,
       a neutral shadow and a faint cold one */
    "html.lg-on .lg-glass{border-radius:var(--lg-r,22px)!important;border-color:transparent!important;",
    "background:radial-gradient(220px circle at var(--mx,30%) var(--my,0%),color-mix(in srgb,var(--lg-ice) 8%,transparent),transparent 70%),",
    "linear-gradient(160deg,var(--lg-tint),var(--lg-tint2) 55%,var(--lg-tint))!important;",
    "-webkit-backdrop-filter:blur(1px) saturate(110%);backdrop-filter:blur(1px) saturate(110%);",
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
      '<linearGradient id="lgSheen" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="' + o(0.09) + '"/>' +
      '<stop offset=".24" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>' +
      '<rect width="' + w + '" height="' + h + '" rx="28" fill="url(#lgSheen)"/>' +
      '<rect x="1" y="1" width="' + (w - 2) + '" height="' + (h - 2) + '" rx="27" fill="none" stroke="url(#lgRim)" stroke-width="2"/>' +
      '<rect x="4" y="4" width="' + (w - 8) + '" height="' + (h - 8) + '" rx="24" fill="none" stroke="#fff" stroke-opacity="' + o(0.08) + '" stroke-width="1"/>';
  }
  function glassify(svg, dark) {
    var vb = /viewBox="0 0 ([\d.]+) ([\d.]+)"/.exec(svg);
    var out = svg.replace(/(<g clip-path="url\(#tile\)">\s*<rect width="[\d.]+" height="[\d.]+" )fill="[^"]*"/, '$1fill="none"')
      .replace(/"#e3e3e8"/g, '"rgba(29,29,31,.08)"')
      /* the Minimal Cursors sketch sheet turns to tracing paper */
      .replace(/"#fcfbf7"/g, '"rgba(252,251,247,.5)"').replace(/"#18191c"/g, '"rgba(24,25,28,.45)"')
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
    el.style.setProperty("backdrop-filter", "url(#" + id + ") blur(1px) saturate(110%)");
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
      /* The kit's own Sweep, as its docs page plays it: the page is drawn in towards the button
         (one picture of it, taken once) and struck further in, then a ring of colour opens from
         under the button, bending and blurring the page as it passes and leaving its colour on the
         edges, with the new page behind it. Nothing heavy runs while it does: no refraction, no
         rise, the light holds still; all of that waits until the wave has gone. */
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
    var warming = null, sweepWarm = false;
    function warm() {
      /* And the Sweep's own first time: its shaders and the lean's program, while the page is idle. */
      if (!sweepWarm && btn && typeof LGTurn !== "undefined" && LGTurn.warm) { sweepWarm = true; try { LGTurn.warm(btn); } catch (e) {} }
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
  var VERSION = "4.4.0";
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
