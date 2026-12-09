import"../chunks/lndiXWXF.js";import{b as Te,E as we,B as Le,bK as qe,bL as Be,bM as Fe,x as ye,A as Ie,bN as Oe,ai as He,b5 as ue,bJ as ce,bO as ke,t as O,g as c,aU as Ne,m as T,f as k,U as se,p as ae,k as g,Y as p,_ as b,i as te,u,X as W,Z as ee,o as Z,l as G,j as M,n as oe,q as We,a0 as De,a3 as Ue,v as J,ax as fe,ah as je,V as Ze,$ as Re}from"../chunks/CuQ0cdcE.js";import{B as Ke,i as R}from"../chunks/DX5Ss47N.js";import{h as Ve}from"../chunks/CvgtMO6l.js";import{s as K,j as Qe,e as ve,n as Me,w as X,d as D,a as Ge,p as Se,k as be}from"../chunks/Cwqpp7Un.js";import{g as Xe,a as Ye,b as Je}from"../chunks/M-QEnp-F.js";import{p as ne}from"../chunks/aX2lg2nQ.js";import{c as ea}from"../chunks/CoOTUs9r.js";import{u as Q}from"../chunks/BW_873o5.js";import{p as aa,l as L,s as q}from"../chunks/BVQ8RAjm.js";import{I as B,s as F,i as ta}from"../chunks/DOicr8xE.js";import{n as ie}from"../chunks/C5lzXpMt.js";import{X as na}from"../chunks/Cdr4aER6.js";import{d as ra}from"../chunks/n8Qy5xsd.js";function oa(a,e,...t){var r=new Ke(a);Te(()=>{const o=e()??null;r.ensure(o,o&&(l=>o(l,...t)))},we)}const sa=()=>performance.now(),U={tick:a=>requestAnimationFrame(a),now:()=>sa(),tasks:new Set};function ze(){const a=U.now();U.tasks.forEach(e=>{e.c(a)||(U.tasks.delete(e),e.f())}),U.tasks.size!==0&&U.tick(ze)}function ia(a){let e;return U.tasks.size===0&&U.tick(ze),{promise:new Promise(t=>{U.tasks.add(e={c:a,f:t})}),abort(){U.tasks.delete(e)}}}function re(a,e){ke(()=>{a.dispatchEvent(new CustomEvent(e))})}function la(a){if(a==="float")return"cssFloat";if(a==="offset")return"cssOffset";if(a.startsWith("--"))return a;const e=a.split("-");return e.length===1?e[0]:e[0]+e.slice(1).map(t=>t[0].toUpperCase()+t.slice(1)).join("")}function le(a){const e={},t=a.split(";");for(const r of t){const[o,l]=r.split(":");if(!o||l===void 0)break;const n=la(o.trim());e[n]=l.trim()}return e}const ca=a=>a;function he(a,e,t,r){var w;var o=(a&Oe)!==0,l="both",n,s=e.inert,i=e.style.overflow,d,h;function _(){return ke(()=>n??(n=t()(e,(r==null?void 0:r())??{},{direction:l})))}var v={is_global:o,in(){e.inert=s,d=de(e,_(),h,1,()=>{re(e,"introstart")},()=>{re(e,"introend"),d==null||d.abort(),d=n=void 0,e.style.overflow=i})},out(N){e.inert=!0,h=de(e,_(),d,0,()=>{re(e,"outrostart")},()=>{re(e,"outroend"),N==null||N()})},stop:()=>{d==null||d.abort(),h==null||h.abort()}},x=Le;if(((w=x.nodes).t??(w.t=[])).push(v),qe){var f=o;if(!f){for(var m=x.parent;m&&(m.f&we)!==0;)for(;(m=m.parent)&&(m.f&Be)===0;);f=!m||(m.f&Fe)!==0}f&&ye(()=>{Ie(()=>v.in())})}}function de(a,e,t,r,o,l){var n=r===1,s=!1;if(He(e)){var i;return ue(()=>{if(!s){var C=e({direction:n?"in":"out"});i=de(a,C,t,r,o,l)}}),{abort:()=>{s=!0,i==null||i.abort()},deactivate:()=>i==null?void 0:i.deactivate(),reset:()=>i==null?void 0:i.reset(),t:()=>(i==null?void 0:i.t())??1-r}}t==null||t.deactivate();const{delay:d=0,duration:h=0,css:_,tick:v,easing:x=ca}=e??{};var f,m=()=>1-r;function w(){m=()=>r,v==null||v(r,1-r),l()}function N(){o();var C=(t==null?void 0:t.t())??1-r;t==null||t.abort();var S=r-C,A=h*Math.abs(S);if(!A){if(_&&!n){var y=le(_(r,1-r));f=a.animate([y],{duration:0,fill:"forwards"})}w();return}var z=[],j=!1;if(_)for(var I=Math.ceil(A/16.666666666666668),H=0;H<=I;H+=1){var V=C+S*x(H/I),P=le(_(V,1-V));z.push(P),j||(j=P.overflow==="hidden")}j&&(a.style.overflow="hidden"),m=()=>{var $=f.currentTime;return C+S*x($/A)},v&&ia(()=>{if(f.playState!=="running")return!1;var $=m();return v($,1-$),!0}),f=a.animate(z,{duration:A,fill:"forwards"}),f.onfinish=w}return!h&&!d?N():ue(()=>{if(!s){var C=[];if(n&&t===void 0&&(v&&v(0,1),_)){var S=le(_(0,1));C.push(S,S)}f=a.animate(C,{duration:d,fill:"forwards"}),f.onfinish=()=>{f.cancel(),N()}}}),{abort:()=>{s=!0,f&&(f.cancel(),f.effect=null,f.onfinish=ce)},deactivate:()=>{l=ce},reset:()=>{r===0&&(v==null||v(1,0))},t:()=>m()}}const da=!1,va=!1,bt=Object.freeze(Object.defineProperty({__proto__:null,prerender:va,ssr:da},Symbol.toStringTag,{value:"Module"}));function ua(a){return a.isSupporter||a.isAdmin?"質問一覧":"自分の質問"}function fa(a,e){const t=[{href:"/",label:ua(e),icon:"message-circle-question",active:a==="/"||a===""},{href:"/faq",label:"FAQ",icon:"book-open",active:a.startsWith("/faq")},{href:"/setting",label:"プロフィール",icon:"user",active:a.startsWith("/setting")}];return e.isSupporter&&t.push({href:"/tags",label:"タグ",icon:"tags",active:a.startsWith("/tags")}),e.isAdmin&&(t.push({href:"/management/users",label:"ユーザ管理",icon:"users",active:a.startsWith("/management/users")}),t.push({href:"/management/logs",label:"ログ",icon:"download",active:a.startsWith("/management/logs")})),t}var ba=Ne('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 380 380" fill="currentColor" role="img" aria-label="Solvi"><g opacity=".55"><path d="M231 57.5 214 70.8a105.6 105.6 0 0 0-31.9-4.9c-45.2 0-84.2 31.4-93.9 75.6a105.5 105.5 0 0 0 14.7 87.3l-10.5 31.8 24.1-5.9 18.8 18.7L57 301l18.2-61.2a134.7 134.7 0 0 1-17.7-102.9C69.6 81.4 119.1 41 176 40.4c20.5-.2 40.7 4.3 55 17.1Z"></path><path d="M312.3 119.9c12 22.9 16.1 49.5 11.8 75.2-9.7 59.6-59.9 105-120.1 110.8l-6.9.5 9.5-28.8c39.9-6.8 72.6-37 82.5-76.2a96.5 96.5 0 0 0-1-51.8l20.2-27.8c1.7-2.4 2.9-3.5 4-1.9Z"></path></g><path fill="hsl(var(--a))" d="M279.8 43.7c1-2.8 4.9-2.8 5.9 0l11 30.5a8.8 8.8 0 0 0 5.3 5.3l22.5 5.7c3.2.8 3.2 5.3 0 6.2l-22.5 5.7a8.8 8.8 0 0 0-5.3 5.3l-11 29.6c-1 2.9-4.9 2.9-5.9 0l-11-29.6a8.8 8.8 0 0 0-5.3-5.3L240.9 91c-3.2-.9-3.2-5.4 0-6.2l22.6-5.7a8.8 8.8 0 0 0 5.3-5.3l11-30.1Z"></path><circle cx="203.8" cy="131.5" r="24.5"></circle><path opacity=".7" d="M177 172.7c-14.9 0-25.2 10.5-28.3 29.5h22.7l6.6-29.5H177Z"></path><path d="M176.9 172.7h40.2l-35.8 128c-5.5 19.7-21.2 29-48.4 29l33-127.5 11-29.5Z"></path></svg>');function ha(a,e){let t=aa(e,"class",3,"h-5 w-5");var r=ba();O(()=>K(r,0,Qe(t()))),c(a,r)}const ma=a=>a;function me(a,{delay:e=0,duration:t=400,easing:r=ma}={}){const o=+getComputedStyle(a).opacity;return{delay:e,duration:t,easing:r,css:l=>`opacity: ${l*o}`}}function pe(a,e){const t=L(e,["children","$$slots","$$events","$$legacy"]);/**
 * @license lucide-svelte v0.487.0 - ISC
 *
 * ISC License
 *
 * Copyright (c) for portions of Lucide are held by Cole Bemis 2013-2022 as part of Feather (MIT). All other copyright (c) for Lucide are held by Lucide Contributors 2022.
 *
 * Permission to use, copy, modify, and/or distribute this software for any
 * purpose with or without fee is hereby granted, provided that the above
 * copyright notice and this permission notice appear in all copies.
 *
 * THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
 * WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
 * MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
 * ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
 * WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
 * ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
 * OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
 *
 */const r=[["path",{d:"M7.9 20A9 9 0 1 0 4 16.1L2 22Z"}],["path",{d:"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"}],["path",{d:"M12 17h.01"}]];B(a,q({name:"message-circle-question"},()=>t,{get iconNode(){return r},children:(o,l)=>{var n=T(),s=k(n);F(s,e,"default",{}),c(o,n)},$$slots:{default:!0}}))}function pa(a,e){const t=L(e,["children","$$slots","$$events","$$legacy"]);/**
 * @license lucide-svelte v0.487.0 - ISC
 *
 * ISC License
 *
 * Copyright (c) for portions of Lucide are held by Cole Bemis 2013-2022 as part of Feather (MIT). All other copyright (c) for Lucide are held by Lucide Contributors 2022.
 *
 * Permission to use, copy, modify, and/or distribute this software for any
 * purpose with or without fee is hereby granted, provided that the above
 * copyright notice and this permission notice appear in all copies.
 *
 * THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
 * WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
 * MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
 * ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
 * WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
 * ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
 * OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
 *
 */const r=[["path",{d:"M12 7v14"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"}]];B(a,q({name:"book-open"},()=>t,{get iconNode(){return r},children:(o,l)=>{var n=T(),s=k(n);F(s,e,"default",{}),c(o,n)},$$slots:{default:!0}}))}function Pe(a,e){const t=L(e,["children","$$slots","$$events","$$legacy"]);/**
 * @license lucide-svelte v0.487.0 - ISC
 *
 * ISC License
 *
 * Copyright (c) for portions of Lucide are held by Cole Bemis 2013-2022 as part of Feather (MIT). All other copyright (c) for Lucide are held by Lucide Contributors 2022.
 *
 * Permission to use, copy, modify, and/or distribute this software for any
 * purpose with or without fee is hereby granted, provided that the above
 * copyright notice and this permission notice appear in all copies.
 *
 * THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
 * WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
 * MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
 * ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
 * WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
 * ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
 * OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
 *
 */const r=[["path",{d:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"}],["circle",{cx:"12",cy:"7",r:"4"}]];B(a,q({name:"user"},()=>t,{get iconNode(){return r},children:(o,l)=>{var n=T(),s=k(n);F(s,e,"default",{}),c(o,n)},$$slots:{default:!0}}))}function ga(a,e){const t=L(e,["children","$$slots","$$events","$$legacy"]);/**
 * @license lucide-svelte v0.487.0 - ISC
 *
 * ISC License
 *
 * Copyright (c) for portions of Lucide are held by Cole Bemis 2013-2022 as part of Feather (MIT). All other copyright (c) for Lucide are held by Lucide Contributors 2022.
 *
 * Permission to use, copy, modify, and/or distribute this software for any
 * purpose with or without fee is hereby granted, provided that the above
 * copyright notice and this permission notice appear in all copies.
 *
 * THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
 * WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
 * MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
 * ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
 * WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
 * ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
 * OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
 *
 */const r=[["path",{d:"m15 5 6.3 6.3a2.4 2.4 0 0 1 0 3.4L17 19"}],["path",{d:"M9.586 5.586A2 2 0 0 0 8.172 5H3a1 1 0 0 0-1 1v5.172a2 2 0 0 0 .586 1.414L8.29 18.29a2.426 2.426 0 0 0 3.42 0l3.58-3.58a2.426 2.426 0 0 0 0-3.42z"}],["circle",{cx:"6.5",cy:"9.5",r:".5",fill:"currentColor"}]];B(a,q({name:"tags"},()=>t,{get iconNode(){return r},children:(o,l)=>{var n=T(),s=k(n);F(s,e,"default",{}),c(o,n)},$$slots:{default:!0}}))}function _a(a,e){const t=L(e,["children","$$slots","$$events","$$legacy"]);/**
 * @license lucide-svelte v0.487.0 - ISC
 *
 * ISC License
 *
 * Copyright (c) for portions of Lucide are held by Cole Bemis 2013-2022 as part of Feather (MIT). All other copyright (c) for Lucide are held by Lucide Contributors 2022.
 *
 * Permission to use, copy, modify, and/or distribute this software for any
 * purpose with or without fee is hereby granted, provided that the above
 * copyright notice and this permission notice appear in all copies.
 *
 * THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
 * WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
 * MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
 * ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
 * WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
 * ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
 * OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
 *
 */const r=[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"}],["circle",{cx:"9",cy:"7",r:"4"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87"}],["path",{d:"M16 3.13a4 4 0 0 1 0 7.75"}]];B(a,q({name:"users"},()=>t,{get iconNode(){return r},children:(o,l)=>{var n=T(),s=k(n);F(s,e,"default",{}),c(o,n)},$$slots:{default:!0}}))}function $a(a,e){const t=L(e,["children","$$slots","$$events","$$legacy"]);/**
 * @license lucide-svelte v0.487.0 - ISC
 *
 * ISC License
 *
 * Copyright (c) for portions of Lucide are held by Cole Bemis 2013-2022 as part of Feather (MIT). All other copyright (c) for Lucide are held by Lucide Contributors 2022.
 *
 * Permission to use, copy, modify, and/or distribute this software for any
 * purpose with or without fee is hereby granted, provided that the above
 * copyright notice and this permission notice appear in all copies.
 *
 * THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
 * WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
 * MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
 * ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
 * WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
 * ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
 * OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
 *
 */const r=[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["polyline",{points:"7 10 12 15 17 10"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3"}]];B(a,q({name:"download"},()=>t,{get iconNode(){return r},children:(o,l)=>{var n=T(),s=k(n);F(s,e,"default",{}),c(o,n)},$$slots:{default:!0}}))}var xa=M('<div><div class="font-display text-sm font-semibold whitespace-nowrap">Solvi</div> <div class="mt-0.5 text-[10px] text-base-content/50 whitespace-nowrap">人事部問合せ窓口</div></div>'),wa=M('<span class="whitespace-nowrap"> </span>'),ya=M('<button type="button"><!> <!></button>'),ka=M('<div class="flex h-16 shrink-0 items-center gap-3 border-b border-base-300 px-5"><div class="grid h-8 w-8 place-items-center rounded-xl bg-primary text-primary-content"><!></div> <!></div> <nav class="flex-1 min-h-0 space-y-1 overflow-y-auto overflow-x-hidden p-3"></nav>',1),Na=M('<div class="fixed inset-0 z-40 md:hidden"><button type="button" class="absolute inset-0 bg-black/40" aria-label="メニューを閉じる"></button> <aside class="relative z-50 flex h-full w-64 max-w-[85vw] flex-col border-r border-base-300 bg-base-100 shadow-xl"><!></aside></div>'),Ma=M("<!> <aside><!></aside>",1);function Sa(a,e){ae(e,!0);const t=(v,x=ce)=>{var f=ka(),m=k(f),w=p(m),N=p(w);ha(N,{}),b(w);var C=g(w,2);{var S=y=>{var z=xa();he(3,z,()=>me),c(y,z)};R(C,y=>{x()&&y(S)})}b(m);var A=g(m,2);ve(A,21,()=>u(o),Me,(y,z)=>{const j=ee(()=>r[u(z).icon]??pe);var I=ya(),H=p(I);ea(H,()=>u(j),($,E)=>{E($,{class:"h-5 w-5 shrink-0"})});var V=g(H,2);{var P=$=>{var E=wa(),Y=Z(E,!0);O(()=>G(Y,u(z).label)),he(3,E,()=>me),c($,E)};R(V,$=>{x()&&$(P)})}b(I),O($=>K(I,1,`flex h-11 w-full items-center gap-3 rounded-xl px-3 text-sm font-medium transition whitespace-nowrap ${$??""}`),[()=>l(u(z).active)]),W("click",I,()=>n(u(z).href)),c(y,I)}),b(A),c(v,f)},r={"message-circle-question":pe,"book-open":pa,user:Pe,tags:ga,users:_a,download:$a};let o=ee(()=>fa(e.pathname,e.me));function l(v){return v?"bg-primary/10 text-primary":"text-base-content/60 hover:bg-base-200 hover:text-base-content"}function n(v){Q.closeMobileDrawer(),Xe(X(v))}var s=Ma(),i=k(s);{var d=v=>{var x=Na(),f=p(x),m=g(f,2),w=p(m);t(w,()=>!0),b(m),b(x),W("click",f,()=>Q.closeMobileDrawer()),c(v,x)};R(i,v=>{Q.mobileDrawerOpen&&v(d)})}var h=g(i,2),_=p(h);t(_,()=>Q.sidebarOpen),b(h),O(()=>K(h,1,`hidden shrink-0 border-r border-base-300 bg-base-100 transition-[width] duration-200 md:flex md:flex-col ${Q.sidebarOpen?"w-64":"w-20"}`)),c(a,s),te()}se(["click"]);const Ce="solvi-theme",ge="solvi",za=[{value:"solvi",label:"Solvi"},{value:"wine",label:"Wine"},{value:"light",label:"Light"},{value:"dark",label:"Dark"},{value:"cupcake",label:"Cupcake"},{value:"bumblebee",label:"Bumblebee"},{value:"emerald",label:"Emerald"},{value:"corporate",label:"Corporate"},{value:"synthwave",label:"Synthwave"},{value:"retro",label:"Retro"},{value:"cyberpunk",label:"Cyberpunk"},{value:"valentine",label:"Valentine"},{value:"halloween",label:"Halloween"},{value:"garden",label:"Garden"},{value:"forest",label:"Forest"},{value:"aqua",label:"Aqua"},{value:"lofi",label:"Lofi"},{value:"pastel",label:"Pastel"},{value:"fantasy",label:"Fantasy"},{value:"wireframe",label:"Wireframe"},{value:"black",label:"Black"},{value:"luxury",label:"Luxury"},{value:"dracula",label:"Dracula"},{value:"cmyk",label:"Cmyk"},{value:"autumn",label:"Autumn"},{value:"business",label:"Business"},{value:"acid",label:"Acid"},{value:"lemonade",label:"Lemonade"},{value:"night",label:"Night"},{value:"coffee",label:"Coffee"},{value:"winter",label:"Winter"},{value:"dim",label:"Dim"},{value:"nord",label:"Nord"},{value:"sunset",label:"Sunset"}];function Pa(a){document.documentElement.setAttribute("data-theme",a),localStorage.setItem(Ce,a)}function Ae(a,e){const t=L(e,["children","$$slots","$$events","$$legacy"]);/**
 * @license lucide-svelte v0.487.0 - ISC
 *
 * ISC License
 *
 * Copyright (c) for portions of Lucide are held by Cole Bemis 2013-2022 as part of Feather (MIT). All other copyright (c) for Lucide are held by Lucide Contributors 2022.
 *
 * Permission to use, copy, modify, and/or distribute this software for any
 * purpose with or without fee is hereby granted, provided that the above
 * copyright notice and this permission notice appear in all copies.
 *
 * THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
 * WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
 * MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
 * ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
 * WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
 * ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
 * OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
 *
 */const r=[["path",{d:"m6 9 6 6 6-6"}]];B(a,q({name:"chevron-down"},()=>t,{get iconNode(){return r},children:(o,l)=>{var n=T(),s=k(n);F(s,e,"default",{}),c(o,n)},$$slots:{default:!0}}))}const _e=a=>{var e=Ca();c(a,e)};var Ca=Ne('<svg class="h-5 w-5 shrink-0" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect x="1" y="1" width="18" height="18" rx="4" class="fill-base-100 stroke-base-content/30" stroke-width="1"></rect><circle cx="6.5" cy="6.5" r="2.25" class="fill-primary"></circle><circle cx="13.5" cy="6.5" r="2.25" class="fill-neutral"></circle><circle cx="6.5" cy="13.5" r="2.25" class="fill-secondary"></circle><circle cx="13.5" cy="13.5" r="2.25" class="fill-accent"></circle></svg>'),Aa=M('<button type="button"><span class="text-sm font-medium capitalize"> </span> <!></button>'),Ea=M('<button type="button" class="btn btn-ghost btn-sm gap-1 border border-base-300" aria-label="テーマを選択"><!> <!></button> <div role="dialog" aria-modal="true"><div class="modal-box relative flex min-h-[40vh] max-h-[85vh] max-w-5xl flex-col !overflow-hidden rounded-2xl bg-base-100 shadow-2xl"><button type="button" class="btn btn-sm btn-circle btn-ghost absolute right-3 top-3" aria-label="閉じる">✕</button> <h3 class="pr-10 text-lg font-bold">テーマのリスト</h3> <div class="mt-4 grid min-h-0 flex-1 grid-cols-2 gap-3 overflow-y-auto px-1 py-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6"></div> <div class="modal-action mt-4 shrink-0"><button type="button" class="btn">閉じる</button></div></div> <button type="button" class="modal-backdrop bg-opacity-100" aria-label="閉じる"></button></div>',1);function Ta(a,e){ae(e,!0);let t=oe(!1),r=oe(We(typeof localStorage<"u"&&localStorage.getItem(Ce)||ge));function o(){J(t,!1)}function l(S){J(r,S,!0),Pa(S)}function n(S){S.key==="Escape"&&u(t)&&o()}var s=Ea();De("keydown",Ue,n);var i=k(s),d=p(i);_e(d);var h=g(d,2);Ae(h,{class:"h-4 w-4 opacity-60"}),b(i);var _=g(i,2);let v;var x=p(_),f=p(x),m=g(f,4);ve(m,21,()=>za,Me,(S,A)=>{var y=Aa(),z=p(y),j=Z(z,!0),I=g(z,2);_e(I),b(y),O(()=>{D(y,"data-theme",u(A).value),K(y,1,`flex flex-col gap-2 rounded-box border border-base-300 bg-base-100 p-3 text-left text-base-content transition hover:border-base-content/20 ${u(r)===u(A).value?"outline outline-2 outline-offset-2 outline-base-content":""}`),D(y,"aria-label",u(A).label),G(j,u(A).label)}),W("click",y,()=>l(u(A).value)),c(S,y)}),b(m);var w=g(m,2),N=Z(w);b(x);var C=g(x,2);b(_),O(()=>{D(i,"aria-expanded",u(t)),v=K(_,1,"modal backdrop-blur-sm",null,v,{"modal-open":u(t)})}),W("click",i,()=>J(t,!0)),W("click",f,o),W("click",N,o),W("click",C,o),c(a,s),te()}se(["click"]);function La(a,e){const t=L(e,["children","$$slots","$$events","$$legacy"]);/**
 * @license lucide-svelte v0.487.0 - ISC
 *
 * ISC License
 *
 * Copyright (c) for portions of Lucide are held by Cole Bemis 2013-2022 as part of Feather (MIT). All other copyright (c) for Lucide are held by Lucide Contributors 2022.
 *
 * Permission to use, copy, modify, and/or distribute this software for any
 * purpose with or without fee is hereby granted, provided that the above
 * copyright notice and this permission notice appear in all copies.
 *
 * THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
 * WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
 * MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
 * ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
 * WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
 * ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
 * OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
 *
 */const r=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M9 3v18"}]];B(a,q({name:"panel-left"},()=>t,{get iconNode(){return r},children:(o,l)=>{var n=T(),s=k(n);F(s,e,"default",{}),c(o,n)},$$slots:{default:!0}}))}function qa(a,e){const t=L(e,["children","$$slots","$$events","$$legacy"]);/**
 * @license lucide-svelte v0.487.0 - ISC
 *
 * ISC License
 *
 * Copyright (c) for portions of Lucide are held by Cole Bemis 2013-2022 as part of Feather (MIT). All other copyright (c) for Lucide are held by Lucide Contributors 2022.
 *
 * Permission to use, copy, modify, and/or distribute this software for any
 * purpose with or without fee is hereby granted, provided that the above
 * copyright notice and this permission notice appear in all copies.
 *
 * THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
 * WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
 * MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
 * ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
 * WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
 * ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
 * OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
 *
 */const r=[["path",{d:"m9 18 6-6-6-6"}]];B(a,q({name:"chevron-right"},()=>t,{get iconNode(){return r},children:(o,l)=>{var n=T(),s=k(n);F(s,e,"default",{}),c(o,n)},$$slots:{default:!0}}))}function Ba(a,e){const t=L(e,["children","$$slots","$$events","$$legacy"]);/**
 * @license lucide-svelte v0.487.0 - ISC
 *
 * ISC License
 *
 * Copyright (c) for portions of Lucide are held by Cole Bemis 2013-2022 as part of Feather (MIT). All other copyright (c) for Lucide are held by Lucide Contributors 2022.
 *
 * Permission to use, copy, modify, and/or distribute this software for any
 * purpose with or without fee is hereby granted, provided that the above
 * copyright notice and this permission notice appear in all copies.
 *
 * THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
 * WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
 * MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
 * ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
 * WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
 * ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
 * OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
 *
 */const r=[["path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"}],["polyline",{points:"16 17 21 12 16 7"}],["line",{x1:"21",x2:"9",y1:"12",y2:"12"}]];B(a,q({name:"log-out"},()=>t,{get iconNode(){return r},children:(o,l)=>{var n=T(),s=k(n);F(s,e,"default",{}),c(o,n)},$$slots:{default:!0}}))}var Fa=M('<!> <span class="font-medium text-base-content"> </span>',1),Ia=M('<span class="h-7 w-7 overflow-hidden rounded-full"><img class="h-full w-full object-cover"/></span>'),Oa=M('<span class="grid h-7 w-7 place-items-center rounded-full bg-primary text-xs font-semibold text-primary-content"> </span>'),Ha=M('<header class="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-base-300 bg-base-100 px-4 md:px-6"><button type="button" class="btn btn-ghost btn-sm btn-square border border-base-300" aria-label="サイドバーを開閉"><!></button> <nav class="flex items-center gap-2 text-sm text-base-content/60"><a class="hover:text-base-content">ホーム</a> <!></nav> <div class="ml-auto flex items-center gap-2"><!> <div class="dropdown dropdown-end"><button type="button" tabindex="0" class="btn btn-ghost btn-sm gap-2"><!> <span class="hidden sm:inline"> </span> <!></button> <ul role="menu" tabindex="0" class="menu dropdown-content z-50 mt-2 w-52 rounded-box border border-base-300 bg-base-100 p-2 shadow-lg"><li><a><!> プロフィール</a></li> <li><a data-sveltekit-reload=""><!> ログアウト</a></li></ul></div></div></header>');function Wa(a,e){ae(e,!0);let t=ee(()=>!!(e.me.iconBase64||e.me.icon));var r=Ha(),o=p(r),l=p(o);La(l,{class:"h-5 w-5"}),b(o);var n=g(o,2),s=p(n),i=g(s,2);{var d=P=>{var $=Fa(),E=k($);qa(E,{class:"h-4 w-4"});var Y=g(E,2),Ee=Z(Y,!0);O(()=>G(Ee,e.breadcrumb)),c(P,$)};R(i,P=>{e.breadcrumb&&P(d)})}b(n);var h=g(n,2),_=p(h);Ta(_,{});var v=g(_,2),x=p(v),f=p(x);{var m=P=>{var $=Ia(),E=Z($);O(()=>{D(E,"src",e.me.iconBase64||e.me.icon),D(E,"alt",e.me.name)}),c(P,$)},w=P=>{var $=Oa(),E=Z($,!0);O(Y=>G(E,Y),[()=>(e.me.name||"?").slice(0,1)]),c(P,$)};R(f,P=>{u(t)?P(m):P(w,-1)})}var N=g(f,2),C=Z(N,!0),S=g(N,2);Ae(S,{class:"h-4 w-4 opacity-60"}),b(x);var A=g(x,2),y=p(A),z=p(y),j=p(z);Pe(j,{class:"inline h-4 w-4"}),fe(),b(z),b(y);var I=g(y,2),H=p(I),V=p(H);Ba(V,{class:"inline h-4 w-4"}),fe(),b(H),b(I),b(A),b(v),b(h),b(r),O((P,$,E)=>{D(s,"href",P),G(C,e.me.name),D(z,"href",$),D(H,"href",E)},[()=>X("/"),()=>X("/setting"),()=>X("/logout")]),W("click",o,()=>Q.toggleSidebar()),c(a,r),te()}se(["click"]);function Da(a,e){const t=L(e,["children","$$slots","$$events","$$legacy"]);/**
 * @license lucide-svelte v0.487.0 - ISC
 *
 * ISC License
 *
 * Copyright (c) for portions of Lucide are held by Cole Bemis 2013-2022 as part of Feather (MIT). All other copyright (c) for Lucide are held by Lucide Contributors 2022.
 *
 * Permission to use, copy, modify, and/or distribute this software for any
 * purpose with or without fee is hereby granted, provided that the above
 * copyright notice and this permission notice appear in all copies.
 *
 * THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
 * WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
 * MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
 * ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
 * WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
 * ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
 * OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
 *
 */const r=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m9 12 2 2 4-4"}]];B(a,q({name:"circle-check"},()=>t,{get iconNode(){return r},children:(o,l)=>{var n=T(),s=k(n);F(s,e,"default",{}),c(o,n)},$$slots:{default:!0}}))}function Ua(a,e){const t=L(e,["children","$$slots","$$events","$$legacy"]);/**
 * @license lucide-svelte v0.487.0 - ISC
 *
 * ISC License
 *
 * Copyright (c) for portions of Lucide are held by Cole Bemis 2013-2022 as part of Feather (MIT). All other copyright (c) for Lucide are held by Lucide Contributors 2022.
 *
 * Permission to use, copy, modify, and/or distribute this software for any
 * purpose with or without fee is hereby granted, provided that the above
 * copyright notice and this permission notice appear in all copies.
 *
 * THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
 * WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
 * MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
 * ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
 * WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
 * ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
 * OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
 *
 */const r=[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"}],["path",{d:"M12 9v4"}],["path",{d:"M12 17h.01"}]];B(a,q({name:"triangle-alert"},()=>t,{get iconNode(){return r},children:(o,l)=>{var n=T(),s=k(n);F(s,e,"default",{}),c(o,n)},$$slots:{default:!0}}))}function ja(a,e){const t=L(e,["children","$$slots","$$events","$$legacy"]);/**
 * @license lucide-svelte v0.487.0 - ISC
 *
 * ISC License
 *
 * Copyright (c) for portions of Lucide are held by Cole Bemis 2013-2022 as part of Feather (MIT). All other copyright (c) for Lucide are held by Lucide Contributors 2022.
 *
 * Permission to use, copy, modify, and/or distribute this software for any
 * purpose with or without fee is hereby granted, provided that the above
 * copyright notice and this permission notice appear in all copies.
 *
 * THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
 * WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
 * MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
 * ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
 * WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
 * ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
 * OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
 *
 */const r=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m15 9-6 6"}],["path",{d:"m9 9 6 6"}]];B(a,q({name:"circle-x"},()=>t,{get iconNode(){return r},children:(o,l)=>{var n=T(),s=k(n);F(s,e,"default",{}),c(o,n)},$$slots:{default:!0}}))}function $e(a,e){const t=L(e,["children","$$slots","$$events","$$legacy"]);/**
 * @license lucide-svelte v0.487.0 - ISC
 *
 * ISC License
 *
 * Copyright (c) for portions of Lucide are held by Cole Bemis 2013-2022 as part of Feather (MIT). All other copyright (c) for Lucide are held by Lucide Contributors 2022.
 *
 * Permission to use, copy, modify, and/or distribute this software for any
 * purpose with or without fee is hereby granted, provided that the above
 * copyright notice and this permission notice appear in all copies.
 *
 * THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
 * WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
 * MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
 * ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
 * WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
 * ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
 * OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
 *
 */const r=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 16v-4"}],["path",{d:"M12 8h.01"}]];B(a,q({name:"info"},()=>t,{get iconNode(){return r},children:(o,l)=>{var n=T(),s=k(n);F(s,e,"default",{}),c(o,n)},$$slots:{default:!0}}))}var Za=M('<button type="button" class="btn btn-ghost btn-xs btn-square" aria-label="閉じる"><!></button>'),Ra=M('<div><div><!> <span class="flex-1 text-sm"> </span> <!></div></div>'),Ka=M('<div class="pointer-events-none fixed inset-x-0 top-0 z-50 flex flex-col items-center gap-2 p-4"></div>');function Va(a,e){ae(e,!1);const t={"circle-check":Da,"alert-triangle":Ua,"circle-x":ja,info:$e};function r(l){return t[l]??$e}ta();var o=Ka();ve(o,5,()=>ie.items,l=>l.id,(l,n)=>{const s=je(()=>r(u(n).icon));var i=Ra();let d;var h=p(i),_=p(h);u(s)(_,{class:"h-5 w-5 shrink-0"});var v=g(_,2),x=Z(v,!0),f=g(v,2);{var m=w=>{var N=Za(),C=p(N);na(C,{class:"h-4 w-4"}),b(N),W("click",N,()=>ie.dismiss(u(n).id)),c(w,N)};R(f,w=>{u(n).dismissible&&w(m)})}b(h),b(i),O(w=>{d=K(i,1,`pointer-events-auto transition-all duration-200 ${u(n).widthClass??""}`,null,d,{"opacity-0":u(n).leaving,"opacity-100":!u(n).leaving}),K(h,1,`${w??""} flex items-start gap-2`),G(x,u(n).message)},[()=>ie.alertClass(u(n))]),c(l,i)}),b(o),c(a,o),te()}se(["click"]);var Qa=M('<div class="flex h-screen overflow-hidden"><!> <!> <div class="flex min-w-0 min-h-0 flex-1 flex-col"><!> <main class="min-h-0 flex-1 overflow-y-auto p-4 md:p-6 svelte-whg6dh"><!></main></div></div>');function Ga(a,e){var t=Qa(),r=p(t);Va(r,{});var o=g(r,2);Sa(o,{get me(){return e.me},get pathname(){return e.pathname}});var l=g(o,2),n=p(l);Wa(n,{get me(){return e.me},get breadcrumb(){return e.breadcrumb}});var s=g(n,2),i=p(s);oa(i,()=>e.children),b(s),b(l),b(t),c(a,t)}function Xa(a){const e=Se(a).replace(/\/$/,"")||"/";if(e==="/")return{name:"Home"};if(e==="/questions/new")return{name:"Question.New"};if(e==="/setting")return{name:"Profile"};if(e==="/tags")return{name:"Tag"};if(e==="/management/logs")return{name:"Log"};const t=e.match(/^\/questions\/([^/]+)$/);return t&&t[1]!=="new"?{name:"Question",questionUuid:t[1]}:null}async function xe(a){const e=Xa(a);if(e)try{await Ge("PUT","/api/v1/session/page",e)}catch{}}var Ya=M('<link rel="icon"/>'),Ja=M('<div class="flex min-h-screen items-center justify-center bg-base-200 text-sm text-base-content/60">読み込み中…</div>');function ht(a,e){ae(e,!0);let t=oe(null),r=oe(!0);Ze(async()=>(J(t,await be(),!0),J(r,!1),u(t)&&await xe(ne.url.pathname),ra())),Ye(async i=>{var d;u(t)&&await xe(((d=i.to)==null?void 0:d.url.pathname)??ne.url.pathname)}),Je(async i=>{var h;if(((h=i.to)==null?void 0:h.url.pathname)===X("/logout"))return;await be()||i.cancel()});var o=T();Ve("12qhfyh",i=>{var d=Ya();O(h=>D(d,"href",h),[()=>X("favicon.ico")]),ye(()=>{Re.title="Solvi"}),c(i,d)});var l=k(o);{var n=i=>{var d=Ja();c(i,d)},s=i=>{{let d=ee(()=>Se(ne.url.pathname)),h=ee(()=>{var _;return(_=ne.data)==null?void 0:_.breadcrumb});Ga(i,{get me(){return u(t)},get pathname(){return u(d)},get breadcrumb(){return u(h)},get children(){return e.children}})}};R(l,i=>{u(r)?i(n):u(t)&&i(s,1)})}c(a,o),te()}export{ht as component,bt as universal};
