const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./cosmic-BlkRZX7U.js","./lib-grid-BUeqEbdw.js","./gravity-DbMP50cq.js","./magnet-Bxjdindv.js","./bubble-yYEMLOsG.js","./RoundedBoxGeometry-dJAHxH-Y.js","./materials-DkLVohui.js","./bubble-Bb5LxeCK.js","./lib-bubble-C6heBS69.js","./lib-symbols-DKVdcNZh.js","./cosmic-CHo9B688.js","./lib-grid-BpuOTlDd.js","./gravity-_BERX-Ab.js","./lib-light-CEKe2QhL.js","./light-DflP7MCK.js","./lib-liquid-CXeVldXT.js","./lib-marble-Bu19RsMy.js","./lib-particle-CKC6sgUM.js","./lib-slime-QEN8b8wm.js","./light-BeBPCJEB.js","./liquid-ByQyzSlK.js","./liquid-RtcX_RQx.js","./magnet-CjVy-5q6.js","./marble-BRa8pOND.js","./marble-Be5L-oXC.js","./particle-DPY8-_vq.js","./particle-CAmXkUZ8.js","./slime-IRlfHjsu.js","./slime-1NU7q4l8.js","./sound-DKe-C9aC.js","./sound-CWDhRqHg.js","./lib-sound-_P_jRfxg.js","./light-Cvim-E2N.js","./actors-CHdAaPbp.js","./liquid-t0K12iz0.js","./magnet-DkTM858a.js","./marble-Czo6k_R_.js","./particle-C_RfgX_V.js","./sound-YC8KfMli.js"])))=>i.map(i=>d[i]);
import{n as Sr,t as _u}from"./types-9D-5WYAv.js";var yu=`modulepreload`,Cu={},i={},a=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},o=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,o=document.querySelector(`meta[property=csp-nonce]`),s=o?.nonce||o?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=function(e,t){return new URL(e,t).href}(t,n);let o=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),c=o.pathname.endsWith(`.css`);return a(Cu,o.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=c?e.styles:e.all,n=c?i[o.href]:void 0;if(!n&&t.has(o.href))return;let r=document.createElement(`link`);if(r.rel=c?`stylesheet`:yu,c||(r.as=`script`),r.crossOrigin=``,r.href=o.href,s&&r.setAttribute(`nonce`,s),n&&delete i[o.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),c)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(i[o.href]=r,t(Error(`Unable to preload CSS for ${o}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function o(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&o(e.reason);return e().catch(o)})},s=Object.assign({"../puzzles/bubble.ts":()=>o(()=>import(`./bubble-Bb5LxeCK.js`),[],import.meta.url),"../puzzles/cosmic.ts":()=>o(()=>import(`./cosmic-BlkRZX7U.js`),__vite__mapDeps([0,1]),import.meta.url),"../puzzles/gravity.ts":()=>o(()=>import(`./gravity-DbMP50cq.js`),__vite__mapDeps([2,1]),import.meta.url),"../puzzles/lib-grid.ts":()=>o(()=>import(`./lib-grid-BUeqEbdw.js`),[],import.meta.url),"../puzzles/light.ts":()=>o(()=>import(`./light-DflP7MCK.js`),[],import.meta.url),"../puzzles/liquid.ts":()=>o(()=>import(`./liquid-RtcX_RQx.js`),[],import.meta.url),"../puzzles/magnet.ts":()=>o(()=>import(`./magnet-Bxjdindv.js`),__vite__mapDeps([3,1]),import.meta.url),"../puzzles/marble.ts":()=>o(()=>import(`./marble-Be5L-oXC.js`),[],import.meta.url),"../puzzles/particle.ts":()=>o(()=>import(`./particle-CAmXkUZ8.js`),[],import.meta.url),"../puzzles/slime.ts":()=>o(()=>import(`./slime-1NU7q4l8.js`),[],import.meta.url),"../puzzles/sound.ts":()=>o(()=>import(`./sound-CWDhRqHg.js`),[],import.meta.url)}),c=Object.assign({"../views/bubble.ts":()=>o(()=>import(`./bubble-yYEMLOsG.js`),__vite__mapDeps([4,5,6,7,8,9]),import.meta.url),"../views/cosmic.ts":()=>o(()=>import(`./cosmic-CHo9B688.js`),__vite__mapDeps([10,1,0,6,11,5,9]),import.meta.url),"../views/gravity.ts":()=>o(()=>import(`./gravity-_BERX-Ab.js`),__vite__mapDeps([12,1,2,6,11,5,9]),import.meta.url),"../views/lib-bubble.ts":()=>o(()=>import(`./lib-bubble-C6heBS69.js`),__vite__mapDeps([8,6,9]),import.meta.url),"../views/lib-grid.ts":()=>o(()=>import(`./lib-grid-BpuOTlDd.js`),__vite__mapDeps([11,5,1,6,9]),import.meta.url),"../views/lib-light.ts":()=>o(()=>import(`./lib-light-CEKe2QhL.js`),__vite__mapDeps([13,14]),import.meta.url),"../views/lib-liquid.ts":()=>o(()=>import(`./lib-liquid-CXeVldXT.js`),__vite__mapDeps([15,6,9]),import.meta.url),"../views/lib-marble.ts":()=>o(()=>import(`./lib-marble-Bu19RsMy.js`),__vite__mapDeps([16,5,6,9]),import.meta.url),"../views/lib-particle.ts":()=>o(()=>import(`./lib-particle-CKC6sgUM.js`),__vite__mapDeps([17,6,18]),import.meta.url),"../views/lib-slime.ts":()=>o(()=>import(`./lib-slime-QEN8b8wm.js`),[],import.meta.url),"../views/lib-sound.ts":()=>o(()=>import(`./lib-sound-_P_jRfxg.js`),[],import.meta.url),"../views/lib-symbols.ts":()=>o(()=>import(`./lib-symbols-DKVdcNZh.js`).then(e=>e.r),__vite__mapDeps([9,6]),import.meta.url),"../views/light.ts":()=>o(()=>import(`./light-BeBPCJEB.js`),__vite__mapDeps([19,5,14,6,11,1,9,13,16]),import.meta.url),"../views/liquid.ts":()=>o(()=>import(`./liquid-ByQyzSlK.js`),__vite__mapDeps([20,5,6,21,15,9]),import.meta.url),"../views/magnet.ts":()=>o(()=>import(`./magnet-CjVy-5q6.js`),__vite__mapDeps([22,1,3,6,11,5,9]),import.meta.url),"../views/marble.ts":()=>o(()=>import(`./marble-BRa8pOND.js`),__vite__mapDeps([23,5,24,6,11,1,9,16]),import.meta.url),"../views/particle.ts":()=>o(()=>import(`./particle-DPY8-_vq.js`),__vite__mapDeps([25,6,26,17,18]),import.meta.url),"../views/slime.ts":()=>o(()=>import(`./slime-IRlfHjsu.js`),__vite__mapDeps([27,5,6,28,18,9]),import.meta.url),"../views/sound.ts":()=>o(()=>import(`./sound-DKe-C9aC.js`),__vite__mapDeps([29,6,30,31,18,9]),import.meta.url)});async function l(e){let[t,n]=await Promise.all([s[`../puzzles/${e}.ts`](),c[`../views/${e}.ts`]()]);return{puzzle:t.puzzle,createView:n.createView}}var u,d,f,p,m,h,g=`attached`,_=1e3,v=1001,y=1002,b=1003,x=1004,S=1005,C=1006,w=1007,T=1008,E=1009,D=1010,O=1011,k=1012,A=1013,j=1014,M=1015,N=1016,ee=1017,te=1018,ne=1020,re=35902,ie=35899,P=1021,ae=1022,oe=1023,F=1026,I=1027,se=1028,ce=1029,le=1030,L=1031,ue=1033,de=33776,fe=33777,pe=33778,me=33779,he=35840,ge=35841,_e=35842,ve=35843,ye=36196,be=37492,xe=37496,Se=37488,Ce=37489,we=37490,Te=37491,Ee=37808,et=37809,tt=37810,nt=37811,rt=37812,it=37813,at=37814,ot=37815,st=37816,R=37817,ct=37818,lt=37819,ut=37820,z=37821,dt=36492,B=36494,ft=36495,pt=36283,mt=36284,ht=36285,gt=36286,_t=2300,vt=2301,yt=2302,bt=2303,xt=2400,St=2401,Ct=2402,wt=2500,Tt=3200,Et=`srgb`,en=`srgb-linear`,tn=`linear`,nn=`srgb`,rn=7680,an=35044,on=35048,sn=2e3;function cn(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var ln={};function un(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function dn(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function V(...e){e=dn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function H(...e){e=dn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function fn(...e){let t=e.join(` `);t in ln||(ln[t]=!0,V(...e))}var pn={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},mn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},hn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),gn=1234567,_n=Math.PI/180,vn=180/Math.PI;function yn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(hn[e&255]+hn[e>>8&255]+hn[e>>16&255]+hn[e>>24&255]+`-`+hn[t&255]+hn[t>>8&255]+`-`+hn[t>>16&15|64]+hn[t>>24&255]+`-`+hn[n&63|128]+hn[n>>8&255]+`-`+hn[n>>16&255]+hn[n>>24&255]+hn[r&255]+hn[r>>8&255]+hn[r>>16&255]+hn[r>>24&255]).toLowerCase()}function U(e,t,n){return Math.max(t,Math.min(n,e))}function bn(e,t){return(e%t+t)%t}function xn(e,t,n){return(1-n)*e+n*t}function Sn(e){return 2**Math.floor(Math.log2(e))}function Cn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function wn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=Cn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function Tn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=Cn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var En={DEG2RAD:_n,RAD2DEG:vn,generateUUID:yn,clamp:U,euclideanModulo:bn,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:xn,damp:function(e,t,n,r){return xn(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(bn(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(gn=e);let t=gn+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*_n},radToDeg:function(e){return e*vn},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:Sn,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:V(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:Tn,denormalize:wn},W=(class{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=U(this.x,e.x,t.x),this.y=U(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=U(this.x,e,t),this.y=U(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(U(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(U(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}static#e=u=()=>(this.prototype.isVector2=!0,this)},u()),er=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:V(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(U(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=(class{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(nr.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(nr.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=U(this.x,e.x,t.x),this.y=U(this.y,e.y,t.y),this.z=U(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=U(this.x,e,t),this.y=U(this.y,e,t),this.z=U(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(U(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return tr.copy(this).projectOnVector(e),this.sub(tr)}reflect(e){return this.sub(tr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(U(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}static#e=d=()=>(this.prototype.isVector3=!0,this)},d()),tr=new G,nr=new er,rr=(class{constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return fn(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(ir.makeScale(e,t)),this}rotate(e){return fn(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(ir.makeRotation(-e)),this}translate(e,t){return fn(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(ir.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}static#e=f=()=>(this.prototype.isMatrix3=!0,this)},f()),ir=new rr,ar=new rr().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),or=new rr().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),sr=function(){let e={enabled:!0,workingColorSpace:en,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=cr(e.r),e.g=cr(e.g),e.b=cr(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=lr(e.r),e.g=lr(e.g),e.b=lr(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?tn:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[en]:{primaries:t,whitePoint:r,transfer:tn,toXYZ:ar,fromXYZ:or,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Et},outputColorSpaceConfig:{drawingBufferColorSpace:Et}},[Et]:{primaries:t,whitePoint:r,transfer:nn,toXYZ:ar,fromXYZ:or,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Et}}}),e}();function cr(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function lr(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var ur,dr=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ur===void 0&&(ur=cn(`canvas`)),ur.width=e.width,ur.height=e.height;let t=ur.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=ur}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=cn(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=cr(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(cr(t[e]/255)*255):t[e]=cr(t[e]);return{data:t,width:e.width,height:e.height}}return V(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},fr=0,pr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:fr++}),this.uuid=yn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(mr(r[t].image)):e.push(mr(r[t]))}else e=mr(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function mr(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?dr.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(V(`Texture: Unable to serialize Texture.`),{})}var hr=0,gr=new G,_r=class e extends mn{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=v,i=v,a=C,o=T,s=oe,c=E,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hr++}),this.uuid=yn(),this.name=``,this.source=new pr(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new W(0,0),this.repeat=new W(1,1),this.center=new W(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rr,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(gr).x}get height(){return this.source.getSize(gr).y}get depth(){return this.source.getSize(gr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){V(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?V(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case _:e.x-=Math.floor(e.x);break;case v:e.x=e.x<0?0:1;break;case y:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case _:e.y-=Math.floor(e.y);break;case v:e.y=e.y<0?0:1;break;case y:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};_r.DEFAULT_IMAGE=null,_r.DEFAULT_MAPPING=300,_r.DEFAULT_ANISOTROPY=1;var vr=(class{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=U(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=U(this.x,e.x,t.x),this.y=U(this.y,e.y,t.y),this.z=U(this.z,e.z,t.z),this.w=U(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=U(this.x,e,t),this.y=U(this.y,e,t),this.z=U(this.z,e,t),this.w=U(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(U(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}static#e=p=()=>(this.prototype.isVector4=!0,this)},p()),yr=class extends mn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:C,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new vr(0,0,e,t),this.scissorTest=!1,this.viewport=new vr(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new _r({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:C,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new pr(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},br=class extends yr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},xr=class extends _r{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=b,this.minFilter=b,this.wrapR=v,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},e=class extends _r{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=b,this.minFilter=b,this.wrapR=v,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},K=(class e{constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Cr.setFromMatrixColumn(e,0).length(),i=1/Cr.setFromMatrixColumn(e,1).length(),a=1/Cr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Tr,e,Er)}lookAt(e,t,n){let r=this.elements;return ni.subVectors(e,t),ni.lengthSq()===0&&(ni.z=1),ni.normalize(),ei.crossVectors(n,ni),ei.lengthSq()===0&&(Math.abs(n.z)===1?ni.x+=1e-4:ni.z+=1e-4,ni.normalize(),ei.crossVectors(n,ni)),ei.normalize(),ti.crossVectors(ni,ei),r[0]=ei.x,r[4]=ti.x,r[8]=ni.x,r[1]=ei.y,r[5]=ti.y,r[9]=ni.y,r[2]=ei.z,r[6]=ti.z,r[10]=ni.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],ee=r[7],te=r[11],ne=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*ee,i[8]=a*C+o*D+s*j+c*te,i[12]=a*w+o*O+s*M+c*ne,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*ee,i[9]=l*C+u*D+d*j+f*te,i[13]=l*w+u*O+d*M+f*ne,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*ee,i[10]=p*C+m*D+h*j+g*te,i[14]=p*w+m*O+h*M+g*ne,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*ee,i[11]=_*C+v*D+y*j+b*te,i[15]=_*w+v*O+y*M+b*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=Cr.set(r[0],r[1],r[2]).length(),o=Cr.set(r[4],r[5],r[6]).length(),s=Cr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),wr.copy(this);let c=1/a,l=1/o,u=1/s;return wr.elements[0]*=c,wr.elements[1]*=c,wr.elements[2]*=c,wr.elements[4]*=l,wr.elements[5]*=l,wr.elements[6]*=l,wr.elements[8]*=u,wr.elements[9]*=u,wr.elements[10]*=u,t.setFromRotationMatrix(wr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=sn,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=sn,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}static#e=m=()=>(this.prototype.isMatrix4=!0,this)},m()),Cr=new G,wr=new K,Tr=new G(0,0,0),Er=new G(1,1,1),ei=new G,ti=new G,ni=new G,ri=new K,ii=new er,ai=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(U(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-U(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(U(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-U(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(U(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-U(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:V(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ri.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ri,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ii.setFromEuler(this),this.setFromQuaternion(ii,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ai.DEFAULT_ORDER=`XYZ`;var oi=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},si=0,ci=new G,li=new er,ui=new K,di=new G,fi=new G,pi=new G,mi=new er,hi=new G(1,0,0),gi=new G(0,1,0),_i=new G(0,0,1),vi={type:`added`},yi={type:`removed`},bi={type:`childadded`,child:null},xi={type:`childremoved`,child:null},Si=!0,Ci=!0,wi=class e extends mn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:si++}),this.uuid=yn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new G,n=new ai,r=new er,i=new G(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new K},normalMatrix:{value:new rr}}),this.matrix=new K,this.matrixWorld=new K,this.matrixAutoUpdate=Si,this.matrixWorldAutoUpdate=Ci,this.matrixWorldNeedsUpdate=!1,this.layers=new oi,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return li.setFromAxisAngle(e,t),this.quaternion.multiply(li),this}rotateOnWorldAxis(e,t){return li.setFromAxisAngle(e,t),this.quaternion.premultiply(li),this}rotateX(e){return this.rotateOnAxis(hi,e)}rotateY(e){return this.rotateOnAxis(gi,e)}rotateZ(e){return this.rotateOnAxis(_i,e)}translateOnAxis(e,t){return ci.copy(e).applyQuaternion(this.quaternion),this.position.add(ci.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(hi,e)}translateY(e){return this.translateOnAxis(gi,e)}translateZ(e){return this.translateOnAxis(_i,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ui.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?di.copy(e):di.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),fi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ui.lookAt(fi,di,this.up):ui.lookAt(di,fi,this.up),this.quaternion.setFromRotationMatrix(ui),r&&(ui.extractRotation(r.matrixWorld),li.setFromRotationMatrix(ui),this.quaternion.premultiply(li.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?H(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(vi),bi.child=e,this.dispatchEvent(bi),bi.child=null):H(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(yi),xi.child=e,this.dispatchEvent(xi),xi.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ui.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ui.multiply(e.parent.matrixWorld)),e.applyMatrix4(ui),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(vi),bi.child=e,this.dispatchEvent(bi),bi.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fi,e,pi),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fi,mi,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return fn(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),Si}static set DEFAULT_MATRIX_AUTO_UPDATE(e){fn(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),Si=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return fn(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),Ci}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){fn(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),Ci=e}};wi.DEFAULT_UP=new G(0,1,0);var Ti=class extends wi{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Ei={type:`move`},ea=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ti,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ti,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ti,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ei)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ti;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ta={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},na={h:0,s:0,l:0},ra={h:0,s:0,l:0};function ia(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var q=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Et){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,sr.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=sr.workingColorSpace){return this.r=e,this.g=t,this.b=n,sr.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=sr.workingColorSpace){if(e=bn(e,1),t=U(t,0,1),n=U(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=ia(i,r,e+1/3),this.g=ia(i,r,e),this.b=ia(i,r,e-1/3)}return sr.colorSpaceToWorking(this,r),this}setStyle(e,t=Et){function n(t){t!==void 0&&parseFloat(t)<1&&V(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:V(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);V(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Et){let n=ta[e.toLowerCase()];return n===void 0?V(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=cr(e.r),this.g=cr(e.g),this.b=cr(e.b),this}copyLinearToSRGB(e){return this.r=lr(e.r),this.g=lr(e.g),this.b=lr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Et){return sr.workingToColorSpace(aa.copy(this),e),Math.round(U(aa.r*255,0,255))*65536+Math.round(U(aa.g*255,0,255))*256+Math.round(U(aa.b*255,0,255))}getHexString(e=Et){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=sr.workingColorSpace){sr.workingToColorSpace(aa.copy(this),t);let n=aa.r,r=aa.g,i=aa.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=sr.workingColorSpace){return sr.workingToColorSpace(aa.copy(this),t),e.r=aa.r,e.g=aa.g,e.b=aa.b,e}getStyle(e=Et){sr.workingToColorSpace(aa.copy(this),e);let t=aa.r,n=aa.g,r=aa.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(na),this.setHSL(na.h+e,na.s+t,na.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(na),e.getHSL(ra),na.s===0&&(na.h=ra.h),ra.s===0&&(ra.h=na.h);let n=xn(na.h,ra.h,t),r=xn(na.s,ra.s,t),i=xn(na.l,ra.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},aa=new q;q.NAMES=ta;var oa=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new q(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},sa=class extends wi{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ai,this.environmentIntensity=1,this.environmentRotation=new ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ca=new G,la=new G,ua=new G,da=new G,fa=new G,pa=new G,ma=new G,ha=new G,ga=new G,_a=new G,va=new vr,ya=new vr,ba=new vr,xa=class e{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ca.subVectors(e,t),r.cross(ca);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){ca.subVectors(r,t),la.subVectors(n,t),ua.subVectors(e,t);let a=ca.dot(ca),o=ca.dot(la),s=ca.dot(ua),c=la.dot(la),l=la.dot(ua),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,da)!==null&&da.x>=0&&da.y>=0&&da.x+da.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,da)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,da.x),s.addScaledVector(a,da.y),s.addScaledVector(o,da.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return va.setScalar(0),ya.setScalar(0),ba.setScalar(0),va.fromBufferAttribute(e,t),ya.fromBufferAttribute(e,n),ba.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(va,i.x),a.addScaledVector(ya,i.y),a.addScaledVector(ba,i.z),a}static isFrontFacing(e,t,n,r){return ca.subVectors(n,t),la.subVectors(e,t),ca.cross(la).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ca.subVectors(this.c,this.b),la.subVectors(this.a,this.b),ca.cross(la).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;fa.subVectors(r,n),pa.subVectors(i,n),ha.subVectors(e,n);let s=fa.dot(ha),c=pa.dot(ha);if(s<=0&&c<=0)return t.copy(n);ga.subVectors(e,r);let l=fa.dot(ga),u=pa.dot(ga);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(fa,a);_a.subVectors(e,i);let f=fa.dot(_a),p=pa.dot(_a);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(pa,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return ma.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(ma,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(fa,a).addScaledVector(pa,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Sa=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(wa.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(wa.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=wa.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,wa):wa.fromBufferAttribute(r,t),wa.applyMatrix4(e.matrixWorld),this.expandByPoint(wa);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Ta.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Ta.copy(e.boundingBox)),Ta.applyMatrix4(e.matrixWorld),this.union(Ta)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,wa),wa.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ao),oo.subVectors(this.max,ao),Ea.subVectors(e.a,ao),eo.subVectors(e.b,ao),to.subVectors(e.c,ao),!uo(lo,Ea,eo,to,oo)))return!1;no.subVectors(eo,Ea),ro.subVectors(to,eo),io.subVectors(Ea,to);let t=[0,-no.z,no.y,0,-ro.z,ro.y,0,-io.z,io.y,no.z,0,-no.x,ro.z,0,-ro.x,io.z,0,-io.x,-no.y,no.x,0,-ro.y,ro.x,0,-io.y,io.x,0];return uo(t,Ea,eo,to,oo)?(so.crossVectors(no,ro),t=[so.x,so.y,so.z],uo(t,Ea,eo,to,oo)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,wa).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(wa).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Ca[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ca[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ca[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ca[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ca[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ca[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ca[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ca[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ca)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ca=[new G,new G,new G,new G,new G,new G,new G,new G],wa=new G,Ta=new Sa,Ea=new G,eo=new G,to=new G,no=new G,ro=new G,io=new G,ao=new G,oo=new G,so=new G,co=new G,lo=[1,0,0,0,1,0,0,0,1];function uo(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){co.fromArray(e,a);let o=i.x*Math.abs(co.x)+i.y*Math.abs(co.y)+i.z*Math.abs(co.z),s=t.dot(co),c=n.dot(co),l=r.dot(co);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var fo=new G,po=new W,mo=0,ho=class extends mn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:mo++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=an,this.updateRanges=[],this.gpuType=M,this.version=0,this._normalizationScale=e===void 0?void 0:Cn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)po.fromBufferAttribute(this,t),po.applyMatrix3(e),this.setXY(t,po.x,po.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)fo.fromBufferAttribute(this,t),fo.applyMatrix3(e),this.setXYZ(t,fo.x,fo.y,fo.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)fo.fromBufferAttribute(this,t),fo.applyMatrix4(e),this.setXYZ(t,fo.x,fo.y,fo.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)fo.fromBufferAttribute(this,t),fo.applyNormalMatrix(e),this.setXYZ(t,fo.x,fo.y,fo.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)fo.fromBufferAttribute(this,t),fo.transformDirection(e),this.setXYZ(t,fo.x,fo.y,fo.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?wn(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Tn(e,this.array):Math.round(e*t)}},go=class extends ho{constructor(e,t,n){super(new Uint16Array(e),t,n)}},_o=class extends ho{constructor(e,t,n){super(new Uint32Array(e),t,n)}},vo=class extends ho{constructor(e,t,n){super(new Float32Array(e),t,n)}},yo=new Sa,bo=new G,xo=new G,So=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?yo.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;bo.subVectors(e,this.center);let t=bo.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(bo,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(xo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(bo.copy(e.center).add(xo)),this.expandByPoint(bo.copy(e.center).sub(xo)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Co=0,wo=new K,To=new wi,Eo=new G,es=new Sa,ts=new Sa,ns=new G,rs=new G,is=new G,as=class e extends mn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Co++}),this.uuid=yn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?_o:go)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new rr().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return wo.makeRotationFromQuaternion(e),this.applyMatrix4(wo),this}rotateX(e){return wo.makeRotationX(e),this.applyMatrix4(wo),this}rotateY(e){return wo.makeRotationY(e),this.applyMatrix4(wo),this}rotateZ(e){return wo.makeRotationZ(e),this.applyMatrix4(wo),this}translate(e,t,n){return wo.makeTranslation(e,t,n),this.applyMatrix4(wo),this}scale(e,t,n){return wo.makeScale(e,t,n),this.applyMatrix4(wo),this}lookAt(e){return To.lookAt(e),To.updateMatrix(),this.applyMatrix4(To.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Eo).negate(),this.translate(Eo.x,Eo.y,Eo.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new vo(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&V(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Sa);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)H(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];es.setFromBufferAttribute(n),this.morphTargetsRelative?(rs.addVectors(this.boundingBox.min,es.min),is.addVectors(this.boundingBox.max,es.max),this.boundingBox.expandByPoint(rs),this.boundingBox.expandByPoint(is)):(this.boundingBox.expandByPoint(es.min),this.boundingBox.expandByPoint(es.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&H(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new So);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)H(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new G,1/0);else if(e){let n=this.boundingSphere.center;if(es.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ts.setFromBufferAttribute(n),this.morphTargetsRelative?(rs.addVectors(es.min,ts.min),is.addVectors(es.max,ts.max),es.expandByPoint(rs),es.expandByPoint(is)):(es.expandByPoint(ts.min),es.expandByPoint(ts.max))}es.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)ns.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(ns));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)ns.fromBufferAttribute(a,t),o&&(Eo.fromBufferAttribute(e,t),ns.add(Eo)),r=Math.max(r,n.distanceToSquared(ns))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&H(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){H(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new ho(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new G,s[e]=new G;let l=new G,u=new G,d=new G,f=new W,p=new W,m=new W,h=new G,g=new G;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new G,b=new G,x=new G,S=new G;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new ho(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new G,i=new G,a=new G,o=new G,s=new G,c=new G,l=new G,u=new G;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ns.fromBufferAttribute(e,t),ns.normalize(),e.setXYZ(t,ns.x,ns.y,ns.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new ho(a,r,i)}if(this.index===null)return V(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},os=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=an,this.updateRanges=[],this.version=0,this.uuid=yn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ss(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ss(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function ss(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=yn()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var cs=new G,ls=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:Cn(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)cs.fromBufferAttribute(this,t),cs.applyMatrix4(e),this.setXYZ(t,cs.x,cs.y,cs.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)cs.fromBufferAttribute(this,t),cs.applyNormalMatrix(e),this.setXYZ(t,cs.x,cs.y,cs.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)cs.fromBufferAttribute(this,t),cs.transformDirection(e),this.setXYZ(t,cs.x,cs.y,cs.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){un(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new ho(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){un(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?wn(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Tn(e,this.data.array):Math.round(e*t)}},us=new G,ds=new G,fs=new rr,ps=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=us.subVectors(n,t).cross(ds.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(us),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||fs.getNormalMatrix(e),r=this.coplanarPoint(us).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ms=0,hs=class extends mn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ms++}),this.uuid=yn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new q(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=rn,this.stencilZFail=rn,this.stencilZPass=rn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){V(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?V(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new q().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new ps().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new W().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new W().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},gs=new G,_s=new G,vs=new G,ys=new G,bs=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,gs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=gs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(gs.copy(this.origin).addScaledVector(this.direction,t),gs.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){_s.copy(e).add(t).multiplyScalar(.5),vs.copy(t).sub(e).normalize(),ys.copy(this.origin).sub(_s);let i=e.distanceTo(t)*.5,a=-this.direction.dot(vs),o=ys.dot(this.direction),s=-ys.dot(vs),c=ys.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(_s).addScaledVector(vs,d),f}intersectSphere(e,t){if(e.radius<0)return null;gs.subVectors(e.center,this.origin);let n=gs.dot(this.direction),r=gs.dot(gs)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,gs)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let ee=S/w,te=C/w,ne=1/w,re=T-ee*D,ie=E-te*D,P=O-ee*A,ae=k-te*A,oe=j-ee*N,F=M-te*N,I=oe*ae-F*P,se=re*F-ie*oe,ce=P*ie-ae*re;if(r){if(I<0||se<0||ce<0)return null}else if((I<0||se<0||ce<0)&&(I>0||se>0||ce>0))return null;let le=I+se+ce;if(le===0)return null;let L=ne*(I*D+se*A+ce*N);return(le>0?L<0:L>0)?null:this.at(L/le,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},xs=class extends hs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new q(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ss=new K,Cs=new bs,ws=new So,Ts=new G,Es=new G,ec=new G,tc=new G,nc=new G,rc=new G,ic=new G,ac=new W,oc=new W,sc=new W,cc=new vr,lc=new vr,uc=new G,dc=new G,fc=class extends wi{constructor(e=new as,t=new xs){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){lc.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(cc.fromBufferAttribute(a[e],t),o?lc.addScaledVector(cc,r):lc.addScaledVector(cc.sub(n),r))}n.add(lc)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ws.copy(n.boundingSphere),ws.applyMatrix4(i),Cs.copy(e.ray).recast(e.near),ws.containsPoint(Cs.origin)===!1&&(Cs.intersectSphere(ws,Ts)===null||Cs.origin.distanceToSquared(Ts)>(e.far-e.near)**2)||(Ss.copy(i).invert(),Cs.copy(e.ray).applyMatrix4(Ss),(n.boundingBox===null||Cs.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Cs)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=pc(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=pc(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=pc(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=pc(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function pc(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,Es),e.getVertexAttribute(`position`,c,ec),e.getVertexAttribute(`position`,l,tc);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;dc.copy(s),dc.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(dc);return c<n.near||c>n.far?null:{distance:c,point:dc.clone(),object:e}}(e,t,n,r,Es,ec,tc,uc);if(u){let t=new G;xa.getBarycoord(uc,Es,ec,tc,t),i&&(e.getVertexAttribute(`uv`,s,ac),e.getVertexAttribute(`uv`,c,oc),e.getVertexAttribute(`uv`,l,sc),u.uv=new W().addScaledVector(ac,t.x).addScaledVector(oc,t.y).addScaledVector(sc,t.z)),a&&(e.getVertexAttribute(`uv1`,s,ac),e.getVertexAttribute(`uv1`,c,oc),e.getVertexAttribute(`uv1`,l,sc),u.uv1=new W().addScaledVector(ac,t.x).addScaledVector(oc,t.y).addScaledVector(sc,t.z)),o&&(e.getVertexAttribute(`normal`,s,nc),e.getVertexAttribute(`normal`,c,rc),e.getVertexAttribute(`normal`,l,ic),u.normal=new G().addScaledVector(nc,t.x).addScaledVector(rc,t.y).addScaledVector(ic,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new G,materialIndex:0};xa.getNormal(Es,ec,tc,n.normal),u.face=n,u.barycoord=t}return u}var mc=new vr,hc=new vr,gc=new vr,_c=new vr,vc=new vr,yc=new G,bc=new So,xc=new K,Sc=new bs,Cc=class extends fc{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=g,this.bindMatrix=new K,this.bindMatrixInverse=new K,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Sa),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,yc),this.boundingBox.expandByPoint(yc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new So),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,yc),this.boundingSphere.expandByPoint(yc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bc.copy(this.boundingSphere),bc.applyMatrix4(r),e.ray.intersectsSphere(bc)!==!1&&(xc.copy(r).invert(),Sc.copy(e.ray).applyMatrix4(xc),this.boundingBox===null||Sc.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,Sc))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e===`position`?this.applyBoneTransform(t,n):(e===`normal`||e===`tangent`)&&(vc.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,vc),n.x=vc.x,n.y=vc.y,n.z=vc.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new vr,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():V(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;hc.fromBufferAttribute(r.attributes.skinIndex,e),gc.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(mc.copy(t),t.set(0,0,0,0)):(mc.set(t.x,t.y,t.z,1),t.set(0,0,0)),mc.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=gc.getComponent(e);if(r!==0){let i=hc.getComponent(e);_c.copy(mc).applyMatrix4(n.boneInverses[i]).applyMatrix4(n.bones[i].matrixWorld),t.addScaledVector(_c,r)}}return t.isVector4&&(t.w=mc.w),t.applyMatrix4(this.bindMatrixInverse)}},wc=class extends wi{constructor(){super(),this.isBone=!0,this.type=`Bone`}},Tc=class extends _r{constructor(e=null,t=1,n=1,r,i,a,o,s,c=b,l=b,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ec=new K,el=new K,tl=class e{constructor(e=[],t=[]){this.uuid=yn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){V(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new K)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new K;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:el;Ec.multiplyMatrices(i,t[r]),Ec.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Tc(t,e,e,oe,M);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(V(`Skeleton: No bone found with UUID:`,r),i=new wc),this.bones.push(i),this.boneInverses.push(new K().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},nl=class extends ho{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},rl=new K,il=new K,al=[],ol=new Sa,sl=new K,cl=new fc,ll=new So,ul=class extends fc{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new nl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,sl)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Sa),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,rl),ol.copy(e.boundingBox).applyMatrix4(rl),this.boundingBox.union(ol)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new So),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,rl),ll.copy(e.boundingSphere).applyMatrix4(rl),this.boundingSphere.union(ll)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(cl.geometry=this.geometry,cl.material=this.material,cl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ll.copy(this.boundingSphere),ll.applyMatrix4(n),e.ray.intersectsSphere(ll)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,rl),il.multiplyMatrices(n,rl),cl.matrixWorld=il,cl.raycast(e,al);for(let e=0,n=al.length;e<n;e++){let n=al[e];n.instanceId=i,n.object=this,t.push(n)}al.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new nl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Tc(new Float32Array(r*this.count),r,this.count,se,M));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},dl=new So,fl=new W(.5,.5),pl=new G,ml=class{constructor(e=new ps,t=new ps,n=new ps,r=new ps,i=new ps,a=new ps){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=sn,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),dl.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),dl.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(dl)}intersectsSprite(e){return dl.center.set(0,0,0),dl.radius=.7071067811865476+fl.distanceTo(e.center),dl.applyMatrix4(e.matrixWorld),this.intersectsSphere(dl)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(pl.x=r.normal.x>0?e.max.x:e.min.x,pl.y=r.normal.y>0?e.max.y:e.min.y,pl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(pl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},hl=new K,gl=class e{constructor(){this.coordinateSystem=sn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];hl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new ml),n[e].setFromProjectionMatrix(hl,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new ml),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},_l=class extends hs{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new q(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},vl=new G,yl=new G,bl=new K,xl=new bs,Sl=new So,Cl=new G,wl=new G,Tl=class extends wi{constructor(e=new as,t=new _l){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)vl.fromBufferAttribute(t,e-1),yl.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=vl.distanceTo(yl);e.setAttribute(`lineDistance`,new vo(n,1))}else V(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Sl.copy(n.boundingSphere),Sl.applyMatrix4(r),Sl.radius+=i,e.ray.intersectsSphere(Sl)===!1)return;bl.copy(r).invert(),xl.copy(e.ray).applyMatrix4(bl);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=El(this,e,xl,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=El(this,e,xl,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=El(this,e,xl,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=El(this,e,xl,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function El(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(vl.fromBufferAttribute(s,i),yl.fromBufferAttribute(s,a),n.distanceSqToSegment(vl,yl,Cl,wl)>r)return;Cl.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(Cl);if(!(c<t.near||c>t.far))return{distance:c,point:wl.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var eu=new G,tu=new G,nu=class extends Tl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)eu.fromBufferAttribute(t,e),tu.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+eu.distanceTo(tu);e.setAttribute(`lineDistance`,new vo(n,1))}else V(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},ru=class extends Tl{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},iu=class extends hs{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new q(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},au=new K,ou=new bs,su=new So,cu=new G,lu=class extends wi{constructor(e=new as,t=new iu){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),su.copy(n.boundingSphere),su.applyMatrix4(r),su.radius+=i,e.ray.intersectsSphere(su)===!1)return;au.copy(r).invert(),ou.copy(e.ray).applyMatrix4(au);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);cu.fromBufferAttribute(l,n),uu(cu,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)cu.fromBufferAttribute(l,a),uu(cu,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function uu(e,t,n,r,i,a,o){let s=ou.distanceSqToPoint(e);if(s<n){let n=new G;ou.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var du=class extends _r{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},fu=class extends _r{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},pu=class extends _r{constructor(e,t,n=j,r,i,a,o=b,s=b,c,l=F,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new pr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},mu=class extends pu{constructor(e,t=j,n=301,r,i,a=b,o=b,s,c=F){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},hu=class extends _r{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},gu=class e extends as{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new vo(c,3)),this.setAttribute(`normal`,new vo(l,3)),this.setAttribute(`uv`,new vo(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new G;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},t=class e extends as{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new G,g=new G;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=-.5/r:_===p&&(C=.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new vo(o,3)),this.setAttribute(`normal`,new vo(s,3)),this.setAttribute(`uv`,new vo(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},vu=class e extends as{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new G,_=new G,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new vo(u,3)),this.setAttribute(`normal`,new vo(d,3)),this.setAttribute(`uv`,new vo(f,2));function _(n){let i=p,a=new W,m=new G,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},n=class e extends vu{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},bu=class e extends as{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new G,r=new G,i=new G;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new G;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new G;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new G,t=new G,n=new G,r=new G,o=new W,s=new W,c=new W;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new vo(i,3)),this.setAttribute(`normal`,new vo(i.slice(),3)),this.setAttribute(`uv`,new vo(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},xu=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){V(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new W:new G);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new G,r=[],i=[],a=[],o=new G,s=new K;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new G)}i[0]=new G,a[0]=new G;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(U(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(U(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Su=class extends xu{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new W){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},r=class extends Su{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function wu(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var Tu=new G,Eu=new G,ed=new wu,td=new wu,nd=new wu,rd=class extends xu{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new G){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(Eu.subVectors(n[0],n[1]).add(n[0]),s=Eu);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(Tu.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=Tu),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),ed.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),td.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),nd.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(ed.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),td.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),nd.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(ed.calc(o),td.calc(o),nd.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new G().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function id(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function ad(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function od(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var sd=class extends xu{constructor(e=new W,t=new W,n=new W,r=new W){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new W){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(od(e,n.x,r.x,i.x,a.x),od(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},cd=class extends xu{constructor(e=new G,t=new G,n=new G,r=new G){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new G){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(od(e,n.x,r.x,i.x,a.x),od(e,n.y,r.y,i.y,a.y),od(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ld=class extends xu{constructor(e=new W,t=new W){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new W){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new W){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ud=class extends xu{constructor(e=new G,t=new G){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new G){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new G){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},dd=class extends xu{constructor(e=new W,t=new W,n=new W){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new W){let n=this.v0,r=this.v1,i=this.v2;return t.set(ad(e,n.x,r.x,i.x),ad(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fd=class extends xu{constructor(e=new G,t=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new G){let n=this.v0,r=this.v1,i=this.v2;return t.set(ad(e,n.x,r.x,i.x),ad(e,n.y,r.y,i.y),ad(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pd=class extends xu{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new W){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(id(a,o.x,s.x,c.x,l.x),id(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new W().fromArray(n))}return this}},md=Object.freeze({__proto__:null,ArcCurve:r,CatmullRomCurve3:rd,CubicBezierCurve:sd,CubicBezierCurve3:cd,EllipseCurve:Su,LineCurve:ld,LineCurve3:ud,QuadraticBezierCurve:dd,QuadraticBezierCurve3:fd,SplineCurve:pd}),hd=class extends xu{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new md[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new md[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},gd=class extends hd{constructor(e){super(),this.type=`Path`,this.currentPoint=new W,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ld(this.currentPoint.clone(),new W(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new dd(this.currentPoint.clone(),new W(e,t),new W(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new sd(this.currentPoint.clone(),new W(e,t),new W(n,r),new W(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new pd([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new Su(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},_d=class extends gd{constructor(e){super(e),this.uuid=yn(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new gd().fromJSON(n))}return this}};function vd(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=yd(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=function(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=yd(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(rf(o))}i.sort(Ed);for(let e=0;e<i.length;e++)n=ef(i[e],n);return n}(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return xd(a,o,n,s,c,l,0),o}function yd(e,t,n,r,i){let a;if(i===function(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=hf(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=hf(i/r|0,e[i],e[i+1],a);return a&&lf(a,a.next)&&(gf(a),a=a.next),a}function bd(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(lf(n,n.next)||cf(n.prev,n,n.next)===0)){if(gf(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function xd(e,t,n,r,i,a,o){if(!e)return;!o&&a&&function(e,t,n,r){let i=e;do i.z===0&&(i.z=nf(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,function(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}(i)}(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?Cd(e,r,i,a):Sd(e))t.push(c.i,e.i,l.i),gf(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=wd(bd(e),t),xd(e,t,n,r,i,a,2)):o===2&&Td(e,t,n,r,i,a):xd(bd(e),t,n,r,i,a,1);break}}}function Sd(e){let t=e.prev,n=e.next;if(cf(t,e,n)>=0)return!1;let r=t.x,i=e.x,a=n.x,o=t.y,s=e.y,c=n.y,l=Math.min(r,i,a),u=Math.min(o,s,c),d=Math.max(r,i,a),f=Math.max(o,s,c),p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=u&&p.y<=f&&of(r,o,i,s,a,c,p.x,p.y)&&cf(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Cd(e,t,n,r){let i=e.prev,a=e.next;if(cf(i,e,a)>=0)return!1;let o=i.x,s=e.x,c=a.x,l=i.y,u=e.y,d=a.y,f=Math.min(o,s,c),p=Math.min(l,u,d),m=Math.max(o,s,c),h=Math.max(l,u,d),g=nf(f,p,t,n,r),_=nf(m,h,t,n,r),v=e.prevZ,y=e.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&of(o,l,s,u,c,d,v.x,v.y)&&cf(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&of(o,l,s,u,c,d,y.x,y.y)&&cf(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&of(o,l,s,u,c,d,v.x,v.y)&&cf(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&of(o,l,s,u,c,d,y.x,y.y)&&cf(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function wd(e,t){let n=e;do{let r=n.prev,i=n.next.next;!lf(r,i)&&uf(r,n,n.next,i)&&pf(r,i)&&pf(i,r)&&(t.push(r.i,n.i,i.i),gf(n),gf(n.next),n=e=i),n=n.next}while(n!==e);return bd(n)}function Td(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&sf(o,e)){let s=mf(o,e);o=bd(o,o.next),s=bd(s,s.next),xd(o,t,n,r,i,a,0),xd(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function Ed(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function ef(e,t){let n=function(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(lf(e,n))return n;do{if(lf(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&af(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);pf(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&tf(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}(e,t);if(!n)return t;let r=mf(n,e);return bd(r,r.next),bd(n,n.next)}function tf(e,t){return cf(e.prev,e,t.prev)<0&&cf(t.next,e,e.next)<0}function nf(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function rf(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function af(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function of(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&af(e,t,n,r,i,a,o,s)}function sf(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&uf(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}(e,t)&&(pf(e,t)&&pf(t,e)&&function(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}(e,t)&&(cf(e.prev,e,t.prev)||cf(e,t.prev,t))||lf(e,t)&&cf(e.prev,e,e.next)>0&&cf(t.prev,t,t.next)>0)}function cf(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function lf(e,t){return e.x===t.x&&e.y===t.y}function uf(e,t,n,r){let i=ff(cf(e,t,n)),a=ff(cf(e,t,r)),o=ff(cf(n,r,e)),s=ff(cf(n,r,t));return!!(i!==a&&o!==s||i===0&&df(e,n,t)||a===0&&df(e,r,t)||o===0&&df(n,e,r)||s===0&&df(n,t,r))}function df(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function ff(e){return e>0?1:e<0?-1:0}function pf(e,t){return cf(e.prev,e,e.next)<0?cf(e,t,e.next)>=0&&cf(e,e.prev,t)>=0:cf(e,t,e.prev)<0||cf(e,e.next,t)<0}function mf(e,t){let n=_f(e.i,e.x,e.y),r=_f(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function hf(e,t,n,r){let i=_f(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function gf(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function _f(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var vf=class{static triangulate(e,t,n=2){return vd(e,t,n)}},yf=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];bf(e),xf(n,e);let a=e.length;t.forEach(bf);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,xf(n,t[e]);let o=vf.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function bf(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function xf(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var Sf=class e extends as{constructor(e=new _d([new W(.5,.5),new W(-.5,.5),new W(-.5,-.5),new W(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new vo(r,3)),this.setAttribute(`uv`,new vo(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?Cf:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new G,b=new G,x=new G}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;yf.isClockWise(C)||(C=C.reverse());for(let e=0,t=w.length;e<t;e++){let t=w[e];yf.isClockWise(t)&&(w[e]=t.reverse())}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||H(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new W(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new W(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let M=[],N,ee=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];N=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),N[e]=A(t[e],t[r],t[i]);M.push(N),ee=ee.concat(N)}let te;if(p===0)te=yf.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);P(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];N=M[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],N[e],a);P(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}te=yf.triangulateShape(e,t)}let ne=te.length,re=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],ee[e],re):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),P(x.x,x.y,x.z)):P(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],ee[t],re):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),P(x.x,x.y,x.z)):P(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);P(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];N=M[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],N[e],r);_?P(i.x,i.y+g[s-1].y,g[s-1].x+n):P(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<ne;e++){let n=te[e];ae(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<ne;e++){let n=te[e];ae(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<ne;e++){let t=te[e];ae(t[2],t[1],t[0])}for(let e=0;e<ne;e++){let t=te[e];ae(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;ie(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];ie(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function ie(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);oe(t+r+n,t+i+n,t+i+a,t+r+a)}}}function P(e,t,n){a.push(e),a.push(t),a.push(n)}function ae(e,t,i){F(e),F(t),F(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);I(o[0]),I(o[1]),I(o[2])}function oe(e,t,i,a){F(e),F(t),F(a),F(t),F(i),F(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);I(s[0]),I(s[1]),I(s[3]),I(s[1]),I(s[2]),I(s[3])}function F(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function I(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new md[i.type]().fromJSON(i)),new e(r,t.options)}},Cf={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new W(a,o),new W(s,c),new W(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new W(o,1-c),new W(l,1-d),new W(f,1-m),new W(h,1-_)]:[new W(s,1-c),new W(u,1-d),new W(p,1-m),new W(g,1-_)]}},wf=class e extends bu{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Tf=class e extends as{constructor(e=[new W(0,-.5),new W(.5,0),new W(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=U(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new G,d=new W,f=new G,p=new G,m=new G,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r+e.length,o=r+e.length+1,s=r+1;i.push(r,a,s),i.push(o,s,a)}this.setIndex(i),this.setAttribute(`position`,new vo(a,3)),this.setAttribute(`uv`,new vo(o,2)),this.setAttribute(`normal`,new vo(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},Ef=class e extends bu{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},ep=class e extends as{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new vo(p,3)),this.setAttribute(`normal`,new vo(m,3)),this.setAttribute(`uv`,new vo(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},tp=class e extends as{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new G,d=new G,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new vo(p,3)),this.setAttribute(`normal`,new vo(m,3)),this.setAttribute(`uv`,new vo(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},np=class e extends as{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new G,f=new G,p=new G;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new vo(c,3)),this.setAttribute(`normal`,new vo(l,3)),this.setAttribute(`uv`,new vo(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},rp=class e extends as{constructor(e=new fd(new G(-1,-1,0),new G(-1,1,0),new G(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new G,s=new G,c=new W,l=new G,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),function(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}()})(),this.setIndex(p),this.setAttribute(`position`,new vo(u,3)),this.setAttribute(`normal`,new vo(d,3)),this.setAttribute(`uv`,new vo(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new md[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function ip(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(op(i))i.isRenderTargetTexture?(V(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(op(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function ap(e){let t={};for(let n=0;n<e.length;n++){let r=ip(e[n]);for(let e in r)t[e]=r[e]}return t}function op(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function sp(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:sr.workingColorSpace}var cp={clone:ip,merge:ap},lp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,up=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,dp=class extends hs{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lp,this.fragmentShader=up,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ip(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new q().setHex(r.value);break;case`v2`:this.uniforms[n].value=new W().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new G().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new vr().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new rr().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new K().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},fp=class extends dp{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},pp=class extends hs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new q(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new q(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new W(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},mp=class extends pp{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new W(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new q(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new q(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new q(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return U(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return fn(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){fn(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},hp=class extends hs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Tt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},gp=class extends hs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function _p(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function vp(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function yp(e){let t=e.length,n=Array(t);for(let e=0;e!==t;++e)n[e]=e;return n.sort(function(t,n){return e[t]-e[n]}),n}function bp(e,t,n){let r=e.length,i=new e.constructor(r);for(let a=0,o=0;o!==r;++a){let r=n[a]*t;for(let n=0;n!==t;++n)i[o++]=e[r+n]}return i}var xp=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Sp=class extends xp{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xt,endingEnd:xt}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case St:i=e,o=2*t-n;break;case Ct:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case St:a=e,s=2*n-t;break;case Ct:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Cp=class extends xp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},wp=class extends xp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Tp=class extends xp{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=tm(n,t,g,y,r);i[p]=Ep(x,o,_,b,m)}return i}};function Ep(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function em(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function tm(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Ep(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=em(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var nm=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=_p(t,this.TimeBufferType),this.values=_p(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:_p(e.times,Array),values:_p(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),vp(e.settings)&&(n.settings={inTangents:_p(e.settings.inTangents,Array),outTangents:_p(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new wp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Cp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Sp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Tp(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case _t:t=this.InterpolantFactoryMethodDiscrete;break;case vt:t=this.InterpolantFactoryMethodLinear;break;case yt:t=this.InterpolantFactoryMethodSmooth;break;case bt:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return V(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _t;case this.InterpolantFactoryMethodLinear:return vt;case this.InterpolantFactoryMethodSmooth:return yt;case this.InterpolantFactoryMethodBezier:return bt}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;vp(this.settings)&&(rm(this.settings.inTangents,e),rm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;vp(this.settings)&&(im(this.settings.inTangents,e),im(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(H(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(H(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){H(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){H(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){H(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===yt,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,vp(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function rm(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function im(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}nm.prototype.ValueTypeName=``,nm.prototype.TimeBufferType=Float32Array,nm.prototype.ValueBufferType=Float32Array,nm.prototype.DefaultInterpolation=vt;var am=class extends nm{constructor(e,t,n){super(e,t,n)}};am.prototype.ValueTypeName=`bool`,am.prototype.ValueBufferType=Array,am.prototype.DefaultInterpolation=_t,am.prototype.InterpolantFactoryMethodLinear=void 0,am.prototype.InterpolantFactoryMethodSmooth=void 0;var om=class extends nm{constructor(e,t,n,r){super(e,t,n,r)}};om.prototype.ValueTypeName=`color`;var sm=class extends nm{constructor(e,t,n,r){super(e,t,n,r)}};sm.prototype.ValueTypeName=`number`;var cm=class extends xp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)er.slerpFlat(i,0,a,c-o,a,c,s);return i}},lm=class extends nm{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new cm(this.times,this.values,this.getValueSize(),e)}};lm.prototype.ValueTypeName=`quaternion`,lm.prototype.InterpolantFactoryMethodSmooth=void 0;var um=class extends nm{constructor(e,t,n){super(e,t,n)}};um.prototype.ValueTypeName=`string`,um.prototype.ValueBufferType=Array,um.prototype.DefaultInterpolation=_t,um.prototype.InterpolantFactoryMethodLinear=void 0,um.prototype.InterpolantFactoryMethodSmooth=void 0;var dm=class extends nm{constructor(e,t,n,r){super(e,t,n,r)}};dm.prototype.ValueTypeName=`vector`;var fm=class{constructor(e=``,t=-1,n=[],r=wt){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=yn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let e=0,i=n.length;e!==i;++e)t.push(pm(n[e]).scale(r));let i=new this(e.name,e.duration,t,e.blendMode);return i.uuid=e.uuid,i.userData=JSON.parse(e.userData||`{}`),i}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let e=0,r=n.length;e!==r;++e)t.push(nm.toJSON(n[e]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let i=t.length,a=[];for(let e=0;e<i;e++){let o=[],s=[];o.push((e+i-1)%i,e,(e+1)%i),s.push(0,1,0);let c=yp(o);o=bp(o,1,c),s=bp(s,1,c),!r&&o[0]===0&&(o.push(i),s.push(s[0])),a.push(new sm(`.morphTargetInfluences[`+t[e].name+`]`,o,s).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;Array.isArray(e)||(n=e.geometry&&e.geometry.animations||e.animations);for(let e=0;e<n.length;e++)if(n[e].name===t)return n[e];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},i=/^([\w-]*?)([\d]+)$/;for(let t=0,n=e.length;t<n;t++){let n=e[t],a=n.name.match(i);if(a&&a.length>1){let e=a[1],t=r[e];t||(r[e]=t=[]),t.push(n)}}let a=[];for(let e in r)a.push(this.CreateFromMorphTargetSequence(e,r[e],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let e=this.tracks[n];t=Math.max(t,e.times[e.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e&&=this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function pm(e){if(e.type===void 0)throw Error(`THREE.KeyframeTrack: track type undefined, can not parse`);let t=function(e){switch(e.toLowerCase()){case`scalar`:case`double`:case`float`:case`number`:case`integer`:return sm;case`vector`:case`vector2`:case`vector3`:case`vector4`:return dm;case`color`:return om;case`quaternion`:return lm;case`bool`:case`boolean`:return am;case`string`:return um}throw Error(`THREE.KeyframeTrack: Unsupported typeName: `+e)}(e.type),n;if(e.times===void 0){let t=[],n=[];(function(e,t,n,r){let i=1,a=e[0];for(;a!==void 0&&a[r]===void 0;)a=e[i++];if(a===void 0)return;let o=a[r];if(o!==void 0){if(Array.isArray(o))do(o=a[r])!==void 0&&(t.push(a.time),n.push(...o)),a=e[i++];while(a!==void 0);else if(o.toArray!==void 0)do(o=a[r])!==void 0&&(t.push(a.time),o.toArray(n,n.length)),a=e[i++];while(a!==void 0);else do(o=a[r])!==void 0&&(t.push(a.time),n.push(o)),a=e[i++];while(a!==void 0)}})(e.keys,t,n,`value`),e.times=t,e.values=n}return n=t.parse===void 0?new t(e.name,e.times,e.values,e.interpolation):t.parse(e),vp(e.settings)&&(n.settings={inTangents:_p(e.settings.inTangents,Float32Array),outTangents:_p(e.settings.outTangents,Float32Array)}),n}var mm={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(hm(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!hm(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function hm(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var gm=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},_m=class{constructor(e){this.manager=e===void 0?gm:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};_m.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var vm={},ym=class extends Error{constructor(e,t){super(e),this.response=t}},bm=class extends _m{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=mm.get(`file:${e}`);if(i!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0);return}if(vm[e]!==void 0){vm[e].push({onLoad:t,onProgress:n,onError:r});return}vm[e]=[],vm[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&V(`FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=vm[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new ym(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{mm.add(`file:${e}`,t);let n=vm[e];delete vm[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=vm[e];if(n===void 0)throw this.manager.itemError(e),t;delete vm[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},xm=new WeakMap,Sm=class extends _m{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=mm.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=xm.get(a);e===void 0&&(e=[],xm.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=cn(`img`);function s(){l(),t&&t(this);let n=xm.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}xm.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),mm.remove(`image:${e}`);let n=xm.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}xm.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),mm.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},Cm=class extends _m{constructor(e){super(e)}load(e,t,n,r){let i=new _r,a=new Sm(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},wm=class extends wi{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new q(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Tm=class extends wm{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(wi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new q(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Em=new K,eh=new G,th=new G,nh=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new W(512,512),this.mapType=E,this.map=null,this.mapPass=null,this.matrix=new K,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ml,this._frameExtents=new W(1,1),this._viewportCount=1,this._viewports=[new vr(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;eh.setFromMatrixPosition(e.matrixWorld),t.position.copy(eh),th.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(th),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Em.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Em,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Em)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},rh=new G,ih=new er,ah=new G,oh=class extends wi{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new K,this.projectionMatrix=new K,this.projectionMatrixInverse=new K,this.coordinateSystem=sn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(rh,ih,ah),ah.x===1&&ah.y===1&&ah.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rh,ih,ah.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(rh,ih,ah),ah.x===1&&ah.y===1&&ah.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rh,ih,ah.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},sh=new G,ch=new W,lh=new W,uh=class extends oh{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=vn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(_n*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return vn*2*Math.atan(Math.tan(_n*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){sh.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(sh.x,sh.y).multiplyScalar(-e/sh.z),sh.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(sh.x,sh.y).multiplyScalar(-e/sh.z)}getViewSize(e,t){return this.getViewBounds(e,ch,lh),t.subVectors(lh,ch)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(_n*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},dh=class extends nh{constructor(){super(new uh(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=vn*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},fh=class extends wm{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(wi.DEFAULT_UP),this.updateMatrix(),this.target=new wi,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new dh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},ph=class extends nh{constructor(){super(new uh(90,1,.5,500)),this.isPointLightShadow=!0}},mh=class extends wm{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new ph}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},hh=class extends oh{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},gh=class extends nh{constructor(){super(new hh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},_h=class extends wm{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(wi.DEFAULT_UP),this.updateMatrix(),this.target=new wi,this.shadow=new gh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},vh=class{static extractUrlBase(e){let t=e.lastIndexOf(`/`);return t===-1?`./`:e.slice(0,t+1)}static resolveURL(e,t){return typeof e!=`string`||e===``?``:(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,`$1`)),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},yh=class extends as{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},bh=new WeakMap,xh=class extends _m{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>`u`&&V(`ImageBitmapLoader: createImageBitmap() not supported.`),typeof fetch>`u`&&V(`ImageBitmapLoader: fetch() not supported.`),this.options={premultiplyAlpha:`none`},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=mm.get(`image-bitmap:${e}`);if(a!==void 0){if(i.manager.itemStart(e),a.then){a.then(n=>{bh.has(a)===!0?(r&&r(bh.get(a)),i.manager.itemError(e)):t&&t(n),i.manager.itemEnd(e)});return}setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!==`anonymous`?`include`:`same-origin`,o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let s=fetch(e,o).then(function(e){return e.blob()}).then(function(e){return createImageBitmap(e,Object.assign({},i.options,{colorSpaceConversion:`none`}))}).then(function(n){return mm.add(`image-bitmap:${e}`,n),t&&t(n),i.manager.itemEnd(e),n}).catch(function(t){r&&r(t),bh.set(s,t),mm.remove(`image-bitmap:${e}`),i.manager.itemError(e),i.manager.itemEnd(e)});mm.add(`image-bitmap:${e}`,s),i.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Sh=-90,Ch=1,wh=class extends wi{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new uh(Sh,Ch,e,t);r.layers=this.layers,this.add(r);let i=new uh(Sh,Ch,e,t);i.layers=this.layers,this.add(i);let a=new uh(Sh,Ch,e,t);a.layers=this.layers,this.add(a);let o=new uh(Sh,Ch,e,t);o.layers=this.layers,this.add(o);let s=new uh(Sh,Ch,e,t);s.layers=this.layers,this.add(s);let c=new uh(Sh,Ch,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Th=class extends uh{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Eh=RegExp(`[\\[\\]\\.:\\/]`,`g`),eg=`[^\\[\\]\\.:\\/]`,tg=`((?:WC+[\\/:])*)`.replace(`WC`,eg),ng=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,eg),rg=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,eg),ig=RegExp(`^`+tg+`([^\\[\\]:\\/]+)?`+ng+rg+`$`),ag=[`material`,`materials`,`bones`,`map`],og=[`__proto__`,`constructor`,`prototype`],sg=class{constructor(e,t,n){let r=n||cg.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},cg=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Eh,``)}static parseTrackName(e){let t=ig.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);ag.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){V(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(og.includes(r)||og.includes(n.objectIndex)||og.includes(i)||og.includes(a)){H(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){H(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){H(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){H(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){H(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){H(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){H(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){H(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){H(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){H(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){H(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){H(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};cg.Composite=sg,cg.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},cg.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},cg.prototype.GetterByBindingType=[cg.prototype._getValue_direct,cg.prototype._getValue_array,cg.prototype._getValue_arrayElement,cg.prototype._getValue_toArray],cg.prototype.SetterByBindingTypeAndVersioning=[[cg.prototype._setValue_direct,cg.prototype._setValue_direct_setNeedsUpdate,cg.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[cg.prototype._setValue_array,cg.prototype._setValue_array_setNeedsUpdate,cg.prototype._setValue_array_setMatrixWorldNeedsUpdate],[cg.prototype._setValue_arrayElement,cg.prototype._setValue_arrayElement_setNeedsUpdate,cg.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[cg.prototype._setValue_fromArray,cg.prototype._setValue_fromArray_setNeedsUpdate,cg.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var lg=new K,ug=class{constructor(e,t,n=0,r=1/0){this.ray=new bs(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new oi,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):H(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return lg.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(lg),this}intersectObject(e,t=!0,n=[]){return fg(e,this,n,t),n.sort(dg),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)fg(e[r],this,n,t);return n.sort(dg),n}};function dg(e,t){return e.distance-t.distance}function fg(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)fg(r[e],t,n,!0)}}var pg=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=U(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(U(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};function mg(e,t,n,r){let i=function(e){switch(e){case E:case D:return{byteLength:1,components:1};case k:case O:case N:return{byteLength:2,components:1};case ee:case te:return{byteLength:2,components:4};case j:case A:case M:return{byteLength:4,components:1};case re:case ie:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case P:return e*t;case se:case ce:return e*t/i.components*i.byteLength;case le:case L:return e*t*2/i.components*i.byteLength;case ae:return e*t*3/i.components*i.byteLength;case oe:case ue:return e*t*4/i.components*i.byteLength;case de:case fe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case pe:case me:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ge:case ve:return Math.max(e,16)*Math.max(t,8)/4;case he:case _e:return Math.max(e,8)*Math.max(t,8)/2;case ye:case be:case Se:case Ce:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case xe:case we:case Te:case Ee:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case et:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case tt:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case nt:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case rt:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case it:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case at:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ot:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case st:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case R:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case ct:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case lt:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case ut:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case z:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case dt:case B:case ft:return Math.ceil(e/4)*Math.ceil(t/4)*16;case pt:case mt:return Math.ceil(e/4)*Math.ceil(t/4)*8;case ht:case gt:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}(class{constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}static#e=h=()=>(this.prototype.isMatrix2=!0,this)}),h(),typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?V(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function hg(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function gg(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var _g={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},vg=class extends br{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new du(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new gu(5,5,5),i=new dp({name:`CubemapFromEquirect`,uniforms:ip(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new fc(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=C),new wh(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},yg=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new wh(1,10,null),this._boxMesh=new fc(new gu(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cg(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Sg(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sg(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function bg(e,t,n){return new vg(e,{minFilter:T,generateMipmaps:t,type:N,colorSpace:en,depthBuffer:n})}function xg(e,t,n){return new dp({name:e,uniforms:t,vertexShader:_g.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Sg(e){return xg(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Cg(e){return xg(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var wg=256,Tg=256,Eg=512,e_=class{constructor(e){this._cubeMapGenerator=new yg(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(Sn(6/i),16),wg),o=Math.min(2*a,Tg),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=bg(a,!1,!1),n.texture.minFilter=C);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=xg(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Sn(n),Tg),Eg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=bg(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},J={common:{diffuse:{value:new q(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new rr},alphaMap:{value:null},alphaMapTransform:{value:new rr},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rr}},envmap:{envMap:{value:null},envMapRotation:{value:new rr},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rr}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rr}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rr},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rr},normalScale:{value:new W(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rr},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rr}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rr}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rr}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new q(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new q(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rr},alphaTest:{value:0},uvTransform:{value:new rr}},sprite:{diffuse:{value:new q(0xffffff)},opacity:{value:1},center:{value:new W(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rr},alphaMap:{value:null},alphaMapTransform:{value:new rr},alphaTest:{value:0}}},t_={basic:{uniforms:ap([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.fog]),vertexShader:_g.meshbasic_vert,fragmentShader:_g.meshbasic_frag},lambert:{uniforms:ap([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new q(0)},envMapIntensity:{value:1}}]),vertexShader:_g.meshlambert_vert,fragmentShader:_g.meshlambert_frag},phong:{uniforms:ap([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new q(0)},specular:{value:new q(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:_g.meshphong_vert,fragmentShader:_g.meshphong_frag},standard:{uniforms:ap([J.common,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.roughnessmap,J.metalnessmap,J.fog,J.lights,{emissive:{value:new q(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_g.meshphysical_vert,fragmentShader:_g.meshphysical_frag},toon:{uniforms:ap([J.common,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.gradientmap,J.fog,J.lights,{emissive:{value:new q(0)}}]),vertexShader:_g.meshtoon_vert,fragmentShader:_g.meshtoon_frag},matcap:{uniforms:ap([J.common,J.bumpmap,J.normalmap,J.displacementmap,J.fog,{matcap:{value:null}}]),vertexShader:_g.meshmatcap_vert,fragmentShader:_g.meshmatcap_frag},points:{uniforms:ap([J.points,J.fog]),vertexShader:_g.points_vert,fragmentShader:_g.points_frag},dashed:{uniforms:ap([J.common,J.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_g.linedashed_vert,fragmentShader:_g.linedashed_frag},depth:{uniforms:ap([J.common,J.displacementmap]),vertexShader:_g.depth_vert,fragmentShader:_g.depth_frag},normal:{uniforms:ap([J.common,J.bumpmap,J.normalmap,J.displacementmap,{opacity:{value:1}}]),vertexShader:_g.meshnormal_vert,fragmentShader:_g.meshnormal_frag},sprite:{uniforms:ap([J.sprite,J.fog]),vertexShader:_g.sprite_vert,fragmentShader:_g.sprite_frag},background:{uniforms:{uvTransform:{value:new rr},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_g.background_vert,fragmentShader:_g.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rr}},vertexShader:_g.backgroundCube_vert,fragmentShader:_g.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_g.cube_vert,fragmentShader:_g.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_g.equirect_vert,fragmentShader:_g.equirect_frag},distance:{uniforms:ap([J.common,J.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_g.distance_vert,fragmentShader:_g.distance_frag},shadow:{uniforms:ap([J.lights,J.fog,{color:{value:new q(0)},opacity:{value:1}}]),vertexShader:_g.shadow_vert,fragmentShader:_g.shadow_frag}};t_.physical={uniforms:ap([t_.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rr},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rr},clearcoatNormalScale:{value:new W(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rr},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new rr},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rr},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rr},sheen:{value:0},sheenColor:{value:new q(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rr},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rr},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rr},transmissionSamplerSize:{value:new W},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rr},attenuationDistance:{value:0},attenuationColor:{value:new q(0)},specularColor:{value:new q(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rr},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rr},anisotropyVector:{value:new W},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rr}}]),vertexShader:_g.meshphysical_vert,fragmentShader:_g.meshphysical_frag};var n_={r:0,b:0,g:0},r_=new K,i_=new rr;i_.set(-1,0,0,0,1,0,0,0,1);function a_(e,t,n,r,i,a){let o=new q(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new e_(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(n_,sp(e)),n.buffers.color.setClear(n_.r,n_.g,n_.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new fc(new gu(1,1,1),new dp({name:`BackgroundCubeMaterial`,uniforms:ip(t_.backgroundCube.uniforms),vertexShader:t_.backgroundCube.vertexShader,fragmentShader:t_.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(r_.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(i_),l.material.toneMapped=sr.getTransfer(i.colorSpace)!==nn,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new fc(new ep(2,2),new dp({name:`BackgroundMaterial`,uniforms:ip(t_.background.uniforms),vertexShader:t_.background.vertexShader,fragmentShader:t_.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=sr.getTransfer(i.colorSpace)!==nn,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function o_(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function s_(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function c_(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(V(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&V(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&V(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function l_(e){let t=this,n=null,r=0,i=!1,a=!1,o=new ps,s=new rr,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var u_=256,d_=3,f_=20,p_=256,m_=16,h_=3,g_=new G,__=new q,v_=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new yg(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=g_}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(__));let h=new wh(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(u_,Sn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?u_:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=bg(e,!1,!1),n=Math.log2(e)-d_;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=bg(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=xg(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${p_}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`),this._integrationMaterial=xg(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:m_}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/m_);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-h_)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(p_*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=xg(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${f_}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function y_(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new v_(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new v_(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new vg(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function b_(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&fn(`WebGLRenderer: `+e+` extension not supported.`),t}}}function x_(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?_o:go)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function S_(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function C_(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:H(`WebGLInfo: Unknown draw mode:`,r)}}}}function w_(e,t,n){let r=new WeakMap,i=new vr;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new xr(h,p,m,u);g.type=M,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new W(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function T_(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var E_={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function e1(e,t,n,r,i,a){let o=new br(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new as;u.setAttribute(`position`,new vo([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new vo([0,2,0,0,2,0],2));let d=new fp({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new fc(u,d),p=new hh(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new br(t,n,{type:N,depthBuffer:!1,stencilBuffer:!1}),c=new br(t,n,{type:N,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new pu(t,n),a===!0&&(l.format=I,l.type=ne)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},sr.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=E_[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var t1=new _r,n1=new pu(1,1),r1=new mu(1),i1=new xr,a1=new e,o1=new du,s1=[],c1=[],l1=new Float32Array(16),u1=new Float32Array(9),d1=new Float32Array(4);function f1(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=s1[i];if(a===void 0&&(a=new Float32Array(i),s1[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function p1(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function m1(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function h1(e,t){let n=c1[t];n===void 0&&(n=new Int32Array(t),c1[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function g1(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function _1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(p1(n,t))return;e.uniform2fv(this.addr,t),m1(n,t)}}function v1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(p1(n,t))return;e.uniform3fv(this.addr,t),m1(n,t)}}function y1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(p1(n,t))return;e.uniform4fv(this.addr,t),m1(n,t)}}function b1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(p1(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),m1(n,t)}else{if(p1(n,r))return;d1.set(r),e.uniformMatrix2fv(this.addr,!1,d1),m1(n,r)}}function x1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(p1(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),m1(n,t)}else{if(p1(n,r))return;u1.set(r),e.uniformMatrix3fv(this.addr,!1,u1),m1(n,r)}}function S1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(p1(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),m1(n,t)}else{if(p1(n,r))return;l1.set(r),e.uniformMatrix4fv(this.addr,!1,l1),m1(n,r)}}function C1(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function w1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(p1(n,t))return;e.uniform2iv(this.addr,t),m1(n,t)}}function T1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(p1(n,t))return;e.uniform3iv(this.addr,t),m1(n,t)}}function E1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(p1(n,t))return;e.uniform4iv(this.addr,t),m1(n,t)}}function e0(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function t0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(p1(n,t))return;e.uniform2uiv(this.addr,t),m1(n,t)}}function n0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(p1(n,t))return;e.uniform3uiv(this.addr,t),m1(n,t)}}function r0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(p1(n,t))return;e.uniform4uiv(this.addr,t),m1(n,t)}}function i0(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function a0(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?i0(n1):t1,n.setTexture2D(t||a,i)}function o0(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||a1,i)}function s0(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?i0(r1):o1,n.setTextureCube(t||a,i)}function c0(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||i1,i)}function l0(e,t){e.uniform1fv(this.addr,t)}function u0(e,t){let n=f1(t,this.size,2);e.uniform2fv(this.addr,n)}function d0(e,t){let n=f1(t,this.size,3);e.uniform3fv(this.addr,n)}function f0(e,t){let n=f1(t,this.size,4);e.uniform4fv(this.addr,n)}function p0(e,t){let n=f1(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function m0(e,t){let n=f1(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function h0(e,t){let n=f1(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function g0(e,t){e.uniform1iv(this.addr,t)}function _0(e,t){e.uniform2iv(this.addr,t)}function v0(e,t){e.uniform3iv(this.addr,t)}function y0(e,t){e.uniform4iv(this.addr,t)}function b0(e,t){e.uniform1uiv(this.addr,t)}function x0(e,t){e.uniform2uiv(this.addr,t)}function S0(e,t){e.uniform3uiv(this.addr,t)}function C0(e,t){e.uniform4uiv(this.addr,t)}function w0(e,t,n){let r=this.cache,i=t.length,a=h1(n,i),o;p1(r,a)||(e.uniform1iv(this.addr,a),m1(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?i0(n1):t1;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function T0(e,t,n){let r=this.cache,i=t.length,a=h1(n,i);p1(r,a)||(e.uniform1iv(this.addr,a),m1(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||a1,a[e])}function E0(e,t,n){let r=this.cache,i=t.length,a=h1(n,i),o;p1(r,a)||(e.uniform1iv(this.addr,a),m1(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?i0(r1):o1;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function ev(e,t,n){let r=this.cache,i=t.length,a=h1(n,i);p1(r,a)||(e.uniform1iv(this.addr,a),m1(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||i1,a[e])}var tv=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return g1;case 35664:return _1;case 35665:return v1;case 35666:return y1;case 35674:return b1;case 35675:return x1;case 35676:return S1;case 5124:case 35670:return C1;case 35667:case 35671:return w1;case 35668:case 35672:return T1;case 35669:case 35673:return E1;case 5125:return e0;case 36294:return t0;case 36295:return n0;case 36296:return r0;case 35678:case 36198:case 36298:case 36306:case 35682:return a0;case 35679:case 36299:case 36307:return o0;case 35680:case 36300:case 36308:case 36293:return s0;case 36289:case 36303:case 36311:case 36292:return c0}}(t.type)}},nv=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return l0;case 35664:return u0;case 35665:return d0;case 35666:return f0;case 35674:return p0;case 35675:return m0;case 35676:return h0;case 5124:case 35670:return g0;case 35667:case 35671:return _0;case 35668:case 35672:return v0;case 35669:case 35673:return y0;case 5125:return b0;case 36294:return x0;case 36295:return S0;case 36296:return C0;case 35678:case 36198:case 36298:case 36306:case 35682:return w0;case 35679:case 36299:case 36307:return T0;case 35680:case 36300:case 36308:case 36293:return E0;case 36289:case 36303:case 36311:case 36292:return ev}}(t.type)}},rv=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},iv=/(\w+)(\])?(\[|\.)?/g;function av(e,t){e.seq.push(t),e.map[t.id]=t}function ov(e,t,n){let r=e.name,i=r.length;for(iv.lastIndex=0;;){let a=iv.exec(r),o=iv.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){av(n,l===void 0?new tv(s,e,t):new nv(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new rv(s),av(n,e)),n=e}}}var sv=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);ov(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function cv(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var lv=37297,uv=0,dv=new rr;function fv(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var pv={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},mv=new G;function hv(e){return e!==``}function gv(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function _v(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var vv=/^[ \t]*#include +<([\w\d./]+)>/gm;function yv(e){return e.replace(vv,bv)}function bv(e,t){let n=_g[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return yv(n)}var xv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sv(e){return e.replace(xv,Cv)}function Cv(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function wv(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var Tv={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},Ev={302:`ENVMAP_MODE_REFRACTION`},ey={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function ty(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return Tv[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:Ev[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:ey[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(hv).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(hv).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(hv).join(`
`)).length>0&&(g+=`
`)):(h=[wv(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(hv).join(`
`),g=[wv(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:_g.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=pv[t];return n===void 0?(V(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,_g.colorspace_pars_fragment,function(e,t){let n=function(e){sr._getMatrix(dv,sr.workingColorSpace,e);let t=`mat3( ${dv.elements.map(e=>e.toFixed(4))} )`;switch(sr.getTransfer(e)){case tn:return[t,`LinearTransferOETF`];case nn:return[t,`sRGBTransferOETF`];default:return V(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(sr.getLuminanceCoefficients(mv),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${mv.x.toFixed(4)}, ${mv.y.toFixed(4)}, ${mv.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(hv).join(`
`)),o=yv(o),o=gv(o,n),o=_v(o,n),s=yv(s),s=gv(s,n),s=_v(s,n),o=Sv(o),s=Sv(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=cv(i,i.VERTEX_SHADER,v),x=cv(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=fv(i,b,`vertex`),n=fv(i,x,`fragment`);H(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):V(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new sv(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,lv)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=uv++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var ny=0,ry=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new iy(e),t.set(e,n)),n}},iy=class{constructor(e){this.id=ny++,this.code=e,this.usedTimes=0}};function ay(e,t,n,r,i,a){let o=new oi,s=new ry,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&V(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=t_[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,ee=m.isBatchedMesh===!0,te=!!i.map,ne=!!i.matcap,re=!!x,ie=re&&x.isPMREMTexture===!0,P=!!i.aoMap,ae=!!i.lightMap,oe=!!i.bumpMap&&i.wireframe===!1,F=!!i.normalMap,I=!!i.displacementMap,se=!!i.emissiveMap,ce=!!i.metalnessMap,le=!!i.roughnessMap,L=i.anisotropy>0,ue=i.clearcoat>0,de=i.diffuseRoughness>0,fe=i.dispersion>0,pe=i.retroreflectivity>0,me=i.iridescence>0,he=i.sheen>0,ge=i.transmission>0,_e=L&&!!i.anisotropyMap,ve=ue&&!!i.clearcoatMap,ye=ue&&!!i.clearcoatNormalMap,be=ue&&!!i.clearcoatRoughnessMap,xe=de&&!!i.diffuseRoughnessMap,Se=me&&!!i.iridescenceMap,Ce=me&&!!i.iridescenceThicknessMap,we=he&&!!i.sheenColorMap,Te=he&&!!i.sheenRoughnessMap,Ee=!!i.specularMap,et=!!i.specularColorMap,tt=!!i.specularIntensityMap,nt=ge&&!!i.transmissionMap,rt=ge&&!!i.thicknessMap,it=!!i.gradientMap,at=!!i.alphaMap,ot=i.alphaTest>0,st=!!i.alphaHash,R=!!i.extensions,ct=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ct=e.toneMapping);let lt=ie?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,ut={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:ee,batchingColor:ee&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:sr.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:te,matcap:ne,envMap:re,envMapMode:re&&x.mapping,envMapPMREM:ie,envMapMaxLod:ie?lt.length-1:null,envMapSize:ie?lt[0].width:null,aoMap:P,lightMap:ae,bumpMap:oe,normalMap:F,displacementMap:I,emissiveMap:se,normalMapObjectSpace:F&&i.normalMapType===1,normalMapTangentSpace:F&&i.normalMapType===0,packedNormalMap:F&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ce,roughnessMap:le,anisotropy:L,anisotropyMap:_e,clearcoat:ue,clearcoatMap:ve,clearcoatNormalMap:ye,clearcoatRoughnessMap:be,diffuseRoughness:de,diffuseRoughnessMap:xe,dispersion:fe,retroreflection:pe,iridescence:me,iridescenceMap:Se,iridescenceThicknessMap:Ce,sheen:he,sheenColorMap:we,sheenRoughnessMap:Te,specularMap:Ee,specularColorMap:et,specularIntensityMap:tt,transmission:ge,transmissionMap:nt,thicknessMap:rt,gradientMap:it,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:at,alphaTest:ot,alphaHash:st,combine:i.combine,mapUv:te&&p(i.map.channel),aoMapUv:P&&p(i.aoMap.channel),lightMapUv:ae&&p(i.lightMap.channel),bumpMapUv:oe&&p(i.bumpMap.channel),normalMapUv:F&&p(i.normalMap.channel),displacementMapUv:I&&p(i.displacementMap.channel),emissiveMapUv:se&&p(i.emissiveMap.channel),metalnessMapUv:ce&&p(i.metalnessMap.channel),roughnessMapUv:le&&p(i.roughnessMap.channel),anisotropyMapUv:_e&&p(i.anisotropyMap.channel),clearcoatMapUv:ve&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ye&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:xe&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Se&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:we&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Te&&p(i.sheenRoughnessMap.channel),specularMapUv:Ee&&p(i.specularMap.channel),specularColorMapUv:et&&p(i.specularColorMap.channel),specularIntensityMapUv:tt&&p(i.specularIntensityMap.channel),transmissionMapUv:nt&&p(i.transmissionMap.channel),thicknessMapUv:rt&&p(i.thicknessMap.channel),alphaMapUv:at&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(F||L),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(te||at),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&F===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ct,decodeVideoTexture:te&&i.map.isVideoTexture===!0&&sr.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:se&&i.emissiveMap.isVideoTexture===!0&&sr.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:R&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(R&&i.extensions.multiDraw===!0||ee)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ut.vertexUv1s=c.has(1),ut.vertexUv2s=c.has(2),ut.vertexUv3s=c.has(3),c.clear(),ut},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=t_[t];n=cp.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new ty(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function oy(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function sy(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function cy(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ly(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||sy),r.length>1&&r.sort(t||cy),i.length>1&&i.sort(t||cy)}}}function uy(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new ly,e.set(t,[i])):n>=r.length?(i=new ly,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function dy(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new G,color:new q};break;case`SpotLight`:n={position:new G,direction:new G,color:new q,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new G,color:new q,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new G,skyColor:new q,groundColor:new q};break;case`RectAreaLight`:n={color:new q,position:new G,halfWidth:new G,halfHeight:new G}}return e[t.id]=n,n}}}var fy=0;function py(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function my(e){let t=new dy,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new G,a=new K,o=new K;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(py);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=J.LTC_FLOAT_1,r.rectAreaLTC2=J.LTC_FLOAT_2):(r.rectAreaLTC1=J.LTC_HALF_1,r.rectAreaLTC2=J.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=fy++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function hy(e){let t=new my(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function gy(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new hy(e),t.set(n,[a])):r>=i.length?(a=new hy(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var _y=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vy=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,yy=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],by=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],xy=new K,Sy=new G,Cy=new G;function wy(e,t,n){let r=new ml,i=new W,a=new W,o=new vr,s=new hp,c=new gp,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new dp({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new W},radius:{value:4}},vertexShader:_y,fragmentShader:vy}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new as;m.setAttribute(`position`,new ho(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new fc(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(V(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){V(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){V(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new br(i.x,i.y,{format:le,type:N,minFilter:C,magFilter:C,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new pu(i.x,i.y,M),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=F,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=b,d.map.depthTexture.magFilter=b}else l.isPointLight?(d.map=new vg(i.x),d.map.depthTexture=new mu(i.x,j)):(d.map=new br(i.x,i.y),d.map.depthTexture=new pu(i.x,i.y,j)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=F,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=C,d.map.depthTexture.magFilter=C):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=b,d.map.depthTexture.magFilter=b);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Sy.setFromMatrixPosition(l.matrixWorld),e.position.copy(Sy),Cy.copy(e.position),Cy.add(yy[t]),e.up.copy(by[t]),e.lookAt(Cy),e.updateMatrixWorld(),n.makeTranslation(-Sy.x,-Sy.y,-Sy.z),xy.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(xy,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),x(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new br(i.x,i.y,{format:le,type:N}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,S)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function x(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)x(l[e],i,a,o,s,c)}function S(e){e.target.removeEventListener(`dispose`,S);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Ty(e,t){let n=new function(){let t=!1,n=new vr,r=null,i=new vr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?oe(e.DEPTH_TEST):F(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=pn[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?oe(e.STENCIL_TEST):F(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new q(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,ee={},te=e.getParameter(e.SCISSOR_BOX),ne=e.getParameter(e.VIEWPORT),re=new vr().fromArray(te),ie=new vr().fromArray(ne);function P(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ae={};ae[e.TEXTURE_2D]=P(e.TEXTURE_2D,e.TEXTURE_2D,1),ae[e.TEXTURE_CUBE_MAP]=P(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[e.TEXTURE_2D_ARRAY]=P(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ae[e.TEXTURE_3D]=P(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),oe(e.DEPTH_TEST),r.setFunc(3),le(!1),L(1),oe(e.CULL_FACE),ce(0);function oe(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function F(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let I={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};I[103]=e.MIN,I[104]=e.MAX;let se={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ce(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(F(e.BLEND),p=!1);else if(p===!1&&(oe(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:H(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:H(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:H(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:H(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(I[n],I[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(se[r],se[i],se[o],se[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function le(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function L(t){t===0?F(e.CULL_FACE):(oe(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function ue(t,n,i){t?(oe(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):F(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:oe,disable:F,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ce,setMaterial:function(t,a){t.side===2?F(e.CULL_FACE):oe(e.CULL_FACE);let o=t.side===1;a&&(o=!o),le(o),t.blending===1&&t.transparent===!1?ce(0):ce(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ue(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?oe(e.SAMPLE_ALPHA_TO_COVERAGE):F(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:le,setCullFace:L,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:ue,setScissorTest:function(t){t?oe(e.SCISSOR_TEST):F(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=ee[r];i===void 0&&(i={type:void 0,texture:void 0},ee[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||ae[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=ee[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},scissor:function(t){re.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),re.copy(t))},viewport:function(t){ie.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ie.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,ee={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new q(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,re.set(0,0,e.canvas.width,e.canvas.height),ie.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function Ey(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new W,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return g?new OffscreenCanvas(e,t):cn(`canvas`)}function D(e,t,n){let r=1,i=Se(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=E(n,a));let o=t?E(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),V(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&V(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function O(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function k(t){e.generateMipmap(t)}function A(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function j(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];V(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||V(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?tn:sr.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function M(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,V(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function N(e,t){return O(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ee(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function te(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function ne(e){ie(e.target)}function re(e){P(e.target)}function ie(e){e.removeEventListener(`dispose`,ne),te(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ae(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function P(t){t.removeEventListener(`dispose`,re),te(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&ie(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function ae(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}let oe=0;function F(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)V(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)V(`WebGLRenderer: Texture marked for update but image is incomplete`);else{pe(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function se(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=de(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=sr.getPrimaries(sr.workingColorSpace),r=o.colorSpace===``?null:sr.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=D(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=xe(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),v=j(o.internalFormat,g,_,o.normalized,o.colorSpace),y=o.isVideoTexture!==!0,b=u.__version===void 0||c===!0,x=l.dataReady,S=N(o,h),C;if(ue(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(v=M(o.format===I,o.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];o.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=o.mipmaps,y&&b){C.length>0&&S++;let t=Se(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}O(o)&&o.mipmapsAutoUpdate===!0&&k(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)}let ce={[_]:e.REPEAT,[v]:e.CLAMP_TO_EDGE,[y]:e.MIRRORED_REPEAT},le={[b]:e.NEAREST,[x]:e.NEAREST_MIPMAP_NEAREST,[S]:e.NEAREST_MIPMAP_LINEAR,[C]:e.LINEAR,[w]:e.LINEAR_MIPMAP_NEAREST,[T]:e.LINEAR_MIPMAP_LINEAR},L={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ue(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&fn(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=b,s=s!==1003&&s!==1006&&a.mipmaps.length>0?x:b),e.texParameteri(n,e.TEXTURE_WRAP_S,ce[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ce[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ce[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,le[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,le[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,L[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function de(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,ne),ee(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ae(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function fe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function pe(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=de(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=sr.getPrimaries(sr.workingColorSpace),r=o.colorSpace===``?null:sr.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=D(o.image,!1,i.maxTextureSize);r=xe(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=j(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);ue(c,o);let g,_=o.mipmaps,v=o.isVideoTexture!==!0,y=f.__version===void 0||l===!0,b=u.dataReady,x=N(o,r);if(o.isDepthTexture)h=M(o.format===I,o.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,x,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,x,h,r.width,r.height),b&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=fe(n.start,r.width,4),c=fe(t.start,r.width,4);n.start<=i+1&&a===c&&fe(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(v){if(b){if(o.layerUpdates.size>0){let r=mg(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?b&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,x,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?b&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,h,r.width,r.height,r.depth),b){if(o.layerUpdates.size>0){let t=mg(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,x,h,r.width,r.height,r.depth),b&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,x,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(y||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(v&&y){let t=Se(_[0]);n.texStorage2D(e.TEXTURE_2D,x,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(v){if(y){let t=Se(r);n.texStorage2D(e.TEXTURE_2D,x,h,t.width,t.height)}b&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);O(o)&&o.mipmapsAutoUpdate===!0&&k(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function me(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=j(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),be(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,ye(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function he(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=M(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;be(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ye(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ye(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=j(o.internalFormat,c,l,o.normalized,o.colorSpace);be(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ye(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ye(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ge(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?se(i.depthTexture,0):F(i.depthTexture,0);let u=c.__webglTexture,d=ye(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)be(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)be(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function _e(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ge(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ge(i.__webglFramebuffer[0],t,0):ge(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),he(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),he(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ve=[];function ye(e){return Math.min(i.maxSamples,e.samples)}function be(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function xe(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(sr.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&V(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):H(`WebGLTextures: Unsupported texture color space:`,n)),t}function Se(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=oe;return e>=i.maxTextures&&V(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),oe+=1,e},this.resetTextureUnits=function(){oe=0},this.getTextureUnits=function(){return oe},this.setTextureUnits=function(e){oe=e},this.setTexture2D=F,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?pe(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?pe(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=se,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&me(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&_e(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,re),ee(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&be(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=j(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=ye(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),he(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ue(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)me(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else me(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);O(i)?k(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ue(c,a),me(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),O(a)&&k(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ue(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)me(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else me(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);O(i)?k(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&_e(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(O(a)&&a.mipmapsAutoUpdate===!0){let t=A(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),k(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(be(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(ve.length=0,ve.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ve.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ve))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=me,this.useMultisampledRTT=be,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?P(t):ie(t))}m.clear(),d.clear()}}function e2(e,t){return{convert:function(n,r=``){let i,a=sr.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var t2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,n2=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,r2=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new hu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new dp({vertexShader:t2,fragmentShader:n2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new fc(new ep(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},i2=class extends mn{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new r2,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new W,C=null,w=null,T=new uh;T.viewport=new vr;let D=new uh;D.viewport=new vr;let O=[T,D],k=new Th,A=null,M=null;function N(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ee(){r.removeEventListener(`select`,N),r.removeEventListener(`selectstart`,N),r.removeEventListener(`selectend`,N),r.removeEventListener(`squeeze`,N),r.removeEventListener(`squeezestart`,N),r.removeEventListener(`squeezeend`,N),r.removeEventListener(`end`,ee),r.removeEventListener(`inputsourceschange`,te);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}A=null,M=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,P.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}function te(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function re(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new ea,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new ea,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new ea,b[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&V(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&V(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,N),r.addEventListener(`selectstart`,N),r.addEventListener(`selectend`,N),r.addEventListener(`squeeze`,N),r.addEventListener(`squeezestart`,N),r.addEventListener(`squeezeend`,N),r.addEventListener(`end`,ee),r.addEventListener(`inputsourceschange`,te),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?I:F,a=_.stencil?ne:j);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new br(d.textureWidth,d.textureHeight,{format:oe,type:E,depthTexture:new pu(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new br(f.framebufferWidth,f.framebufferHeight,{format:oe,type:E,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),P.setContext(r),P.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),k.near=D.near=T.near=t,k.far=D.far=T.far=n,(A!==k.near||M!==k.far)&&(r.updateRenderState({depthNear:k.near,depthFar:k.far}),A=k.near,M=k.far),k.layers.mask=e.layers.mask|6,T.layers.mask=k.layers.mask&-5,D.layers.mask=k.layers.mask&-3;let i=e.parent,a=k.cameras;re(k,i);for(let e=0;e<a.length;e++)re(a[e],i);k.projectionMatrix.copy(T.projectionMatrix),k.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=vn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,k,i)},this.getCamera=function(){return k},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(k)},this.getCameraTexture=function(e){return g[e]};let ie=null,P=new hg;P.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==k.cameras.length&&(k.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=O[n];o===void 0&&(o=new uh,o.layers.enable(n),o.viewport=new vr,O[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(k.matrix.copy(o.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),i===!0&&k.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new hu,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ie&&ie(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){ie=e},this.dispose=function(){}}},a2=new K,o2=new rr;o2.set(-1,0,0,0,1,0,0,0,1);function s2(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(a2.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(o2),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,sp(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function c2(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?V(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):V(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var l2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),u2=null,d2=class{constructor(e={}){let{canvas:t=function(){let e=cn(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=E}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([ue,L,ce]),g=new Set([E,j,k,ne,ee,te]),_=new Uint32Array(4),y=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},x=null,S=null,w=[],D=[],O=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,M=!1,re=null,ie=null,P=null,ae=null;this._outputColorSpace=Et;let oe=0,F=0,I=null,se=-1,de=null,fe=new vr,pe=new vr,me=null,he=new q(0),ge=0,_e=t.width,ve=t.height,ye=1,be=null,xe=null,Se=new vr(0,0,_e,ve),Ce=new vr(0,0,_e,ve),we=!1,Te=new ml,Ee=new gl,et=!1,tt=!1,nt=new K,rt=new G,it=new vr,at={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ot=!1;function st(){return I===null?ye:1}let R=n;function ct(e,n){return t.getContext(e,n)}let lt,ut,z,dt,B,ft,pt,mt,ht,gt,_t,vt,yt,bt,xt,St,Ct,wt,Tt,en,tn,nn,rn;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,ln,!1),t.addEventListener(`webglcontextrestored`,dn,!1),t.addEventListener(`webglcontextcreationerror`,fn,!1),R===null){let t=`webgl2`;if((R=ct(t,e))===null)throw ct(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}an()}catch(e){throw t.removeEventListener(`webglcontextlost`,ln,!1),t.removeEventListener(`webglcontextrestored`,dn,!1),t.removeEventListener(`webglcontextcreationerror`,fn,!1),H(`WebGLRenderer: `+e.message),e}function an(){lt=new b_(R),lt.init(),tn=new e2(R,lt),ut=new c_(R,lt,e,tn),z=new Ty(R,lt),ut.reversedDepthBuffer&&d&&z.buffers.depth.setReversed(!0),ie=R.createFramebuffer(),P=R.createFramebuffer(),ae=R.createFramebuffer(),dt=new C_(R),B=new oy,ft=new Ey(R,lt,z,B,ut,tn,dt),pt=new y_(A),mt=new gg(R),nn=new o_(R,mt),ht=new x_(R,mt,dt,nn),gt=new T_(R,ht,mt,nn,dt),wt=new w_(R,ut,ft),xt=new l_(B),_t=new ay(A,pt,lt,ut,nn,xt),vt=new s2(A,B),yt=new uy,bt=new gy(lt),Ct=new a_(A,pt,z,gt,p,s),St=new wy(A,gt,ut),rn=new c2(R,dt,ut,z),Tt=new s_(R,lt,dt),en=new S_(R,lt,dt),dt.programs=_t.programs,A.capabilities=ut,A.extensions=lt,A.properties=B,A.renderLists=yt,A.shadowMap=St,A.state=z,A.info=dt}m!==1009&&(O=new e1(m,t.width,t.height,o,r,i));let on=new i2(A,R);function ln(e){e.preventDefault(),un(`WebGLRenderer: Context Lost.`),M=!0}function dn(){un(`WebGLRenderer: Context Restored.`),M=!1;let e=dt.autoReset,t=St.enabled,n=St.autoUpdate,r=St.needsUpdate,i=St.type;an(),dt.autoReset=e,St.enabled=t,St.autoUpdate=n,St.needsUpdate=r,St.type=i}function fn(e){H(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function pn(e){let t=e.target;t.removeEventListener(`dispose`,pn),function(e){(function(e){let t=B.get(e).programs;t!==void 0&&(t.forEach(function(e){_t.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&_t.releaseShaderCache(e)})(e),B.remove(e)}(t)}function mn(e,t,n,r){re!==null&&e.isNodeMaterial&&re.setObject(r,e),et===!0&&xt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,wn(e,t,r),e.side=0,e.needsUpdate=!0,wn(e,t,r),e.side=2):wn(e,t,r)}this.xr=on,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let e=lt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=lt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ye},this.setPixelRatio=function(e){e!==void 0&&e!==ye&&(ye=e,this.setSize(_e,ve,!1))},this.getSize=function(e){return e.set(_e,ve)},this.setSize=function(e,n,r=!0){on.isPresenting?V(`WebGLRenderer: Can't change size while VR device is presenting.`):(_e=e,ve=n,t.width=Math.floor(e*ye),t.height=Math.floor(n*ye),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),O!==null&&O.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(_e*ye,ve*ye).floor()},this.setDrawingBufferSize=function(e,n,r){_e=e,ve=n,ye=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),O!==null&&O.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)H(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){V(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}O.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(fe)},this.getViewport=function(e){return e.copy(Se)},this.setViewport=function(e,t,n,r){e.isVector4?Se.set(e.x,e.y,e.z,e.w):Se.set(e,t,n,r),z.viewport(fe.copy(Se).multiplyScalar(st()).round())},this.getScissor=function(e){return e.copy(Ce)},this.setScissor=function(e,t,n,r){e.isVector4?Ce.set(e.x,e.y,e.z,e.w):Ce.set(e,t,n,r),z.scissor(pe.copy(Ce).multiplyScalar(st()).round())},this.getScissorTest=function(){return we},this.setScissorTest=function(e){z.setScissorTest(we=e)},this.setOpaqueSort=function(e){be=e},this.setTransparentSort=function(e){xe=e},this.getClearColor=function(e){return e.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor(...arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(I!==null){let t=I.texture.format;e=h.has(t)}if(e){let e=I.texture.type,t=g.has(e),n=Ct.getClearColor(),r=Ct.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,R.clearBufferuiv(R.COLOR,0,_)):(y[0]=i,y[1]=a,y[2]=o,y[3]=r,R.clearBufferiv(R.COLOR,0,y))}else r|=R.COLOR_BUFFER_BIT}t&&(r|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&R.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),re=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ln,!1),t.removeEventListener(`webglcontextrestored`,dn,!1),t.removeEventListener(`webglcontextcreationerror`,fn,!1),O!==null&&O.dispose(),Ct.dispose(),yt.dispose(),bt.dispose(),ft.dispose(),B.dispose(),pt.dispose(),gt.dispose(),ht.dispose(),nn.dispose(),rn.dispose(),_t.dispose(),on.dispose(),on.removeEventListener(`sessionstart`,gn),on.removeEventListener(`sessionend`,_n),vn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=at);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=at),ft.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=I===null?A.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:sr.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=pt.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(h=A.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,y=B.get(r),x=S.state.lights;if(et===!0&&(tt===!0||e!==de)){let t=e===de&&r.id===se;xt.setState(r,e,t)}let w=!1,T=!1;r.version===y.__version?y.needsLights&&y.lightsStateVersion!==x.state.version||i.isBatchedMesh&&y.batching===!1||!i.isBatchedMesh&&y.batching===!0||i.isBatchedMesh&&y.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&y.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&y.instancing===!1||!i.isInstancedMesh&&y.instancing===!0||i.isSkinnedMesh&&y.skinning===!1||!i.isSkinnedMesh&&y.skinning===!0||i.isInstancedMesh&&y.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&y.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&y.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&y.instancingMorph===!1&&i.morphTexture!==null?w=!0:y.envMap===l?r.fog===!0&&y.fog!==a||y.numClippingPlanes!==void 0&&(y.numClippingPlanes!==xt.numPlanes||y.numIntersection!==xt.numIntersection)?w=!0:y.vertexAlphas===u&&y.vertexTangents===d&&y.morphTargets===f&&y.morphNormals===p&&y.morphColors===m&&y.morphTargetsCount===_&&y.numLightProbeGrids===Cn(S.state.lightProbeGridArray)?(y.outputColorSpace!==s||y.toneMapping!==h)&&(T=!0):w=!0:w=!0:(w=!0,y.__version=r.version);let E=y.currentProgram;(w===!0||T===!0)&&(E=T===!0?function(e,t,n,r,i){let a=B.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=wn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,h):wn(r,t,i),re&&r.isNodeMaterial&&re.onUpdateProgram(r,E,y));let D=!1,O=!1,k=!1,j=E.getUniforms(),M=y.uniforms;if(z.useProgram(E.program)&&(k=O=D=!0),r.id!==se&&(se=r.id,O=!0),D||de!==e){z.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),j.setValue(R,`projectionMatrix`,e.projectionMatrix),j.setValue(R,`viewMatrix`,e.matrixWorldInverse);let t=j.map.cameraPosition;t!==void 0&&t.setValue(R,rt.setFromMatrixPosition(e.matrixWorld)),ut.logarithmicDepthBuffer&&j.setValue(R,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&j.setValue(R,`isOrthographic`,e.isOrthographicCamera===!0),de!==e&&(de=e,k=O=!0)}if(y.needsLights&&(x.state.sunShadowMap.length>0&&j.setValue(R,`sunShadowMap`,x.state.sunShadowMap,ft),x.state.directionalShadowMap.length>0&&j.setValue(R,`directionalShadowMap`,x.state.directionalShadowMap,ft),x.state.spotShadowMap.length>0&&j.setValue(R,`spotShadowMap`,x.state.spotShadowMap,ft),x.state.pointShadowMap.length>0&&j.setValue(R,`pointShadowMap`,x.state.pointShadowMap,ft)),i.isSkinnedMesh){j.setOptional(R,i,`bindMatrix`),j.setOptional(R,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),j.setValue(R,`boneTexture`,e.boneTexture,ft))}i.isBatchedMesh&&(j.setOptional(R,i,`batchingTexture`),j.setValue(R,`batchingTexture`,i._matricesTexture,ft),j.setOptional(R,i,`batchingIdTexture`),j.setValue(R,`batchingIdTexture`,i._indirectTexture,ft),j.setOptional(R,i,`batchingColorTexture`),i._colorsTexture!==null&&j.setValue(R,`batchingColorTexture`,i._colorsTexture,ft));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&wt.update(i,n,E),(O||y.receiveShadow!==i.receiveShadow)&&(y.receiveShadow=i.receiveShadow,j.setValue(R,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(M.envMapIntensity.value=t.environmentIntensity),M.dfgLUT!==void 0&&(M.dfgLUT.value=(u2===null&&(u2=new Tc(l2,16,16,le,N),u2.name=`DFG_LUT`,u2.minFilter=C,u2.magFilter=C,u2.wrapS=v,u2.wrapT=v,u2.generateMipmaps=!1,u2.needsUpdate=!0),u2)),O){if(j.setValue(R,`toneMappingExposure`,A.toneMappingExposure),y.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(M,k),a&&r.fog===!0&&vt.refreshFogUniforms(M,a),vt.refreshMaterialUniforms(M,r,ye,ve,S.state.transmissionRenderTarget[e.id]),y.needsLights&&y.numLightProbeGrids>0){let e=b,t=0;for(let n of S.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;M.probesSH.value=e.textures,M.probesMin.value=e.min,M.probesMax.value=e.max,M.probesResolution.value=e.resolution,M.probesIntensity.value=e.intensity}sv.upload(R,Tn(y),M,ft)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(sv.upload(R,Tn(y),M,ft),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&j.setValue(R,`center`,i.center),j.setValue(R,`modelViewMatrix`,i.modelViewMatrix),j.setValue(R,`normalMatrix`,i.normalMatrix),j.setValue(R,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];rn.update(n,E),rn.bind(n,E)}}return E}(e,t,n,r,i);z.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=ht.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;nn.setup(i,r,s,n,c);let h,g=Tt;if(c!==null&&(h=mt.get(c),(g=en).setIndex(h)),i.isMesh)r.wireframe===!0?(z.setLineWidth(r.wireframeLinewidth*st()),g.setMode(R.LINES)):g.setMode(R.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),z.setLineWidth(e*st()),i.isLineSegments?g.setMode(R.LINES):i.isLineLoop?g.setMode(R.LINE_LOOP):g.setMode(R.LINE_STRIP)}else i.isPoints?g.setMode(R.POINTS):i.isSprite&&g.setMode(R.TRIANGLES);if(i.isBatchedMesh){if(lt.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?mt.get(c).bytesPerElement:1,o=B.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(R,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),re!==null&&re.renderStart(e,t,n),S=bt.get(n),S.init(t),D.push(S),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(S.pushLight(e),e.castShadow&&S.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(S.pushLight(e),e.castShadow&&S.pushShadow(e))}),S.setupLights(),re!==null&&re.updateLights(S.state.lightsArray),tt=this.localClippingEnabled,(et=xt.init(this.clippingPlanes,tt))===!0&&xt.setGlobalState(this.clippingPlanes,t),re!==null&&St.render(S.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];mn(o,n,t,e),r.add(o)}else mn(i,n,t,e),r.add(i)}}),S=D.pop(),re!==null&&re.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=B.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}lt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let hn=null;function gn(){vn.stop()}function _n(){vn.start()}let vn=new hg;function yn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)S.pushLight(e),e.castShadow&&S.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Ee:Te;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&it.setFromMatrixPosition(e.matrixWorld).applyMatrix4(nt);let i=gt.update(e),a=e.material;a.visible&&x.push(e,i,a,n,it.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Ee:Te;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=gt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),it.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),it.copy(e.boundingSphere.center)),it.applyMatrix4(e.matrixWorld).applyMatrix4(nt)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&x.push(e,i,c,n,it.z,s,t)}}else a.visible&&x.push(e,i,a,n,it.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)yn(i[e],t,n,r)}function U(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;S.setupLightsView(n),et===!0&&xt.setGlobalState(A.clippingPlanes,n),r&&z.viewport(fe.copy(r)),i.length>0&&xn(i,t,n),a.length>0&&xn(a,t,n),o.length>0&&xn(o,t,n),z.buffers.depth.setTest(!0),z.buffers.depth.setMask(!0),z.buffers.color.setMask(!0),z.setPolygonOffset(!1)}function bn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[r.id]===void 0){let e=lt.has(`EXT_color_buffer_half_float`)||lt.has(`EXT_color_buffer_float`);S.state.transmissionRenderTarget[r.id]=new br(1,1,{generateMipmaps:!0,type:e?N:E,minFilter:T,samples:Math.max(4,ut.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:sr.workingColorSpace})}let a=S.state.transmissionRenderTarget[r.id],o=r.viewport||fe;a.setSize(o.z*A.transmissionResolutionScale,o.w*A.transmissionResolutionScale);let s=A.getRenderTarget(),c=A.getActiveCubeFace(),l=A.getActiveMipmapLevel();A.setRenderTarget(a),A.getClearColor(he),(ge=A.getClearAlpha())<1&&A.setClearColor(0xffffff,.5),A.clear(),ot&&Ct.render(n);let u=A.toneMapping;A.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),S.setupLightsView(r),et===!0&&xt.setGlobalState(A.clippingPlanes,r),xn(e,n,r),ft.updateMultisampleRenderTarget(a),ft.updateRenderTargetMipmap(a),lt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Sn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(ft.updateMultisampleRenderTarget(a),ft.updateRenderTargetMipmap(a))}A.setRenderTarget(s,c,l),A.setClearColor(he,ge),d!==void 0&&(r.viewport=d),A.toneMapping=u}function xn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Sn(o,t,n,s,l,c)}}function Sn(e,t,n,r,i,a){re!==null&&i.isNodeMaterial&&re.setObject(e,i),e.onBeforeRender(A,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(A,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,A.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,A.renderBufferDirect(n,t,r,i,e,a),i.side=2):A.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(A,t,n,r,i,a)}function Cn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function wn(e,t,n){t.isScene!==!0&&(t=at);let r=B.get(e),i=S.state.lights,a=S.state.shadowsArray,o=i.state.version,s=_t.getParameters(e,i.state,a,t,n,S.state.lightProbeGridArray),c=_t.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=pt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,pn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return En(e,s),d}else s.uniforms=_t.getUniforms(e),re!==null&&e.isNodeMaterial&&re.build(e,n,s),e.onBeforeCompile(s,A),d=_t.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=xt.uniform),En(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Cn(S.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Tn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=sv.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function En(e,t){let n=B.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function W(e){let t=B.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=ut.textureFormatReadable(e.format),t.__typeReadable=ut.textureTypeReadable(e.type)),t}vn.setAnimationLoop(function(e){hn&&hn(e)}),typeof self<`u`&&vn.setContext(self),this.setAnimationLoop=function(e){hn=e,on.setAnimationLoop(e),e===null?vn.stop():vn.start()},on.addEventListener(`sessionstart`,gn),on.addEventListener(`sessionend`,_n),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){H(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(M===!0)return;re!==null&&re.renderStart(e,t);let n=on.enabled===!0&&on.isPresenting===!0,r=O!==null&&(I===null||n)&&O.begin(A,I);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),on.enabled===!0&&on.isPresenting===!0&&(O===null||O.isCompositing()===!1)&&(on.cameraAutoUpdate===!0&&on.updateCamera(t),t=on.getCamera()),e.isScene===!0&&e.onBeforeRender(A,e,t,I),S=bt.get(e,D.length),S.init(t),S.state.textureUnits=ft.getTextureUnits(),D.push(S),nt.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Ee.setFromArrayCamera(t):Te.setFromProjectionMatrix(nt,sn,t.reversedDepth),tt=this.localClippingEnabled,et=xt.init(this.clippingPlanes,tt),x=yt.get(e,w.length),x.init(),w.push(x),this.info.render.frame++,on.enabled===!0&&on.isPresenting===!0){let e=A.xr.getDepthSensingMesh();e!==null&&yn(e,t,-1/0,A.sortObjects)}yn(e,t,0,A.sortObjects),x.finish(),re!==null&&re.updateLights(S.state.lightsArray),A.sortObjects===!0&&x.sort(be,xe),(ot=on.enabled===!1||on.isPresenting===!1||on.hasDepthSensing()===!1)&&Ct.addToRenderList(x,e),this.info.autoReset===!0&&this.info.reset(),et===!0&&xt.beginShadows();let i=S.state.shadowsArray;if(St.render(i,e,t),et===!0&&xt.endShadows(),(r&&O.hasRenderPass())===!1){let n=x.opaque,r=x.transmissive;if(S.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)bn(n,r,e,i[t]);ot&&Ct.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];U(x,e,n,n.viewport)}}else r.length>0&&bn(n,r,e,t),ot&&Ct.render(e),U(x,e,t)}I!==null&&F===0&&(ft.updateMultisampleRenderTarget(I),ft.updateRenderTargetMipmap(I)),r&&O.end(A),e.isScene===!0&&e.onAfterRender(A,e,t),nn.resetDefaultState(),se=-1,de=null,D.pop(),D.length>0?(S=D[D.length-1],ft.setTextureUnits(S.state.textureUnits),et===!0&&xt.setGlobalState(A.clippingPlanes,S.state.camera)):S=null,w.pop(),x=w.length>0?w[w.length-1]:null,re!==null&&re.renderEnd()},this.getActiveCubeFace=function(){return oe},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(e,t,n){let r=B.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),B.get(e.texture).__webglTexture=t,B.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=B.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){I=e,oe=t,F=n;let r=null,i=!1,a=!1;if(e){let o=B.get(e);if(o.__useDefaultFramebuffer!==void 0){z.bindFramebuffer(R.FRAMEBUFFER,o.__webglFramebuffer),fe.copy(e.viewport),pe.copy(e.scissor),me=e.scissorTest,z.viewport(fe),z.scissor(pe),z.setScissorTest(me),se=-1;return}if(o.__webglFramebuffer===void 0)ft.setupRenderTarget(e);else if(o.__hasExternalTextures)ft.rebindTextures(e,B.get(e.texture).__webglTexture,B.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&B.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);ft.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=B.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&ft.useMultisampledRTT(e)===!1?B.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,fe.copy(e.viewport),pe.copy(e.scissor),me=e.scissorTest}else fe.copy(Se).multiplyScalar(ye).round(),pe.copy(Ce).multiplyScalar(ye).round(),me=we;if(n!==0&&(r=ie),z.bindFramebuffer(R.FRAMEBUFFER,r)&&z.drawBuffers(e,r),z.viewport(fe),z.scissor(pe),z.setScissorTest(me),i){let r=B.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=B.get(e.textures[r]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=B.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,t.__webglTexture,n)}se=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=B.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=z.getBoundFramebuffer(R.READ_FRAMEBUFFER);z.bindFramebuffer(R.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let u=W(o);if(u.__formatReadable===!1){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&R.readPixels(t,n,r,i,tn.convert(c),tn.convert(l),a)}finally{z.bindFramebuffer(R.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=B.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=z.getBoundFramebuffer(R.READ_FRAMEBUFFER);z.bindFramebuffer(R.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let f=W(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,p),R.bufferData(R.PIXEL_PACK_BUFFER,a.byteLength,R.STREAM_READ),R.readPixels(t,n,r,i,tn.convert(u),tn.convert(d),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),z.bindFramebuffer(R.READ_FRAMEBUFFER,o);let m=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(R,m,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,p),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,a),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(p),R.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;ft.setTexture2D(e,0),z.activeTexture(R.TEXTURE0),R.copyTexSubImage2D(R.TEXTURE_2D,n,0,0,o,s,i,a),z.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=tn.convert(t.format),_=tn.convert(t.type),v;t.isData3DTexture?(ft.setTexture3D(t,0),v=R.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(ft.setTexture2DArray(t,0),v=R.TEXTURE_2D_ARRAY):(ft.setTexture2D(t,0),v=R.TEXTURE_2D),z.activeTexture(R.TEXTURE0),z.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,t.flipY),z.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),z.pixelStorei(R.UNPACK_ALIGNMENT,t.unpackAlignment);let y=z.getParameter(R.UNPACK_ROW_LENGTH),b=z.getParameter(R.UNPACK_IMAGE_HEIGHT),x=z.getParameter(R.UNPACK_SKIP_PIXELS),S=z.getParameter(R.UNPACK_SKIP_ROWS),C=z.getParameter(R.UNPACK_SKIP_IMAGES);z.pixelStorei(R.UNPACK_ROW_LENGTH,h.width),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,h.height),z.pixelStorei(R.UNPACK_SKIP_PIXELS,l),z.pixelStorei(R.UNPACK_SKIP_ROWS,u),z.pixelStorei(R.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=B.get(e),r=B.get(t),h=B.get(n.__renderTarget),g=B.get(r.__renderTarget);z.bindFramebuffer(R.READ_FRAMEBUFFER,h.__webglFramebuffer),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,B.get(e).__webglTexture,i,d+n),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,B.get(t).__webglTexture,a,m+n)),R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.DEPTH_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||B.has(e)){let n=B.get(e),r=B.get(t);z.bindFramebuffer(R.READ_FRAMEBUFFER,P),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,ae);for(let e=0;e<c;e++)w?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,n.__webglTexture,i),T?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,r.__webglTexture,a),i===0?T?R.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):R.copyTexSubImage2D(v,a,f,p,l,u,o,s):R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.COLOR_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?R.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h);z.pixelStorei(R.UNPACK_ROW_LENGTH,y),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,b),z.pixelStorei(R.UNPACK_SKIP_PIXELS,x),z.pixelStorei(R.UNPACK_SKIP_ROWS,S),z.pixelStorei(R.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&R.generateMipmap(v),z.unbindTexture()},this.initRenderTarget=function(e){B.get(e).__webglFramebuffer===void 0&&ft.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?ft.setTextureCube(e,0):e.isData3DTexture?ft.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?ft.setTexture2DArray(e,0):ft.setTexture2D(e,0),z.unbindTexture()},this.resetState=function(){oe=0,F=0,I=null,z.reset(),nn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return sn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=sr._getDrawingBufferColorSpace(e),t.unpackColorSpace=sr._getUnpackColorSpace()}},f2=class{state;history=[];past=[];hints=0;undos=0;won=!1;puzzle;level;settings;constructor(e,t,n){this.puzzle=e,this.level=t,this.settings=n,this.state=e.start(t.data)}move(e){if(this.won)return null;let t=this.state,n=this.puzzle.apply(this.level.data,t,e);return n===t?null:(this.past.push(t),this.history.push(e),this.state=n,this.won=this.puzzle.isWin(this.level.data,n),{prev:t,next:n})}undo(){return this.won||!this.past.length?!1:(this.state=this.past.pop(),this.history.pop(),this.undos++,!0)}restart(){this.state=this.puzzle.start(this.level.data),this.past=[],this.history=[],this.won=!1}hint(){let e=this.level.solution,t;return(t=JSON.stringify(this.history)===JSON.stringify(e.slice(0,this.history.length))?e[this.history.length]:this.puzzle.solve(this.level.data,this.state)?.[0])===void 0?null:(this.hints++,t)}get stuck(){return!this.won&&(this.puzzle.isStuck?.(this.level.data,this.state)??!1)}get progress(){return this.won?1:Math.max(0,Math.min(1,this.puzzle.progress(this.level.data,this.state)))}get stars(){let e=this.history.length,t=this.level.par,n=this.settings.easy?Math.ceil(t*.35)+1:0;return e<=t+n?3:e<=Math.ceil(t*1.5)+1+n?2:1}result(){return{level:this.level,moves:this.history.length,par:this.level.par,stars:this.stars,hints:this.hints,undos:this.undos,secret:!!this.level.secret&&!!this.puzzle.secret?.(this.level.data,this.history,this.state)}}},p2=new Set,m2={linear:e=>e,in:e=>e*e*e,out:e=>1-(1-e)**3,inOut:e=>e<.5?4*e**3:1-(-2*e+2)**3/2,back:e=>1+2.70158*(e-1)**3+1.70158*(e-1)**2,bounce:e=>{let t=7.5625,n=2.75;return e<1/n?t*e*e:e<2/n?t*(e-=1.5/n)*e+.75:e<2.5/n?t*(e-=2.25/n)*e+.9375:t*(e-=2.625/n)*e+.984375},elastic:e=>e===0||e===1?e:2**(-10*e)*Math.sin((e*10-.75)*(2*Math.PI/3))+1};function h2(e,t,n=m2.out,r=0){return new Promise(i=>p2.add({t:0,d:Math.max(e,1e-4),f:e=>t(n(e)),done:i,delay:r}))}var g2=e=>h2(e,()=>{},m2.linear);function _2(e){for(let t of[...p2]){if((t.delay-=e)>0)continue;t.t+=e;let n=Math.min(1,t.t/t.d);t.f(n),n===1&&(p2.delete(t),t.done())}}var v2=class{v=0;x;target;k;c;constructor(e=0,t=180,n=14){this.x=this.target=e,this.k=t,this.c=n}kick(e){this.v+=e}tick(e){let t=Math.min(e,1/30)/2;for(let e=0;e<2;e++)this.v+=(this.k*(this.target-this.x)-this.c*this.v)*t,this.x+=this.v*t;return this.x}},y2=new e(function(){let e=90210,t=()=>(e=e*1664525+0x3c6ef35f>>>0)/4294967296,n=e=>Float32Array.from({length:e**3},t),r=n(12),i=n(24),a=n(48),o=(e,t,n,r,i)=>{let a=t/48,o=n*a,s=r*a,c=i*a,l=o|0,u=s|0,d=c|0,f=e=>e*e*(3-2*e),p=f(o-l),m=f(s-u),h=f(c-d),g=(l+1)%t,_=(u+1)%t,v=(d+1)%t,y=(n,r,i)=>e[n+t*(r+t*i)],b=(e,t,n)=>e+(t-e)*n;return b(b(b(y(l,u,d),y(g,u,d),p),b(y(l,_,d),y(g,_,d),p),m),b(b(y(l,u,v),y(g,u,v),p),b(y(l,_,v),y(g,_,v),p),m),h)},s=Float32Array.from({length:648},t),c=new Uint8Array(48**3*4),l=0;for(let e=0;e<48;e++)for(let t=0;t<48;t++)for(let n=0;n<48;n++){let u=n/8,d=t/8,f=e/8,p=u|0,m=d|0,h=f|0,g=9,_=9;for(let e=-1;e<2;e++)for(let t=-1;t<2;t++)for(let n=-1;n<2;n++){let r=3*((p+n+6)%6+6*((m+t+6)%6+6*((h+e+6)%6))),i=Math.hypot(p+n+s[r]-u,m+t+s[r+1]-d,h+e+s[r+2]-f);i<g?(_=g,g=i):i<_&&(_=i)}c[l++]=o(r,12,n,t,e)*255,c[l++]=o(i,24,n,t,e)*255,c[l++]=a[n+48*(t+48*e)]*255,c[l++]=Math.min(1,(_-g)*1.6)*255}return c}(),48,48,48);y2.format=oe,y2.wrapS=y2.wrapT=y2.wrapR=_,y2.magFilter=C,y2.minFilter=T,y2.generateMipmaps=!0,y2.needsUpdate=!0;var b2={uMeltBase:{value:1},uMeltOrigin:{value:new G},uMeltRadius:{value:0},uMeltTime:{value:0},uNoise:{value:y2},uGlowMask:{value:0}},x2=`
  varying vec3 vMeltPos, vObj, vMeltN; uniform float uMeltBase, uMeltRadius, uMeltTime, uFrost, uGlowMask; uniform vec3 uMeltOrigin; uniform highp sampler3D uNoise; float meltGlow = 0.0;`,S2=`
  if ( uMeltBase < 0.999 ) {
    vec4 fn = texture( uNoise, vObj * 0.42 );
    vec3 bc = diffuseColor.rgb; float hi = max( bc.r, max( bc.g, bc.b ) ), chroma = ( hi - min( bc.r, min( bc.g, bc.b ) ) ) / max( hi, 0.02 );
    float keep = uFrost < 0.0 ? mix( 1.0, 0.3, smoothstep( 0.5, 0.86, chroma ) ) : uFrost;
    float front = uMeltRadius - distance( vMeltPos, uMeltOrigin ) - ( fn.r - 0.5 ) * 1.2;           // > 0 behind the wave
    float on = step( 0.001, uMeltRadius ), wave = on * smoothstep( 0.0, 0.45, front );
    // Thaw in patches: thin frost goes first, the middle of each crystal last.
    float k = max( wave, uMeltBase * smoothstep( 0.0, 0.42, uMeltBase * 1.42 - fn.r * 0.42 ) );
    float ice = ( 1.0 - k ) * keep, up = smoothstep( 0.15, 0.95, normalize( vMeltN ).y );
    float l = dot( outgoingLight, vec3( 0.3, 0.59, 0.11 ) );
    vec3 cold = ( vec3( l ) * 0.8 + 0.1 ) * vec3( 0.80, 0.95, 1.13 );
    outgoingLight = mix( outgoingLight, cold, 0.7 * ice );
    // Rime: feathered crystals settling on whatever faces the sky.
    if ( ice > 0.01 ) {
      vec4 fine = texture( uNoise, vObj * 1.7 + fn.rgb * 0.12 );
      float vein = 1.0 - smoothstep( 0.02, 0.24, fn.a ), feather = 1.0 - smoothstep( 0.0, 0.3, fine.a );
      float rime = up * ( 0.34 + 0.5 * smoothstep( 0.35, 0.75, fn.r * 0.6 + fine.g * 0.4 ) ) + vein * ( 0.1 + 0.16 * up ) + feather * ( 0.08 + 0.16 * up );
      outgoingLight = mix( outgoingLight, vec3( 0.83, 0.92, 1.0 ) * ( 0.42 + 0.62 * l ), clamp( rime * ice * ( 0.55 + 0.45 * keep ), 0.0, 0.82 ) );
      float s = texture( uNoise, vObj * 3.1 ).b; // one glint per bright grain, each on its own clock
      outgoingLight += vec3( 0.95, 1.0, 1.1 ) * smoothstep( 0.86, 0.97, s ) * up * ice * ( 0.35 + 0.65 * pow( 0.5 + 0.5 * sin( uMeltTime * 1.7 + s * 90.0 + vMeltPos.x * 3.0 + vMeltPos.z * 5.0 ), 6.0 ) );
    }
    if ( on > 0.0 ) {
      float line = smoothstep( -0.28, 0.06, front ) * ( 1.0 - smoothstep( 0.04, 0.5, front ) ), wake = smoothstep( 0.1, 0.8, front ) * exp( -max( front, 0.0 ) * 0.42 );
      float g = dot( outgoingLight, vec3( 0.3, 0.59, 0.11 ) ); outgoingLight = max( vec3( 0.0 ), mix( vec3( g ), outgoingLight, 1.0 + 0.5 * wake ) ) * ( 1.0 + 0.22 * wake ); // colour blooms, then settles
      float bead = smoothstep( 0.78, 0.9, texture( uNoise, vObj * 1.5 + 0.3 ).a ) * smoothstep( 0.1, 0.45, front ) * ( 1.0 - smoothstep( 0.7, 1.7, front ) ); // meltwater
      outgoingLight = mix( outgoingLight, vec3( 1.25, 0.52, 0.13 ) + vec3( 0.5, 0.45, 0.3 ) * line * line, line * 0.86 ) + vec3( 1.0, 0.9, 0.76 ) * bead * 0.42;
      meltGlow = line * 0.85;
    }
  }`,C2=new WeakSet;function w2(e){if(C2.has(e))return e;C2.add(e);let t=e.onBeforeCompile.bind(e),n=e.customProgramCacheKey.bind(e),r={get value(){return e.userData.frost??-1}};return e.onBeforeCompile=(e,n)=>{t(e,n),Object.assign(e.uniforms,b2,{uFrost:r}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vMeltPos, vObj, vMeltN;`).replace(`#include <project_vertex>`,`#include <project_vertex>
      { vec4 mw = vec4( transformed, 1.0 ); mat4 mm = modelMatrix;
      #ifdef USE_BATCHING
        mm = mm * batchingMatrix;
      #endif
      #ifdef USE_INSTANCING
        mm = mm * instanceMatrix;
      #endif
      vMeltPos = ( mm * mw ).xyz; vMeltN = mat3( mm ) * normal + vec3( 0.0, 1e-5, 0.0 );
      vObj = position * vec3( length( mm[0].xyz ), length( mm[1].xyz ), length( mm[2].xyz ) );
      #ifdef USE_INSTANCING
        vObj += float( gl_InstanceID ) * vec3( 0.371, 0.713, 0.137 );
      #endif
      }`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>${x2}`).replace(`#include <opaque_fragment>`,`${S2}
      #include <opaque_fragment>
      #ifdef OPAQUE
      { float e = meltGlow;
      #if defined( STANDARD )
        e = max( e, smoothstep( 0.3, 1.6, max( totalEmissiveRadiance.r, max( totalEmissiveRadiance.g, totalEmissiveRadiance.b ) ) ) );
      #endif
      gl_FragColor.a = 1.0 - e * uGlowMask; }
      #endif`)},e.customProgramCacheKey=()=>n()+`|melt3`,e}var T2={dot:0,spark:1,petal:2,droplet:3,ring:4,star:5,heart:6,note:7,shock:8,soft:9},E2=1024,e4=4,t4=[`#EF5B4C`,`#F6B63C`,`#4FB477`,`#3E8EDE`,`#F48FB1`,`#FBF1DF`,`#F2A65A`].map(e=>new q(e)),n4=new q(`#fff3d6`),r4=`
  attribute vec4 aPos, aVel, aCol, aMisc; uniform float uT; varying vec2 p; varying vec3 vC; varying float vA; flat varying int vK; varying float vS;
  mat3 rot( vec3 a, float t ) { a = normalize( a ); float s = sin( t ), c = cos( t ), o = 1.0 - c; return mat3( o*a.x*a.x+c, o*a.x*a.y+a.z*s, o*a.x*a.z-a.y*s, o*a.x*a.y-a.z*s, o*a.y*a.y+c, o*a.y*a.z+a.x*s, o*a.x*a.z+a.y*s, o*a.y*a.z-a.x*s, o*a.z*a.z+c ); }
  void main() {
    float age = uT - aPos.w, k = age / aVel.w, seed = aMisc.z; vK = int( aMisc.y + 0.5 ); p = position.xy; vC = aCol.rgb; vS = seed; vA = 0.0;
    if ( k < 0.0 || k >= 1.0 ) { gl_Position = vec4( 2.0, 2.0, 2.0, 1.0 ); return; }
    float drag = aMisc.w, e = ( 1.0 - exp( -drag * age ) ) / drag, g = aMisc.x;                       // closed form of v' = -drag v - g
    vec3 vel = aVel.xyz * exp( -drag * age ); vel.y -= g * e; vec3 w = aPos.xyz + aVel.xyz * e; w.y -= g * ( age - e ) / drag;
    float s = aCol.w * min( 1.0, k * 9.0 ) ; vA = 1.0 - smoothstep( 0.62, 1.0, k );
    if ( vK == 2 ) { w.xz += vec2( sin( age * 3.1 + seed * 40.0 ), cos( age * 2.6 + seed * 70.0 ) ) * 0.16 * min( 1.0, age * 1.5 ); }
    vec4 mv = viewMatrix * vec4( w, 1.0 ); vec2 q = p;
    if ( vK == 2 ) {                                                                               // paper: a real tumbling quad, shaded by its angle
      mat3 R = rot( vec3( seed - 0.5, 0.7, fract( seed * 7.3 ) - 0.5 ), seed * 40.0 + age * ( 3.0 + 5.0 * fract( seed * 13.7 ) ) ) * rot( vec3( 1.0, 0.3 * seed, 0.0 ), age * 5.0 + seed * 20.0 );
      vec3 c = vec3( p.x * 0.72, p.y, 0.32 * p.y * p.y ) * s; mv = viewMatrix * vec4( w + R * c, 1.0 ); vC *= 0.72 + 0.42 * abs( ( R * vec3( 0.0, 0.0, 1.0 ) ).y ); gl_Position = projectionMatrix * mv; return;
    }
    if ( vK == 8 ) { float x = 1.0 - pow( 1.0 - k, 3.0 ); vA = ( 1.0 - k ) * ( 1.0 - k ); vS = mix( 0.30, 0.05, x ); gl_Position = projectionMatrix * viewMatrix * vec4( w + vec3( p.x, 0.02, -p.y ) * aCol.w * x, 1.0 ); return; }
    if ( vK == 1 || vK == 3 ) { vec2 d = ( viewMatrix * vec4( vel, 0.0 ) ).xy; float sp = length( d ); d = sp > 1e-3 ? d / sp : vec2( 0.0, 1.0 ); float st = vK == 1 ? 1.0 + min( sp * 0.55, 3.5 ) : 1.0 + min( sp * 0.10, 0.7 ); q = p.x * vec2( d.y, -d.x ) * ( vK == 1 ? 0.55 : 1.0 / sqrt( st ) ) + p.y * d * ( vK == 1 ? st : -st ); if ( vK == 1 ) s *= 1.0 - k; }
    else if ( vK == 4 ) { s *= 0.4 + 1.5 * ( 1.0 - pow( 1.0 - k, 2.0 ) ); vA = 1.0 - k; vS = 0.16; }
    else if ( vK == 5 || vK == 6 || vK == 7 ) { float a = sin( age * 3.5 + seed * 30.0 ) * ( vK == 5 ? 1.2 : 0.3 ), b = 1.0 + 0.35 * exp( -age * 7.0 ) * sin( age * 26.0 ); q = mat2( cos( a ), sin( a ), -sin( a ), cos( a ) ) * p * b; }
    else if ( vK == 9 ) { s *= 1.0 - 0.7 * k; vA = ( 1.0 - k ) * 0.55; }
    else s *= sqrt( 1.0 - k );
    mv.xy += q * s; gl_Position = projectionMatrix * mv;
  }`,i4=`
  varying vec2 p; varying vec3 vC; varying float vA; flat varying int vK; varying float vS;
  float seg( vec2 a, vec2 b, vec2 q ) { vec2 d = b - a; return length( q - a - d * clamp( dot( q - a, d ) / dot( d, d ), 0.0, 1.0 ) ); }
  void main() {
    float d, add = 0.0, a = 1.0, r = length( p ); vec3 c = vC;
    if ( vK == 0 ) { d = r - 0.9; c *= 0.86 + 0.3 * smoothstep( 0.9, 0.0, length( p - vec2( -0.25, 0.35 ) ) ); }
    else if ( vK == 1 ) { d = r - 1.0; a = pow( max( 0.0, 1.0 - r ), 1.4 ); c = mix( c, vec3( 1.0, 0.97, 0.88 ), a * a ) * 1.6; add = 0.7; }
    else if ( vK == 2 ) { vec2 q = abs( p ); d = pow( q.x, 2.2 ) + pow( q.y, 2.2 ) - 0.82 + 0.16 * smoothstep( 0.5, 1.0, p.y ) * ( 1.0 - q.x ); c *= 0.94 + 0.08 * smoothstep( 0.0, 0.12, q.x ); }
    else if ( vK == 3 ) { vec2 q = p; float t = clamp( q.y * 0.5 + 0.5, 0.0, 1.0 ); d = length( vec2( q.x, q.y + 0.25 ) ) - 0.62; d = min( d, max( abs( q.x ) - 0.56 * ( 1.0 - t ) * 1.15, max( q.y - 0.95, -q.y - 0.2 ) ) ); float h = 1.0 - smoothstep( 0.05, 0.2, length( q - vec2( -0.2, -0.05 ) ) ); c = mix( c * ( 0.72 + 0.5 * smoothstep( 0.2, -0.8, q.y ) ), vec3( 1.0 ), h * 0.85 ); }
    else if ( vK == 4 || vK == 8 ) { d = abs( r - 0.88 + vS * 0.3 ) - vS * 0.36; add = 0.35; if ( vK == 8 ) { float o = 0.88 - vS * 0.3 - r; a = clamp( step( 0.0, o ) * exp( -o * 5.0 ) * 0.35 + 1.0 - smoothstep( 0.0, vS * 0.5, abs( o ) ), 0.0, 1.0 ); d = r - 0.99; } }
    else if ( vK == 5 ) { float an = atan( p.x, p.y ), m = 6.28318 / 5.0; an = mod( an + m * 0.5, m ) - m * 0.5; vec2 q = r * vec2( cos( an ), abs( sin( an ) ) ); d = dot( q - vec2( 0.9, 0.0 ), vec2( 0.438, 0.899 ) ) - 0.03; c *= 0.92 + 0.25 * smoothstep( 0.6, 0.0, r ); }
    else if ( vK == 6 ) { vec2 q = vec2( abs( p.x ), p.y * 0.95 + 0.62 ) / 1.18; d = q.x + q.y > 1.0 ? length( q - vec2( 0.25, 0.75 ) ) - 0.35355 : sqrt( min( dot( q - vec2( 0.0, 1.0 ), q - vec2( 0.0, 1.0 ) ), dot( q - 0.5 * max( q.x + q.y, 0.0 ), q - 0.5 * max( q.x + q.y, 0.0 ) ) ) ) * sign( q.x - q.y ); c = mix( c, vec3( 1.0 ), 0.55 * ( 1.0 - smoothstep( 0.08, 0.2, length( p - vec2( -0.42, 0.34 ) ) ) ) ); }
    else if ( vK == 7 ) { vec2 h = p - vec2( -0.28, -0.58 ); h = mat2( 0.92, -0.39, 0.39, 0.92 ) * h; d = ( length( h / vec2( 0.40, 0.29 ) ) - 1.0 ) * 0.3; d = min( d, seg( vec2( 0.04, -0.5 ), vec2( 0.04, 0.8 ), p ) - 0.07 ); d = min( d, seg( vec2( 0.04, 0.8 ), vec2( 0.55, 0.38 ), p ) - 0.09 * ( 1.0 - 0.5 * p.x ) ); }
    else { d = r - 1.0; a = pow( max( 0.0, 1.0 - r * r ), 2.0 ); add = 0.25; }
    float w = fwidth( d ); a *= vA * ( 1.0 - smoothstep( -w, w * 0.5, d ) ); if ( a < 0.004 ) discard;
    gl_FragColor = vec4( c, 1.0 );
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    gl_FragColor = vec4( gl_FragColor.rgb * a, a * ( 1.0 - add ) ); // premultiplied: glowing and solid sprites share one draw call
  }`,a4=new class{group=new Ti;reduced=!1;i=0;t=0;until=0;lo=E2;hi=-1;c=new q;last=new G;geo=new yh;mesh;pos=this.attr(`aPos`);vel=this.attr(`aVel`);col=this.attr(`aCol`);misc=this.attr(`aMisc`);all=[this.pos,this.vel,this.col,this.misc];constructor(){this.geo.setAttribute(`position`,new ho(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),this.geo.setIndex([0,1,2,0,2,3]),this.geo.instanceCount=E2,this.pos.array.fill(-1e3),this.mesh=new fc(this.geo,new dp({vertexShader:r4,fragmentShader:i4,uniforms:{uT:{value:0}},transparent:!0,depthWrite:!1,side:2,blending:5,blendEquation:100,blendSrc:201,blendDst:205,blendSrcAlpha:200,blendDstAlpha:201})),this.mesh.frustumCulled=!1,this.mesh.visible=!1,this.mesh.renderOrder=50,this.mesh.name=`fx`,this.group.add(this.mesh)}attr(e){let t=new nl(new Float32Array(E2*e4),e4);return t.setUsage(on),this.geo.setAttribute(e,t),t}put(e,t,n,r,i,a,o,s,c,l,u,d){let f=this.i;this.i=(f+1)%E2,f<this.lo&&(this.lo=f),f>this.hi&&(this.hi=f),this.until=Math.max(this.until,this.t+o),this.pos.setXYZW(f,e,t,n,this.t),this.vel.setXYZW(f,r,i,a,o),this.col.setXYZW(f,s.r,s.g,s.b,c),this.misc.setXYZW(f,l,u,Math.random(),d)}burst(e){let t=e.kind??`dot`,n=T2[t],r=Math.ceil((e.count??14)*(this.reduced?.35:1)),i=e.speed??3,a=e.life??.7,o=(e.size??.07)*(n>=4?1.5:n===2?1.3:1.1),s=e.gravity??(t===`petal`?3.2:t===`note`||t===`heart`?-.6:7),c=t===`petal`?2.4:t===`droplet`?.3:1.6;e.color===void 0?this.c.copy(n4):this.c.set(e.color);for(let l=0;l<r;l++){let r=Math.random()*6.283,l=Math.sqrt(Math.random()),u=i*(.6+.5*Math.random())*(1+c*.12);this.put(e.at.x,e.at.y,e.at.z,Math.cos(r)*l*u,(.4+Math.random()*.9)*u,Math.sin(r)*l*u,a*(.7+Math.random()*.6),t===`petal`&&e.color===void 0?t4[Math.random()*t4.length|0]:this.c,o*(.7+Math.random()*.7),s,n,c)}}ring(e,t=`#fff`,n=1){this.c.set(t),this.put(e.x,e.y,e.z,0,0,0,.45+n*.12,this.c,n*1.15,0,T2.shock,1);for(let t=0,r=this.reduced?0:10;t<r;t++){let i=t/r*6.283+Math.random()*.4,a=n*(2.4+Math.random());this.put(e.x,e.y+.05,e.z,Math.cos(i)*a,.5,Math.sin(i)*a,.4,this.c,.05,0,T2.spark,3)}}confetti(e){this.last.copy(e),this.burst({at:this.last,count:110,speed:7.5,life:2.6,size:.085,kind:`petal`})}trail(e,t=.1,n=.45){let r=new q(e),i=new G,a=t*.55,o=!1,s=-1;return e=>{if(this.reduced)return;(!o||this.t-s>.2||this.t<s)&&(i.copy(e),o=!0),s=this.t;let c=Math.min(12,Math.floor(i.distanceTo(e)/a));for(let a=1;a<=c;a++)i.lerp(e,1/(c-a+1)),this.put(i.x,i.y,i.z,0,0,0,n,r,t,0,T2.soft,1)}}update(e){if(this.mesh.material.uniforms.uT.value=this.t+=e,this.mesh.visible=this.t<this.until,this.hi>=0){let e=this.lo*e4,t=(this.hi-this.lo+1)*e4;for(let n of this.all)n.clearUpdateRanges(),n.addUpdateRange(e,t),n.needsUpdate=!0;this.lo=E2,this.hi=-1}}},o4=e=>440*2**((e-69)/12),s4=(e,t)=>e+Math.random()*(t-e);function c4(e){let t=t=>{let n=e.createGain();return n.gain.value=t,n},n=e.sampleRate,r=e.createDynamicsCompressor();r.threshold.value=-20,r.knee.value=12,r.ratio.value=3,r.attack.value=.008,r.release.value=.22;let i=e.createDynamicsCompressor();i.threshold.value=-5,i.knee.value=0,i.ratio.value=20,i.attack.value=.002,i.release.value=.12;let a=e.createWaveShaper(),o=new Float32Array(1025);for(let e=0;e<1025;e++){let t=e/512-1,n=Math.abs(t);o[e]=Math.sign(t)*(n<.6?n:.6+.35*Math.tanh((n-.6)/.35))}a.curve=o;let s=t(.8),c=e.createBiquadFilter();c.type=`highshelf`,c.frequency.value=5200,c.gain.value=-3,s.connect(c).connect(r).connect(i).connect(a).connect(e.destination);let l=e.createConvolver(),u=Math.floor(n*1.3),d=e.createBuffer(2,u,n);for(let e=0;e<2;e++){let t=d.getChannelData(e),r=0;for(let e=0;e<u;e++){let i=e/u,a=.55-.5*Math.sqrt(i);r+=a*(Math.random()*2-1-r),t[e]=r*(1-i)**2.6*Math.min(1,e/(n*.006))}}l.buffer=d;let f=t(.55);l.connect(f).connect(s);let p=()=>{let e=t(1),n=t(1);return e.connect(s),n.connect(l),{dry:e,wet:n}},m=t=>{let r=n*3,i=e.createBuffer(1,r,n),a=i.getChannelData(0),o=0,s=0,c=0;for(let e=0;e<r;e++){let n=Math.random()*2-1;t?(o=.997*o+n*.03,s=.963*s+n*.075,c=.57*c+n*.25,a[e]=(o+s+c)*.8):a[e]=n*.5}let l=Math.floor(n*.05);for(let e=0;e<l;e++){let t=e/l;a[r-l+e]=a[r-l+e]*(1-t)+a[e]*t}return i},h=(...t)=>e.createPeriodicWave(new Float32Array(t.length+1),new Float32Array([0,...t]));return{ctx:e,sfx:p(),music:p(),white:m(!1),pink:m(!0),key:{root:62,pent:[0,2,4,7,9]},felt:h(1,.42,.2,.11,.05,.025),pluck:h(1,.6,.45,.22,.16,.1,.06,.04),throat:h(1,.62,.45,.34,.26,.2,.15,.11,.08,.06,.045,.03)}}var l4={u:[380,860,2500],o:[520,980,2600],a:[860,1350,2800],e:[560,1950,2800],i:[360,2300,3100]},u4=class{rig;t;end;out;last=null;bus;pan;wet;lv;constructor(e,t,n,r=1,i=0,a=.2){this.rig=e,this.t=this.end=n,this.bus=t,this.pan=i,this.wet=a,this.lv=r,this.out=e.ctx.createGain(),this.out.gain.value=r}go(){let e=this.rig.ctx,t=this.out,n=[this.out];if(Math.abs(this.pan)>.02&&e.createStereoPanner){let r=e.createStereoPanner();r.pan.value=Math.max(-1,Math.min(1,this.pan)),t.connect(r),t=r,n.push(r)}if(t.connect(this.bus.dry),this.wet>0){let r=e.createGain();r.gain.value=this.wet,t.connect(r).connect(this.bus.wet),n.push(r)}return this.last&&(this.last.onended=()=>n.forEach(e=>e.disconnect())),this}steal(e){this.out.gain.cancelScheduledValues(e),this.out.gain.setValueAtTime(this.lv,e),this.out.gain.linearRampToValueAtTime(0,e+.03),this.end=e+.03}shape(e,t){let n=this.rig.ctx.createGain(),r=this.t+(t.t??0),i=t.a??.004,a=t.d??.3,o=r+i+(t.hold??0),s=o+a*1.15;return n.gain.setValueAtTime(0,r),n.gain.linearRampToValueAtTime(t.g??.3,r+i),n.gain.setTargetAtTime(0,o,a/6),n.connect(t.via??this.out),e.start(r),e.stop(s),s>this.end&&(this.end=s,this.last=e),[n,r,s]}lfo(e,t,n,r,i){let a=this.rig.ctx,o=a.createOscillator(),s=a.createGain();o.frequency.value=e,s.gain.value=t,o.connect(s).connect(n),o.start(r),o.stop(i)}tone(e,t,n={}){let r=this.rig.ctx.createOscillator();typeof e==`string`?r.type=e:r.setPeriodicWave(e);let[i,a,o]=this.shape(r,n);r.connect(i),r.frequency.setValueAtTime(t,a);for(let[e,t]of n.bend??[])r.frequency.exponentialRampToValueAtTime(t,a+e);return n.wobble&&this.lfo(...n.wobble,r.frequency,a,o),this}air(e){let t=this.rig.ctx,n=t.createBufferSource(),r=t.createBiquadFilter();n.buffer=e.white?this.rig.white:this.rig.pink,n.loop=!0,n.loopStart=0;let[i,a,o]=this.shape(n,e);r.type=e.type??`bandpass`,r.Q.value=e.q??1,r.frequency.setValueAtTime(e.f,a);for(let[t,n]of e.bend??[])r.frequency.exponentialRampToValueAtTime(n,a+t);if(n.connect(r),e.flutter){let n=t.createGain();n.gain.value=1-e.flutter[1],this.lfo(e.flutter[0],e.flutter[1],n.gain,a,o),r.connect(n).connect(i)}else r.connect(i);return this}soft=null;shared(e){return this.soft??=this.lowpass(e)}lowpass(e,t=.5){let n=this.rig.ctx.createBiquadFilter();return n.type=`lowpass`,n.frequency.value=e,n.Q.value=t,n.connect(this.out),n}sing(e,t,n,r={}){let i=this.rig.ctx,a=r.g??.5,o=this.t+(r.t??0),s=i.createGain(),c={t:r.t,a:r.a??.03,hold:r.hold,d:r.d??.2},l=r.vib??.012;s.connect(this.lowpass(4200));let u=i.createGain();return[1,.42,.13].forEach((e,t)=>{let r=i.createBiquadFilter(),a=i.createGain();r.type=`bandpass`,r.Q.value=[3.5,6,7][t],a.gain.value=e*1.8,n.forEach(([e,n],i)=>i?r.frequency.linearRampToValueAtTime(l4[n][t],o+e):r.frequency.setValueAtTime(l4[n][t],o)),u.connect(r).connect(a).connect(s)}),this.tone(this.rig.throat,e,{...c,g:a,bend:t,wobble:[6.2,e*l],via:u}),this.tone(`sine`,e,{...c,g:a*.35,bend:t,wobble:[6.2,e*l]}),this.air({...c,g:a*.1,f:1500,q:1.2})}mallet(e,t=0,n=.4,r=.55){return this.tone(`sine`,e,{t,g:n,d:r,a:.003}).tone(`sine`,e*3.93,{t,g:n*.16,d:r*.22,a:.002}).air({t,g:n*.5,d:.03,a:.001,f:Math.min(1400,e*2),q:.9})}kalimba(e,t=0,n=.35,r=1){return this.tone(`sine`,e*1.004,{t,g:n,d:r,a:.002,bend:[[.05,e]]}).tone(`triangle`,e*2,{t,g:n*.12,d:r*.45}).tone(`sine`,e*5.42,{t,g:n*.07,d:.09,a:.001}).air({t,g:n*.22,d:.02,a:.001,f:2100,q:2})}felt(e,t=0,n=.3,r=1.8){let i=this.shared(Math.min(2800,e*4+400));return this.tone(this.rig.felt,e,{t,g:n,d:r,a:.012,via:i}).tone(this.rig.felt,e*1.0022,{t,g:n*.5,d:r*.8,a:.016,via:i}).air({t,g:n*.35,d:.05,a:.003,f:320,q:.8})}pluck(e,t=0,n=.3,r=.9){let i=this.lowpass(3e3);return i.frequency.setValueAtTime(Math.min(4200,e*7),this.t+t),i.frequency.setTargetAtTime(e*1.8,this.t+t,.12),this.tone(this.rig.pluck,e*1.003,{t,g:n,d:r,a:.004,bend:[[.06,e]],via:i}).air({t,g:n*.25,d:.025,a:.001,f:1100})}bell(e,t=0,n=.22,r=1.8){return this.tone(`sine`,e,{t,g:n,d:r,a:.006}).tone(`sine`,e*2.756,{t,g:n*.2,d:r*.35,a:.004}).tone(`sine`,e*1.003,{t,g:n*.4,d:r*.9,a:.01})}flute(e,t=0,n=.2,r=.7){return this.tone(`sine`,e*.985,{t,g:n,a:.07,hold:r*.55,d:.35,bend:[[.09,e]],wobble:[4.8,e*.006]}).tone(`triangle`,e,{t,g:n*.22,a:.09,hold:r*.5,d:.3}).air({t,g:n*.55,a:.04,hold:r*.5,d:.3,f:e*1.5,q:2.5})}pad(e,t=0,n=.1,r=5){let i=this.shared(Math.min(1700,e*3+350));return this.tone(`triangle`,e*.9985,{t,g:n,a:r*.32,hold:r*.3,d:r*.6,via:i}).tone(this.rig.felt,e*1.002,{t,g:n*.6,a:r*.4,hold:r*.2,d:r*.6,via:i})}bass(e,t=0,n=.35,r=1.1){return this.tone(`sine`,e,{t,g:n,a:.018,d:r}).tone(`triangle`,e*2,{t,g:n*.18,a:.014,d:r*.5})}clack(e,t=0,n=.4){return this.tone(`sine`,e,{t,g:n*.6,a:.001,d:.07,bend:[[.05,e*.93]]}).tone(`sine`,e*2.41,{t,g:n*.22,a:.001,d:.035}).air({t,g:n*1.5,a:.001,d:.03,f:e*1.7,q:3})}blip(e,t=0,n=.25,r=.12){return this.tone(`sine`,e,{t,g:n,a:.008,d:r,bend:[[r*.7,e*s4(1.7,2.3)]]})}},d4={tap:{wet:.05,gain:1.25,make:(e,t,n)=>e.mallet(n(392*t),0,.42,.24).air({f:240,q:.7,g:.3,d:.05})},nope:{wet:.08,gain:.9,make:(e,t)=>{let n=e.lowpass(950);e.tone(`triangle`,196*t,{g:.42,d:.12,bend:[[.1,176*t]],via:n}).tone(`triangle`,156*t,{t:.12,g:.42,d:.18,bend:[[.16,136*t]],via:n}).air({f:260,g:.3,d:.05}).air({t:.12,f:210,g:.3,d:.06})}},squish:{wet:.12,gain:.9,make:(e,t)=>e.sing(210*t,[[.07,330*t],[.2,150*t]],[[0,`u`],[.08,`a`],[.2,`u`]],{a:.012,hold:.06,d:.16,g:.4,vib:0}).air({f:500*t,bend:[[.07,1500*t],[.2,420*t]],q:4,a:.01,d:.22,g:.7})},pop:{wet:.05,gain:1.5,make:(e,t)=>e.tone(`sine`,300*t,{a:.002,d:.085,g:.6,bend:[[.045,880*t]]}).air({f:1300*t,q:1.2,a:.001,d:.03,g:.6})},bubble:{wet:.25,gain:1.1,make:(e,t)=>e.blip(340*t,0,.42,.19).blip(520*t,.1,.24,.14).blip(430*t,.19,.12,.12)},pour:{wet:.18,gain:.8,make:(e,t)=>{e.air({f:420*t,bend:[[.75,1050*t]],q:1.6,a:.08,hold:.45,d:.35,g:.42,flutter:[11,.3]});for(let n=0;n<8;n++)e.blip((260+n*42)*t*s4(.9,1.12),.04+n*.092+s4(0,.03),s4(.14,.26),.12)}},slide:{wet:.08,gain:.95,make:(e,t)=>e.air({f:380*t,bend:[[.12,820*t],[.3,460*t]],q:1.1,a:.04,hold:.08,d:.2,g:.75}).tone(`sine`,130*t,{a:.03,hold:.06,d:.16,g:.14,bend:[[.24,105*t]]})},thud:{wet:.12,gain:1.5,make:(e,t)=>e.tone(`sine`,165*t,{a:.002,d:.24,g:.75,bend:[[.07,78*t],[.22,62*t]]}).air({type:`lowpass`,f:900*t,a:.001,d:.07,g:1.1}).tone(`triangle`,330*t,{a:.001,d:.09,g:.3,bend:[[.08,210*t]]})},sparkle:{wet:.5,gain:.6,make:(e,t,n)=>{for(let r=0;r<6;r++)e.bell(n(880*t*2**(r*.24+s4(-.05,.05))),r*.06+s4(0,.025),.2-r*.014,.6);e.air({f:4200,q:1.5,a:.12,d:.4,g:.05})}},chime:{wet:.45,gain:.7,make:(e,t,n)=>e.bell(n(587*t),0,.34,1.5).bell(n(880*t),.11,.24,1.6).kalimba(n(293.7*t),0,.16,.8)},click:{wet:.06,gain:1.7,make:(e,t)=>e.clack(980*t,0,.5)},magnet:{wet:.12,gain:.6,make:(e,t)=>{let n=e.lowpass(900);e.tone(`triangle`,92*t,{a:.05,hold:.12,d:.08,g:.5,bend:[[.2,215*t]],wobble:[26,9*t],via:n}).tone(`sine`,184*t,{a:.06,hold:.1,d:.08,g:.2,bend:[[.2,430*t]]}).clack(610*t,.21,.6).tone(`sine`,118*t,{t:.21,a:.002,d:.13,g:.4,bend:[[.1,82*t]]})}},stretch:{wet:.12,gain:.85,make:(e,t)=>e.sing(145*t,[[.3,372*t],[.38,340*t]],[[0,`o`],[.3,`e`]],{a:.03,hold:.24,d:.14,g:.36,vib:.05}).air({f:600*t,bend:[[.3,1700*t]],q:7,a:.05,hold:.18,d:.12,g:.5,flutter:[31,.5]})},merge:{wet:.3,gain:.7,make:(e,t,n)=>{let r=n(330*t);e.tone(e.rig.felt,r*.8,{a:.02,hold:.12,d:.5,g:.26,bend:[[.14,r]]}).tone(e.rig.felt,r*1.26,{a:.02,hold:.12,d:.5,g:.22,bend:[[.14,r]]}).tone(`sine`,r/2,{t:.12,a:.02,d:.45,g:.32}).blip(r*1.5,.12,.2,.1)}},roll:{wet:.1,gain:.95,make:(e,t)=>{let n=s4(15,19);e.air({f:330*t,bend:[[.55,240*t]],q:1.3,a:.07,hold:.28,d:.3,g:.95,flutter:[n,.55]}).air({f:1150*t,q:3,a:.06,hold:.24,d:.26,g:.75,flutter:[n,.6]}).tone(`sine`,96*t,{a:.07,hold:.25,d:.25,g:.16,wobble:[n,5]})}},whoosh:{wet:.25,gain:.85,make:(e,t)=>e.air({f:300*t,bend:[[.2,1750*t],[.52,380*t]],q:1.3,a:.16,hold:.04,d:.4,g:.85})},melt:{wet:.55,gain:.7,make:(e,t,n,r)=>{let i=r.key.root%12+48;[0,7,12,16,19].forEach((t,r)=>e.pad(n(o4(i+t)),r*.05,.13,2.3)),e.air({f:260,bend:[[1.3,1500],[2.6,420]],q:.8,a:.9,hold:.3,d:1.5,g:.3});for(let t=0;t<9;t++)e.kalimba(n(o4(i+12)*2**(t*.27)),.35+t*.125+s4(0,.02),.2-t*.009,1.1);e.bass(n(o4(i)),0,.3,2)}},coo:{wet:.2,gain:.6,make:(e,t)=>e.sing(400*t,[[.13,520*t],[.42,430*t]],[[0,`u`],[.14,`o`],[.4,`u`]],{a:.06,hold:.2,d:.26,g:.5})},giggle:{wet:.18,gain:.65,make:(e,t)=>{let n=4+Math.floor(Math.random()*2),r=0;for(let i=0;i<n;i++){let n=(560-i*22+s4(-25,25))*t;e.sing(n*.92,[[.03,n*1.16],[.1,n*.88]],[[0,`e`],[.05,`i`],[.1,`e`]],{t:r,a:.012,hold:.025,d:.075,g:.44-i*.04,vib:0}),r+=.1+s4(0,.022)}}},sad:{wet:.25,gain:.6,make:(e,t)=>e.sing(430*t,[[.12,445*t],[.62,262*t]],[[0,`a`],[.2,`o`],[.6,`u`]],{a:.07,hold:.38,d:.36,g:.42,vib:.02})},yay:{wet:.22,gain:.55,make:(e,t)=>e.sing(400*t,[[.1,470*t],[.24,720*t],[.5,650*t]],[[0,`i`],[.12,`e`],[.3,`a`]],{a:.03,hold:.36,d:.22,g:.44,vib:.022}).sing(505*t,[[.24,900*t],[.45,810*t]],[[0,`i`],[.25,`a`]],{t:.05,a:.04,hold:.28,d:.2,g:.16,vib:.02})},win:{wet:.4,gain:.65,make:(e,t,n,r)=>{let i=r.key.root%12+60;[0,4,7,12,16].forEach((t,r)=>{let a=n(o4(i+t));e.mallet(a,r*.11,.36,.7).kalimba(a,r*.11+.008,.16,1.1)}),[0,7,16,19,24].forEach((t,r)=>e.felt(n(o4(i-12+t)),.64+r*.022,.2,2)),e.bass(n(o4(i-24)),.64,.34,1.6).bell(n(o4(i+24)),.75,.12,1.6)}},star:{wet:.45,gain:.85,make:(e,t,n)=>{let r=n(523*t);e.kalimba(r,0,.36,1.1).bell(r*2,.03,.17,1.1).mallet(r/2,0,.18,.35)}},unlock:{wet:.35,gain:.7,make:(e,t,n,r)=>{let i=r.key.root%12+60;e.clack(700,0,.5).clack(930,.13,.55),[0,7,12,19].forEach((t,r)=>e.kalimba(n(o4(i+t)),.27+r*.09,.3,1.2)),[0,7,12].forEach(t=>e.pad(n(o4(i-12+t)),.25,.1,1.3))}},ui:{wet:.06,gain:1.2,make:(e,t,n)=>e.mallet(n(587*t),0,.34,.15).clack(1250*t,0,.12)},uiBack:{wet:.06,gain:.8,make:(e,t,n)=>e.mallet(n(440*t),0,.32,.12).mallet(n(294*t),.065,.34,.18)},note:{wet:.4,gain:.85,make:(e,t,n)=>{let r=n(293.7*t);e.kalimba(r,0,.36,1.5).flute(r,.01,.1,.55).tone(`sine`,r/2,{g:.1,d:.6,a:.02})}}};Object.keys(d4);function f4(e,t,n,r={}){let i=d4[t],a=Math.max(.25,Math.min(4,r.pitch||1)),o=new u4(e,e.sfx,n,i.gain*Math.max(0,Math.min(1.5,r.gain??1))*s4(.9,1.05),r.pan??s4(-.12,.12),i.wet);return i.make(o,a*(t===`note`||t===`star`?1:2**s4(-.06,.06)),t=>function(e,t){let n=69+12*Math.log2(t/440),r=0,i=99;for(let t=Math.floor(n)-4;t<=n+4;t++)e.pent.includes(((t-e.root)%12+12)%12)&&Math.abs(t-n)<i&&(i=Math.abs(t-n),r=t);return o4(r)}(e.key,t),e),o.go()}function p4(e){let t=e>>>0,n=(()=>{t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296});return n.int=(e,t)=>e+Math.floor(n()*(t-e+1)),n.pick=e=>e[Math.floor(n()*e.length)],n.shuffle=e=>{for(let t=e.length-1;t>0;t--){let r=Math.floor(n()*(t+1));[e[t],e[r]]=[e[r],e[t]]}return e},n}var m4=e=>{let t=0x811c9dc5;for(let n of e)t=Math.imul(t^n.charCodeAt(0),16777619);return t>>>0},h4=[0,2,4,5,7,9,11],g4=[0,2,4,6,7,9,11],_4=[0,2,4,5,7,9,10],v4=[0,2,3,5,7,9,10],y4=e=>{let t=s4(1700,2500),n=2+Math.floor(Math.random()*3);for(let r=0;r<n;r++)e.tone(`sine`,t*s4(.95,1.1),{t:r*s4(.11,.17),a:.015,d:.08,g:.045,bend:[[.07,t*s4(1.12,1.35)]]})},b4={menu:{bpm:70,root:62,mode:h4,meter:4,progs:[[0,5,3,4],[3,4,2,5],[0,2,3,3]],bars:2,lead:`kalimba`,comp:`felt`,figure:[0,-1,2,-1,1,3,-1,2],bed:{type:`lowpass`,f:420,q:.3,g:.05,sway:[.09,.5]},often:.03,event:y4},liquid:{bpm:82,root:55,mode:h4,meter:4,swing:.16,progs:[[0,5,1,4],[3,2,1,4],[0,3,0,4]],bars:1,lead:`mallet`,comp:`felt`,figure:[0,-1,2,1,-1,3,2,-1],bed:{type:`bandpass`,f:520,q:.7,g:.05,sway:[.35,.4]},often:.3,event:e=>Math.random()<.85?e.blip(s4(240,520),0,.06,.1).blip(s4(300,620),s4(.08,.2),.045,.08):e.bell(s4(1500,1900),0,.02,.35)},gravity:{bpm:92,root:60,mode:h4,meter:4,progs:[[0,4,5,3],[0,2,3,4],[1,4,0,5]],bars:1,lead:`bell`,comp:`mallet`,figure:[0,2,-1,3,1,-1,2,-1],bed:{type:`lowpass`,f:300,q:.3,g:.045,sway:[.07,.4]},often:.12,event:e=>e.clack(s4(320,640),0,.09).clack(s4(320,640),s4(.09,.2),.05)},particle:{bpm:74,root:57,mode:_4,meter:4,progs:[[0,6,3,0],[0,4,3,6],[3,0,6,0]],bars:2,lead:`flute`,comp:`pluck`,figure:[0,1,2,3,2,1,-1,1],bed:{type:`bandpass`,f:900,q:.5,g:.05,sway:[.12,.7]},often:.13,event:y4},marble:{bpm:78,root:52,mode:v4,meter:4,swing:.1,progs:[[0,3,0,6],[0,2,3,4],[5,6,0,0]],bars:2,lead:`pluck`,comp:`mallet`,figure:[0,-1,1,2,-1,1,3,-1],bed:{type:`bandpass`,f:280,q:1.6,g:.09,sway:[.08,.7]},often:.08,event:e=>{for(let t=0;t<4;t++)e.clack(s4(700,1300),t*s4(.07,.16),.055/(t+1))}},bubble:{bpm:84,root:53,mode:g4,meter:3,progs:[[0,1,0,5],[3,4,0,1],[5,4,1,0]],bars:2,lead:`kalimba`,comp:`felt`,figure:[0,-1,2,-1,3,1],bed:{type:`lowpass`,f:620,q:.4,g:.085,sway:[.17,.8]},often:.22,event:e=>e.blip(s4(300,700),0,.07,.16).blip(s4(400,800),s4(.1,.24),.05,.12)},light:{bpm:66,root:58,mode:g4,meter:4,progs:[[0,1,5,4],[0,4,1,0],[2,5,1,4]],bars:2,lead:`bell`,comp:`kalimba`,figure:[0,-1,1,2,-1,3,-1,2],bed:{type:`bandpass`,f:1500,q:.5,g:.03,sway:[.14,.8]},often:.1,event:(e,t)=>Math.random()<.5?y4(e):e.bell(o4(t.root+24+t.pent[Math.floor(Math.random()*5)]),0,.035,1.4)},magnet:{bpm:86,root:50,mode:v4,meter:4,swing:.2,progs:[[0,3,0,4],[5,6,3,0],[0,6,5,4]],bars:1,lead:`felt`,comp:`pluck`,figure:[0,-1,2,-1,3,2,-1,1],bed:{type:`highpass`,f:1500,q:.3,g:.022,sway:[.06,.4],white:!0},often:.4,event:e=>Math.random()<.4?e.clack(s4(1500,1560),0,.022):e.air({f:s4(1200,2600),q:5,a:.001,d:.03,g:.07}).air({t:s4(.05,.2),f:s4(1200,2600),q:5,a:.001,d:.03,g:.05})},slime:{bpm:90,root:53,mode:_4,meter:4,progs:[[0,0,3,6],[0,4,6,3],[1,3,0,0]],bars:1,lead:`mallet`,comp:`pluck`,figure:[0,2,-1,0,3,-1,2,-1],bed:{type:`bandpass`,f:300,q:.8,g:.09,sway:[.75,.5]},often:.35,event:e=>Math.random()<.7?e.air({f:420,bend:[[.16,230]],q:1.5,a:.03,d:.18,g:.09}):e.tone(`sine`,170,{a:.02,d:.16,g:.07,bend:[[.12,260]]})},sound:{bpm:72,root:62,mode:h4,meter:4,progs:[[0,4,1,5],[3,0,1,4],[0,5,3,0]],bars:2,lead:`flute`,comp:`kalimba`,figure:[0,1,-1,2,-1,3,1,-1],bed:{type:`bandpass`,f:700,q:.6,g:.035,sway:[.1,.6]},often:.1,event:e=>e.air({f:3600,q:14,a:.1,hold:.25,d:.2,g:.06,flutter:[23,.5]})},cosmic:{bpm:58,root:52,mode:g4,meter:4,progs:[[0,1,0,4],[5,1,2,0],[0,6,5,1]],bars:2,lead:`bell`,comp:`felt`,figure:[0,-1,-1,2,-1,-1,3,-1],bed:{type:`bandpass`,f:460,q:2.5,g:.07,sway:[.05,.6]},often:.06,event:(e,t)=>{let n=o4(t.root+24+t.pent[Math.floor(Math.random()*5)]);e.tone(`sine`,n,{a:.5,d:1.2,g:.03,bend:[[1.5,n*.995]]})}}},x4=e=>({root:b4[e].root,pent:b4[e].mode[2]===3?[0,3,5,7,10]:[0,2,4,7,9]});Object.keys(b4);var S4=22,C4=class{place;r;d;key;bus;next;n=0;k;target;rng;prog;motif=[];note=0;live=[];bed=[];constructor(e,t,n,r,i=Math.random()*1e9){this.r=e,this.place=t,this.d=b4[t],this.key=x4(t),this.k=this.target=r,this.next=n+.15,this.rng=p4(m4(t)^i),this.prog=this.d.progs[0];let a=e.ctx,o=e=>{let t=a.createGain();return t.gain.setValueAtTime(0,n),t.gain.linearRampToValueAtTime(1,n+2.5),t.connect(e),t};this.bus={dry:o(e.music.dry),wet:o(e.music.wet)};let s=this.d.bed,c=a.createBufferSource(),l=a.createBiquadFilter(),u=a.createGain(),d=a.createOscillator(),f=a.createGain(),p=a.createGain();c.buffer=s.white?e.white:e.pink,c.loop=!0,l.type=s.type,l.frequency.value=s.f,l.Q.value=s.q,u.gain.value=s.g*2,d.frequency.value=s.sway[0],f.gain.value=s.g*2*s.sway[1],p.gain.value=.4,d.connect(f).connect(u.gain),c.connect(l).connect(u).connect(this.bus.dry),u.connect(p).connect(this.bus.wet),c.start(n),d.start(n),this.bed=[c,d],this.compose()}intensity(e){this.target=Math.max(0,Math.min(1,e))}write(e,t=this.r.ctx.currentTime){for(this.next<t&&(this.next=t+.05);this.next<e;)this.beat(this.n++,this.next),this.next+=60/this.d.bpm}stop(e,t=1.8){for(let n of[this.bus.dry,this.bus.wet])n.gain.cancelScheduledValues(e),n.gain.setTargetAtTime(0,e,t/5);for(let n of this.bed)n.stop(e+t*1.5);this.bed[0].onended=()=>{this.bus.dry.disconnect(),this.bus.wet.disconnect()}}compose(){let e=this.d.meter*2,t=[];for(let n=0;n<e;n++){let e=n%this.d.meter===0;this.rng()<(e?.75:.42)&&t.push({at:n,step:this.rng.pick([-2,-1,-1,0,1,1,2])}),this.rng()<.16&&t.push({at:n+.5,step:this.rng.pick([-1,1])})}this.motif=t}voice(e,t,n,r,i){if(this.live=this.live.filter(t=>t>e),t<.02||this.live.length>=S4)return;let a=new u4(this.r,this.bus,e,t,n,r);i(a),a.go(),this.live.push(a.end)}chord(e,t){return[0,2,4,6].map(n=>{let r=this.d.root+this.d.mode[(e+n)%7];for(;r<t-6;)r+=12;for(;r>=t+6;)r-=12;return r}).sort((e,t)=>e-t)}beat(e,t){let{d:n,rng:r}=this,i=60/n.bpm,a=Math.floor(e/n.meter),o=e%n.meter,s=Math.floor(a/n.bars);Math.floor(s/4),this.k+=(this.target-this.k)*.22;let c=e=>{let t=Math.max(0,Math.min(1,(this.k-e)/.22));return t*t*(3-2*t)};e&&o===0&&a%(n.bars*4)==0&&(this.prog=r.pick(n.progs),r()<.6&&this.compose());let l=this.prog[s%4],u=this.chord(l,63),d=n.bars*n.meter*i,f=()=>s4(0,.014);o===0&&a%n.bars===0&&this.voice(t,.75,0,.5,e=>u.forEach((t,n)=>n<3+ +(this.k>.5)&&e.pad(o4(t),n*.04,.06,d*.95)));let p=c(.08);(o===0||o===2&&a%2==1&&n.meter===4&&r()<.6)&&this.voice(t+f(),p*.8,0,.12,e=>{let t=n.root+n.mode[l];for(;t>48;)t-=12;for(;t<36;)t+=12;e.bass(o4(t+(o===2?7*(n.mode[(l+4)%7]-n.mode[l]===7||n.mode[(l+4)%7]-n.mode[l]===-5):0)),0,.2,i*1.8)});let m=.3+.7*c(.22),h=this.k>.3;for(let a of[0,1]){let o=n.figure[(e*2+a)%n.figure.length];o<0||r()>(h?.86:.3)||this.voice(t+a*i*(.5+(n.swing??0)/2)+f(),m*s4(.75,1),-.28+o*.12,.3,e=>e[n.comp](o4(u[o]),0,.23))}let g=Math.floor(a/2)%4,_=c(.5);if(g!==3&&_>0){let a=e%(n.meter*2);a===0&&(this.note=r.int(4,6));for(let e of this.motif)if(Math.floor(e.at)===a){this.note=Math.max(1,Math.min(9,this.note+(g===2&&r()<.4?-e.step:e.step)));let a=this.pent(this.note);e.at%n.meter===0&&(a=this.toChord(a,u)),this.voice(t+e.at%1*i+f(),_*s4(.75,1),.2,.45,e=>e[n.lead](o4(a),0,n.lead===`flute`?.17:.27))}}Math.random()<n.often&&this.voice(t+s4(0,i),.8,s4(-.7,.7),.4,e=>n.event(e,this.key))}pent(e){let t=this.key.pent;return 36+this.key.root%12+12*(this.key.root%12<6)+t[e%5]+12*(Math.floor(e/5)+1)}toChord(e,t){let n=e,r=99;for(let i of t)for(let t=-24;t<=24;t+=12)Math.abs(i+t-e)<r&&(r=Math.abs(i+t-e),n=i+t);return n}},w4=16,T4=1.1,E4=200,e3=null,t3=null,n3=null,r3=null,i3=0,a3={sfx:.8,music:.5},o3=!1,s3=!1,c3=!1,l3,u3=[],d3=new Map,f3=()=>typeof document<`u`&&document.hidden,p3=()=>e3?.state===`running`;function m3(){e3&&!p3()&&!o3&&!f3()&&e3.resume().catch(()=>{})}function h3(){e3&&e3.state!==`closed`&&e3.suspend().catch(()=>{})}function g3(){if(!(c3||typeof document>`u`)){c3=!0;for(let e of[`pointerup`,`touchend`,`click`,`keydown`])addEventListener(e,()=>y3.unlock(),{capture:!0,passive:!0});document.addEventListener(`visibilitychange`,()=>f3()?h3():m3()),addEventListener(`pagehide`,h3),addEventListener(`pageshow`,m3)}}function _3(e=.05){if(!t3||!e3)return;let t=(t,n)=>{for(let r of[t.dry.gain,t.wet.gain])e?r.setTargetAtTime(n*n,e3.currentTime,e):r.value=n*n};t(t3.sfx,a3.sfx*1.15),t(t3.music,a3.music)}function v3(){if(!e3||!t3)return;let e=e3.currentTime,t=a3.music>0?r3:null;if(n3&&n3.place!==t&&(n3.stop(e),n3=null),!t)clearInterval(l3),l3=void 0;else{if(!n3){if(!p3())return;n3=new C4(t3,t,e,i3)}l3??=setInterval(v3,E4),p3()&&n3.write(e+T4,e)}}var y3={unlock(){g3(),function(){if(e3||s3)return!!e3;let e=globalThis.AudioContext??globalThis.webkitAudioContext;if(!e)return s3=!0,!1;try{try{let e=navigator.audioSession;e&&(e.type=`ambient`)}catch{}return e3=new e({latencyHint:`interactive`}),t3=c4(e3),_3(0),e3.addEventListener(`statechange`,()=>{p3()?v3():e3.state===`interrupted`&&!f3()&&!o3&&m3()}),!0}catch{return e3=t3=null,s3=!0,!1}}()&&(m3(),n3||v3())},sfx(e,t={}){if(!t3||!e3||!p3()||a3.sfx<=0)return;let n=e3.currentTime;if(!(n-(d3.get(e)??-1)<.03)){d3.set(e,n),(u3=u3.filter(e=>e.end>n)).length>=w4&&u3.shift().steal(n);try{u3.push(f4(t3,e,n+.004,t))}catch{}}},music(e){g3(),e!==r3&&(r3=e,i3=e===`menu`?.7:.1),t3&&e&&(t3.key=x4(e)),v3()},intensity(e){Number.isFinite(e)&&(i3=Math.max(.1,Math.min(1,e)),n3?.intensity(i3))},volumes(e,t){let n=e=>Number.isFinite(e)?Math.max(0,Math.min(1,e)):0;a3={sfx:n(e),music:n(t)},_3(),v3()},pause(e){o3=e,e?h3():m3()},state:()=>({context:e3?.state??(s3?`unavailable`:`not started`),voices:u3.filter(e=>e.end>(e3?.currentTime??0)).length,song:n3?.place??null})};function b3(e){return new Promise((t,n)=>{e.oncomplete=e.onsuccess=()=>t(e.result),e.onabort=e.onerror=()=>n(e.error)})}var x3;function S3(){return x3||=function(e,t){let n,r=()=>{if(n)return n;let r=indexedDB.open(e);return r.onupgradeneeded=()=>r.result.createObjectStore(t),n=b3(r),n.then(e=>{e.onclose=()=>n=void 0},()=>{n=void 0}),n};return(e,n)=>r().then(r=>n(r.transaction(t,e).objectStore(t)))}(`keyval-store`,`keyval`)}function C3(e,t=S3()){return t(`readonly`,t=>b3(t.get(e)))}function w3(e,t,n=S3()){return n(`readwrite`,n=>(n.put(t,e),b3(n.transaction)))}function T3(e,t,n=S3()){return n(`readwrite`,n=>new Promise((r,i)=>{let a=n.get(e);a.onsuccess=function(){try{n.put(t(a.result),e),r(b3(n.transaction))}catch(e){i(e)}},a.onerror=()=>i(a.error)}))}function E3(e,t=S3()){return t(`readwrite`,t=>(t.delete(e),b3(t.transaction)))}var e6={sfx:.8,music:.5,vibration:!0,quality:`auto`,reducedMotion:!1,colorblind:!1,easy:!1,bigText:!1},t6=()=>({version:2,levels:{},settings:{...e6},achievements:{},daily:{},stats:{moves:0,undos:0,hints:0,restarts:0,seconds:0,wins:0},charms:[],last:null,seenIntro:!1,keys:{},marks:{}}),n6={1:e=>({...e,version:2,marks:{}})};function r6(e){if(!e||typeof e!=`object`||!Number.isInteger(e.version)||e.version<1)throw Error(`not a save`);for(;e.version<2;)e=n6[e.version](e);return e}var i6=1e12,a6=new Set([`__proto__`,`constructor`,`prototype`]),o6=(e,t,n,r)=>typeof e==`number`&&Number.isFinite(e)?Math.min(n,Math.max(t,e)):r,s6=(e,t,n,r)=>Math.round(o6(e,t,n,r)),c6=e=>e&&typeof e==`object`&&!Array.isArray(e)?Object.entries(e).filter(([e])=>!a6.has(e)):[],l6=(e,t,n,r=5e3)=>{let i={},a=0;for(let[o,s]of c6(e)){if(a>=r)break;if(!t(o))continue;let e=n(s);e!==void 0&&(i[o]=e,a++)}return i},u6=e=>{let t=/^([a-z]+)-(\d{3})$/.exec(e);return!!t&&_u.includes(t[1])&&+t[2]>=1&&+t[2]<=100};function d6(e,t=0){if(e===null||typeof e==`boolean`||typeof e==`number`&&Number.isFinite(e))return e;if(typeof e==`string`)return e.length<=64?e:void 0;if(t>4||typeof e!=`object`)return;if(Array.isArray(e)){if(e.length>64&&t)return;let n=e.map(e=>d6(e,t+1));return n.includes(void 0)?void 0:n}let n={};for(let[r,i]of c6(e).slice(0,16)){let e=d6(i,t+1);if(e===void 0)return;n[r]=e}return n}var f6=e=>Array.isArray(e)&&e.length&&e.length<=5e3?d6(e):void 0;function p6(e){let t=t6(),n=e?.settings??{},r=e?.stats??{},i=e=>/^[\w:.-]{1,48}$/.test(e),a=e=>typeof n[e]==`boolean`?n[e]:e6[e];t.settings={sfx:o6(n.sfx,0,1,e6.sfx),music:o6(n.music,0,1,e6.music),quality:[`auto`,`low`,`medium`,`high`].includes(n.quality)?n.quality:`auto`,vibration:a(`vibration`),reducedMotion:a(`reducedMotion`),colorblind:a(`colorblind`),easy:a(`easy`),bigText:a(`bigText`)},t.levels=l6(e?.levels,u6,e=>{let t=s6(e?.stars,0,3,0);if(!t)return;let n={stars:t,best:s6(e.best,1,1e5,1e5),plays:s6(e.plays,1,1e6,1)},r=f6(e.solution);return e.secret===!0&&(n.secret=!0),r&&(n.solution=r),n});let o=e=>typeof e==`number`&&Number.isFinite(e)?s6(e,0,1e14,0):void 0;t.achievements=l6(e?.achievements,i,o,500),t.marks=l6(e?.marks,i,o,200),t.daily=l6(e?.daily,e=>/^\d{4}-[01]\d-[0-3]\d$/.test(e),e=>{let t=s6(e?.stars,0,3,0);return t?{stars:t,moves:s6(e.moves,1,1e5,1e5)}:void 0},2e4);for(let e of Object.keys(t.stats))t.stats[e]=o6(r[e],0,i6,0);return Array.isArray(e?.charms)&&(t.charms=[...new Set(e.charms.filter(e=>typeof e==`string`&&i(e)))].slice(0,1e3)),e?.last&&_u.includes(e.last.world)&&(t.last={world:e.last.world,index:s6(e.last.index,1,100,1)}),t.seenIntro=e?.seenIntro===!0,t.keys=l6(e?.keys,e=>e.length<=32,e=>typeof e==`string`&&e.length<=32?e:void 0,100),t}function m6(e,t){let n=(e,t,n)=>{let r={...t};for(let i of Object.keys(e))r[i]=i in t?n(e[i],t[i]):e[i];return r};return{...e,seenIntro:e.seenIntro||t.seenIntro,last:e.last??t.last,charms:[...new Set([...e.charms,...t.charms])],achievements:n(e.achievements,t.achievements,Math.min),marks:n(e.marks,t.marks,Math.max),stats:n(e.stats,t.stats,Math.max),daily:n(e.daily,t.daily,(e,t)=>({stars:Math.max(e.stars,t.stars),moves:Math.min(e.moves,t.moves)})),levels:n(e.levels,t.levels,(e,t)=>{let[n,r]=e.best<t.best||e.best===t.best&&e.solution?[e,t]:[t,e];return{...n,stars:Math.max(e.stars,t.stars),secret:e.secret||t.secret,solution:n.solution??(n.best===r.best?r.solution:void 0),plays:Math.max(e.plays,t.plays)}})}}var h6=[[8,40],[4,20],[12,32],[22,46],[36,62],[48,78],[64,96]],g6=e=>p4(m4(`daily-${e}`)).shuffle([..._u]);function _6(e){let t=Date.parse(`${e}T00:00:00Z`),n=Number.isFinite(t)?Math.floor(t/864e5):0,r=Math.floor(n/10),i=g6(r);i[0]===g6(r-1).at(-1)&&([i[0],i[1]]=[i[1],i[0]]);let[a,o]=h6[new Date(n*864e5).getUTCDay()];return{world:i[n-r*10],index:p4(m4(`daily:${n}`)).int(a,o)}}var v6=(e=new Date)=>`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,`0`)}-${String(e.getDate()).padStart(2,`0`)}`,y6=`meltypals.save`,b6=`meltypals.prev`,x6=500,S6=2500,C6=t6(),w6=0,T6,E6=!1,eb=Promise.resolve(),tb=!1,nb=!1,rb=!1,ib=()=>{let e=`${w6}|${Date.now()}|${JSON.stringify(C6)}`;return`${m4(e).toString(36)}|${e}`};function ab(e){try{let t=typeof e==`string`&&/^([0-9a-z]+)\|((\d+)\|(\d+)\|(\{[^]*))$/.exec(e);return!t||m4(t[2]).toString(36)!==t[1]?null:{epoch:+t[3],time:+t[4],data:p6(r6(JSON.parse(t[5])))}}catch{return null}}var ob={get(){try{return localStorage.getItem(y6)}catch{return null}},put(e){try{localStorage.setItem(y6,e)}catch{}}},sb=e=>new Promise(t=>{let n=setTimeout(t,S6,void 0),r=e=>{clearTimeout(n),t(e)};try{e().then(r,()=>r())}catch{r()}});function cb(e){let t=Object.assign(C6.settings,e.settings);Object.assign(C6,e,{settings:t})}function lb(e,t){!e||e.epoch<w6||(e.epoch>w6?(w6=e.epoch,cb(e.data)):cb(t?m6(e.data,C6):m6(C6,e.data)))}var Y={data:C6,async load(){if(rb)return;(function(){if(nb||typeof document>`u`)return;nb=!0;let e=()=>{E6&&Y.flush()};document.addEventListener(`visibilitychange`,()=>{document.visibilityState===`hidden`&&e()}),addEventListener(`pagehide`,e),addEventListener(`storage`,e=>{e.key===y6&&!rb&&lb(ab(e.newValue),!0)})})();let[e,t]=await sb(()=>Promise.all([C3(y6),C3(b6)]))??[],n=[ab(e),ab(ob.get())].filter(e=>e!==null).sort((e,t)=>e.time-t.time);if(!n.length){let e=ab(t);e&&n.push(e)}for(let e of n)lb(e,!0)},memoryOnly(e={}){rb=!0,clearTimeout(T6),T6=void 0,E6=!1,cb(p6(structuredClone(e)))},set(e){e(C6),rb||(E6=!0,T6??=setTimeout(()=>void Y.flush(),x6))},flush(){return rb?Promise.resolve():(clearTimeout(T6),T6=void 0,E6=!1,lb(ab(ob.get()),!1),ob.put(ib()),eb=eb.then(async()=>{let e;await sb(()=>T3(y6,t=>(e=t,lb(ab(t),!1),ib()))),ab(e)&&await sb(()=>w3(b6,e))}))},async reset(){w6=Math.max(Date.now(),w6+1),cb({...t6(),settings:{...C6.settings},keys:C6.keys}),await Y.flush(),rb||await sb(()=>E3(b6))},exportText(){let e=JSON.stringify(C6);return`MELTY1.${m4(e).toString(36)}.${ub(e)}`},async importText(e){if(typeof e!=`string`||e.length>8e6)throw Error(`That is too long to be a MeltyPals backup.`);let t=/^MELTY1\.([0-9a-z]+)\.([\w-]+)$/.exec(e.replace(/\s+/g,``)),n,r;if(!t)throw Error(`That does not look like a MeltyPals backup. It should start with MELTY1.`);try{let e=db(t[2]);if(m4(e).toString(36)!==t[1])throw 0;n=JSON.parse(e)}catch{throw Error(`This backup is damaged or incomplete. Try copying the whole text again.`)}if(n?.version>2)throw Error(`This backup comes from a newer MeltyPals. Update the game first, then try again.`);try{r=p6(r6(n))}catch{throw Error(`This backup could not be read. Your current progress is unchanged.`)}cb(m6(r,C6)),await Y.flush()}},ub=e=>{let t=``;for(let n of new TextEncoder().encode(e))t+=String.fromCharCode(n);return btoa(t).replace(/\+/g,`-`).replace(/\//g,`_`).replace(/=+$/,``)},db=e=>new TextDecoder().decode(Uint8Array.from(atob(e.replace(/-/g,`+`).replace(/_/g,`/`)),e=>e.charCodeAt(0))),fb=(e,t)=>`${e}-${String(t).padStart(3,`0`)}`,pb=e=>Object.entries(C6.levels).reduce((t,[n,r])=>t+(!e||n.startsWith(e+`-`)?r.stars:0),0),mb={liquid:0,gravity:8,particle:20,marble:36,bubble:56,light:80,magnet:108,slime:140,sound:176,cosmic:220},hb=e=>pb()>=mb[e],gb=(e,t)=>t>=1&&t<=100&&hb(e)&&(t<=3||[1,2,3].some(n=>(C6.levels[fb(e,t-n)]?.stars??0)>0)),_b=function(e,t){let n=()=>Object.entries(e.levels).filter(([,e])=>e.stars>0).map(([e,t])=>{let[n,r]=e.split(`-`);return{w:n,i:+r,r:t}}),r=e=>()=>n().filter(e).length,i=e=>()=>new Set(n().filter(e).map(e=>e.w)).size,a=e=>()=>{let t={};for(let r of n())e(r)&&(t[r.w]=(t[r.w]??0)+1);return Math.max(0,...Object.values(t))},o=t=>()=>e.marks[t]??0,s=()=>Object.keys(e.daily),c=e=>new Date(`${e}T00:00:00Z`).getUTCDay(),l=()=>!0,u=e=>e.r.stars===3,d=e=>!!e.r.secret,f=(e,t,n,r,i,a,o)=>({id:e,name:t,text:n,icon:r,goal:i,value:a,...o&&{secret:!0}});return[f(`first-thaw`,`First Thaw`,`Wake somebody up.`,`flame`,1,r(l)),f(`well-travelled`,`Well Travelled`,`Wake somebody in five different places.`,`map`,5,i(l)),f(`open-house`,`Open House`,`Wake somebody in all ten places.`,`map`,10,i(l)),f(`warm-front`,`Warm Front`,`Open every place on the map.`,`sun`,10,()=>_u.filter(t).length),f(`plot-twists`,`Plot Twists`,`Clear the six levels in one place that each change the rules: 11, 26, 41, 56, 71 and 86.`,`puzzle`,6,a(e=>[11,26,41,56,71,86].includes(e.i))),f(`big-finish`,`Big Finish`,`Clear level 10 in five places.`,`mountain`,5,i(e=>e.i===10)),f(`gloves-off`,`Gloves Off`,`Clear an expert level.`,`mountain`,1,r(e=>e.i>=86)),f(`all-rounder`,`All-Rounder`,`Clear an expert level in five places.`,`mountain`,5,i(e=>e.i>=86)),f(`last-one`,`Last One, Promise`,`Clear a level 100.`,`flag`,1,r(e=>e.i===100)),f(`room-temperature`,`Room Temperature`,`Thaw half of one place.`,`home`,50,a(l)),f(`nobody-left-cold`,`Nobody Left Cold`,`Thaw one place completely.`,`home`,100,a(l)),f(`hush-over`,`The Hush Is Over`,`Thaw everything, everywhere.`,`crown`,1e3,r(l)),f(`exactly-enough`,`Exactly Enough`,`Earn three stars.`,`star`,1,r(u)),f(`clean-start`,`Clean Start`,`Three stars on each of the first ten levels of one place.`,`star`,10,a(e=>u(e)&&e.i<=10)),f(`even-handed`,`Even-Handed`,`Three stars at least once in every place.`,`star`,10,i(u)),f(`showing-off`,`Showing Off`,`Three stars on an expert level.`,`crown`,1,r(e=>u(e)&&e.i>=86)),f(`second-thoughts`,`Second Thoughts`,`Go back and beat your own best.`,`repeat`,1,o(`improved`)),f(`tidy-mind`,`Tidy Mind`,`Beat your own best ten times.`,`repeat`,10,o(`improved`)),f(`redemption`,`Redemption`,`Turn one star into three on the same level.`,`heart`,1,o(`redeemed`)),f(`no-take-backs`,`No Take-Backs`,`Clear level 41 or later with no undo and no hint.`,`leaf`,1,o(`unaided`)),f(`steady-paws`,`Steady Paws`,`Seven wins in a row without an undo.`,`paw`,7,o(`steadyBest`)),f(`good-question`,`Good Question`,`Take a hint, then win. Asking is allowed.`,`bulb`,1,o(`hinted`)),f(`thinking-out-loud`,`Thinking Out Loud`,`Undo twenty times in one level and still win it.`,`undo`,20,o(`undosInOne`)),f(`clean-slate`,`Clean Slate`,`Restart five times, then win.`,`undo`,5,o(`restartsInOne`)),f(`so-close`,`So Close`,`Finish exactly one move over par.`,`path`,1,o(`oneOver`)),f(`whisper`,`A Whisper`,`Complete a secret challenge.`,`eye`,1,r(d)),f(`nosy`,`Nosy`,`Complete ten secret challenges.`,`eye`,10,r(d)),f(`confidant`,`Confidant`,`Complete a secret challenge in every place.`,`key`,10,i(d)),f(`no-secrets-left`,`No Secrets Left`,`Complete ten secret challenges in one place.`,`key`,10,a(d)),f(`fresh-today`,`Fresh Today`,`Solve a daily puzzle.`,`calendar`,1,()=>s().length),f(`a-week-eventually`,`A Week, Eventually`,`Solve a daily on every day of the week. Any week. No rush.`,`calendar`,7,()=>new Set(s().map(c)).size),f(`familiar-face`,`Familiar Face`,`Solve thirty dailies, whenever you like.`,`calendar`,30,()=>s().length),f(`saturday-person`,`Saturday Person`,`Three stars on a Saturday daily, the hard one.`,`calendar`,1,()=>s().filter(t=>c(t)===6&&e.daily[t].stars===3).length),f(`tasting-menu`,`Tasting Menu`,`Win in four different places in one day.`,`spoon`,4,o(`dayBest`)),f(`poking-about`,`Poking About`,`Find a charm hidden in the scenery.`,`gem`,1,()=>e.charms.length),f(`full-pockets`,`Full Pockets`,`Find ten charms.`,`gem`,10,()=>e.charms.length),f(`scenic-route`,`The Scenic Route`,`Win using three times the moves you needed.`,`path`,1,o(`scenic`),`secret`),f(`night-owl`,`Night Owl`,`Win after midnight. Then go to bed.`,`moon`,1,o(`night`),`secret`),f(`up-with-the-lark`,`Up With the Lark`,`Win between five and eight in the morning.`,`sun`,1,o(`morning`),`secret`),f(`kept-warm`,`Kept Warm`,`Come back after a week away. They waited.`,`heart`,1,o(`returned`),`secret`),f(`old-friend`,`Old Friend`,`Win the same level three times.`,`paw`,3,()=>Math.max(0,...n().map(e=>e.r.plays)),`secret`),f(`seeing-double`,`Seeing Double`,`Clear 11, 22, 33, 44 and 55 in one place.`,`puzzle`,5,a(e=>e.i<=55&&e.i%11==0),`secret`),f(`lucky-actually`,`Lucky, Actually`,`Three stars on a level 13.`,`clover`,1,r(e=>u(e)&&e.i===13),`secret`)]}(C6,hb);function vb(){let e=_b.filter(e=>!(e.id in C6.achievements)&&e.value()>=e.goal).map(e=>e.id);return e.length&&Y.set(t=>{for(let n of e)t.achievements[n]=Date.now()}),e}var yb=(e,t)=>e+Math.round(Math.max(0,Math.min(1,t))*255).toString(16).padStart(2,`0`),bb=class{c;W;H;s;r;w;h;dark=0;constructor(e,t,n,r,i,a){this.c=e,this.W=t,this.H=n,this.s=r,this.r=a,this.w=t/r/2,this.h=i/r,e.setTransform(r,0,0,-r,t/2,i)}sky(e,t,n,r=n){let i=this.c.createLinearGradient(0,this.h,0,-5);i.addColorStop(0,e),i.addColorStop(.42*this.h/(this.h+5),t),i.addColorStop(this.h/(this.h+5),n),i.addColorStop(1,r),this.c.fillStyle=i,this.c.fillRect(-60,-60,120,120+this.h)}glow(e,t,n,r,i=.6){let a=this.c.createRadialGradient(e,t,0,e,t,n);a.addColorStop(0,yb(r,i)),a.addColorStop(.4,yb(r,i*.4)),a.addColorStop(1,yb(r,0)),this.c.fillStyle=a,this.c.fillRect(e-n,t-n,n*2,n*2)}bokeh(e,t,n,r,i=.35,a=.3){for(let o=0;o<e;o++){let e=(this.r()*2-1)*this.w,o=n+this.r()*(r-n),s=i*(.4+this.r()*.9),c=this.c.createRadialGradient(e,o,0,e,o,s),l=this.r.pick(t);c.addColorStop(0,yb(l,a*.55)),c.addColorStop(.8,yb(l,a)),c.addColorStop(1,yb(l,0)),this.c.fillStyle=c,this.c.beginPath(),this.c.arc(e,o,s,0,7),this.c.fill()}}path(e,t,n=!1){let r=this.c;if(r.fillStyle=t,r.beginPath(),n){let t=e.length;r.moveTo((e[t-1][0]+e[0][0])/2,(e[t-1][1]+e[0][1])/2),e.forEach((n,i)=>{let a=e[(i+1)%t];r.quadraticCurveTo(n[0],n[1],(n[0]+a[0])/2,(n[1]+a[1])/2)})}else e.forEach((e,t)=>t?r.lineTo(e[0],e[1]):r.moveTo(e[0],e[1]));r.closePath(),r.fill()}fade(e,t,n,r=-.5){let i=this.c.createLinearGradient(0,n,0,r);return i.addColorStop(0,e),i.addColorStop(1,t),i}hills(e,t,n,r,i){let a=[[-this.w-2,-60]],o=this.r()*9;for(let r=-this.w-2;r<=this.w+2;r+=.3)a.push([r,e+t*(Math.sin(r*n+o)+.5*Math.sin(r*n*2.3+o*2))]);a.push([this.w+2,-60]),this.path(a,this.fade(r,i,e+t))}box(e,t,n,r,i,a=.12){this.c.fillStyle=i,this.c.beginPath(),this.c.roundRect(e-n/2,t,n,r,Math.min(a,n/2,r/2)),this.c.fill()}dot(e,t,n,r,i=n){this.c.fillStyle=r,this.c.beginPath(),this.c.ellipse(e,t,n,i,0,0,7),this.c.fill()}line(e,t,n){let r=this.c;r.strokeStyle=n,r.lineWidth=t,r.lineCap=r.lineJoin=`round`,r.beginPath(),e.forEach((e,t)=>t?r.lineTo(e[0],e[1]):r.moveTo(e[0],e[1])),r.stroke()}row(e,t,n=0){let r=Math.ceil(this.w/e)+1;for(let i=-r;i<=r;i++)t(i*e+n,i)}};function xb(e,t,n=1024){let r=document.createElement(`canvas`);r.width=r.height=n;let i=r.getContext(`2d`);i.fillStyle=`#d8d8d8`,i.fillRect(0,0,n,n);let a=(e,t,r,i)=>{for(let a of[0,-n,n])for(let o of[0,-n,n])e+a>-r&&e+a<n+r&&t+o>-r&&t+o<n+r&&i(e+a,t+o)},o=(e,t=1)=>`rgba(${e|0},${e|0},${e|0},${t})`,s=(e,r,s)=>{for(let c=0;c<e;c++){let e=t()<.5?90:255,c=r*(.4+t());a(t()*n,t()*n,c,(t,n)=>{let r=i.createRadialGradient(t,n,0,t,n,c);r.addColorStop(0,o(e,s)),r.addColorStop(1,o(e,0)),i.fillStyle=r,i.fillRect(t-c,n-c,c*2,c*2)})}},c=(e,r,s,c,l,u)=>{for(let d=0;d<e;d++){i.fillStyle=o(r+t()*(s-r),u);let e=c+t()*(l-c);a(t()*n,t()*n,e,(t,n)=>{i.beginPath(),i.arc(t,n,e,0,7),i.fill()})}};if(e===`planks`||e===`bench`){let r=e===`planks`?5:3,a=n/r;for(let s=0;s<r;s++){i.save(),i.beginPath(),i.rect(0,s*a,n,a),i.clip(),i.fillStyle=o(196+t()*36),i.fillRect(0,s*a,n,a);let r=[t()*n,s*a+a*(.25+t()*.5)];for(let e=0;e<46;e++){let c=s*a+e/46*a+t()*6,l=t()*6,u=3+t()*5;i.strokeStyle=o(t()<.7?110:250,.07+t()*.16),i.lineWidth=1+t()*4,i.beginPath();for(let e=0;e<=n;e+=16){let t=(e-r[0])/90,a=c+Math.exp(-t*t)*26*Math.sign(c-r[1]||1)*Math.exp(-Math.abs(c-r[1])/60)+u*Math.sin(e/n*6.283*2+l)*Math.sin(e/n*6.283+l);e?i.lineTo(e,a):i.moveTo(e,a)}i.stroke()}if(t()<.75)for(let e=4;e>0;e--)i.fillStyle=o(100+e*22,.45),i.beginPath(),i.ellipse(r[0],r[1],e*6,e*3.6,0,0,7),i.fill();let c=t()*n;if(e===`planks`){i.fillStyle=o(50,.75),i.fillRect(c,s*a,5,a),i.fillStyle=o(255,.4),i.fillRect(c+5,s*a,4,a);for(let e of[-22,26])for(let t of[.2,.8])i.fillStyle=o(80,.7),i.beginPath(),i.arc(c+e,s*a+a*t,5,0,7),i.fill()}i.restore(),i.fillStyle=o(40,.8),i.fillRect(0,s*a-3,n,6),i.fillStyle=o(255,.5),i.fillRect(0,s*a+3,n,4),i.fillStyle=o(90,.25),i.fillRect(0,s*a-10,n,7)}}else if(e===`felt`){s(40,150,.12);for(let e=0;e<26e3;e++){let e=t()*n,r=t()*n,a=t()*6.3,s=6+t()*16;i.strokeStyle=o(t()<.5?120:255,.16),i.lineWidth=1+t(),i.beginPath(),i.moveTo(e,r),i.quadraticCurveTo(e+Math.cos(a)*s,r+Math.sin(a)*s,e+Math.cos(a+.8)*s*1.6,r+Math.sin(a+.8)*s*1.6),i.stroke()}}else if(e===`meadow`||e===`moss`){s(60,150,.12);let r=e===`moss`?15e3:12e3;for(let s=0;s<r;s++){let c=t()*n,l=t()*n,u=(e===`moss`?110:150)+s/r*(e===`moss`?135:95),d=e===`moss`?5+t()*5:14+t()*22;if(e===`moss`)i.fillStyle=o(u,.5),a(c,l,d,(e,t)=>{i.beginPath(),i.arc(e,t,d*.7,0,7),i.fill()});else{i.strokeStyle=o(u,.55),i.lineWidth=2.2+t()*2;let e=(t()-.5)*16;a(c,l,d,(t,n)=>{i.beginPath(),i.moveTo(t,n),i.quadraticCurveTo(t+e*.3,n-d*.6,t+e,n-d),i.stroke()})}}}else if(e===`sand`||e===`dust`){if(s(90,e===`dust`?90:170,.2),e===`sand`)for(let e=0;e<34;e++){i.strokeStyle=o(e%2?120:255,.14),i.lineWidth=9,i.beginPath();for(let t=0;t<=n;t+=16){let r=e/34*n+14*Math.sin(t/n*12.566+e*.5)+6*Math.sin(t/n*31.4+e);t?i.lineTo(t,r):i.moveTo(t,r)}i.stroke()}c(26e3,110,255,.6,2.2,.32),c(120,110,200,3,8,.5)}else if(e===`tiles`){let e=n/6;for(let n=0;n<6;n++)for(let r=0;r<6;r++)i.fillStyle=o(208+t()*40),i.beginPath(),i.roundRect(n*e+7,r*e+7,e-14,e-14,14),i.fill(),i.strokeStyle=o(255,.7),i.lineWidth=5,i.stroke();s(30,160,.08)}else if(e===`plate`){s(30,200,.1);for(let e=0;e<8;e++)for(let t=0;t<8;t++){let n=(e+.5)*128,r=(t+.5)*128;for(let[a,s]of[[4,90],[0,250]])i.fillStyle=o(s,.75),i.save(),i.translate(n+a*.6,r+a),i.rotate((e+t)%2?.785:-.785),i.beginPath(),i.ellipse(0,0,40,11,0,0,7),i.fill(),i.restore()}for(let e of[0,512])i.fillStyle=o(60,.7),i.fillRect(e-3,0,6,n),i.fillRect(0,e-3,n,6)}else if(e===`gravel`){i.fillStyle=o(120),i.fillRect(0,0,n,n);for(let e=0;e<2600;e++){let e=9+t()*15,r=165+t()*85,s=t()*3;a(t()*n,t()*n,e*1.4,(t,n)=>{i.fillStyle=o(70,.5),i.beginPath(),i.ellipse(t+2,n+4,e,e*.72,s,0,7),i.fill(),i.fillStyle=o(r),i.beginPath(),i.ellipse(t,n,e,e*.72,s,0,7),i.fill(),i.fillStyle=o(255,.25),i.beginPath(),i.ellipse(t-e*.2,n-e*.2,e*.5,e*.35,s,0,7),i.fill()})}}return Sb(r,!0)}function Sb(e,t=!1){let n=new fu(e);return n.colorSpace=Et,t?(n.wrapS=n.wrapT=_,n.anisotropy=8,n.minFilter=T):(n.generateMipmaps=!1,n.minFilter=n.magFilter=C),n}var Cb=`attribute vec2 aBone; uniform vec4 uB[132]; uniform float uT, uWind;
vec3 boned(vec3 p){ int i = int(aBone.x + 0.5) * 3; vec4 q = vec4(p, 1.0); return vec3(dot(uB[i], q), dot(uB[i + 1], q), dot(uB[i + 2], q)); }
vec3 swayed(vec3 p){ float g = sin(uT * 0.9 + p.x * 0.35 + p.z * 0.28) + 0.4 * sin(uT * 2.3 + p.x * 1.3 - p.z); return p + vec3(g, -0.12 * abs(g), 0.35 * cos(uT * 0.8 + p.x)) * aBone.y * uWind; }`,wb=`uniform sampler2D uSky; uniform vec3 uCold; uniform float uLit;
vec3 skyAt(vec2 uv, float base, float rad){ vec3 c = texture2D(uSky, uv).rgb; float k = max(base, smoothstep(4.0, 26.0, rad)), l = dot(c, vec3(0.3, 0.59, 0.11)); c = mix(mix(vec3(l), uCold * (0.35 + 0.75 * l), 0.6), c, 0.25 + 0.75 * k); return linearToOutputTexel(vec4(c, 1.0)).rgb; }`;function Tb(e,t,n,r){let i=t===`glass`,a=new pp({vertexColors:!0,map:n??null,transparent:i,depthWrite:!i,opacity:i?.3:1,fog:!1,roughness:1,metalness:1,bumpMap:n??null,bumpScale:n?1.6:1});return a.defines={...a.defines,[t.toUpperCase()]:1,...r?{ATLAS:1,...r.userData.cut?{CUT:1}:{}}:{}},a.onBeforeCompile=n=>{Object.assign(n.uniforms,e,{uAtlas:{value:r??null}}),n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
${Cb}
attribute vec3 aRest; uniform vec4 uG[11]; varying float vG; varying vec4 vClip; varying vec3 vRest;
#ifdef ATLAS
varying vec2 vAt;
#endif`).replace(`#include <beginnormal_vertex>`,`#include <beginnormal_vertex>
{ int i = int(aBone.x + 0.5) * 3; objectNormal = normalize(vec3(dot(uB[i].xyz, objectNormal), dot(uB[i + 1].xyz, objectNormal), dot(uB[i + 2].xyz, objectNormal))); }`).replace(`#include <begin_vertex>`,`vec3 transformed = swayed(boned(position)); vRest = position;
#ifdef ATLAS
vAt = uv;
#endif
 { int b = int(aBone.x + 0.5); vG = b == 0 ? uLitV : uG[b / 4][b % 4]; }`).replace(`attribute vec3 aRest;`,`uniform float uLitV;`).replace(`#include <fog_vertex>`,`vClip = gl_Position;`),n.uniforms.uLitV=e.uLit,n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
${wb}
uniform float uT; uniform vec4 uEdge, uMist, uGobo;
float gobo(vec3 p){ vec2 q = p.xz - uEdge.xy; q.x += p.y * 0.5; q /= uGobo.z; float k;
  if (uGobo.x < 1.5) { vec2 w = vec2(q.x + q.y * 0.55, q.y * 0.9 - q.x * 0.12) + vec2(0.6, 0.9); vec2 c = abs(fract(w / vec2(2.5, 2.1)) - 0.5); k = smoothstep(0.47, 0.41, c.x) * smoothstep(0.47, 0.40, c.y); k *= smoothstep(5.2, 3.0, abs(w.x + 0.8)); }
  else { vec3 n = vec3(q * 0.17, uT * 0.012); float a = texture(uNoise, n).r * 0.6 + texture(uNoise, n * 2.7 + 0.3).r * 0.4 + 0.03 * sin(uT * 0.6 + q.x); k = smoothstep(0.42, 0.6, a); }
  return mix(1.0, mix(1.0 - 0.42 * uGobo.y, 1.0 + 0.2 * uGobo.y, k), step(0.5, uGobo.x)); } uniform vec3 uShade; varying float vG; varying vec4 vClip; varying vec3 vRest;
#ifdef ATLAS
uniform sampler2D uAtlas; varying vec2 vAt;
#endif`).replace(`#include <color_fragment>`,`float code = vColor.a * 255.0; diffuseColor.rgb *= pow(max(vColor.rgb, 0.0), vec3(2.2));
        #ifdef ATLAS
        { vec4 at = texture2D(uAtlas, vAt);
        #ifdef CUT
          if (at.a < 0.45) discard;
        #endif
          diffuseColor.rgb *= at.rgb; }
        #endif
        #ifndef GLASS
        { vec4 g = texture(uNoise, vRest * 0.9), h = texture(uNoise, vRest * 3.1); diffuseColor.rgb *= 0.93 + 0.14 * (g.r * 0.6 + h.g * 0.4); } // clay is never one flat colour
        #endif`).replace(`#include <roughnessmap_fragment>`,`float metalSurf = step(127.5, code) * step(code, 191.5), roughnessFactor = clamp(code < 127.5 ? code / 127.0 : (code < 191.5 ? (code - 128.0) / 63.0 : 0.7), 0.06, 1.0);`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor = metalSurf * 0.72;`).replace(`#include <emissivemap_fragment>`,`if (code > 191.5) { float g = (code - 191.0) / 64.0 * vG; totalEmissiveRadiance += diffuseColor.rgb * g * 1.5; diffuseColor.rgb *= 0.75; }`).replace(`#include <dithering_fragment>`,`#include <dithering_fragment>
        { vec2 q = max(abs(vMeltPos.xz - uEdge.xy) - uEdge.zw, 0.0); float back = 1.0 - smoothstep(uEdge.y - uMist.x, uEdge.y + uMist.x, vMeltPos.z), d = length(q * vec2(uMist.z, mix(0.32, 1.0, back)));
          vec3 out3 = gl_FragColor.rgb * gobo(vMeltPos); out3 = mix(out3, out3 * uShade, smoothstep(uMist.x * 0.25, uMist.y * 0.8, d) * 0.55 * (1.0 - smoothstep(0.0, uMist.x, max(vMeltPos.y - 1.0, 0.0)) * 0.4));
          float m = smoothstep(uMist.x, uMist.y, d) * back; m = max(m, smoothstep(uMist.x, uMist.y, q.x * uMist.z) * 0.9);
          gl_FragColor.rgb = mix(out3, skyAt(vClip.xy / vClip.w * 0.5 + 0.5, uMeltBase, uMeltRadius), m); }`),i&&(n.fragmentShader=n.fragmentShader.replace(`#include <opaque_fragment>`,`{ float f = pow(1.0 - abs(dot(normalize(vViewPosition), normal)), 2.5); diffuseColor.a = clamp(0.05 + 0.5 * f + 0.5 * smoothstep(0.75, 1.6, dot(outgoingLight, vec3(0.33))), 0.0, 0.85); }
#include <opaque_fragment>`)),t===`water`&&(n.fragmentShader=n.fragmentShader.replace(`#include <normal_fragment_maps>`,`{ vec3 w = vec3(vRest.x * 0.22, uT * 0.035, vRest.z * 0.3); vec4 a = texture(uNoise, w), b = texture(uNoise, w * 2.1 + 0.4); vec2 g = vec2(a.r - 0.5 + (b.g - 0.5) * 0.4, texture(uNoise, w + 0.31).r - 0.5 + (b.r - 0.5) * 0.4); normal = normalize(normal + (viewMatrix * vec4(g.x, 0.0, g.y, 0.0)).xyz * 0.5); }`).replace(`if (code > 191.5) { float g`,`{ vec4 c1 = texture(uNoise, vec3(vRest.x * 0.13, uT * 0.02, vRest.z * 0.17)), c2 = texture(uNoise, vec3(vRest.x * 0.11 + 0.5, uT * 0.017 + 0.5, vRest.z * 0.14)); float ca = pow(1.0 - smoothstep(0.0, 0.42, min(c1.a, c2.a + 0.12)), 2.0); diffuseColor.rgb += vec3(0.5, 0.75, 0.7) * ca * 0.22;
        // suds: packed cells where foam gathers against the board, thinning to lace, plus loose rafts
        vec2 p = vRest.xz / uGobo.z, q = max(abs(vRest.xz - uEdge.xy) - uEdge.zw, 0.0) / uGobo.z; float dr = uT * 0.012, big = texture(uNoise, vec3(p * 0.14 + dr, 0.3)).r, fine = texture(uNoise, vec3(p * 0.55, dr)).r;
        float m = 1.15 - length(q) / (0.12 + 0.75 * big) - fine * 0.5; m = max(m, (big + fine * 0.3 - 0.8) * 4.0);
        if (m > 0.0) { vec2 s = p * 6.5 + (fine - 0.5) * 2.2, i = floor(s); float a = 9.0, b = 9.0; for (int k = 0; k < 9; k++) { vec2 o = vec2(k % 3 - 1, k / 3 - 1), h = fract(sin((i + o) * mat2(127.1, 311.7, 269.5, 183.3)) * 43758.5); float e = length(i + o + 0.15 + 0.7 * h - s); if (e < a) { b = a; a = e; } else b = min(b, e); }
          float wall = 1.0 - smoothstep(0.03, 0.05 + 0.4 * clamp(m, 0.0, 1.0), b - a), body = smoothstep(0.35, 0.8, m) * 0.85; float f = max(wall * smoothstep(0.0, 0.2, m), body);
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.86, 0.95, 0.94) * (0.86 + 0.14 * wall + 0.1 * smoothstep(0.35, 0.0, a)), f); roughnessFactor = mix(roughnessFactor, 0.55, f); } }
        if (code > 191.5) { float g`))},a.customProgramCacheKey=()=>`env8-`+t+(r?r.userData.cut?`c`:`a`:``),w2(a)}var Eb=(...e)=>e.forEach(e=>e?.dispose());function e8(e,t=innerWidth,n=innerHeight,r={top:90,bottom:110,left:16,right:16}){let i=new uh(32,t/n,.1,300),a=new G(...e.center),o=e.pitch*Math.PI/180,s=new G(0,Math.sin(o),Math.cos(o)),c=new G(0,Math.cos(o),-Math.sin(o)),l=new G,u=new G,d=2,f=90,p=r=>{i.position.copy(a).add(l).addScaledVector(s,r),i.lookAt(a.clone().add(l)),i.updateMatrixWorld();let o=0,c=9e9,d=-9e9;for(let r=0;r<8;r++){u.set(a.x+(r&1?.5:-.5)*e.size[0],a.y+(r&2?.5:-.5)*e.size[1],a.z+(r&4?.5:-.5)*e.size[2]).project(i),o=Math.max(o,Math.abs(u.x)*t);let s=(.5-u.y*.5)*n;c=Math.min(c,s),d=Math.max(d,s)}return{x:o,y0:c,y1:d}};for(let e=0;e<20;e++){let e=(d+f)/2,i=p(e);i.x>t-r.left-r.right||i.y1-i.y0>n-r.top-r.bottom?d=e:f=e}let m=2*f*Math.tan(32*Math.PI/360);for(let e=0;e<4;e++){let e=p(f);l.addScaledVector(c,((r.top+n-r.bottom)/2-(e.y0+e.y1)/2)*(m/n))}p(f);let h=e.center[1]-e.size[1]/2,g=new G;return{cam:i,u:m/13,aspect:t/n,dir:s,groundZ:(e,t)=>(u.set(0,1-2*e,.5).unproject(i).sub(i.position),g.copy(i.position),u.y>-.001?t:Math.max(t,g.z+u.z*(h-g.y)/u.y)),screenY:e=>.5-u.copy(e).project(i).y*.5}}var t8=class{i=0;pos=new G;p0=new G;rot=new ai;r0=new ai;scl=new G(1,1,1);s=1;m=new K;parent;w=0;wv=0;open=1;ov=0;awake=!0;o={};c=new G;r=1;n=0;t=99;mem=0;glow=0;tilt=0;kick(e=1){this.wv+=e*7}},n8=1.32,r8=6.6,i8=new er,a8=new G,o8=new K,s8=new So,c8=class{root=new Ti;u;hw;hd;bh;cx;cz;y0;rng;view;kit;b;sky;bracket;level;un={uB:{value:Array.from({length:132},(e,t)=>new vr(+(t%3==0),+(t%3==1),+(t%3==2),0))},uG:{value:Array.from({length:11},()=>new vr)},uT:{value:0},uWind:{value:1},uSky:{value:null},uEdge:{value:new vr},uMist:{value:new vr},uLit:{value:0},uCold:{value:new q(`#dfe9ee`)},uShade:{value:new q(`#6d6a86`)},uGobo:{value:new vr}};mood;back;wide;k=0;t=0;live=[];ticks=[];pokes=0;vw;solid=l8();glass=l8();feet=[];mote=[];trash=[];n=1;W;aspect=0;seed;onSize=()=>this.backdrop();id;constructor(e,t,n,r,i,a,o){this.id=e,this.W=t,this.kit=n,this.b=r,this.level=i,this.rng=a,this.seed=o,this.view=e8(r),this.u=this.view.u,this.hw=r.size[0]/2,this.hd=r.size[2]/2,this.bh=r.size[1],[this.cx,,this.cz]=r.center,this.y0=r.center[1]-r.size[1]/2-.02,this.bracket=Math.floor((i-1)/10),this.sky=t.skies[this.bracket%t.skies.length],this.wide=this.view.aspect>1,this.vw=6.5*this.view.aspect+1;let s=this.sky;this.back=this.cz-this.hd-r8*this.u,this.un.uEdge.value.set(this.cx,this.cz,this.hw,this.hd),this.un.uMist.value.set(2.6*this.u,r8*this.u,this.wide?.55:1,0),this.un.uGobo.value.set(s.gobo??0,s.gk??1,this.u,0),this.un.uShade.value.set(s.shade??`#8d86a6`),this.mood={sky:s.mid,horizon:s.low,key:s.key,keyIntensity:s.k??2.7,keyDir:s.dir??[-5,9,4],fill:s.fill,ground:s.bounce,fillIntensity:s.f??1,fogNear:200,fogFar:400,exposure:s.exposure??1}}B(e,t){return[this.cx+e*this.u,this.cz-this.hd-t*this.u]}F(e,t){return[this.cx+e*this.u,this.cz+this.hd+t*this.u]}L(e,t){return[this.cx-this.hw-e*this.u,this.cz+t*this.u]}R(e,t){return[this.cx+this.hw+e*this.u,this.cz+t*this.u]}N(e,t=.93){return[this.cx+e*this.u,Math.max(this.cz+this.hd+this.u,this.view.groundZ(t,-1e3))]}gh(e,t){return this.W.ground.h?this.W.ground.h(e,t,this):0}put(e,t,n={}){let r=this.kit.get(e)??this.kit.get(e+`#glass`);if(!r)throw Error(`no prop `+e);let i=new t8,a=n.live||n.move||n.poke||n.wake!==void 0||n.parent,o=(n.s??1)*(n.parent?1:this.u*n8),s=t[1]-this.cz-this.hd,c=r.max[1]*o+(n.y??0)*this.u;if(!n.parent&&s>-.1&&Math.abs(t[0]-this.cx)<this.hw+o){let e=Math.max(.12,s*Math.tan((this.b.pitch-14)*Math.PI/180)*.9);if(c>e){let n=c/(e/Math.max(.05,s)),r=Math.min(n,Math.max(s,3.2*this.u));t=[t[0],this.cz+this.hd+r],o*=Math.min(1,e/Math.max(.05,s)*r/c)}}i.o=n,i.s=o,n.parent?i.pos.set(t[0],n.y??0,t[1]):i.pos.set(t[0],this.y0+this.gh(t[0],t[1])+(n.y??0)*this.u,t[1]),i.p0.copy(i.pos),i.rot.set(n.rx??0,n.ry??0,n.rz??0,`YXZ`),i.r0.copy(i.rot),i.parent=n.parent;let l=Math.max(r.max[0]-r.min[0],r.max[2]-r.min[2])*.5*o;!n.parent&&n.foot!==!1&&(n.y??0)<.2&&this.feet.push([t[0],t[1],l]);let u=0;if(a){if(this.n>=44){if(console.warn(`env: out of live parts, freezing`,e),n.parent)return i}else u=i.i=this.n++,this.live.push(i),i.c.set((r.min[0]+r.max[0])/2,(r.min[1]+r.max[1])/2,(r.min[2]+r.max[2])/2),i.r=(n.r??1)*.55*Math.hypot(r.max[0]-r.min[0],r.max[1]-r.min[1],r.max[2]-r.min[2])*o,n.wake!==void 0&&(i.awake=!1,i.open=n.shut??.55)}u?o8.identity():o8.compose(i.pos,i8.setFromEuler(i.rot),a8.setScalar(o)),i.m.copy(o8);let d=!n.parent&&(n.sway!==void 0&&n.foot===!1||t[1]<this.cz-this.hd-2.6*this.u);for(let[t,r]of[[e,this.solid],[e+`#glass`,this.glass]]){let e=this.kit.get(t);e&&u8(r,e,o8,u,n,d&&r===this.solid)}return i}scatter(e,t,n,r=()=>({})){for(let i=0;i<t;i++){let t=n(this.rng);Math.abs(t[0]-this.cx)<this.hw+.35*this.u&&Math.abs(t[1]-this.cz)<this.hd+.35*this.u||this.put(this.rng.pick(e),t,{foot:!1,ry:this.rng()*6.28,...r(this.rng,i)})}}around=(e,t,n=!0)=>r=>{for(let i=0;i<20;i++){let i=(r()*2-1)*(this.vw*this.u+2),a=this.cz+(r()*2-1)*(this.hd+t*this.u),o=Math.hypot(Math.max(0,Math.abs(i)-this.hw),Math.max(0,Math.abs(a-this.cz)-this.hd))/this.u;if(o>e&&o<t&&(n||a<this.cz))return[this.cx+i,a]}return this.B(0,t)};m(e,t,n,r,i,a,o,s,c=.4,l=.4,u=.4){this.mote.push([e,t,n,r,i*this.u,this.rng(),a,o,s,c*this.u,l*this.u,u*this.u])}dust(e,t,n=.05,r=.7){for(let i=0;i<e;i++){let[e,i]=this.around(.2,5,!1)(this.rng);this.m(0,e,this.y0+(.4+this.rng()*3.2)*this.u,Math.min(i,Math.abs(e-this.cx)<this.hw?this.cz-this.hd-.3*this.u:i),n*(.5+this.rng()),.25+this.rng()*.4,t,r,.7,.5,.4)}}fireflies(e,t,n=.09){for(let r=0;r<e;r++){let[e,r]=this.around(.4,5,!1)(this.rng);this.m(3,e,this.y0+(.5+this.rng()*1.8)*this.u,r,n,.35+this.rng()*.4,t,1,.8,.5,.6)}}steam(e,t=7,n=1.8,r=.32,i=.3,a=`#fff8ee`,o=.22){let s=Array.isArray(e)?new G(...e):e;for(let e=0;e<t;e++)this.m(1,s.x,s.y,s.z,r,o,a,i,.16,n,.25),this.mote[this.mote.length-1][5]=e/t}fall(e,t,n=.08,r=.08,i=.95,a=.8,o=.5){for(let s=0;s<e;s++){let[e,s]=this.around(.1,6,!1)(this.rng);this.m(2,e,this.y0+6*this.u,Math.abs(e-this.cx)<this.hw+.5?Math.min(s,this.cz-this.hd-this.u):s,n*(.6+this.rng()*.7),r*(.7+this.rng()*.6),this.rng.pick(t),i,o,6,a)}}halo(e,t,n,r=.5){this.m(4,e[0],e[1],e[2],t,1,n,r)}top(e,t=e.c.y*2){return[e.pos.x,e.pos.y+t*e.s,e.pos.z]}sfx(e,t=1,n=.6){y3.sfx(e,{pitch:t,gain:n})}burst(e,t,n=10,r={}){e.m.elements[12],a4.burst({at:a8.copy(e.c).applyMatrix4(e.m).clone(),color:t,count:n,speed:1.6*this.u,size:.05*this.u,life:.8,gravity:4,...r})}secret(){if(`lab`in window||`env`in window)return;let e=this.id;Y.set(t=>{t.charms.includes(e)||t.charms.push(e)}),vb()}finish(){let e=(e,t)=>{var n;if(!e.idx.length&&!e.quiet.length)return;let r=(n=new as,e.uv.length&&n.setAttribute(`uv`,new ho(Uint16Array.from(e.uv,e=>e*65535),2,!0)),n.setAttribute(`position`,new ho(new Float32Array(e.pos),3)),n.setAttribute(`normal`,new ho(Int8Array.from(e.nor,e=>e*127),3,!0)),n.setAttribute(`color`,new ho(new Uint8Array(e.col),4,!0)),n.setAttribute(`aBone`,new ho(new Float32Array(e.bone),2)),n.setIndex(new ho(e.pos.length/3>65535?new Uint32Array(e.idx):new Uint16Array(e.idx),1)),n),i=new fc(r,Tb(this.un,t,void 0,this.kit.atlas));if(i.frustumCulled=!1,i.name=`env-`+t,t===`solid`?(i.castShadow=i.receiveShadow=!0,i.customDepthMaterial=function(e){let t=new hp;return t.onBeforeCompile=t=>{Object.assign(t.uniforms,e),t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
${Cb}`).replace(`#include <begin_vertex>`,`vec3 transformed = swayed(boned(position));`)},t.customProgramCacheKey=()=>`env-depth`,t}(this.un),this.trash.push(i.customDepthMaterial)):i.renderOrder=2,this.trash.push(r,i.material),this.root.add(i),t===`solid`&&e.quiet.length){let t=new as;for(let[e,n]of Object.entries(r.attributes))t.setAttribute(e,n);t.setIndex(new ho(r.index.array instanceof Uint32Array?new Uint32Array(e.quiet):new Uint16Array(e.quiet),1));let n=new fc(t,i.material);n.frustumCulled=!1,n.receiveShadow=!0,n.name=i.name,this.root.add(n),this.trash.push(t)}};this.ground(),e(this.solid,`solid`),e(this.glass,`glass`),this.solid=this.glass=l8();let t=new as;t.setAttribute(`position`,new ho(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let n=function(e){return new dp({depthTest:!1,depthWrite:!1,fog:!1,toneMapped:!1,uniforms:{...e,uMeltBase:b2.uMeltBase,uMeltRadius:b2.uMeltRadius,uNoise:b2.uNoise,uCloud:{value:.1}},vertexShader:`varying vec2 vUv; void main(){ vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.9999, 1.0); }`,fragmentShader:`precision highp sampler3D; varying vec2 vUv; uniform float uMeltBase, uMeltRadius, uT, uCloud; uniform sampler3D uNoise; ${wb}
    void main(){ vec3 c = skyAt(vUv, uMeltBase, uMeltRadius); float n = texture(uNoise, vec3(vUv.x * 0.22 - uT * 0.0035, vUv.y * 0.5, uT * 0.002)).r * 0.65 + texture(uNoise, vec3(vUv.x * 0.5 - uT * 0.006, vUv.y * 1.1, 0.3)).r * 0.35;
      c += (vec3(1.0) - c) * smoothstep(0.5, 0.78, n) * uCloud * smoothstep(0.35, 0.9, vUv.y); c += (texture(uNoise, vec3(gl_FragCoord.xy / 48.0, 0.0)).b - 0.5) / 160.0; gl_FragColor = vec4(c, 1.0); }`})}(this.un);n.uniforms.uCloud.value=this.sky.cloud??.12;let r=new fc(t,n);if(r.frustumCulled=!1,r.renderOrder=-1e3,r.name=`env-sky`,this.root.add(r),this.trash.push(t,n),this.backdrop(),addEventListener(`resize`,this.onSize),this.mote.length){let e=new ep(2,2),t=new yh;t.index=e.index,t.setAttribute(`position`,e.attributes.position);let n=this.mote.length,r=new Float32Array(n*3),i=new Float32Array(n*4),a=new Float32Array(n*4),o=new Float32Array(n*3),s=new q;this.mote.forEach((e,t)=>{r.set(e.slice(1,4),t*3),i.set([e[4],e[5],e[6],e[0]],t*4),s.set(e[7]),a.set([s.r,s.g,s.b,e[8]],t*4),o.set(e.slice(9,12),t*3)}),t.setAttribute(`aAt`,new nl(r,3)),t.setAttribute(`aP`,new nl(i,4)),t.setAttribute(`aC`,new nl(a,4)),t.setAttribute(`aR`,new nl(o,3)),t.instanceCount=n;let c=new fc(t,function(e){return new dp({transparent:!0,depthWrite:!1,fog:!1,uniforms:e,vertexShader:`attribute vec3 aAt; attribute vec4 aP, aC; attribute vec3 aR; uniform float uT, uLit; varying vec2 vQ; varying vec4 vC; varying float vK;
    void main(){ float k = aP.w, s = aP.y, t = uT * aP.z, size = aP.x, a = aC.a; vec3 p = aAt; vQ = position.xy; vK = k; float ph = s * 6.283;
      if (k < 0.5) { p += vec3(sin(t + ph), sin(t * 0.7 + ph * 2.0), cos(t * 0.8 + ph * 3.0)) * aR; a *= 0.55 + 0.45 * sin(t * 1.9 + ph * 5.0); }
      else if (k < 1.5) { float f = fract(t + s); p.y += f * aR.y; p.x += sin(f * 5.0 + ph) * aR.x * f + aR.z * f * f; size *= 0.45 + 1.1 * f; a *= smoothstep(0.0, 0.18, f) * (1.0 - smoothstep(0.45, 1.0, f)); }
      else if (k < 2.5) { float f = fract(t + s); p.y -= f * aR.y; p.x += sin(f * 7.0 + ph) * aR.x + aR.z * f; p.z += cos(f * 5.0 + ph) * aR.x; a *= smoothstep(0.0, 0.1, f) * (1.0 - smoothstep(0.88, 1.0, f)); float r = f * 9.0 + ph; vQ = vQ; mat2 m = mat2(cos(r), sin(r), -sin(r), cos(r)); vec2 o = m * (position.xy * vec2(1.0, 0.35 + 0.65 * abs(sin(f * 11.0 + ph)))); vec4 c = viewMatrix * modelMatrix * vec4(p, 1.0); c.xy += o * size; gl_Position = projectionMatrix * c; vC = vec4(aC.rgb, a); return; }
      else if (k < 3.5) { p += vec3(sin(t + ph) + sin(t * 0.53 + ph * 3.0), sin(t * 0.9 + ph * 2.0) * 0.6, cos(t * 0.7 + ph)) * aR; a *= pow(0.5 + 0.5 * sin(t * 2.6 + ph * 7.0), 3.0) * (0.25 + 0.75 * uLit); }
      else { a *= uLit * (0.9 + 0.1 * sin(uT * 3.0 + ph) + 0.05 * sin(uT * 11.0 + ph)); }
      vec4 c = viewMatrix * modelMatrix * vec4(p, 1.0); c.xy += position.xy * size; if (k > 3.5) c.z += size * 0.4; gl_Position = projectionMatrix * c; vC = vec4(aC.rgb, a); }`,fragmentShader:`varying vec2 vQ; varying vec4 vC; varying float vK; void main(){ float r = length(vQ), a = vK > 1.5 && vK < 2.5 ? 1.0 - smoothstep(0.8, 1.0, r) : (vK > 3.5 ? pow(max(0.0, 1.0 - r), 2.2) : (vK > 0.5 && vK < 1.5 ? pow(max(0.0, 1.0 - r * r), 1.6) : 1.0 - smoothstep(0.15, 1.0, r)));
      gl_FragColor = vec4(vC.rgb, vC.a * a); if (gl_FragColor.a < 0.004) discard;
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`})}(this.un));c.frustumCulled=!1,c.renderOrder=3,c.name=`env-motes`,this.root.add(c),this.trash.push(t,e,c.material)}this.update(0,0)}backdrop(){let e=innerWidth/innerHeight;if(Math.abs(e-this.aspect)<.01)return;this.aspect=e;let t=document.createElement(`canvas`),n=Math.round(420*e);t.width=n,t.height=420;let r=e8(this.b).screenY(a8.set(this.cx,this.y0,this.back+.8*this.u).clone()),i=new bb(t.getContext(`2d`),n,420,420/13,Math.max(.055,Math.min(.5,r))*420,this.seed);this.W.paint(i,this.sky,this),this.un.uSky.value?.dispose(),this.un.uSky.value=Sb(t)}ground(){let e=this.W.ground,t=this.u,n=(this.vw+5)*t+this.hw*.3,r=this.back-1.5*t,i=this.cz+this.hd+7*t,a=3481,o=new Float32Array(a*3),s=new Uint8Array(a*4),c=new Float32Array(a*2),l=new Uint16Array(20184),u=new q,d=new q(this.W.tint?.(this.sky)??e.tint),f=new q(e.edge),p=new q(`#4a3550`);d.convertLinearToSRGB(),f.convertLinearToSRGB(),p.convertLinearToSRGB();let m=0;for(let a=0;a<=58;a++)for(let h=0;h<=58;h++){let g=a*59+h,_=this.cx+(h/58*2-1)*n,v=r+a/58*(i-r),y=Math.max(0,Math.abs(_-this.cx)-this.hw),b=Math.max(0,Math.abs(v-this.cz)-this.hd),x=Math.hypot(y,b)/t,S=this.gh(_,v)*Math.min(1,x),C=1;for(let[e,n,r]of this.feet){let i=Math.hypot(_-e-r*.1,v-n)/(r*1.25+.12*t);i<1.6&&(C*=1-.42*Math.exp(-i*i*1.7))}C*=1-.2*Math.exp(-x*x*5)*(x>0?1:.4),u.copy(d).lerp(f,Math.min(1,x/6)),u.lerp(p,(1-C)*.9),o.set([_,this.y0+S,v],g*3),s.set([u.r*255,u.g*255,u.b*255,e.code??96],g*4);let w=e.scale??6;c.set([(_-this.cx)/(w*t),(v-this.cz)/(w*t)],g*2),h<58&&a<58&&(l.set([g,g+58+1,g+1,g+1,g+58+1,g+58+2],m),m+=6)}let h=new as;h.setAttribute(`position`,new ho(o,3)),h.setAttribute(`color`,new ho(s,4,!0)),h.setAttribute(`uv`,new ho(c,2)),h.setAttribute(`aBone`,new ho(new Float32Array(a*2),2)),h.setIndex(new ho(l,1)),h.computeVertexNormals();let g=e.water?void 0:xb(e.tex,this.seed,innerWidth*devicePixelRatio>900?1024:512),_=new fc(h,Tb(this.un,e.water?`water`:`ground`,g));_.receiveShadow=!0,_.frustumCulled=!1,_.name=`env-ground`,this.root.add(_),this.trash.push(h,_.material),g&&this.trash.push(g)}update(e,t){this.t=t;let n=this.un;n.uT.value=t,n.uWind.value=a4.reduced?.25:1,n.uLit.value+=((this.sky.night??.25)*.35+.9*this.k-n.uLit.value)*Math.min(1,e*2.5||1);for(let n of this.ticks)n(t,e);for(let r of this.live){r.t+=e,r.wv+=(-170*r.w-9*r.wv)*e,r.w=Math.max(-.35,Math.min(.35,r.w+r.wv*e));let i=r.awake?1:r.o.shut??.55;r.ov+=(90*(i-r.open)-9*r.ov)*e,r.open+=r.ov*e,r.glow+=((r.awake?r.o.glow??1:.06)-r.glow)*Math.min(1,e*3),r.o.move?.(r,t,e);let a=r.s*r.open;i8.setFromEuler(r.rot),r.m.compose(r.pos,i8,a8.set(a*r.scl.x*(1+r.w*.6),a*r.scl.y*(1-r.w),a*r.scl.z*(1+r.w*.6))),r.parent&&r.m.premultiply(r.parent.m);let o=r.m.elements,s=r.i*3;for(let e=0;e<3;e++)n.uB.value[s+e].set(o[e],o[4+e],o[8+e],o[12+e]);n.uG.value[r.i>>2].setComponent(r.i&3,r.glow*(r.o.wake===void 0&&r.o.glow===void 0?n.uLit.value:1))}}progress(e){this.k=e;for(let t of this.live){let n=t.o.wake;if(n===void 0)continue;let r=e+1e-6>=n;r&&!t.awake&&this.t>.5&&(t.kick(.6),this.burst(t,`#ffe2a8`,6,{gravity:.5,life:.9})),t.awake=r}}poke(e){let t=this.b,n=a8.set(t.center[0]-this.hw,t.center[1]-this.bh/2,t.center[2]-this.hd),r=[n.x,n.y,n.z,n.x+t.size[0],n.y+t.size[1],n.z+t.size[2]],i=e.origin,a=e.direction,o=0,s=1e9;for(let[e,t,n]of[[i.x,a.x,0],[i.y,a.y,1],[i.z,a.z,2]]){let i=(r[n]-e)/t,a=(r[n+3]-e)/t;o=Math.max(o,Math.min(i,a)),s=Math.min(s,Math.max(i,a))}if(o<s)return!1;let c,l=1e9;for(let t of this.live){if(!t.o.poke&&!t.o.sfx)continue;s8.center.copy(t.c).applyMatrix4(t.m),s8.radius=Math.max(t.r*t.open,.35*this.u);let n=e.distanceSqToPoint(s8.center);if(n>s8.radius**2)continue;let r=n/s8.radius**2+s8.center.distanceTo(e.origin)*.01;r<l&&(l=r,c=t)}return c?(this.pokes++,c.n++,c.t=0,c.kick(c.o.wake!==void 0&&!c.awake?.4:.8),c.o.sfx&&this.sfx(c.o.sfx,.9+this.rng()*.25),c.o.poke?.(c),!0):!1}dispose(){removeEventListener(`resize`,this.onSize),this.root.removeFromParent(),Eb(...this.trash,this.un.uSky.value),this.trash=[]}},l8=()=>({uv:[],pos:[],nor:[],col:[],bone:[],idx:[],quiet:[]});function u8(e,t,n,r,i,a=!1){let o=n.elements,s=e.pos.length/3,c=t.pos.length/3,l=i.tint?new q(i.tint).convertLinearToSRGB():null,u=i.tk??.5,d=Math.max(.001,t.max[1]);for(let n=0;n<c;n++){let a=t.pos[n*3],s=t.pos[n*3+1],c=t.pos[n*3+2],f=t.nor[n*3],p=t.nor[n*3+1],m=t.nor[n*3+2];e.pos.push(o[0]*a+o[4]*s+o[8]*c+o[12],o[1]*a+o[5]*s+o[9]*c+o[13],o[2]*a+o[6]*s+o[10]*c+o[14]);let h=o[0]*f+o[4]*p+o[8]*m,g=o[1]*f+o[5]*p+o[9]*m,_=o[2]*f+o[6]*p+o[10]*m,v=1/(Math.hypot(h,g,_)||1);e.nor.push(h*v,g*v,_*v);let y=t.col[n*4],b=t.col[n*4+1],x=t.col[n*4+2];if(l&&t.col[n*4+3]<192){let e=(y*.3+b*.59+x*.11)/170;y+=(l.r*255*e-y)*u,b+=(l.g*255*e-b)*u,x+=(l.b*255*e-x)*u}t.uv&&e.uv.push(t.uv[n*2],t.uv[n*2+1]),e.col.push(Math.min(255,y),Math.min(255,b),Math.min(255,x),t.col[n*4+3]),e.bone.push(r,i.sway?i.sway*Math.max(0,s/d)**1.6:0)}for(let n=0;n<t.idx.length;n++)(a?e.quiet:e.idx).push(t.idx[n]+s)}function d8(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new as;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=f8(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=f8(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function f8(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?M:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new ho(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);function p8(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}function m8(e){let t=new Map,n=new Map,r=e.clone();return h8(e,r,function(e,r){t.set(r,e),n.set(e,r)}),r.traverse(function(e){if(!e.isSkinnedMesh)return;let r=t.get(e),i=r.skeleton.bones;e.skeleton=r.skeleton.clone(),e.bindMatrix.copy(r.bindMatrix),e.skeleton.bones=i.map(function(e){return n.get(e)}),e.bind(e.skeleton,e.bindMatrix)}),r}function h8(e,t,n){n(e,t);for(let r=0;r<e.children.length;r++)h8(e.children[r],t.children[r],n)}var g8=class extends _m{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new C8(e)}),this.register(function(e){return new w8(e)}),this.register(function(e){return new T8(e)}),this.register(function(e){return new sx(e)}),this.register(function(e){return new cx(e)}),this.register(function(e){return new lx(e)}),this.register(function(e){return new ex(e)}),this.register(function(e){return new tx(e)}),this.register(function(e){return new nx(e)}),this.register(function(e){return new rx(e)}),this.register(function(e){return new S8(e)}),this.register(function(e){return new ix(e)}),this.register(function(e){return new E8(e)}),this.register(function(e){return new ox(e)}),this.register(function(e){return new ax(e)}),this.register(function(e){return new b8(e)}),this.register(function(e){return new ux(e,y8.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new ux(e,y8.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new dx(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=vh.extractUrlBase(e);a=vh.resolveURL(t,this.path)}else a=vh.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new bm(this.manager);s.setPriority(this.priority),s.setCache(this.cache),s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===fx){try{a[y8.KHR_BINARY_GLTF]=new hx(e)}catch(e){r&&r(e);return}i=JSON.parse(a[y8.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new f5(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case y8.KHR_MATERIALS_UNLIT:a[t]=new x8;break;case y8.KHR_DRACO_MESH_COMPRESSION:a[t]=new gx(i,this.dracoLoader);break;case y8.KHR_TEXTURE_TRANSFORM:a[t]=new _x;break;case y8.KHR_MESH_QUANTIZATION:a[t]=new vx;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function _8(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function v8(e,t,n){let r=e.json.materials[t];return r.extensions&&r.extensions[n]?r.extensions[n]:null}var y8={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DIFFUSE_ROUGHNESS:`KHR_materials_diffuse_roughness`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,KHR_MESHOPT_COMPRESSION:`KHR_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},b8=class{constructor(e){this.parser=e,this.name=y8.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new q(0xffffff);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],en);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:(o=new _h(s)).target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new mh(s),o.distance=c;break;case`spot`:o=new fh(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),o5(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},x8=class{constructor(){this.name=y8.KHR_MATERIALS_UNLIT}getMaterialType(){return xs}extendParams(e,t,n){let r=[];e.color=new q(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],en),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,Et))}return Promise.all(r)}},S8=class{constructor(e){this.parser=e,this.name=y8.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=v8(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},C8=class{constructor(e){this.parser=e,this.name=y8.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return v8(this.parser,e,this.name)===null?null:mp}extendMaterialParams(e,t){let n=v8(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatMap`,n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatRoughnessMap`,n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,`clearcoatNormalMap`,n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let e=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new W(e,e)}return Promise.all(r)}},w8=class{constructor(e){this.parser=e,this.name=y8.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return v8(this.parser,e,this.name)===null?null:mp}extendMaterialParams(e,t){let n=v8(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor===void 0?0:n.diffuseRoughnessFactor,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`diffuseRoughnessMap`,n.diffuseRoughnessTexture)),Promise.all(r)}},T8=class{constructor(e){this.parser=e,this.name=y8.KHR_MATERIALS_DISPERSION}getMaterialType(e){return v8(this.parser,e,this.name)===null?null:mp}extendMaterialParams(e,t){let n=v8(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion===void 0?0:n.dispersion),Promise.resolve()}},E8=class{constructor(e){this.parser=e,this.name=y8.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return v8(this.parser,e,this.name)===null?null:mp}extendMaterialParams(e,t){let n=v8(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceMap`,n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceThicknessMap`,n.iridescenceThicknessTexture)),Promise.all(r)}},ex=class{constructor(e){this.parser=e,this.name=y8.KHR_MATERIALS_SHEEN}getMaterialType(e){return v8(this.parser,e,this.name)===null?null:mp}extendMaterialParams(e,t){let n=v8(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new q(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let e=n.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],en)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenColorMap`,n.sheenColorTexture,Et)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenRoughnessMap`,n.sheenRoughnessTexture)),Promise.all(r)}},tx=class{constructor(e){this.parser=e,this.name=y8.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return v8(this.parser,e,this.name)===null?null:mp}extendMaterialParams(e,t){let n=v8(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,`transmissionMap`,n.transmissionTexture)),Promise.all(r)}},nx=class{constructor(e){this.parser=e,this.name=y8.KHR_MATERIALS_VOLUME}getMaterialType(e){return v8(this.parser,e,this.name)===null?null:mp}extendMaterialParams(e,t){let n=v8(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor===void 0?0:n.thicknessFactor,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`thicknessMap`,n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let i=n.attenuationColor||[1,1,1];return t.attenuationColor=new q().setRGB(i[0],i[1],i[2],en),Promise.all(r)}},rx=class{constructor(e){this.parser=e,this.name=y8.KHR_MATERIALS_IOR}getMaterialType(e){return v8(this.parser,e,this.name)===null?null:mp}extendMaterialParams(e,t){let n=v8(this.parser,e,this.name);return n===null||(t.ior=n.ior===void 0?1.5:n.ior,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},ix=class{constructor(e){this.parser=e,this.name=y8.KHR_MATERIALS_SPECULAR}getMaterialType(e){return v8(this.parser,e,this.name)===null?null:mp}extendMaterialParams(e,t){let n=v8(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor===void 0?1:n.specularFactor,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularIntensityMap`,n.specularTexture));let i=n.specularColorFactor||[1,1,1];return t.specularColor=new q().setRGB(i[0],i[1],i[2],en),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularColorMap`,n.specularColorTexture,Et)),Promise.all(r)}},ax=class{constructor(e){this.parser=e,this.name=y8.EXT_MATERIALS_BUMP}getMaterialType(e){return v8(this.parser,e,this.name)===null?null:mp}extendMaterialParams(e,t){let n=v8(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor===void 0?1:n.bumpFactor,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,`bumpMap`,n.bumpTexture)),Promise.all(r)}},ox=class{constructor(e){this.parser=e,this.name=y8.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return v8(this.parser,e,this.name)===null?null:mp}extendMaterialParams(e,t){let n=v8(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,`anisotropyMap`,n.anisotropyTexture)),Promise.all(r)}},sx=class{constructor(e){this.parser=e,this.name=y8.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},cx=class{constructor(e){this.parser=e,this.name=y8.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},lx=class{constructor(e){this.parser=e,this.name=y8.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},ux=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},dx=class{constructor(e){this.name=y8.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==Sx.TRIANGLES&&e.mode!==Sx.TRIANGLE_STRIP&&e.mode!==Sx.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new K,n=new G,a=new er,s=new G(1,1,1),c=new ul(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));let l=null;for(let e in o)if(e===`_COLOR_0`){let t=o[e];c.instanceColor=new nl(t.array,t.itemSize,t.normalized)}else if(e!==`TRANSLATION`&&e!==`ROTATION`&&e!==`SCALE`){if(l===null){let e=c.geometry;l=new as,l.name=e.name;for(let t in e.attributes)l.setAttribute(t,e.attributes[t]);for(let t in e.morphAttributes)l.morphAttributes[t]=e.morphAttributes[t];e.index!==null&&l.setIndex(e.index),l.morphTargetsRelative=e.morphTargetsRelative;for(let t of e.groups)l.addGroup(t.start,t.count,t.materialIndex);e.boundingBox!==null&&(l.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(l.boundingSphere=e.boundingSphere.clone()),l.drawRange.start=e.drawRange.start,l.drawRange.count=e.drawRange.count,l.userData=Object.assign({},e.userData),c.geometry=l}let t=o[e];l.setAttribute(e,new nl(t.array,t.itemSize,t.normalized))}wi.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},fx=`glTF`,px=12,mx={JSON:0x4e4f534a,BIN:5130562},hx=class{constructor(e){this.name=y8.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,px),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==fx)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-px,i=new DataView(e,px),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===mx.JSON){let r=new Uint8Array(e,px+a,t);this.content=n.decode(r)}else if(r===mx.BIN){let n=px+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},gx=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=y8.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=e5[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=e5[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=Cx[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,en,n)})})}},_x=class{constructor(){this.name=y8.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let t=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*t,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*t,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},vx=class{constructor(){this.name=y8.KHR_MESH_QUANTIZATION}},yx=class extends xp{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},bx=new er,xx=class extends yx{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return bx.fromArray(i).normalize().toArray(i),i}},Sx={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Cx={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},wx={9728:b,9729:C,9984:x,9985:w,9986:S,9987:T},Tx={33071:v,33648:y,10497:_},Ex={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},e5={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},t5={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},n5={CUBICSPLINE:void 0,LINEAR:vt,STEP:_t},r5={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function i5(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new pp({color:0xffffff,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function a5(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function o5(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function s5(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function c5(e){let t,n=e.extensions&&e.extensions[y8.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+l5(n.attributes):e.indices+`:`+l5(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+l5(e.targets[n]);return t}function l5(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function u5(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}var d5=new K,f5=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new _8,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`&&navigator.userAgent!==void 0){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}this.textureLoader=typeof createImageBitmap>`u`||n&&r<17||i&&a<98?new Cm(this.options.manager):new xh(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new bm(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType(`arraybuffer`),(this.options.withCredentials||this.options.crossOrigin===`use-credentials`)&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return a5(i,a,r),o5(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(!(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)})))throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[y8.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(vh.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=Ex[r.type],t=Cx[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new ho(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=Ex[r.type],o=Cx[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new os(f,u/s),t.cache.add(n,c)),p=new ls(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new ho(f,a,d);if(r.sparse!==void 0){let t=Ex.SCALAR,n=Cx[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new ho(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=wx[n.magFilter]||1006,t.minFilter=wx[n.minFilter]||1008,t.wrapS=Tx[n.wrapS]||1e3,t.wrapT=Tx[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1,l;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)l=n.getDependency(`bufferView`,a.bufferView).then(function(e){return new Promise(function(n,r){t.parse(e,n,r)})});else{if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t)});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new _r(e);t.needsUpdate=!0,n(t)}),t.load(vh.resolveURL(e,i.path),a,void 0,r)})})}let u=l.then(function(e){var t;return c===!0&&o.revokeObjectURL(s),o5(e,a),e.userData.mimeType=a.mimeType||((t=a.uri).search(/\.jpe?g($|\?)/i)>0||t.search(/^data\:image\/jpeg/)===0?`image/jpeg`:t.search(/\.webp($|\?)/i)>0||t.search(/^data\:image\/webp/)===0?`image/webp`:t.search(/\.ktx2($|\?)/i)>0||t.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[y8.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[y8.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[y8.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new iu,hs.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new _l,hs.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return pp}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},s=i.extensions||{},c=[];if(s[y8.KHR_MATERIALS_UNLIT]){let e=r[y8.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),c.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new q(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],en),o.opacity=e[3]}n.baseColorTexture!==void 0&&c.push(t.assignTexture(o,`map`,n.baseColorTexture,Et)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),c.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let l=i.alphaMode||r5.OPAQUE;if(l===r5.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===r5.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==xs&&(c.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new W(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==xs&&(c.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==xs){let e=i.emissiveFactor;o.emissive=new q().setRGB(e[0],e[1],e[2],en)}return i.emissiveTexture!==void 0&&a!==xs&&c.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,Et)),Promise.all(c).then(function(){let n=new a(o);return i.name&&(n.name=i.name),o5(n,i),t.associations.set(n,{materials:e}),i.extensions&&a5(r,n,i),n})}createUniqueName(e){let t=cg.sanitizeNodeName(e||``);if(this.nodeNamesUsed.has(t)){let e=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,e),t+`_`+e}return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[y8.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return p5(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=c5(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[y8.KHR_DRACO_MESH_COMPRESSION]?i(o):p5(new as,o,t),o.mode===Sx.TRIANGLE_STRIP?e=e.then(e=>p8(e,1)):o.mode===Sx.TRIANGLE_FAN&&(e=e.then(e=>p8(e,2))),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,o=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?i5(this.cache):this.getDependency(`material`,a[e].material);o.push(t)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(n){let o=n.slice(0,n.length-1),s=n[n.length-1],c=[];for(let n=0,l=s.length;n<l;n++){let l=s[n],u=a[n],d,f=o[n];if(u.mode===Sx.TRIANGLES||u.mode===Sx.TRIANGLE_STRIP||u.mode===Sx.TRIANGLE_FAN||u.mode===void 0){let e=i.isSkinnedMesh===!0,t=l.hasAttribute(`skinIndex`)&&l.hasAttribute(`skinWeight`);e&&t===!1&&console.warn(`THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.`),d=e&&t?new Cc(l,f):new fc(l,f),d.isSkinnedMesh===!0&&d.normalizeSkinWeights()}else if(u.mode===Sx.LINES)d=new nu(l,f);else if(u.mode===Sx.LINE_STRIP)d=new Tl(l,f);else if(u.mode===Sx.LINE_LOOP)d=new ru(l,f);else if(u.mode===Sx.POINTS)d=new lu(l,f);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+u.mode);Object.keys(d.geometry.morphAttributes).length>0&&s5(d,i),d.name=t.createUniqueName(i.name||`mesh_`+e),o5(d,i),u.extensions&&a5(r,d,u),t.assignFinalMaterial(d),c.push(d)}for(let n=0,r=c.length;n<r;n++)t.associations.set(c[n],{meshes:e,primitives:n});if(c.length===1)return i.extensions&&a5(r,c[0],i),c[0];let l=new Ti;i.extensions&&a5(r,l,i),t.associations.set(l,{meshes:e});for(let e=0,t=c.length;e<t;e++)l.add(c[e]);return l})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r)console.warn(`THREE.GLTFLoader: Missing camera parameters.`);else return n.type===`perspective`?t=new uh(En.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new hh(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),o5(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=[],i=[];for(let a=0,o=e.length;a<o;a++){let o=e[a];if(o){r.push(o);let e=new K;n!==null&&e.fromArray(n.array,a*16),i.push(e)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[a])}return new tl(r,i)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new fm(i,void 0,l);return o5(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,d5)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);if(t.userData.pivot!==void 0&&n.length>0){let e=t.userData.pivot,r=n[0];t.pivot=new G().fromArray(e),t.position.x-=e[0],t.position.y-=e[1],t.position.z-=e[2],r.position.set(0,0,0),delete t.userData.pivot}return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if((o=i.isBone===!0?new wc:t.length>1?new Ti:t.length===1?t[0]:new wi)!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),o5(o,i),i.extensions&&a5(n,o,i),i.matrix!==void 0){let e=new K;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);if(!r.associations.has(o))r.associations.set(o,{});else if(i.mesh!==void 0&&r.meshCache.refs[i.mesh]>1){let e=r.associations.get(o);r.associations.set(o,{...e})}return r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new Ti;n.name&&(i.name=r.createUniqueName(n.name)),o5(i,n),n.extensions&&a5(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++){let n=e[t];n.parent===null?i.add(n):i.add(m8(n))}return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof hs||e instanceof _r)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[],c;function l(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}switch(t5[i.path]===t5.weights?(l(e),e.isGroup&&e.children.forEach(l)):s.push(o),t5[i.path]){case t5.weights:c=sm;break;case t5.rotation:c=lm;break;case t5.translation:case t5.scale:c=dm;break;default:c=n.itemSize===1?sm:dm}let u=r.interpolation===void 0?vt:n5[r.interpolation],d=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new c(s[e]+`.`+t5[i.path],t.array,d,u);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=u5(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof lm?xx:yx)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function p5(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=e5[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return sr.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${sr.workingColorSpace}" not supported.`),o5(e,t),function(e,t,n){let r=t.attributes,i=new Sa;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new G(t[0],t[1],t[2]),new G(a[0],a[1],a[2])),e.normalized){let t=u5(Cx[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new G,t=new G;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=u5(Cx[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new So;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:function(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}(e,t.targets,n)})}var m5=new Map,h5=Object.assign({"./worlds/bubble.ts":()=>o(()=>import(`./bubble-FL4LQaWN.js`),[],import.meta.url),"./worlds/cosmic.ts":()=>o(()=>import(`./cosmic-DxKbF_fq.js`),[],import.meta.url),"./worlds/gravity.ts":()=>o(()=>import(`./gravity-6kmmGHXs.js`),[],import.meta.url),"./worlds/light.ts":()=>o(()=>import(`./light-Cvim-E2N.js`),__vite__mapDeps([32,33]),import.meta.url),"./worlds/liquid.ts":()=>o(()=>import(`./liquid-t0K12iz0.js`),__vite__mapDeps([34,33]),import.meta.url),"./worlds/magnet.ts":()=>o(()=>import(`./magnet-DkTM858a.js`),__vite__mapDeps([35,33]),import.meta.url),"./worlds/marble.ts":()=>o(()=>import(`./marble-Czo6k_R_.js`),__vite__mapDeps([36,33]),import.meta.url),"./worlds/particle.ts":()=>o(()=>import(`./particle-C_RfgX_V.js`),__vite__mapDeps([37,33]),import.meta.url),"./worlds/slime.ts":()=>o(()=>import(`./slime-CIPa-xg_.js`),[],import.meta.url),"./worlds/sound.ts":()=>o(()=>import(`./sound-YC8KfMli.js`),__vite__mapDeps([38,33]),import.meta.url)});async function g5(e,t,n){let[{W:r},i]=await Promise.all([h5[`./worlds/${e}.ts`](),function(e){let t=m5.get(e);return t||((t=new g8().loadAsync(`./assets/environments/${e}.glb`).then(async t=>{let n=new Map;if(t.scene.traverse(e=>{if(!e.isMesh)return;let t=e.geometry.attributes,r=t.position,i=t.normal,a=t.color,o=t.uv,s=o&&new Float32Array(r.count*2),c=r.count,l=e.scale.x,u=e.position,d=new Float32Array(c*3),f=new Float32Array(c*3),p=new Uint8Array(c*4),m=[9e9,9e9,9e9],h=[-9e9,-9e9,-9e9];for(let e=0;e<c;e++){s&&(s[e*2]=o.getX(e),s[e*2+1]=o.getY(e)),d[e*3]=r.getX(e)*l+u.x,d[e*3+1]=r.getY(e)*l+u.y,d[e*3+2]=r.getZ(e)*l+u.z,f[e*3]=i.getX(e),f[e*3+1]=i.getY(e),f[e*3+2]=i.getZ(e),p[e*4]=a.getX(e)*255+.5,p[e*4+1]=a.getY(e)*255+.5,p[e*4+2]=a.getZ(e)*255+.5,p[e*4+3]=a.getW(e)*255+.5;for(let t=0;t<3;t++)m[t]=Math.min(m[t],d[e*3+t]),h[t]=Math.max(h[t],d[e*3+t])}n.set(e.userData.name??e.name,{pos:d,nor:f,col:p,uv:s,idx:e.geometry.index.array,min:m,max:h}),e.geometry.dispose()}),[...n.values()].some(e=>e.uv)){let t=n.atlas=await new Cm().loadAsync(`./assets/textures/${e}.webp`);t.flipY=!1,t.colorSpace=Et,t.anisotropy=4}return n})).catch(()=>m5.delete(e)),m5.set(e,t),t)}(e)]),a=new c8(e,r,i,t,n,p4(m4(`${e}${Math.floor((n-1)/5)}`)),p4(m4(e)));return r.build(a),a.finish(),a.root.userData.diorama=a,{root:a.root,mood:a.mood,update:(e,t)=>a.update(e,t),poke:e=>a.poke(e),setProgress:e=>a.progress(e),dispose:()=>a.dispose()}}var _5={sky:`#cfe3e6`,horizon:`#e9dccb`,key:`#fff1dc`,keyIntensity:2.6,keyDir:[-5,10,4],fill:`#dff0ff`,ground:`#e8c9a8`,fillIntensity:.9,fogNear:25,fogFar:70},v5=(e,t)=>{e&&navigator.vibrate?.({tick:8,soft:14,thud:28,success:[20,50,20,50,60]}[t])},y5=class{session;view;env;root=new Ti;busy=!1;queue=[];downs=new Map;off;dead=!1;onChange=()=>{};onWin=()=>{};onStuck=()=>{};paused=!1;stage;mod;level;settings;epoch=0;constructor(e,t,n,r){this.stage=e,this.mod=t,this.level=n,this.settings=r,this.session=new f2(t.puzzle,n,r);let i={settings:r,move:e=>this.move(e),busy:()=>this.busy,sfx:(e,t)=>y3.sfx(e,t),haptic:e=>v5(r.vibration,e)};this.view=t.createView(i),this.view.load(n,this.session.state),this.root.add(this.view.root),this.off=this.bind()}async enter(e=()=>{}){let t=this.view.bounds();this.env=await g5(this.level.world,t,this.level.index).catch(e=>(console.warn(`Scenery failed, playing without it`,e),{root:new Ti,mood:_5,update(){},dispose(){}})),this.dead?this.env.dispose():(this.root.add(this.env.root),this.root.visible=!1,this.stage.scene.add(this.root),await this.stage.warm(),this.dead||(e(),this.root.visible=!0,this.stage.setMood(this.env.mood),this.stage.frame(t,!0),b2.uMeltRadius.value=0,b2.uMeltBase.value=this.base(),this.env.setProgress?.(this.session.progress),this.onChange()))}base(){return .26+.45*this.session.progress}thaw(){let e=b2.uMeltBase.value,t=this.base(),n=this.epoch;h2(.6,r=>{n===this.epoch&&(b2.uMeltBase.value=e+(t-e)*r)}),this.env?.setProgress?.(this.session.progress),y3.intensity(this.session.progress)}move(e){if(this.paused)return!1;if(this.busy)return this.queue.length<2&&this.queue.push(e),!0;let t=this.session.move(e);return t?(this.run(e,t.prev,t.next),!0):!1}async run(e,t,n){this.busy=!0;let r=this.epoch;if(this.view.showHint(null),this.onChange(),this.thaw(),await this.view.play(e,t,n),this.dead||r!==this.epoch)return;if(this.busy=!1,this.session.won){this.queue=[],this.win();return}let i=this.queue.shift();i===void 0?this.session.stuck&&this.onStuck():this.move(i)}async win(){this.busy=!0;let e=this.epoch,t=this.view.focus?.()??new G(...this.view.bounds().center);b2.uMeltOrigin.value.copy(t),y3.sfx(`melt`),v5(this.settings.vibration,`success`),a4.ring(t,`#ffd9a0`,2),h2(this.settings.reducedMotion?.8:2.2,t=>{e===this.epoch&&(b2.uMeltRadius.value=t*40)},m2.in).then(()=>{e===this.epoch&&(b2.uMeltBase.value=1)}),await this.view.win(),!this.dead&&e===this.epoch&&this.onWin()}undo(){return this.busy||!this.session.undo()?!1:(this.view.showHint(null),this.view.sync(this.session.state),this.thaw(),this.onChange(),!0)}restart(){this.epoch++,this.queue=[],this.busy=!1,this.session.restart(),this.view.showHint(null),this.view.sync(this.session.state),b2.uMeltRadius.value=0,this.thaw(),this.onChange()}hint(){if(this.busy||this.session.won)return!1;let e=this.session.hint();return this.view.showHint(e),this.onChange(),e!==null}bind(){let e=this.stage.renderer.domElement,t=t=>n=>{if(this.paused&&t===`down`)return;let r=this.downs.get(n.pointerId);if(t===`down`){y3.unlock();try{e.setPointerCapture(n.pointerId)}catch{}r={x:n.clientX,y:n.clientY,t:performance.now(),travel:0,lx:n.clientX,ly:n.clientY},this.downs.set(n.pointerId,r)}if(!r&&t!==`move`)return;r&&(r.travel+=Math.hypot(n.clientX-r.lx,n.clientY-r.ly),r.lx=n.clientX,r.ly=n.clientY);let i=this.stage.ray(n.clientX,n.clientY);this.view.pointer({type:t,id:n.pointerId,ray:i,x:n.clientX,y:n.clientY,dx:r?n.clientX-r.x:0,dy:r?n.clientY-r.y:0,travel:r?.travel??0,ms:r?performance.now()-r.t:0}),t===`up`&&r&&r.travel<12&&this.env?.poke?.(i),(t===`up`||t===`cancel`)&&this.downs.delete(n.pointerId)},n=[[`pointerdown`,t(`down`)],[`pointermove`,t(`move`)],[`pointerup`,t(`up`)],[`pointercancel`,t(`cancel`)]],r=e=>{this.paused||e.target?.closest?.(`button,input,select,a`)||this.view.key?.(e.key)&&e.preventDefault()};return n.forEach(([t,n])=>e.addEventListener(t,n)),addEventListener(`keydown`,r),()=>{n.forEach(([t,n])=>e.removeEventListener(t,n)),removeEventListener(`keydown`,r)}}update(e,t){this.view.update(e,t),this.env?.update(e,t)}dispose(){this.dead=!0,this.epoch++,this.off(),this.root.removeFromParent(),this.view.dispose(),this.env?.dispose()}},b5=(e,t,n)=>{let r=_g[e],i=r.replace(t,()=>n);i===r&&console.error(`look: ${e} no longer matches, three.js changed`),_g[e]=i};b5(`tonemapping_pars_fragment`,`vec3 CustomToneMapping( vec3 color ) { return color; }`,`
vec3 CustomToneMapping( vec3 c ) {
  c = max( c * toneMappingExposure, vec3( 0.0 ) );
  float p = max( c.r, max( c.g, c.b ) );
  if ( p > 0.7 ) { float q = 1.0 - 0.09 / ( p - 0.4 ); c = mix( c * q / p, vec3( q, q * 0.985, q * 0.95 ), 1.0 - 1.0 / ( 0.09 * ( p - q ) + 1.0 ) ); }
  float l = dot( c, vec3( 0.2126, 0.7152, 0.0722 ) );
  c = max( vec3( 0.0 ), mix( vec3( l ), c, 1.05 ) );
  c += vec3( 0.010, 0.003, 0.012 ) * exp( -l * 9.0 );
  c *= mix( vec3( 1.0 ), vec3( 1.02, 1.0, 0.965 ), smoothstep( 0.1, 0.7, l ) );
  return min( c * mix( 0.9, 1.0, smoothstep( 0.0, 0.22, l ) ), vec3( 1.0 ) );
}`),b5(`shadowmap_pars_fragment`,/vec2 texelSize = vec2\( 1\.0 \) \/ shadowMapSize;[\s\S]*?\) \* 0\.2;/,`
  vec2 texel = 1.0 / shadowMapSize; float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
  if ( shadowRadius < 1.5 ) {
    shadow = 0.25 * ( texture( shadowMap, vec3( shadowCoord.xy + texel * vec2( 0.9, 0.4 ), shadowCoord.z ) ) + texture( shadowMap, vec3( shadowCoord.xy + texel * vec2( -0.4, 0.9 ), shadowCoord.z ) )
      + texture( shadowMap, vec3( shadowCoord.xy + texel * vec2( -0.9, -0.4 ), shadowCoord.z ) ) + texture( shadowMap, vec3( shadowCoord.xy + texel * vec2( 0.4, -0.9 ), shadowCoord.z ) ) );
  } else {
    float high = 0.0, sum = 0.0;
    for ( int i = 0; i < 4; i ++ ) high += 1.0 - texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( i, 4, phi ) * shadowRadius * texel, shadowCoord.z - ${(.8/48).toFixed(5)} ) );
    vec2 r = texel * shadowRadius * mix( 0.3, 1.0, high * 0.25 );
    for ( int i = 0; i < 10; i ++ ) sum += texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( i, 10, phi ) * r, shadowCoord.z ) );
    shadow = sum * 0.1;
  }`);var x5=()=>{let e=new as;return e.setAttribute(`position`,new ho(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),e},S5=class{scene=new sa;pmrem;rt;sig=``;m=new dp({side:1,depthWrite:!1,toneMapped:!1,uniforms:{uKey:{value:new q},uFill:{value:new q},uGround:{value:new q},uDir:{value:new G}},vertexShader:`varying vec3 d; void main() { d = position; gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 ); }`,fragmentShader:`varying vec3 d; uniform vec3 uKey, uFill, uGround, uDir;
      float box( vec3 v, vec3 c, vec2 half_, float soft ) { vec3 f = normalize( c ), r = normalize( cross( vec3( 0.0, 1.0, 0.0 ), f ) ), u = cross( f, r ); float z = dot( v, f ); vec2 p = abs( vec2( dot( v, r ), dot( v, u ) ) / max( z, 1e-3 ) ) - half_; return step( 0.0, z ) * ( 1.0 - smoothstep( 0.0, soft, max( p.x, p.y ) ) ); }
      void main() { vec3 v = normalize( d ); float y = v.y;
        vec3 c = mix( uGround * 0.34, uFill * 0.34, smoothstep( -0.35, 0.5, y ) );
        c = mix( c, uKey * 0.5, 0.55 * exp( -y * y * 14.0 ) * ( 0.5 + 0.5 * dot( v, normalize( vec3( uDir.x, 0.0, uDir.z ) + 1e-4 ) ) ) );
        c *= 1.0 - 0.5 * exp( -pow( ( y - 0.32 ) * 5.0, 2.0 ) );
        vec3 k = normalize( uDir );
        float w = box( v, k, vec2( 0.42, 0.34 ), 0.05 ); vec3 f = normalize( k ), r = normalize( cross( vec3( 0.0, 1.0, 0.0 ), f ) );
        w *= smoothstep( 0.012, 0.03, abs( dot( v, r ) / max( dot( v, f ), 1e-3 ) ) );            // a window bar in every highlight
        c += uKey * 9.0 * w;
        c += uFill * 1.9 * box( v, vec3( -k.x, 0.55, -0.4 * k.z ), vec2( 0.26, 0.6 ), 0.12 );
        c += mix( uFill, uKey, 0.5 ) * 8.5 * box( v, vec3( 0.05, 1.0, 0.16 ), vec2( 0.5, 0.17 ), 0.05 );   // overhead bank: the wet stripe on every rounded top edge
        c += uFill * 0.9 * box( v, vec3( 0.0, 0.5, -1.0 ), vec2( 1.1, 0.1 ), 0.1 );
        gl_FragColor = vec4( c, 1.0 ); }`});renderer;constructor(e){this.renderer=e,this.pmrem=new v_(e),this.scene.add(new fc(new tp(10,32,16),this.m))}build(e,t,n,r){let i=e+t+n+r;if(i===this.sig&&this.rt)return this.rt.texture;this.sig=i;let a=this.m.uniforms;return a.uKey.value.set(e),a.uFill.value.set(t),a.uGround.value.set(n),a.uDir.value.set(...r).normalize(),this.rt?.dispose(),this.rt=this.pmrem.fromScene(this.scene,.012),this.rt.texture}reset(){this.pmrem=new v_(this.renderer),this.rt=void 0,this.sig=``}},C5=`varying vec2 uv_; void main() { uv_ = position.xy * 0.5 + 0.5; gl_Position = vec4( position.xy, 0.0, 1.0 ); }`,w5=(e,t,n=!1)=>new dp({vertexShader:C5,fragmentShader:`varying vec2 uv_;
${e}`,uniforms:t,depthTest:!1,depthWrite:!1,blending:0,toneMapped:n}),T5=class{focus=new W(.3,.75);tint=new q(`#fff`);saturation=1;contrast=1;vignette=.26;bloom=.8;scene=new sa;cam=new hh(-1,1,1,-1,0,1);quad;main;a;b;c;d;spec;pre=w5(`
    uniform sampler2D tMap; uniform vec2 uTexel;
    #ifdef AO
      uniform highp sampler2D tDepth; uniform mat4 uProj, uInv;
      vec3 at( vec2 p ) { vec4 h = uInv * vec4( vec3( p, textureLod( tDepth, p, 0.0 ).r ) * 2.0 - 1.0, 1.0 ); return h.xyz / h.w; }
    #endif
    void main() { vec4 s = vec4( 0.0 ); // clamp keeps one hot texel from flickering
      for ( int i = 0; i < 4; i ++ ) { vec4 t = texture2D( tMap, uv_ + ( vec2( i & 1, i >> 1 ) * 2.0 - 1.0 ) * uTexel ); s.rgb += min( t.rgb, vec3( 4.0 ) ) * clamp( 1.0 - t.a, 0.0, 1.0 ); }
      float ao = 0.0;
      #ifdef AO
        vec3 P = at( uv_ ); vec2 e = uTexel * 2.0;
        vec3 l = P - at( uv_ - vec2( e.x, 0.0 ) ), r = at( uv_ + vec2( e.x, 0.0 ) ) - P, dn = P - at( uv_ - vec2( 0.0, e.y ) ), u = at( uv_ + vec2( 0.0, e.y ) ) - P;
        vec3 n = normalize( cross( abs( l.z ) < abs( r.z ) ? l : r, abs( dn.z ) < abs( u.z ) ? dn : u ) );
        float phi = fract( 52.9829189 * fract( dot( gl_FragCoord.xy, vec2( 0.06711056, 0.00583715 ) ) ) ) * 6.2832; const float R = 0.62;
        vec2 rad = R * 0.5 * vec2( uProj[0][0], uProj[1][1] ) / max( -P.z, 0.1 );
        for ( int i = 0; i < 9; i ++ ) { float k = ( float( i ) + 0.5 ) / 9.0, th = float( i ) * 2.39996 + phi; vec3 v = at( uv_ + vec2( cos( th ), sin( th ) ) * rad * k ) - P; float dd = dot( v, v );
          ao += max( 0.0, dot( v, n ) - 0.012 * -P.z * 0.1 ) / ( dd + 0.02 ) * max( 0.0, 1.0 - dd / ( R * R ) ); }
        ao = min( 1.0, ao * 0.085 ) * step( P.z, 0.0 ) * ( 1.0 - smoothstep( 40.0, 70.0, -P.z ) );
      #endif
      gl_FragColor = vec4( s.rgb * 0.25, ao ); }`,{tMap:{value:null},tDepth:{value:null},uTexel:{value:new W},uProj:{value:new K},uInv:{value:new K}});blur=w5(`uniform sampler2D tMap; uniform vec2 uStep; // 13-tap gaussian in 7 bilinear reads
    void main() { gl_FragColor = texture2D( tMap, uv_ ) * 0.1964826 + ( texture2D( tMap, uv_ + uStep * 1.4117647 ) + texture2D( tMap, uv_ - uStep * 1.4117647 ) ) * 0.2969069
      + ( texture2D( tMap, uv_ + uStep * 3.2941176 ) + texture2D( tMap, uv_ - uStep * 3.2941176 ) ) * 0.0944704 + ( texture2D( tMap, uv_ + uStep * 5.1764706 ) + texture2D( tMap, uv_ - uStep * 5.1764706 ) ) * 0.0103814; }`,{tMap:{value:null},uStep:{value:new W}});comp=w5(`uniform sampler2D tMap, tGlow, tSoft; uniform vec4 uFocus; uniform vec3 uTint; uniform vec4 uLook; // sat, contrast, vignette, bloom
    void main() { vec4 s = texture2D( tMap, uv_ ), g = texture2D( tGlow, uv_ ); vec3 c = s.rgb;
      #ifdef TILT
        float off = max( uFocus.x - uv_.y, uv_.y - uFocus.y ); c = mix( c, texture2D( tSoft, uv_ ).rgb, smoothstep( 0.0, 0.3, off ) );
      #endif
      #ifdef AO
        c *= mix( vec3( 1.0 ), vec3( 0.36, 0.25, 0.30 ), clamp( g.a, 0.0, 1.0 ) * clamp( s.a, 0.0, 1.0 ) );
      #endif
      c += g.rgb * uLook.w; c *= uTint;
      gl_FragColor = vec4( c, 1.0 );
      #include <tonemapping_fragment>
      vec3 o = gl_FragColor.rgb; float l = dot( o, vec3( 0.2126, 0.7152, 0.0722 ) );
      o = mix( vec3( l ), o, uLook.x ); o = max( vec3( 0.0 ), ( o - 0.2 ) * uLook.y + 0.2 );
      vec2 q = ( uv_ - 0.5 ) * vec2( 1.0, 0.9 ); o *= mix( vec3( 1.0 ), vec3( 0.62, 0.52, 0.60 ), uLook.z * smoothstep( 0.12, 0.62, dot( q, q ) * 1.7 ) );
      gl_FragColor.rgb = o;
      #include <colorspace_fragment>
      gl_FragColor.rgb += ( fract( 52.9829189 * fract( dot( gl_FragCoord.xy, vec2( 0.06711056, 0.00583715 ) ) ) ) - 0.5 ) / 255.0; }`,{tMap:{value:null},tGlow:{value:null},tSoft:{value:null},uFocus:{value:new vr},uTint:{value:this.tint},uLook:{value:new vr}},!0);constructor(){this.quad=new fc(x5(),this.comp),this.quad.frustumCulled=!1,this.scene.add(this.quad)}setup(e,t,n,r){if(this.main&&this.main.width===t&&this.main.height===n&&this.spec===r)return!0;if(this.free(),!e.extensions.has(`EXT_color_buffer_half_float`)&&!e.extensions.has(`EXT_color_buffer_float`))return!1;let i={type:N,minFilter:C,magFilter:C,depthBuffer:!1},a=e=>new br(Math.max(1,Math.round(t*e)),Math.max(1,Math.round(n*e)),i),o=r.ao?.5:.25;this.main=new br(t,n,{...i,depthBuffer:!0,samples:Math.min(r.samples,e.capabilities.maxSamples)}),r.ao&&(this.main.depthTexture=new pu(t,n,j)),this.a=a(o),this.b=a(o),r.tilt&&(this.c=a(.5),this.d=a(.5)),this.spec=r;let s=(e,t)=>{e.defines=Object.fromEntries(Object.entries(t).filter(e=>e[1]).map(e=>[e[0],1])),e.needsUpdate=!0};s(this.pre,{AO:r.ao}),s(this.comp,{AO:r.ao,TILT:r.tilt}),e.setRenderTarget(this.main);let c=e.getContext(),l=c.checkFramebufferStatus(c.FRAMEBUFFER)===c.FRAMEBUFFER_COMPLETE;return e.setRenderTarget(null),!l&&!c.isContextLost()&&this.free(),l}get target(){return this.main??null}draw(e,t,n){this.quad.material=t,e.setRenderTarget(n),e.render(this.scene,this.cam)}soften(e,t,n,r,i){let a=this.blur.uniforms;a.tMap.value=t.texture,a.uStep.value.set(i/n.width,0),this.draw(e,this.blur,n),a.tMap.value=n.texture,a.uStep.value.set(0,i/n.height),this.draw(e,this.blur,r)}render(e,t,n){let r=this.main,i=this.pre.uniforms,a=this.comp.uniforms,o=r.height/1e3,s=Math.min(r.width,r.height)/1e3;e.setRenderTarget(r),e.render(t,n),i.tMap.value=r.texture,i.tDepth.value=r.depthTexture,i.uTexel.value.set(1/r.width,1/r.height),i.uProj.value.copy(n.projectionMatrix),i.uInv.value.copy(n.projectionMatrixInverse),this.draw(e,this.pre,this.a),this.soften(e,this.a,this.b,this.a,this.spec.ao?Math.max(1,1.5*o):Math.max(1,1.4*o)),this.c&&this.d&&(this.soften(e,r,this.c,this.d,Math.max(.7,s)),a.tSoft.value=this.d.texture),a.tMap.value=r.texture,a.tGlow.value=this.a.texture,a.uFocus.value.set(this.focus.x,this.focus.y,0,0),a.uLook.value.set(this.saturation,this.contrast,this.vignette,this.bloom),this.draw(e,this.comp,null)}free(){for(let e of[this.main,this.a,this.b,this.c,this.d])e?.depthTexture?.dispose(),e?.dispose();this.main=this.c=this.d=void 0}},E5={low:{dpr:1,maxPixels:14e5,post:!1,samples:0,ao:!1,tilt:!1,shadow:1024},medium:{dpr:1.5,maxPixels:26e5,post:!0,samples:4,ao:!1,tilt:!1,shadow:1536},high:{dpr:2,maxPixels:42e5,post:!0,samples:4,ao:!0,tilt:!0,shadow:2048}},e7=[[`high`,1],[`high`,.85],[`high`,.7],[`medium`,1],[`medium`,.8],[`low`,1],[`low`,.8],[`low`,.65]],t7=21.5,n7=17.6,r7=90,i7=class{i;n=-40;sum=0;good=0;need=8;anchor=-1;anchorMs=0;climbed=!1;locked=!1;constructor(e){this.i=e7.findIndex(t=>t[0]===e)}get tier(){return e7[this.i][0]}get scale(){return e7[this.i][1]}go(e){return this.i=e,this.n=-40,this.sum=0,this.good=0,!0}sample(e){if(this.locked||e>250||++this.n<=0||(this.sum+=e,this.n<r7))return!1;let t=this.sum/this.n;if(this.n=0,this.sum=0,t>t7){if(this.climbed&&=(this.need*=3,!1),this.anchor<0)this.anchor=this.i,this.anchorMs=t;else if(this.i-this.anchor>=3&&t>this.anchorMs*.92)return this.locked=!0,this.go(this.anchor);return this.i<e7.length-1&&this.go(this.i+1)}return this.anchor=-1,t>n7?(this.good=0,!1):++this.good>=this.need&&this.i>0&&(this.climbed=!0,this.go(this.i-1))}},a7=3.2,o7=.24,s7=class{renderer;scene=new sa;camera=new uh(32,1,.5,200);key=new _h(`#fff1dc`,2.6);fill=new Tm(`#dff0ff`,`#e8c9a8`,.9);insets={top:90,bottom:110,left:16,right:16};safe={top:0,bottom:0,left:0,right:0};tier=`high`;post=new T5;lost=!1;w=1;h=1;look=new G;pos=new G(0,9,9);want={pos:new G(0,9,9),look:new G};shakeT=0;bounds;studio;back=function(){let e=new dp({depthTest:!1,depthWrite:!1,uniforms:{uSky:{value:new q},uHor:{value:new q},uKey:{value:new q},uSide:{value:-.5}},vertexShader:`varying vec2 p; void main() { p = position.xy; gl_Position = vec4( position.xy, 1.0, 1.0 ); }`,fragmentShader:`varying vec2 p; uniform vec3 uSky, uHor, uKey; uniform float uSide;
      void main() { float g = smoothstep( -0.5, 1.15, p.y + 0.12 * p.x * sign( uSide ) ); vec3 c = mix( uHor, uSky, g );
        c = mix( c, uKey, 0.34 * exp( -1.3 * dot( p - vec2( uSide, 0.75 ), p - vec2( uSide, 0.75 ) ) ) ); c *= 1.0 - 0.16 * smoothstep( -0.2, -1.1, p.y );
        gl_FragColor = vec4( c, 1.0 );
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),t=new fc(x5(),e);return t.frustumCulled=!1,t.renderOrder=-1e4,t.name=`backdrop`,t}();mood;gov;lastT=0;fitted=``;probe;calm=!1;asked=``;tick=0;usePost=!1;caster=new ug;ndc=new W;off=new G;sph=new pg;orb={on:!1,yaw:0,pitch:0,zoom:1,y:0,p:0,z:1};constructor(e){let t=this.renderer=new d2({canvas:e,antialias:!0,powerPreference:`high-performance`});t.toneMapping=5,t.shadowMap.enabled=!0,t.shadowMap.type=1,t.info.autoReset=!1,this.studio=new S5(t),this.key.castShadow=!0,this.key.shadow.bias=-3e-4,this.key.shadow.normalBias=.028,this.key.position.set(-5,10,4),this.probe=document.createElement(`div`),this.probe.style.cssText=`position:fixed;visibility:hidden;pointer-events:none;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)`,document.body.append(this.probe),this.scene.add(this.key,this.key.target,this.fill,this.back,a4.group),this.setMood({sky:`#cfe3e6`,horizon:`#e9dccb`,key:`#fff1dc`,keyIntensity:2.6,keyDir:[-5,10,4],fill:`#dff0ff`,ground:`#e8c9a8`,fillIntensity:.9,fogNear:25,fogFar:70}),this.reducedMotion=matchMedia(`(prefers-reduced-motion: reduce)`).matches,this.resize(),addEventListener(`resize`,()=>this.resize()),addEventListener(`orientationchange`,()=>{for(let e of[60,350,800])setTimeout(()=>this.resize(),e)}),e.addEventListener(`webglcontextlost`,()=>{this.lost=!0,this.post.free(),this.key.shadow.map?.dispose(),this.key.shadow.map=null}),e.addEventListener(`webglcontextrestored`,()=>{this.lost=!1,this.studio.reset(),this.light(),this.resize()})}get reducedMotion(){return this.calm}set reducedMotion(e){this.calm=e,a4.reduced=e}setQuality(e){if(e!==this.asked){if(this.asked=e,e===`auto`){let e=this.renderer.getContext(),t=e.getExtension(`WEBGL_debug_renderer_info`),n=navigator,r=matchMedia(`(pointer: coarse)`).matches||/Mobi|Android|iPhone|iPad/.test(n.userAgent);this.gov=new i7(function(e){let t=e.gpu.toLowerCase();return/swiftshader|llvmpipe|basic render|software/.test(t)||e.cores<=2||(e.memory??8)<=2||/adreno.*\b[345]\d\d\b|adreno.*\b6[01]\d\b|mali-(4|t|g3|g5)|powervr|videocore/.test(t)?`low`:e.mobile||/intel.*(hd|uhd) graphics|intel\(r\) graphics/.test(t)||e.cores<=4?`medium`:`high`}({gpu:String(e.getParameter(t?t.UNMASKED_RENDERER_WEBGL:e.RENDERER)),cores:n.hardwareConcurrency||4,memory:n.deviceMemory,mobile:r})),this.tier=this.gov.tier}else this.gov=void 0,this.tier=e;this.resize()}}setMood(e){this.mood=e,this.scene.background=new q(e.sky),this.scene.fog=new oa(e.horizon,e.fogNear,e.fogFar),this.key.color.set(e.key),this.key.intensity=e.keyIntensity,this.fill.color.set(e.fill),this.fill.groundColor.set(e.ground),this.fill.intensity=e.fillIntensity*.5,this.renderer.toneMappingExposure=(e.exposure??1)*.96;let t=this.back.material.uniforms;t.uSky.value.set(e.sky),t.uHor.value.set(e.horizon),t.uKey.value.set(e.key),t.uSide.value=e.keyDir[0]<0?-.55:.55;let n=this.post;n.tint.set(e.tint??`#fff`),n.saturation=e.saturation??1,n.contrast=e.contrast??1,n.vignette=e.vignette??.26,n.bloom=e.bloom??.8,this.bounds?this.frame(this.bounds):this.light()}light(){let e=this.mood;if(!e)return;this.scene.environment=this.studio.build(e.key,e.fill,e.ground,e.keyDir),this.scene.environmentIntensity=e.env??.42;let t=this.bounds,n=t?.center??[0,0,0],r=t?.size??[8,2,8],i=E5[this.tier].shadow,a=`${n}|${r}|${e.keyDir}|${i}`;if(a===this.fitted)return;this.fitted=a,this.key.target.position.set(...n),this.key.position.set(...e.keyDir).normalize().multiplyScalar(24).add(this.key.target.position),this.key.target.updateMatrixWorld(),this.key.updateMatrixWorld();let o=this.key.shadow.camera,s=new G,c=new G(1e9,1e9),l=new G(-1e9,-1e9);o.position.copy(this.key.position),o.lookAt(this.key.target.position),o.updateMatrixWorld();for(let e=0;e<8;e++)s.set(n[0]+(e&1?1:-1)*(r[0]/2+a7),n[1]+(e&2?r[1]/2+1.6:-r[1]/2-.6),n[2]+(e&4?1:-1)*(r[2]/2+a7)).applyMatrix4(o.matrixWorldInverse),c.min(s),l.max(s);o.left=c.x,o.right=l.x,o.bottom=c.y,o.top=l.y,o.near=0,o.far=48,o.updateProjectionMatrix();let u=this.key.shadow;u.mapSize.x!==i&&(u.mapSize.set(i,i),u.map?.depthTexture?.dispose(),u.map?.dispose(),u.map=null),u.radius=this.tier===`low`?1:Math.max(1.6,o7*i/Math.max(l.x-c.x,l.y-c.y))}resize(e=!0){let t=this.w=innerWidth,n=this.h=innerHeight,r=E5[this.tier],i=getComputedStyle(this.probe);this.safe={top:parseFloat(i.paddingTop)||0,right:parseFloat(i.paddingRight)||0,bottom:parseFloat(i.paddingBottom)||0,left:parseFloat(i.paddingLeft)||0},t&&n&&!this.lost&&(this.size(t,n,Math.min(devicePixelRatio,r.dpr,Math.sqrt(r.maxPixels/(t*n)))*(this.gov?.scale??1)),this.camera.aspect=t/n,this.camera.updateProjectionMatrix(),this.light(),e&&this.bounds&&this.frame(this.bounds,!0))}size(e,t,n){this.renderer.setPixelRatio(n),this.renderer.setSize(e,t);let r=this.renderer.domElement,i=E5[this.tier];b2.uGlowMask.value=+(this.usePost=i.post&&this.post.setup(this.renderer,r.width,r.height,i))}frame(e,t=!1){this.bounds=e,this.light();let n=new G(...e.center),r=e.pitch*Math.PI/180,i=new G(0,Math.sin(r),Math.cos(r)),a=this.camera.clone(),o=new G,s=this.h,c=this.w,l=this.safe,u=this.orb.on?{top:28+l.top,bottom:28+l.bottom,left:28+l.left,right:28+l.right}:this.insets,d=2,f=90,p=(t,r)=>{a.position.copy(n).add(r).addScaledVector(i,t),a.lookAt(n.clone().add(r)),a.updateMatrixWorld();let l=9e9,u=-9e9,d=9e9,f=-9e9;for(let t=0;t<8;t++){o.set(n.x+(t&1?.5:-.5)*e.size[0],n.y+(t&2?.5:-.5)*e.size[1],n.z+(t&4?.5:-.5)*e.size[2]).project(a);let r=(o.x*.5+.5)*c,i=(.5-o.y*.5)*s;l=Math.min(l,r),u=Math.max(u,r),d=Math.min(d,i),f=Math.max(f,i)}return{x0:l,x1:u,y0:d,y1:f}},m=new G;for(let e=0;e<22;e++){let e=(d+f)/2,t=p(e,m);t.x1-t.x0>c-u.left-u.right||t.y1-t.y0>s-u.top-u.bottom?d=e:f=e}let h=new G(0,Math.cos(r),-Math.sin(r)),g=new G;for(let e=0;e<4;e++){let e=p(f,g),t=(e.y0+e.y1)/2-(u.top+s-u.bottom)/2,n=2*f*Math.tan(this.camera.fov*Math.PI/360)/s;g.addScaledVector(h,-t*n),g.x+=((e.x0+e.x1)/2-(u.left+c-u.right)/2)*n}let _=p(f,g);this.post.focus.set(1-_.y1/s-.02,1-_.y0/s+.02);let v=this.mood,y=this.scene.fog;v&&y&&(y.near=Math.max(v.fogNear,f+e.size[2]/2),y.far=y.near+v.fogFar-v.fogNear),this.want.look.copy(n).add(g),this.want.pos.copy(this.want.look).addScaledVector(i,f),t&&this.snap()}snap(){this.pos.copy(this.want.pos),this.look.copy(this.want.look),this.place(0,0)}aim(e,t,n=!1){this.bounds=void 0,this.post.focus.set(.22,.8),this.light(),this.want.pos.copy(e),this.want.look.copy(t),n&&this.snap()}nudge(e=1){this.calm||(this.shakeT=Math.min(1,this.shakeT+e*.3))}orbit(e){let t=this.orb;t.on=e,e||(t.yaw=t.pitch=0,t.zoom=1),this.bounds&&this.frame(this.bounds)}orbitBy(e,t){let n=this.orb;n.on&&(n.yaw-=e*.007,this.sph.setFromVector3(this.off.copy(this.want.pos).sub(this.want.look)),n.pitch=En.clamp(n.pitch-t*.006,.08-this.sph.phi,1.47-this.sph.phi))}zoomBy(e){this.orb.on&&(this.orb.zoom=En.clamp(this.orb.zoom/e,.35,1.7))}async capture(e,t){let{fov:n,aspect:r}=this.camera,i=this.renderer.getPixelRatio(),a=this.renderer.capabilities.maxTextureSize,o=e/t;e=Math.min(e,a),t=Math.min(t,a),o<r&&!this.orb.on&&(this.camera.fov=2*Math.atan(Math.tan(n*Math.PI/360)*r/o)*(180/Math.PI)),this.camera.aspect=o,this.camera.updateProjectionMatrix();try{return this.size(e,t,1),this.draw(!0),new Promise((e,t)=>this.renderer.domElement.toBlob(n=>n?e(n):t(Error(`capture failed`)),`image/png`))}finally{this.camera.fov=n,this.camera.aspect=this.w/this.h,this.camera.updateProjectionMatrix(),this.size(this.w,this.h,i),this.draw(!0)}}ray(e,t){return this.caster.setFromCamera(this.ndc.set(e/this.w*2-1,1-t/this.h*2),this.camera),this.caster.ray.clone()}place(e,t){let n=this.orb,r=1-Math.exp(-e*10);n.y+=(n.yaw-n.y)*r,n.p+=(n.pitch-n.p)*r,n.z+=(n.zoom-n.z)*r;let i=this.off.copy(this.pos).sub(this.look);this.sph.setFromVector3(i),this.sph.theta+=n.y,this.sph.phi=En.clamp(this.sph.phi+n.p,.02,1.52),this.sph.radius*=n.z,!this.calm&&!n.on&&(this.sph.theta+=Math.sin(t*.31)*.007,this.sph.phi+=Math.sin(t*.23+1)*.004,this.sph.radius*=1+Math.sin(t*.4)*.0025),this.camera.position.setFromSpherical(this.sph).add(this.look),this.camera.lookAt(this.look.x+Math.sin(t*40)*.04*this.shakeT,this.look.y+Math.cos(t*33)*.04*this.shakeT,this.look.z),this.camera.updateMatrixWorld()}update(e,t){let n=1-Math.exp(-e*4);if(this.pos.lerp(this.want.pos,n),this.look.lerp(this.want.look,n),this.shakeT*=Math.exp(-e*6),this.place(e,t),b2.uMeltTime.value=t,a4.update(e),this.gov){let e=performance.now(),t=e-this.lastT;this.lastT=e,!document.hidden&&this.gov.sample(t)&&(this.tier=this.gov.tier,this.resize(!1))}}async warm(){if(this.lost)return;this.renderer.setRenderTarget(this.usePost?this.post.target:null);let e=this.renderer.compileAsync(this.scene,this.camera);this.renderer.setRenderTarget(null),await e}draw(e=!1){let t=this.renderer.shadowMap;t.autoUpdate=!1,t.needsUpdate=e||this.tier===`high`||!this.key.shadow.map||(++this.tick&1)==1,this.renderer.info.reset(),this.usePost?this.post.render(this.renderer,this.scene,this.camera):this.renderer.render(this.scene,this.camera)}render(){this.lost||this.draw()}},c7={pip:{fur:[`#E39A4C`,`#FBE6C6`,`#8A4B2E`],pink:`#F0A08C`,iris:[`#4A2415`,`#C9772F`],lid:2,strands:78,hold:`R`},bram:{fur:[`#9A5F36`,`#EBC893`,`#6E3F25`],pink:`#C98A6A`,iris:[`#2B1710`,`#8A5222`],lid:0,strands:66},fennel:{fur:[`#EFC98C`,`#FFF4DF`,`#9B6238`],pink:`#EFA899`,iris:[`#23391F`,`#8DB34A`],lid:0,strands:84,hold:`L`},otto:{fur:[`#7E5139`,`#EBCFA6`,`#55342A`],pink:`#C98A7A`,iris:[`#24140F`,`#7A4A2A`],lid:0,strands:96,hold:`R`},mallow:{fur:[`#FBF3E6`,`#F3D3C0`,`#6F5566`],pink:`#F2A3A3`,iris:[`#1E3A44`,`#4FA9B5`],lid:1,strands:60,curl:1,legs:1.1},iris:{fur:[`#E3A3A0`,`#FFF0E0`,`#8E3F5E`],pink:`#F28D93`,iris:[`#4A1F4F`,`#C46AA0`],lid:0,strands:90,legs:.6},rivet:{fur:[`#C9A98A`,`#F7E6CD`,`#3F506E`],pink:`#E79C8E`,iris:[`#182844`,`#5B8FD0`],lid:1,strands:84,hold:`R`},gloop:{fur:[`#BFDCB8`,`#F8F4E0`,`#86B596`],pink:`#E8A79A`,iris:[`#2A3A22`,`#B08A3E`],lid:0,strands:88,legs:.4},lark:{fur:[`#C9779F`,`#FFE6BF`,`#8A4275`],pink:`#F29CA6`,iris:[`#33152F`,`#D98A35`],lid:1,strands:82},nova:{fur:[`#4A4583`,`#CDBFE6`,`#262148`],pink:`#C77FA6`,iris:[`#2A1E52`,`#F0B550`],lid:0,strands:82,stars:1}},l7={pip:{tempo:1.25,bounce:1.1,sway:.7,blink:3,look:2.2,lid:.95,spring:1.1,ear:0,smile:.75},bram:{tempo:.75,bounce:.8,sway:.9,blink:4.4,look:3.6,lid:.82,spring:1.2,ear:0,smile:.45},fennel:{tempo:1.1,bounce:.8,sway:.6,blink:3.6,look:1.5,lid:.92,spring:.7,ear:-.05,smile:.5},otto:{tempo:1.35,bounce:1,sway:1.5,blink:3.2,look:2,lid:.92,spring:.9,ear:0,smile:.95},mallow:{tempo:.7,bounce:.9,sway:.5,blink:3.4,look:3,lid:.8,spring:.6,ear:.08,smile:.35},iris:{tempo:.8,bounce:.5,sway:.5,blink:5,look:2.8,lid:.85,spring:.7,ear:0,smile:.6,soft:.05},rivet:{tempo:1.5,bounce:.6,sway:.4,blink:2.2,look:1.2,lid:.98,spring:1.4,ear:0,smile:.3},gloop:{tempo:.42,bounce:1.4,sway:.9,blink:5.5,look:5,lid:.62,spring:.35,ear:0,smile:.6,soft:.14},lark:{tempo:1.6,bounce:.9,sway:1.1,blink:2.6,look:1.3,lid:.95,spring:1,ear:-.05,smile:.7},nova:{tempo:.6,bounce:.7,sway:.6,blink:4.6,look:4,lid:.78,spring:.6,ear:.03,smile:.5}},u7=`
attribute vec4 aC, aX; uniform float uShells, uLen, uCurl, uTime; uniform vec3 uWind;
varying vec3 vRest; varying vec4 vC; varying vec3 vX; varying float vKind, vH, vFurL;`,d7=`
vKind = floor(aX.x * 255.0 + 0.5); vX = aX.yzw; vC = aC; vRest = position; vFurL = aC.a * 0.14 * uLen; vH = uShells > 1.5 ? float(gl_InstanceID) / (uShells - 1.0) : 0.0;
if (vKind > 0.5) { if (gl_InstanceID > 0) transformed = vec3(0.0); }
else { vec3 dn = vec3(0.0, -1.0, -0.25) + normal * (normal.y + 0.25 * normal.z); vec3 cl = sin(position.zxy * 38.0) * 0.35 * uCurl;
  transformed += normal * vFurL * vH * (1.0 - 0.3 * vH) + (dn * (0.62 - 0.4 * uCurl) + cl + uWind) * vFurL * vH * vH; }`,f7=`
uniform vec3 uA, uB, uC, uPink, uIris0, uIris1; uniform float uLidMix, uShells, uDen, uStars, uTime, uIce, uTilt, uPupil, uEye, uCurl, uSmall, uFill; uniform vec2 uGaze; uniform vec4 uLids, uMouth;
varying vec3 vRest; varying vec4 vC; varying vec3 vX; varying float vKind, vH, vFurL;
vec3 h33(vec3 p) { p = fract(p * vec3(0.1031, 0.1030, 0.0973)); p += dot(p, p.yxz + 33.33); return fract((p.xxy + p.yxx) * p.zyx); }
const mat3 ROT = mat3(0.36, 0.48, -0.8, -0.8, 0.6, 0.0, 0.48, 0.64, 0.6); const vec3 INK = vec3(0.035, 0.018, 0.04);
float line(float d, float w) { float a = fwidth(d) + 1e-4; return 1.0 - smoothstep(w - a, w + a, d); }`,p7=`
vec3 pCol = vec3(0.0), pGlow = vec3(0.0), pBump = vec3(0.0); float pRough = 0.95, pMetal = 0.0, pA = 1.0, pFur = 0.0, pIce = 1.0;
if (vKind < 0.5) {
  pFur = 1.0; vec3 q = ROT * (vRest * vec3(1.0, 0.5, 0.72)) * uDen * 1.12, c = floor(q), r = h33(c), f = fract(q) - 0.5 - (r - 0.5) * 0.45; float d = length(f), far = smoothstep(0.75, 1.7, length(fwidth(q)));   // hairs thinner than a pixel melt into a smooth coat
  r = mix(r, vec3(0.5), far);
  if (vH > 0.0) { float top = 0.5 + 0.5 * r.z, k = vH / top; float rad = (0.66 + 0.1 * uCurl) * (1.0 - k * k), aa = fwidth(d) + 0.04; pA = 1.0 - smoothstep(rad - aa, rad + aa, d); pA = mix(pA, 1.0 - vH, far * 0.6); if (pA < 0.12) discard; }
  pBump = f * vec3(0.5, 0.3, 0.4) * smoothstep(0.006, 0.05, vFurL) * (1.0 - far);
  float fl = smoothstep(0.004, 0.035, vFurL), j = (r.x - 0.5) * (0.1 + 0.2 * fl); vec2 m = smoothstep(0.2, 0.8, vC.xy + j * smoothstep(0.0, 0.25, vC.xy) * smoothstep(1.0, 0.75, vC.xy));
  pCol = mix(mix(uA, uB, m.x), uC, m.y); pCol = mix(pCol, uPink, vX.x * 0.75);
  float sh = uShells > 1.5 ? mix(1.0, mix(mix(0.5, 0.9, far), 1.14, vH), fl) : 1.0;
  pCol *= sh * (1.0 + (r.y - 0.5) * (0.07 + 0.15 * fl)); pCol = mix(pCol, pCol * pCol * 0.7 + pCol * 0.12, 1.0 - smoothstep(0.1, 0.95, vC.z));
  if (uStars > 0.0) { vec3 sq = vRest * 17.0, sc = floor(sq), sr = h33(sc + 7.0); float sd = length(fract(sq) - 0.5 - (sr - 0.5) * 0.5), s = step(0.72, sr.z) * (1.0 - smoothstep(0.07, 0.17 * sr.x + 0.09, sd)) * (1.0 - m.x) * (1.0 - vX.x); s = max(s, smoothstep(0.35, 0.7, vX.y));
    pCol = mix(pCol, vec3(1.0, 0.9, 0.68), s * 0.85); pGlow += vec3(1.0, 0.78, 0.42) * s * (0.28 + 0.18 * sin(uTime * 1.7 + sr.x * 40.0)); }
  pGlow += pCol * uFill;
} else if (vKind < 1.5) { pCol = pow(max(vC.rgb, 0.0), vec3(2.2)); pRough = vX.x; pMetal = vX.y; pGlow = pCol * vX.z * (0.9 + 0.1 * sin(uTime * 2.3)); }
else if (vKind < 2.5) {
  vec2 uv = vX.xy * 2.00787 - 1.0; float s = vX.z * 2.0 - 1.0, R = length(uv); vec2 p = uv * vec2(uEye, 1.0), g = p - uGaze * vec2(0.24, 0.2) - vec2(-0.035 * s, 0.0);
  float d = length(g), ir = 0.80 - 0.05 * uSmall, pu = uPupil;
  pCol = mix(vec3(0.93, 0.88, 0.8), vec3(0.62, 0.52, 0.5), smoothstep(0.1, 1.0, uv.y));
  vec3 iris = mix(uIris0, uIris1 * (1.35 + 0.8 * uSmall), smoothstep(0.45, -0.75, g.y)); iris *= 0.86 + 0.14 * sin(atan(g.y, g.x + 1e-5) * 22.0); iris = mix(iris, uIris0 * 0.35, smoothstep(ir - 0.16, ir - 0.02, d));
  pCol = mix(pCol, iris, 1.0 - smoothstep(ir - 0.03, ir + 0.03, d)); pCol = mix(pCol, INK * 0.35, 1.0 - smoothstep(pu - 0.04, pu + 0.06, d));
  vec2 hp = p - uGaze * vec2(0.1, 0.09); float hi = 1.0 - smoothstep(0.17 + 0.07 * uSmall, 0.215 + 0.08 * uSmall, length((hp - vec2(-0.27, 0.36)) * vec2(1.0, 0.88))); hi = max(hi, 0.8 * (1.0 - smoothstep(0.07, 0.11, length(hp - vec2(0.27, -0.27)))));
  pGlow = vec3(1.0, 0.98, 0.94) * hi * 0.85 + iris * 0.22 * (1.0 - smoothstep(ir - 0.2, ir, d)) * step(pu, d); pCol = mix(pCol, INK, smoothstep(0.86 + 0.06 * uSmall, 0.95 + 0.04 * uSmall, R)); pRough = 0.12;
  float t = uTilt * uv.x * s, yu = uLids.x + t + uLids.z * uv.x * uv.x, yl = uLids.y + uLids.w * uv.x * uv.x, aw = fwidth(uv.y) + 0.01;
  float up = smoothstep(yu - aw, yu + aw, uv.y), lo = smoothstep(yl + aw, yl - aw, uv.y), lid = max(up, lo);
  vec3 lc = uLidMix < 0.5 ? uA : uLidMix < 1.5 ? uB : uC; float ln = max(line(abs(uv.y - yu + 0.02), 0.105 - 0.04 * uSmall), step(yu - 0.02, yl) * line(abs(uv.y - min(yu, yl)), 0.12)); ln = max(ln, 0.55 * line(abs(uv.y - yl), 0.05));
  float seen = step(R, 0.93); lc *= 0.82 + 0.25 * uv.y * up; pCol = mix(pCol, lc, lid); pIce = 0.35 + 0.65 * lid; pGlow *= 1.0 - lid; pRough = mix(pRough, 0.9, lid); pCol = mix(pCol, INK, ln * smoothstep(0.98, 0.86, R)); pGlow *= 1.0 - ln * 0.9 * seen;
} else {
  vec2 p = vX.xy * 2.00787 - 1.0; p.y *= uMouth.w; float w = uMouth.z, t = clamp(p.x / w, -1.0, 1.0), op = uMouth.y, cv = uMouth.x;
  float y0 = 0.16 + cv * 0.3 * (t * t - 0.35) + 0.075 * exp(-p.x * p.x * 60.0) * step(op, 0.5), sl = cv * 0.6 * t / w, top = p.y - y0, bot = y0 - op * sqrt(max(0.0, 1.0 - t * t)) - p.y;
  float dl = length(vec2(max(abs(p.x) - w, 0.0), top / sqrt(1.0 + sl * sl))), ink = line(dl, 0.052); ink = max(ink, step(y0, p.y) * line(abs(p.x), 0.036) * step(op, 0.5));
  float inside = max(top, bot), aa = fwidth(inside) + 0.004, fill = (1.0 - smoothstep(-aa, aa, inside)) * step(abs(p.x), w) * step(0.03, op); ink = max(ink, line(abs(inside), 0.04) * step(abs(p.x), w + 0.02) * step(0.03, op));
  float tg = 1.0 - smoothstep(0.0, 0.05, length((p - vec2(0.0, y0 - op * 1.02)) * vec2(1.0, 1.15)) - w * 0.62);
  pA = max(ink, fill); if (pA < 0.2) discard; pCol = mix(mix(vec3(0.16, 0.02, 0.035), vec3(0.78, 0.2, 0.2), tg), INK, ink); pRough = 0.5;
}
diffuseColor.rgb = pCol; diffuseColor.a = pA;`,m7=`
{ float nv = saturate(dot(normalize(vViewPosition), normalize(vNormal))), rim = pow(1.0 - nv, 2.6);
  outgoingLight += pFur * rim * (0.35 + 0.65 * vH) * (pCol * 0.55 + vec3(0.075, 0.07, 0.065)) * (0.5 + 0.5 * vC.z);
  if (uIce > 0.0) { float l = dot(outgoingLight, vec3(0.3, 0.59, 0.11)); vec3 sp = h33(floor(vRest * 70.0)); vec3 ice = mix(vec3(l), vec3(0.62, 0.78, 0.9), 0.42) * (0.75 + 0.5 * l) + vec3(0.55, 0.78, 0.95) * pow(1.0 - nv, 1.7) * 0.75 + vec3(0.8, 0.95, 1.0) * step(0.965, sp.x) * (0.35 + 0.35 * sin(uTime * 1.4 + sp.y * 30.0));
    outgoingLight = mix(outgoingLight, ice, uIce * 0.88 * pIce); } }`,h7=[`pip`,`bram`,`fennel`,`otto`,`mallow`,`iris`,`rivet`,`gloop`,`lark`,`nova`],g7=new Map,_7=new Map,v7=new Set,y7=`high`,b7={low:{hero:9,piece:3},medium:{hero:15,piece:4},high:{hero:22,piece:6}};function x7(e){y7=e,v7.forEach(e=>e.shells())}async function S7(e){let t=await new g8().loadAsync(`./assets/characters/${e}.glb`),n={},r;t.scene.traverse(e=>{if(!e.isSkinnedMesh)return;r=e.skeleton;let t=new yh,i=e.geometry.attributes;t.setIndex(e.geometry.index),t.setAttribute(`position`,i.position),t.setAttribute(`normal`,i.normal),t.setAttribute(`aC`,i.color),t.setAttribute(`aX`,i._fx),t.setAttribute(`skinIndex`,i.skinIndex),t.setAttribute(`skinWeight`,i.skinWeight),t.boundingSphere=new So(new G(0,.55,0),.95),n[e.name]=t,e.material.dispose()});let i=n.hero.attributes.position,a=n.hero.attributes.aX,o=[9,-9,9,-9,9,-9,9,-9];for(let e=0;e<i.count;e++){let t=Math.round(a.getX(e)*255),n=t===2&&i.getX(e)>0?0:t===3?4:-1;n<0||(o[n]=Math.min(o[n],i.getX(e)),o[n+1]=Math.max(o[n+1],i.getX(e)),o[n+2]=Math.min(o[n+2],i.getY(e)),o[n+3]=Math.max(o[n+3],i.getY(e)))}return{geo:n,inverse:r.boneInverses,bones:r.bones.map(e=>({name:e.name,parent:r.bones.indexOf(e.parent),pos:e.position.clone()})),eye:(o[1]-o[0])/(o[3]-o[2]),mouth:(o[7]-o[6])/(o[5]-o[4])}}async function C7(e=h7){await Promise.all(e.map(async e=>{let t=g7.get(e);t||(t=S7(e),g7.set(e,t),t.catch(()=>g7.delete(e))),_7.set(e,await t)}))}var w7={lid:1,low:0,tilt:-.09,arc:0,smile:.5,open:0,wide:.6,pupil:.5,browY:.004,browR:.14,ear:0,pitch:0,roll:0,yaw:0,lean:0,arm:0,y:0,breathe:1,shiver:0,wing:0,tail:0},T7=Object.keys(w7),E7={idle:{},happy:{low:.6,arc:.3,smile:1,open:.45,wide:.72,browY:.012,ear:-.12,arm:.12,breathe:1.25,wing:.15,tail:.5},sad:{lid:.62,tilt:-.38,smile:-.75,wide:.46,pupil:.56,browY:.004,browR:.5,ear:.42,pitch:.13,lean:.07,breathe:.7,wing:-.35,tail:-.2},sleepy:{lid:-.24,tilt:-.34,smile:.7,wide:.46,browY:.008,browR:.36,ear:.26,pitch:.17,roll:.1,breathe:1.7,wing:-.25,tail:-.1},excited:{lid:1.12,smile:1,open:.62,wide:.7,pupil:.6,browY:.024,ear:-.24,arm:.6,pitch:-.08,breathe:1.6,wing:.45,tail:1},frozen:{lid:-.22,tilt:-.18,smile:-.45,wide:.34,browY:-.004,browR:.35,ear:.3,pitch:.12,lean:.04,arm:-.06,breathe:.18,shiver:1,wing:-.5,tail:-.2}},e9={hop:.62,giggle:.95,nope:.7,gasp:.9,victory:1.7,land:.4,wave:1.5},t9=e=>Math.sin(Math.min(1,Math.max(0,e))*Math.PI),n9=e=>(e=Math.min(1,Math.max(0,e)))*e*(3-2*e),r9=(e,t,n)=>Math.min(n,Math.max(t,e)),i9=(e,t,n)=>n9(e/t)*n9((1-e)/n),a9=new G,o9=new q(`#fff6e8`),s9=new q(`#3A2A3F`),c9={h:0,s:0,l:0},l9=0;function u9(e,t={}){let n=_7.get(e);if(!n)throw Error(`createPal('${e}') before loadPals()`);let r=t.detail??`hero`,i=t.size??1,a=c7[e],o=l7[e],s=function(e){let t=e=>({value:new q(e)});return{uA:t(e.fur[0]),uB:t(e.fur[1]),uC:t(e.fur[2]),uPink:t(e.pink),uIris0:t(e.iris[0]),uIris1:t(e.iris[1]),uLidMix:{value:e.lid},uShells:{value:1},uLen:{value:1},uDen:{value:e.strands},uCurl:{value:e.curl??0},uStars:{value:e.stars??0},uWind:{value:new G},uTime:{value:0},uIce:{value:0},uGaze:{value:new W},uLids:{value:new vr(1,-1,0,0)},uTilt:{value:0},uPupil:{value:.5},uEye:{value:1},uSmall:{value:0},uFill:{value:0},uMouth:{value:new vr(.5,0,.6,.8)}}}(a),c=n.geo[r],l=new Ti,u=(l9++*7.31+e.length*3.7)%50,d=n.bones.map(e=>{let t=new wc;return t.name=e.name,t.position.copy(e.pos),t});n.bones.forEach((e,t)=>{e.parent>=0&&d[e.parent].add(d[t])});let f=function(e){let t=new pp({roughness:1,metalness:0});return t.alphaToCoverage=!0,Object.assign(t,{blending:5,blendSrc:201,blendDst:200,blendSrcAlpha:200,blendDstAlpha:201}),t.onBeforeCompile=t=>{Object.assign(t.uniforms,e),t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>`+u7).replace(`#include <begin_vertex>`,`#include <begin_vertex>`+d7),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>`+f7).replace(`#include <map_fragment>`,p7).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = pRough;`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor = pMetal;`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
normal = normalize(normal + mat3(viewMatrix) * pBump * pFur);`).replace(`#include <emissivemap_fragment>`,`totalEmissiveRadiance += pGlow;`).replace(`#include <opaque_fragment>`,m7+`
#include <opaque_fragment>`)},t.customProgramCacheKey=()=>`mindpaw`,w2(t)}(s),p=new Cc(c,f),m=new tl(d,n.inverse),h=d[0],g=e=>d.find(t=>t.name===e);p.boundingSphere=c.boundingSphere.clone(),n.bones.forEach((e,t)=>{e.parent<0&&p.add(d[t])}),p.bind(m,new K),p.scale.setScalar(i),p.castShadow=p.receiveShadow=!0,l.add(p),l.name=e,p.onBeforeShadow=()=>{c.instanceCount=1},p.onAfterShadow=()=>{c.instanceCount=_};let _=1,v={shells(){_=b7[y7][r],c.instanceCount=_,s.uShells.value=_,s.uLen.value=_<4?.4:r===`piece`?1.15:1}};v.shells(),v7.add(v),s.uEye.value=n.eye,s.uMouth.value.w=n.mouth,r===`piece`&&(s.uSmall.value=1,s.uFill.value=.055,s.uDen.value=a.strands*.62);let y=g(`head`),b=g(`body`),x=g(`armL`),S=g(`armR`),C=g(`browL`),w=g(`browR`),T=!!a.legs,E=b.position.y,D=C?.position.y??0,O=[];for(let e of d){let t=/^(ear|ant|tail|hat|prop|wing)/.exec(e.name)?.[1];t&&O.push({b:e,x:0,z:0,vx:0,vz:0,k:o.spring*{ear:90,ant:60,tail:48,hat:110,prop:70,wing:80}[t],d:{ear:7,ant:4.5,tail:5,hat:8,prop:5,wing:7}[t],gain:{ear:1,ant:1.5,tail:.7,hat:.5,prop:1.2,wing:.7}[t]})}let k={...w7},A={...w7},j={...w7},M=new G,N=new G,ee=new G,te=new G,ne=0,re=0;p.onBeforeRender=(e,t,n)=>{let r=n.matrixWorld.elements,i=l.matrixWorld.elements;re=r9(Math.atan2(r[13]-i[13],Math.hypot(r[12]-i[12],r[14]-i[14]))*.62,0,.56)};let ie=`idle`,P=null,ae=0,oe=!1,F=0,I=0,se=1+u%3,ce=0,le=.5,L=0,ue=0,de=0,fe=0,pe=0,me=0,he=0,ge=!1,_e=0,ve=0,ye=u,be=()=>{for(let e of T7)A[e]=E7[ie][e]??w7[e];ie!==`frozen`&&(A.lid*=ie===`sleepy`?.6+.4*o.lid:o.lid,A.ear+=o.ear),ie===`idle`&&(A.smile=o.smile,r===`piece`&&(A.lid+=(1-A.lid)*.65)),A.tilt-=o.soft??0};be(),Object.assign(k,A);let xe=(e,t,n)=>{if(e===`hop`)n.y+=.34*t9((t-.22)/.56),n.arm+=.7*i9(t,.3,.4),n.smile=Math.max(n.smile,.9),n.wing+=t9(t)*.6;else if(e===`giggle`){let e=i9(t,.15,.25);n.low+=(.95-n.low)*e,n.arc+=(.55-n.arc)*e,n.lid+=(.5-n.lid)*e,n.open+=.4*e*(.6+.4*Math.sin(t*50)),n.smile+=(1-n.smile)*e,n.y+=.016*e*Math.abs(Math.sin(t*26)),n.roll+=.13*e*Math.sin(t*13),n.pitch-=.1*e,n.arm+=.25*e}else if(e===`nope`){let e=i9(t,.12,.3);n.yaw+=.42*e*Math.sin(t*21),n.lid+=(.5-n.lid)*e*.7,n.tilt+=.32*e,n.smile+=(-.6-n.smile)*e,n.open*=1-e,n.browR-=.45*e,n.browY-=.01*e,n.ear+=.3*e}else if(e===`gasp`){let e=i9(t,.1,.35);n.lid+=(1.2-n.lid)*e,n.low*=1-e,n.tilt-=.1*e,n.pupil+=(.36-n.pupil)*e,n.open+=(.75-n.open)*e,n.wide+=(.3-n.wide)*e,n.smile+=(0-n.smile)*e,n.browY+=.034*e,n.ear-=.34*e,n.arm+=.35*e,n.pitch-=.1*e,n.wing+=.4*e}else if(e===`victory`){let e=i9(t,.12,.2);n.y+=.3*t9((t-.1)/.3)+.2*t9((t-.45)/.25),n.arm+=2.1*e,n.smile=1,n.open+=(.75-n.open)*e,n.wide=Math.max(n.wide,.7),n.arc+=(.55-n.arc)*e,n.low+=(.95-n.low)*e,n.lid+=(.5-n.lid)*e,n.pitch-=.14*e,n.ear-=.2*e,n.wing+=(.5+.35*Math.sin(t*40))*e,n.roll+=.1*e*Math.sin(t*18)}else if(e===`land`)n.lid-=.5*t9(t);else{let e=i9(t,.2,.25);n.smile+=(1-n.smile)*e,n.open+=.25*e,n.roll-=.12*e,n.browY+=.01*e}},Se={object:l,species:e,setMood(e){e!==ie&&(ie===`frozen`&&(I-=5,P??=null),ie=e,be())},react(e){P=e,ae=0,e===`hop`||e===`victory`?I+=4.5:e===`land`?I+=6:e===`gasp`&&(I-=3.5)},lookAt(e){oe=!!e,e&&M.copy(e)},squash(e){I+=e*9},setTint(t){let[n,r,i]=a.fur;if(!t){s.uA.value.set(n),s.uB.value.set(r),s.uC.value.set(i);return}let o=s.uA.value.set(t);o.getHSL(c9),o.setHSL(c9.h,Math.min(1,c9.s*1.04),r9(c9.l*1.04,.46,.8)),s.uB.value.copy(o).lerp(o9,.78),s.uC.value.copy(o).multiplyScalar(.62).lerp(s9,.1),e===`mallow`&&s.uB.value.copy(o).lerp(o9,.82),e===`rivet`&&(s.uC.value.copy(o),o.lerp(o9,.45))},update(t,n){t=r9(t,0,.05);let r=ie===`frozen`,c=1-Math.exp(-t*(r?5:9*(.6+.4*o.tempo)));ye+=t*o.tempo*(.75+.25*k.breathe)*(r?.3:1);for(let e of T7)j[e]=k[e]+=(A[e]-k[e])*c;if(ne+=(re-ne)*c,he+=(+!!r-he)*(1-Math.exp(-t*4)),s.uIce.value=he>.01?he:0,s.uTime.value=n+u,P){ae+=t/(e9[P]/(.75+.25*o.tempo));let e=P===`hop`||P===`victory`,n=j.y;ae>=1?P=null:(xe(P,ae,j),e&&_e>.02&&j.y-n<=.005&&(I+=5))}_e=j.y;let d=Math.sin(ye*2.1),f=Math.sin(ye*.83)*o.sway*+!r;if(ie===`excited`&&(j.y+=Math.abs(Math.sin(ye*5.2))*.035*o.bounce),!r&&(le-=t)<0){le=o.look*(.5+Math.random());let e=Math.random()<.4;pe=e?0:(Math.random()-.5)*1.5,me=e?0:(Math.random()-.5)*.7}let p=pe,m=me;if(oe){a9.copy(M),l.worldToLocal(a9),a9.y-=i*.65;let e=Math.hypot(a9.x,a9.z)+1e-4;p=r9(Math.atan2(a9.x,Math.max(a9.z,e*.15))*1.5,-1.6,1.6),m=r9(Math.atan2(a9.y,e)*1.4,-1.1,1.1)}r&&(p=m=0),ie===`sad`&&!oe&&(m=-.6);let g=1-Math.exp(-t*20),_=1-Math.exp(-t*5*(.5+.5*o.tempo));L+=(p-L)*g,ue+=(m-ue)*g,de+=(p-de)*_,fe+=(m-fe)*_,s.uGaze.value.set(r9(L-de*.55,-1,1),r9(ue-fe*.45,-1,1)),!r&&(se-=t)<0&&(ce=1,se=Math.random()<.18?.22:o.blink*(.5+Math.random())),ce=Math.max(0,ce-t*(3+3.5*o.tempo));let v=Math.sin(ce*Math.PI),be=j.lid*(1-v)-.3*v,Se=j.arc*(1-v);s.uLids.value.set(-.35+1.5*be-Se*.25,-1.12+j.low*.78+Se*.75,.3-.58*r9(be*2.2,0,1)-Se*.9,-.3*j.low-Se*.75),s.uTilt.value=j.tilt*(1-v),s.uPupil.value=j.pupil,s.uMouth.value.x=j.smile,s.uMouth.value.y=j.open,s.uMouth.value.z=j.wide,I+=(-F*260-I*13)*t,F=r9(F+I*t,-.32,.42);let we=j.shiver*Math.sin(n*47+u)*.006*(.4+.6*Math.max(0,Math.sin(n*1.3+u)));h.scale.set(1+F*.55,1-F,1+F*.55),h.position.set(we,j.y,0),h.rotation.z=f*.012;let Te=d*.012*j.breathe*o.bounce;b.scale.set(1+Te*.7,1+Te,1+Te*.9),b.position.y=E,b.rotation.set(j.lean,0,f*.022),y.scale.set(1/b.scale.x,1/b.scale.y,1/b.scale.z);let Ee=r9(de*.42,-.62,.62)+j.yaw;if(y.rotation.set(j.pitch-ne-r9(fe*.3,-.35+ne*.5,.35)-d*.012,Ee,j.roll-f*.03-Ee*.12),x&&S&&!T){let e=j.arm,t=P===`wave`?i9(ae,.18,.22)*(2.15+.38*Math.sin(n*15)):0,r=d*.03,i=a.hold===`L`?.22:1,o=a.hold===`R`?.22:1;x.rotation.set(-e*i*.35,0,e*i*.95+r+(i===1?t:0)),S.rotation.set(-e*o*.35,0,-e*o*.95-r-(i===1?0:t))}else if(x&&S){let e=P===`wave`?i9(ae,.18,.22):0,t=r9(j.arm,0,1)*.3;x.rotation.set(-t-e*(a.legs+.25*Math.sin(n*13)),0,e*.2),S.rotation.x=-t}C&&w&&(C.position.y=w.position.y=D+j.browY,C.rotation.z=-j.browR,w.rotation.z=j.browR),te.setFromMatrixPosition(l.matrixWorld),ge||=(N.copy(te),!0),ee.subVectors(te,N).divideScalar(Math.max(t,.001)*i),N.copy(te);let et=(Ee-ve)/Math.max(t,.001);ve=Ee;let tt=r9(ee.x,-6,6)+et*.18,nt=r9(ee.y,-6,6)+r9((j.y-Ce)/Math.max(t,.001),-4,4)-I*.35,rt=r9(ee.z,-6,6);Ce=j.y,s.uWind.value.set(r9(-tt*.12,-.6,.6)+Math.sin(n*1.9+u)*.05,r9(-nt*.12,-.6,.6),r9(-rt*.12,-.6,.6));for(let n=0;n<O.length;n++){let i=O[n],a=i.b.name,o=a.endsWith(`L`)?1:a.endsWith(`R`)?-1:0,s=0,c=0;a[0]===`e`?(c=-o*j.ear*.9,s=j.ear*-.15,(e===`gloop`||e===`mallow`)&&(c=o*j.ear*-.4)):a[0]===`t`?c=Math.sin(ye*(1.4+3*Math.max(0,j.tail))-n*.7)*(r?0:.05+.1*Math.max(0,j.tail))+j.tail*.03:a[0]===`w`?(s=0,c=o*(j.wing*.35+d*.03)):a[0]===`a`&&(c=-o*(j.ear*.5+d*.02));let l=i.gain,u=(s-i.x)*i.k-i.vx*i.d+rt*l*5,f=(c-i.z)*i.k-i.vz*i.d+(tt*5+(o?-o*nt*6:nt*2.5))*l*(a[0]===`t`&&!o?.8:1);i.vx+=u*t,i.vz+=f*t,i.x=r9(i.x+i.vx*t,-.7,.7),i.z=r9(i.z+i.vz*t,-.8,.8),i.b.rotation.x=i.x,i.b.rotation.z=i.z,a[0]===`w`&&(i.b.rotation.y=-o*j.wing*.5)}},dispose(){v7.delete(v),l.removeFromParent(),f.dispose(),m.dispose()}},Ce=0;return t.tint&&Se.setTint(t.tint),Se.update(.016,0),Se}async function d9(e){let t=await fetch(e);if(!t.ok)throw Error(`hub models: ${t.status}`);let n=await t.arrayBuffer(),r=new DataView(n).getUint32(0,!0),i={},a=4+r;for(let e of JSON.parse(new TextDecoder().decode(new Uint8Array(n,4,r)))){let t=new as,r=new Int16Array(n.slice(a,a+=e.v*6)),o=new Float32Array(e.v*3);for(let t=0;t<o.length;t++)o[t]=r[t]/32767*e.s;t.setAttribute(`position`,new ho(o,3));let s=new Int8Array(n,a,e.v*3),c=new Int8Array(e.v*4);a+=e.v*3;for(let t=0;t<e.v;t++)c[t*4]=s[t*3],c[t*4+1]=s[t*3+1],c[t*4+2]=s[t*3+2];t.setAttribute(`normal`,new ho(c,4,!0)),t.setAttribute(`aCol`,new ho(new Uint8Array(n.slice(a,a+=e.v*4)),4,!0)),t.setAttribute(`aMat`,new ho(new Uint8Array(n.slice(a,a+=e.v*4)),4,!0)),a%2&&a++,t.setIndex(new ho(new Uint16Array(n.slice(a,a+=e.i*2)),1)),t.computeBoundingSphere(),i[e.n]=t}return i}var f9=96,p9=18,m9=e=>e*e*(3-2*e),h9=new class{f=new Float32Array(9216);px=new Uint8Array(9216);tex=new Tc(this.px,f9,f9,se);live=!1;constructor(){this.tex.wrapS=this.tex.wrapT=_,this.tex.minFilter=this.tex.magFilter=C,this.tex.unpackAlignment=1,this.tex.needsUpdate=!0}add(e,t,n,r){let i=p9/f9,a=Math.ceil(n/i),o=Math.floor(e/i),s=Math.floor(t/i);this.live=!0;for(let c=-a;c<=a;c++)for(let l=-a;l<=a;l++){let a=Math.hypot((o+l+.5)*i-e,(s+c+.5)*i-t)/n;if(a>=1)continue;let u=((s+c)%f9+f9)%f9*f9+((o+l)%f9+f9)%f9,d=1-a*a;this.f[u]=Math.min(1.5,Math.max(this.f[u],Math.min(1.5,this.f[u]+r*d*d)))}}hold(e,t,n,r){let i=p9/f9,a=Math.ceil(n/i),o=Math.floor(e/i),s=Math.floor(t/i);this.live=!0;for(let e=-a;e<=a;e++)for(let t=-a;t<=a;t++){let a=Math.hypot(t,e)*i/n;if(a>=1)continue;let c=((s+e)%f9+f9)%f9*f9+((o+t)%f9+f9)%f9;this.f[c]=Math.max(this.f[c],r*m9(1-a))}}clear(){this.f.fill(0),this.live=!0}tick(e){if(!this.live)return;let t=Math.exp(-e/7),n=e*.02,r=0;for(let e=0;e<this.f.length;e++){let i=Math.max(0,this.f[e]*t-n);this.f[e]=i,i>r&&(r=i),this.px[e]=Math.min(255,i*200)}this.live=r>0,this.tex.needsUpdate=!0}},g9={uThaw:{value:new Float32Array(12)},uTime:{value:0},uHeat:{value:h9.tex},uHeatC:{value:new G},uRim:{value:new q(`#ffd9b0`)},uNear:{value:0}};function _9(e={}){let t=new pp({color:`#fff`,roughness:1,metalness:1}),n={uPlace:{value:e.place??-1},uTint:{value:new q(`#fff`)}};return t.userData.own=n,t.onBeforeCompile=t=>{Object.assign(t.uniforms,g9,n),t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
      attribute vec4 aCol, aMat; uniform float uTime, uPlace; varying vec4 vCol, vMat; varying vec3 vWP, vWN; varying float vPl;
      ${e.terrain?`attribute vec2 aPath; varying vec2 vPath; uniform sampler2D uHeat; uniform vec3 uHeatC; uniform float uThaw[12];`:``}
      #ifdef USE_INSTANCING
        attribute float aPl; attribute vec3 aTint;
      #endif`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
      vCol = aCol; vMat = aMat; vec4 wp = vec4(transformed, 1.0); vec3 wn = normal; vPl = uPlace;
      #ifdef USE_INSTANCING
        wp = instanceMatrix * wp; wn = mat3(instanceMatrix) * wn; vPl = aPl; vCol.rgb *= aTint;
      #endif
      wp = modelMatrix * wp; vWP = wp.xyz; vWN = normalize(mat3(modelMatrix) * wn);
      transformed.xz += aMat.w * position.y * 0.09 * vec2(sin(uTime * 1.6 + wp.x * 0.9 + wp.z * 0.7), cos(uTime * 1.3 + wp.z));
      ${e.terrain?`vPath = aPath; vPl = aMat.w * 13.0 - 2.0;
        float hv = texture2D(uHeat, wp.xz / ${p9}.0).r * (1.0 - smoothstep(6.0, 8.0, distance(wp.xz, uHeatC.xz)));
        transformed.y -= 0.13 * smoothstep(0.1, 0.7, hv);`:``}`).replace(`position.y * 0.09`,e.terrain?`0.0`:`position.y * 0.09`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
      varying vec4 vCol, vMat; varying vec3 vWP, vWN; varying float vPl; uniform float uThaw[12], uTime, uNear; uniform sampler2D uHeat; uniform vec3 uHeatC, uRim, uTint; ${e.terrain?`varying vec2 vPath;`:``}
      float h13(vec3 p){ p = fract(p * 0.1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
      float vn(vec3 p){ vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
        return mix(mix(mix(h13(i), h13(i + vec3(1,0,0)), f.x), mix(h13(i + vec3(0,1,0)), h13(i + vec3(1,1,0)), f.x), f.y), mix(mix(h13(i + vec3(0,0,1)), h13(i + vec3(1,0,1)), f.x), mix(h13(i + vec3(0,1,1)), h13(i + vec3(1,1,1)), f.x), f.y), f.z); }
      float heatAt(vec2 p){ return texture2D(uHeat, p / ${p9}.0).r; }
      float gFrost, gSnow, gWet, gWarm, gSpark;`).replace(`#include <color_fragment>`,`{
        float n1 = vn(vWP * 1.9), n2 = vn(vWP * 7.0), nn = n1 * 0.68 + n2 * 0.32; vec3 wn = normalize(vWN + vec3(0.0, 1e-4, 0.0));
        ${e.terrain?`nn = vn(vWP * 0.5) * 0.62 + n1 * 0.26 + n2 * 0.12;`:``} float a = clamp(vPl + 2.0, 0.0, 11.0), fa = floor(a); int i0 = int(fa), i1 = min(i0 + 1, 11);
        float th = mix(uThaw[i0], uThaw[i1], smoothstep(0.42, 0.58, a - fa + (n1 - 0.5) * 0.16));
        ${e.terrain?`th = clamp(th * (0.62 + 0.75 * vPath.y) + 0.30 * smoothstep(0.02, 0.3, th) * (1.0 - smoothstep(0.35, 0.95, vPath.x + (n1 - 0.5) * 0.5)), 0.0, 1.0);`:``}
        float hm = heatAt(vWP.xz) * (1.0 - smoothstep(6.0, 8.0, distance(vWP.xz, uHeatC.xz)));
        hm = max(0.0, hm + (nn - 0.5) * 0.35 * smoothstep(0.02, 0.2, hm)); float k = clamp(th + hm * 1.35, 0.0, 1.0);
        gFrost = 1.0 - smoothstep(-0.12, 0.12, k * 1.3 - 0.12 - nn); gFrost = max(gFrost, (1.0 - k) * 0.5);
        gSnow = smoothstep(0.0, 0.16, smoothstep(0.30, 0.85, wn.y) * 1.15 + (nn - 0.5) * 0.6 - 0.22 - k * 1.3);
        gWet = smoothstep(0.12, 0.3, hm) * (1.0 - smoothstep(0.5, 0.95, hm)) * (1.0 - th);
        gWarm = k;
        vec3 c = pow(clamp(vCol.rgb, 0.0, 1.0), vec3(2.2)) * uTint; // clamp: MSAA extrapolates past the triangle and pow(<0) is NaN
        ${e.terrain?`float pd = vPath.x + (nn - 0.5) * 0.5; c = mix(pow(vec3(0.82, 0.71, 0.56), vec3(2.2)), c, smoothstep(0.42, 0.62, pd)); c *= mix(0.8, 1.0, smoothstep(0.0, 0.3, abs(pd - 0.58)));
          c *= 0.86 + 0.3 * vn(vWP * vec3(3.0, 3.0, 3.0)) ;`:``}
        c *= 0.93 + 0.14 * n2;
        float lum = dot(c, vec3(0.3, 0.59, 0.11));
        vec3 ice = mix(vec3(lum), vec3(0.50, 0.66, 0.80), 0.5) * (0.62 + 0.75 * lum) + vec3(0.02, 0.05, 0.08);
        c = mix(c, ice, gFrost * 0.86); c = mix(c, vec3(0.45, 0.57, 0.73), gSnow); c *= 1.0 - 0.32 * gWet;
        vec3 ao = mix(vec3(0.30, 0.24, 0.33), vec3(1.0), vCol.a); c *= mix(ao, vec3(1.0), gSnow * 0.35);
        diffuseColor.rgb = c;
        vec3 cell = floor(vWP * 26.0); gSpark = step(0.985, h13(cell)) * pow(max(0.0, sin(h13(cell + 7.0) * 40.0 + dot(cameraPosition, vec3(1.7, 1.1, 1.3)) * 2.0 + uTime * 0.8)), 12.0) * max(gSnow, gFrost * 0.5);
      }`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = clamp(mix(mix(clamp(vMat.x, 0.0, 1.0), 0.5, gFrost), 0.92, gSnow) - 0.45 * gWet, 0.06, 1.0);`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor = ${e.terrain?`0.0`:`vMat.y * (1.0 - 0.8 * max(gFrost, gSnow))`};`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
      { float e = 0.1; vec2 g = vec2(heatAt(vWP.xz + vec2(e, 0.0)) - heatAt(vWP.xz - vec2(e, 0.0)), heatAt(vWP.xz + vec2(0.0, e)) - heatAt(vWP.xz - vec2(0.0, e)));
        g *= (1.0 - smoothstep(6.0, 8.0, distance(vWP.xz, uHeatC.xz)));
        vec3 bq = vec3(vWP.x * 0.8 + vWP.z * 0.6, vWP.y, vWP.z * 0.8 - vWP.x * 0.6) * 3.7; // turned off-axis so the noise lattice never lines up with the screen
        vec3 bump = vec3(vn(bq + 3.0) - 0.5, 0.0, vn(bq + 19.0) - 0.5) * (0.10 + 0.04 * gSnow) + vec3(g.x, 0.0, g.y) * 0.9 * (1.0 - 0.6 * gWarm);
        normal = normalize(normal + (viewMatrix * vec4(bump, 0.0)).xyz); }`).replace(`#include <emissivemap_fragment>`,`
      { float fres = pow(1.0 - clamp(dot(normalize(vViewPosition), normal), 0.0, 1.0), 3.0);
        totalEmissiveRadiance += ${e.terrain?`vec3(0.0)`:`pow(clamp(vCol.rgb, 0.0, 1.0), vec3(2.2)) * vMat.z * smoothstep(0.1, 0.55, gWarm) * (1.0 - gSnow)`};
        totalEmissiveRadiance += uRim * fres * ${e.terrain?`0.05`:`0.16`} * (0.4 + 0.6 * vCol.a) + vec3(1.0, 0.95, 0.85) * gSpark * 1.6; }`).replace(`#include <opaque_fragment>`,`#include <opaque_fragment>
      gl_FragColor.a = 1.0 - smoothstep(0.35, 1.5, max(totalEmissiveRadiance.r, totalEmissiveRadiance.g)); // bloom mask, see render/post.ts`).replace(`#include <clipping_planes_fragment>`,`#include <clipping_planes_fragment>
      ${e.terrain?``:`if (vViewPosition.z < uNear + 1.2 * fract(52.98 * fract(dot(gl_FragCoord.xy, vec2(0.0671, 0.00584))))) discard; // nothing may stand between the camera and its subject`}`)},t.customProgramCacheKey=()=>`hub`+(e.terrain?`T`:``),t}var v9=8.5,y9=new G(0,3.1,v9*2),b9=[.9,-1.1,1.1,-1.1,1,-1,1.9,-1.3,1,0],x9=[0,.7,1.5,2.6,2.4,3.3,4.7,5.4,6.4,9.2],S9=b9.map((e,t)=>new G(e,x9[t],-t*v9)),C9=e=>e===9?1:-Math.sign(b9[e]),w9=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},T9=[new G(.6,0,21),new G(3.6,0,v9*2-.5),new G(2.2,0,v9*1.35),new G(-.6,0,v9*.8)];S9.forEach((e,t)=>{T9.push(new G(e.x,0,e.z+3.35)),t<9&&T9.push(new G(e.x+C9(t)*3.1,0,e.z+1.6),new G(e.x+C9(t)*3.35,0,e.z-1.6))});var E9=new rd(T9,!1,`centripetal`).getSpacedPoints(560),eS=(e,t)=>{let n=1e9;for(let r of E9){let i=(r.x-e)**2+(r.z-t)**2;i<n&&(n=i)}return Math.sqrt(n)},tS=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)},nS=(e,t)=>{let n=Math.floor(e),r=Math.floor(t),i=w9(0,1,e-n),a=w9(0,1,t-r);return(tS(n,r)*(1-i)+tS(n+1,r)*i)*(1-a)+(tS(n,r+1)*(1-i)+tS(n+1,r+1)*i)*a};function rS(e,t){let n=Math.min(9,Math.max(0,-t/v9)),r=Math.min(8,Math.floor(n)),i=x9[r]+(x9[r+1]-x9[r])*w9(.32,.6,n-r),a=b9[r]*(1-(n-r))+b9[r+1]*(n-r),o=Math.abs(e-a*.6),s=i+w9(5.2,17,o)*(2.4+3.6*nS(e*.13+7,t*.11))+(nS(e*.45,t*.45)-.5)*.5*w9(3.4,6,o);t<-80.5&&(s-=-(t+9*v9+4)*.35),s-=w9(21,34,Math.abs(e))*7;let c=Math.hypot(e/1.35,t-y9.z);return s+=y9.y*(1-w9(2.5,8,c))-(1-w9(0,7,Math.hypot(e,t-y9.z-13)))*1.5}var iS=[`#90A557`,`#90A557`,`#90A557`,`#B2A85C`,`#86AC50`,`#CF8E58`,`#DCC58C`,`#668C58`,`#A59B66`,`#98B88C`,`#769B54`,`#77789A`].map(e=>new q(e).convertLinearToSRGB()),aS={sky:`#8FB9C6`,horizon:`#CFDCDC`,key:`#FFDCB2`,keyIntensity:2.9,keyDir:[-7,5.4,2.4],fill:`#BFDCEC`,ground:`#B79C8C`,fillIntensity:1.1,fogNear:24,fogFar:105,env:.55,vignette:.22,bloom:.9},oS=[[.95,0,2.7],[.8,0,1.75],[1.05,0,2.2],[-.1,0,2.35],[.1,.3,2.3],[0,0,1.95],[.85,0,1.55],[-.35,0,1.45],[.85,0,1.5],[1,0,2.7]].map(e=>new G(...e)),sS=[`#6FA6B8`,`#F7CFA4`,aS.horizon].map(e=>new q(e)),cS=[`#1E3C4C`,`#5B7F86`,`#D3A27E`].map(e=>new q(e)),lS=[[`mallow`,-1.2,0,-.15,.4,-.06],[`pip`,.4,-.05,.35,-.1,.24],[`fennel`,-.62,-.05,1.05,.25,-.2],[`bram`,1.5,0,0,-.4,.22]],uS=new G,dS=new G,fS=new G,pS=new G,mS=new G,hS=new G,gS=(e,t,n)=>new dp({vertexShader:e,fragmentShader:t,uniforms:n,transparent:!0,depthWrite:!1}),_S=class{N=110;p=Array.from({length:this.N},()=>({x:new G,v:new G,t:9,l:1,s0:0,s1:0,a:0}));i=0;points;pos=new ho(new Float32Array(this.N*3),3);dat=new ho(new Float32Array(this.N*3),3);mat=gS(`attribute vec3 aD; uniform float uPx; varying vec2 vA; void main(){ vec4 m = viewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * m; gl_PointSize = min(aD.x * uPx / -m.z, 512.0); vA = aD.yz; }`,`varying vec2 vA; uniform vec3 uC; void main(){ vec2 q = gl_PointCoord * 2.0 - 1.0; float w = sin(q.x * 4.0 + vA.y) * sin(q.y * 3.5 + vA.y * 1.7) * 0.16; float r = length(q) + w; float a = 1.0 - smoothstep(0.05, 0.95, r); gl_FragColor = vec4(uC * (0.94 - q.y * 0.06), a * a * vA.x);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`,{uPx:{value:800},uC:{value:new q(`#FFF6EA`)}});constructor(){let e=new as;e.setAttribute(`position`,this.pos),e.setAttribute(`aD`,this.dat),this.points=new lu(e,this.mat),this.points.frustumCulled=!1,this.points.renderOrder=5}add(e,t,n,r,i,a,o,s){let c=this.p[this.i=(this.i+1)%this.N];c.x.copy(e),c.v.set(t,n,r),c.t=0,c.l=i,c.s0=a,c.s1=o,c.a=s}tick(e){this.p.forEach((t,n)=>{t.t<t.l&&(t.t+=e,t.x.addScaledVector(t.v,e),t.v.x+=e*.05);let r=Math.min(1,t.t/t.l);this.pos.setXYZ(n,t.x.x,t.x.y,t.x.z),this.dat.setXYZ(n,t.s0+(t.s1-t.s0)*Math.sqrt(r),t.t>=t.l?0:t.a*Math.min(1,r*5)*(1-r),n*1.7)}),this.pos.needsUpdate=this.dat.needsUpdate=!0}clear(){for(let e of this.p)e.t=99}};async function vS(e){let t=await d9(`./assets/hub/hub.bin`),n=new Ti,r=p4(77),i=Object.values(t);e.renderer.domElement.style.background=`#000`,n.name=`hub`;let a=e=>(i.push(e),e),o=new fc(a(function(){let e=[],t=[];for(let t=-34;t<-8;t+=1.7)e.push(t);for(let t=-8;t<8;t+=.42)e.push(t);for(let t=8;t<=34;t+=1.7)e.push(t);for(let e=30;e>-92;e-=e<23&&e>11?.42:.72)t.push(e);let n=e.length,r=n*t.length,i=new Float32Array(r*3),a=new Uint8Array(r*4),o=new Uint8Array(r*4),s=new Float32Array(r*2),c=new q;t.forEach((t,r)=>e.forEach((e,l)=>{let u=r*n+l,d=Math.min(11,Math.max(0,-t/v9+2)),f=Math.floor(d),p=rS(e,t),m=Math.abs(rS(e+.4,t)-p)+Math.abs(rS(e,t+.4)-p);c.lerpColors(iS[f],iS[Math.min(11,f+1)],w9(.35,.65,d-f)).multiplyScalar(.9+.2*nS(e*.8,t*.8)-Math.min(.22,m*.3));let h=1;for(let n of S9){let r=Math.hypot(e-n.x,t-n.z);r<4&&(h=Math.min(h,.45+.55*w9(1.7,3.3,r)))}i.set([e,p,t],u*3),a.set([c.r*255,c.g*255,c.b*255,h*255],u*4),o.set([230,0,0,d/13*255],u*4),s[u*2]=Math.abs(e)<9?eS(e,t):9;let g=9;for(let n of S9)g=Math.min(g,Math.hypot(e-n.x,t-n.z-.5));s[u*2+1]=1-w9(3,6.6,g+(nS(e*.7,t*.7)-.5)*1.6)}));let l=[];for(let e=0;e<t.length-1;e++)for(let t=0;t<n-1;t++){let r=e*n+t;l.push(r,r+1,r+n,r+1,r+n+1,r+n)}let u=new as;return u.setAttribute(`position`,new ho(i,3)),u.setAttribute(`aCol`,new ho(a,4,!0)),u.setAttribute(`aMat`,new ho(o,4,!0)),u.setAttribute(`aPath`,new ho(s,2)),u.setIndex(l),u.computeVertexNormals(),u}()),a(_9({terrain:!0})));o.receiveShadow=!0,o.frustumCulled=!1,n.add(o);let s=cp.merge([J.fog,{uTop:{value:new q(`#6FA6B8`)},uMid:{value:new q(`#F7CFA4`)},uSun:{value:new q(`#FFE7BE`)},uDir:{value:new G(-.05,.03,-1).normalize()},uNight:{value:0},uT:g9.uTime}]);s.uT=g9.uTime;let c=new fc(a(new tp(150,32,20)),a(new dp({side:1,depthWrite:!1,fog:!0,uniforms:s,vertexShader:`varying vec3 d; void main(){ d = position; gl_Position = (projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0)).xyww; }`,fragmentShader:`varying vec3 d; uniform vec3 uTop, uMid, uSun, uDir, fogColor; uniform float uT, uNight;
      float h(vec2 p){ return fract(sin(dot(p, vec2(12.99, 78.2))) * 43758.5); } float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + 1.0), f.x), f.y); }
      void main(){ vec3 v = normalize(d); float vy = v.y + 0.46 * uNight, y = max(vy, 0.0), s = max(dot(v, uDir), 0.0);
        vec3 c = mix(uMid, uTop, smoothstep(0.02, 0.42, y)); vec2 p = v.xz / (y + 0.22) * 1.5 + uT * 0.006; float cl = smoothstep(0.52, 0.86, n(p * vec2(0.9, 2.2)) * 0.62 + n(p * vec2(2.3, 5.0)) * 0.38);
        c = mix(c, mix(vec3(1.0, 0.86, 0.72), uSun, s), cl * 0.55 * smoothstep(0.03, 0.2, y)); c += (1.0 - uNight) * uSun * (0.9 * smoothstep(0.9994, 0.9998, s) + 0.5 * pow(s, 160.0) + 0.34 * pow(s, 24.0) + 0.16 * pow(s, 5.0));
        vec2 sp = v.xy / max(-v.z, 0.2) * 46.0; float sh = h(floor(sp)); vec2 sf = fract(sp) - 0.5 - 0.3 * vec2(h(floor(sp) + 3.0) - 0.5, h(floor(sp) + 9.0) - 0.5); c += vec3(1.0, 0.93, 0.8) * uNight * step(0.86, sh) * smoothstep(0.13, 0.03, length(sf)) * (0.55 + 0.45 * sin(uT * 1.5 + sh * 400.0)) * smoothstep(0.08, 0.3, y);
        c = mix(fogColor, c, smoothstep(-0.015, 0.055, vy)); gl_FragColor = vec4(c, 1.0 - 0.6 * (1.0 - uNight) * pow(s, 300.0));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})));c.renderOrder=-100,c.frustumCulled=!1,n.add(c);let l=a(_9()),u=new K,d=new er,f=new G(0,1,0),p=new G,m=(e,i,o=!1)=>{for(let s of[0,1,2]){let c=i.filter(e=>(e.z>-12.75?0:e.z>-42.5?1:2)===s);if(!c.length)continue;let m=t[e],h=a(new as).setIndex(m.index),g=a(new ul(h,l,c.length)),_=new Float32Array(c.length),v=new Float32Array(c.length*3),y=new q;for(let e of[`position`,`normal`,`aCol`,`aMat`])h.setAttribute(e,m.getAttribute(e));c.forEach((e,t)=>{g.setMatrixAt(t,u.compose(mS.set(e.x,rS(e.x,e.z)-.03,e.z),d.setFromAxisAngle(f,r()*6.3),p.setScalar(e.s))),_[t]=Math.max(-2,Math.min(9,-e.z/v9)),y.set(e.c??`#fff`);let n=e.c?1:.86+r()*.28;v.set([y.r*n,y.g*n,y.b*n],t*3)}),h.setAttribute(`aPl`,new nl(_,1)),h.setAttribute(`aTint`,new nl(v,3)),g.castShadow=o,g.receiveShadow=!0,n.add(g)}},h=(e,t,n,r=.9)=>S9.every(r=>Math.hypot(r.x-e,r.z-t)>n&&Math.hypot(r.x+.2-e,r.z+4.9-t)>1.5)&&eS(e,t)>r&&Math.hypot(e/1.3,t-y9.z)>2.9&&!(t>y9.z&&Math.abs(e)<5),g=(e,t,n,i,a,o,s,c,l)=>{let u=[];for(let d=0;u.length<e&&d<e*40;d++){let e=(r()<.5?-1:1)*(t+(n-t)*r()**1.4),d=y9.z+6-r()*(v9*11+8);h(e,d,i,a)&&o(e,d)&&u.push({x:e,z:d,s:s+r()*(c-s),c:l&&r.pick(l)})}return u},_=e=>Math.round(-e/v9),v=g(150,4.6,20,4.2,1.1,(e,t)=>nS(e*.3+3,t*.3)>.42&&_(t)!==3&&_(t)!==4,.8,1.9);m(`pine`,v.filter(e=>Math.abs(e.x)<7.5),!0),m(`pine`,v.filter(e=>Math.abs(e.x)>=7.5)),m(`bush`,g(70,2.6,12,3.3,.8,(e,t)=>_(t)!==3,.55,1.2)),m(`rock`,g(70,2.8,13,3.3,.8,(e,t)=>_(t)===3||_(t)===9||r()<.3,.4,1.7)),m(`tuft`,g(240,0,9,2.9,.7,(e,t)=>_(t)!==3,.7,1.3));let y=[`#F2B7C6`,`#F7D774`,`#F4F0E6`,`#C39BD3`,`#F29B6B`];m(`flower`,[...((e,t)=>Array.from({length:e},()=>{let e=r()*6.283,n=2.35+r()*1.6;return{x:Math.cos(e)*n*1.25,z:y9.z+Math.sin(e)*n*.95,s:.55+r()*.4,c:r.pick(t)}}))(70,y),...g(120,0,7,2.8,.75,()=>!0,.8,1.4,y)]);let b=[];for(let e=4;e<E9.length;e+=5){let t=E9[e],n=E9[Math.min(E9.length-1,e+1)],i=(e%2?.2:-.2)+(r()-.5)*.12,a=Math.hypot(n.x-t.x,n.z-t.z)||1;b.push({x:t.x+(n.z-t.z)/a*i,z:t.z-(n.x-t.x)/a*i,s:.6+r()*.35})}m(`stone`,b),m(`lamp`,S9.flatMap((e,t)=>[-1,1].map(n=>({x:e.x+n*(t===4?1.15:1.75),z:e.z+3+(n+1)*.1,s:.8}))),!0);let x=[],S=[],C=S9.map(()=>new v2(0,160,9)),w=S9.map((e,r)=>{let i=new Ti,o=a(_9({place:r})),s=_u[r];i.position.copy(e),n.add(i);let c=(e,n=0,r=0,a=0)=>{let s=new fc(t[e],o);return s.position.set(n,r,a),s.castShadow=s.receiveShadow=!0,i.add(s),s},l=(t,n)=>x.push({m:t,f:n,at:e});if(c(s),r===0&&l(c(`liquid_lid`,0,2.42),(e,t)=>{let n=Math.max(0,Math.sin(e*.9))**6;t.position.y=2.42+n*.07*Math.abs(Math.sin(e*17)),t.rotation.z=n*.05*Math.sin(e*23)}),r===1&&l(c(`gravity_jack`,-.1,1,-.25),(e,t)=>{t.scale.y=1+.09*Math.sin(e*2.6),t.rotation.z=.12*Math.sin(e*1.3),t.rotation.x=.06*Math.sin(e*1.9)}),r===2)for(let[e,t,n,r]of[[1.7,3.45,-.55,1],[-1.85,2.65,-.1,.8],[.2,4.15,-1.5,1.12]]){let i=c(`particle_puff`,e,t,n);i.scale.setScalar(r),l(i,(t,n)=>{n.rotation.z=.09*Math.sin(t*.9+e),n.rotation.x=.07*Math.sin(t*1.1+e*2),n.position.x=e+.08*Math.sin(t*.9+e+.4)})}if(r===3)for(let e of[0,.5])l(c(`marble_ball`),(t,n)=>{let r=1-((t*.11+e)%1)**1.35,i=-1.2+r*Math.PI*3.5;n.position.set(.55+1.42*Math.cos(i),.62+2.85*r,-.7-1.42*Math.sin(i)),n.rotation.set(t*9,0,i)});if(r===4&&l(c(`bubble_duck`,.35,1.95,-.3),(e,t)=>{t.position.x=.35+.5*Math.sin(e*.35),t.position.y=1.93+.05*Math.sin(e*1.8),t.rotation.set(.05*Math.sin(e*1.5),Math.cos(e*.35)>0?.3:.3+.5*Math.sin(e*.3),.07*Math.sin(e*1.8+1))}),r===6)for(let e of[-1.32,1.42])l(c(`magnet_tin`,e,2.45,.75),(t,n)=>{n.rotation.z=.28*Math.sin(t*1.7+e),n.rotation.x=.12*Math.sin(t*1.3)});if(r===7)for(let[e,t,n,r]of[[-1.72,1.62,1,1],[-1.02,1.98,.66,-1.5]]){let i=c(`slime_gear`,e,t-.2,.52);i.scale.setScalar(n),l(i,(e,t)=>{t.rotation.z=e*.5*r})}return r===8&&l(c(`sound_horn`,0,2.42,-.3),(e,t)=>{let n=.5+.5*Math.sin(e*5.2);t.scale.set(1+.03*n,1+.03*n,1-.02*n),t.rotation.y=.12*Math.sin(e*.5)}),r===9&&l(c(`cosmic_orrery`,0,4.35,-.2),(e,t)=>{t.rotation.set(.42,e*.22,.12)}),i}),T=e=>{let t=u9(h7[e],{size:1.05,detail:`piece`});return w[e].add(t.object),t.object.position.copy(oS[e]),S[e]=t,t};S9.forEach((e,t)=>T(t));let E=new Ti;E.position.copy(y9),E.position.y=rS(0,y9.z)-.02;{let e=new fc(t.camp,a(_9({place:-2})));e.castShadow=e.receiveShadow=!0,E.add(e)}n.add(E);let D=lS.map(([e,t,n,r,i,a],o)=>{let s=u9(e,{size:[1.5,1.35,1.1,1.2][o],detail:`piece`});return s.object.position.set(t,.2+n,r),s.object.rotation.set(0,i,a),E.add(s.object),{p:s,woke:0,breath:o*.8}}),O=a(_9({place:-3})),k=new fc(t.plinth,O),A=new Ti;k.castShadow=k.receiveShadow=!0,k.scale.setScalar(.66),A.add(k),A.visible=!1,n.add(A);let j=a(w2(new mp({color:`#9CC3D6`,roughness:.22,clearcoat:1,clearcoatRoughness:.2,emissive:`#2F6580`,emissiveIntensity:.22}))),M=null,N=-1,ee=!1,te=0,ne=0,re=0,ie=!1,P=new _S;n.add(P.points),a(P.mat),a(P.points.geometry);let ae=a(new as),oe=new Float32Array(720);for(let e=0;e<oe.length;e++)oe[e]=r();ae.setAttribute(`position`,new ho(oe,3));let F=new lu(ae,a(gS(`uniform float uTime, uPx; uniform vec3 uAt; varying float vA; void main(){ vec3 b = vec3(16.0, 11.0, 16.0), p = position * b + vec3(sin(uTime * 0.4 + position.z * 30.0) * 0.5, -uTime * (0.25 + 0.3 * position.x), cos(uTime * 0.3 + position.x * 30.0) * 0.5); p = mod(p - uAt, b) - b * 0.5 + uAt; vec4 m = viewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * m; gl_PointSize = (0.035 + 0.05 * position.y) * uPx / -m.z; vA = (1.0 - smoothstep(6.0, 8.0, distance(p.xz, uAt.xz))) * smoothstep(2.0, 5.0, -m.z); }`,`varying float vA; void main(){ float r = length(gl_PointCoord * 2.0 - 1.0); gl_FragColor = vec4(vec3(1.0, 0.97, 0.92), (1.0 - smoothstep(0.2, 1.0, r)) * 0.75 * vA);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`,{uTime:g9.uTime,uPx:{value:800},uAt:{value:new G}})));F.frustumCulled=!1,F.renderOrder=6,n.add(F);let I={uC:{value:new q},uA:{value:0}},se=new fc(a(new as().setAttribute(`position`,new ho(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3))),a(new dp({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:I,vertexShader:`void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:`uniform vec3 uC; uniform float uA; void main(){ gl_FragColor = vec4(uC, uA);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`})));se.renderOrder=9999,se.frustumCulled=!1,se.visible=!1,e.scene.add(se);let ce=0,le=0;se.onBeforeRender=()=>{if(ie)return;let e=Math.min(1,(performance.now()-ce)/450);I.uA.value=le*(1-m2.inOut(e)),e===1&&(se.visible=!1)};let L=`splash`,ue=0,de=0,fe=0,pe=9,me=1,he=1,ge=0,_e,ve=-1,ye=!0,be=0,xe=!1,Se=new G,Ce=new G,we=new G,Te=new G,Ee=new G,et={x:0,y:0,moved:0,on:!1},tt=new G(0,-99,0),nt=0,rt=0,it=new Float32Array(12),at=()=>{let e=0;_u.forEach((t,n)=>{let r=pb(t);it[n+2]=hb(t)?.5+.5*Math.min(1,Math.sqrt(r/200)):0,hb(t)&&(e+=.3+.7*Math.min(1,r/60)),S[n]?.setMood(hb(t)?`idle`:`frozen`)}),it[0]=.1+.075*e,it[1]=Math.max(it[0],it[2]*.6)},ot=(e,t)=>{let n=Math.max(0,Math.min(9,e)),r=Math.min(8,Math.floor(n));return t.lerpVectors(S9[r],S9[r+1],w9(0,1,n-r)*.6+(n-r)*.4)},st=()=>{M&&=(M.object.removeFromParent(),M.dispose(),null),N=-1},R=e=>{if(e===N)return;st(),N=e,ee=hb(_u[e]),M=u9(h7[e],{size:1.75,detail:ee?`hero`:`piece`}),M.object.position.y=.515,A.add(M.object),te=0,ne=0,M.setMood(ee?`happy`:`frozen`),M.update(.016,1),ee?lt()||M.react(`wave`):M.object.traverse(e=>{e.isMesh&&(e.material=j)});let t=S9[e];A.position.set(t.x+.2,rS(t.x+.2,t.z+4.9),t.z+4.9),O.userData.own.uPlace.value=e,O.userData.own.uTint.value.set(`#fff`).lerp(ct.set(Sr[_u[e]].accent),.35)},ct=new q,lt=()=>Y.data.settings.reducedMotion,ut=()=>{let t=e.camera.aspect,n=t<1,r=Math.tan(e.camera.fov*Math.PI/360),i=.6,a=7,o=8,s=n?0:.3,c=.16,l=0,u=.72;ve>=0?(Ee.copy(S9[ve]).add(mS.set(oS[ve].x*.3,.8,1)),i=.2,o=a=1.6,c=s=0,u=.3):L===`splash`||L===`menu`?(Ee.copy(E.position),Ee.y+=.75,Ee.x+=.25,i=.2,a=5.6,o=5.4,s=n?0:L===`menu`?.34:0,c=n?-.12:-.2,u=0):L===`map`?(ot(ue,Ee),Ee.y+=1.5,Ee.z+=.6,i=.56,a=7.4,o=8.6,c=n?.2:.02,u=.6):L===`world`?(Ee.copy(S9[de]),Ee.y+=1.5,i=.3,a=6,o=6.4,s=0,c=n?.1:0,l=.12):(Ee.copy(A.position),Ee.y+=1.35,i=.25,a=3,o=3.6,c=n?.18:0,s=n?0:.3,u=.62);let d=Math.max(a/(2*r*t),o/(2*r))/(L===`map`||L===`collection`?me:1);pS.set(Math.sin(l)*Math.cos(i),Math.sin(i),Math.cos(l)*Math.cos(i)),dS.set(Math.cos(l),0,-Math.sin(l)),fS.crossVectors(pS,dS),uS.set(0,0,0).addScaledVector(dS,-s*r*t*d).addScaledVector(fS,-c*r*d),Te.copy(Ee).add(uS),we.copy(Te).addScaledVector(pS,d),g9.uNear.value+=((u?d*u:0)-g9.uNear.value)*(ye?1:.08);let f=rS(we.x,we.z)+1.2;return we.y<f&&(we.y=f),d},z=e=>{!ie||L!==`menu`&&L!==`splash`||(et.x=e.clientX,et.y=e.clientY,et.moved+=e.type===`pointerdown`?60:e.pointerType===`mouse`&&!e.buttons?8:26,et.on=!0)};addEventListener(`pointermove`,z,{passive:!0}),addEventListener(`pointerdown`,z,{passive:!0});let dt=(e,t=!0)=>{de=Math.max(0,Math.min(9,e)),fe=0,pe=9,t&&de!==ge&&_e?.(_u[de]),ge=de},B=(e,t,n)=>{let r=hS.copy(t).sub(e.origin).dot(e.direction);return r>0&&e.distanceSqToPoint(t)<n*n?r:1/0},ft=(e,t=`#ffd9a0`)=>{e.object.getWorldPosition(mS),mS.y+=1.2,a4.burst({at:mS.clone(),color:t,count:6,speed:1.3,size:.06,gravity:-.6,life:.9,kind:`heart`})},pt={root:n,show(t,n={}){let r=L,i=n.world?_u.indexOf(n.world):n.pal?Math.max(0,h7.indexOf(n.pal)):-1;if(ye||=!ie,ie=!0,L=t,_e=n.onPick,ve=-1,he=1,at(),ye&&(g9.uThaw.value.set(it),h9.clear(),P.clear()),(ye||!xe)&&(e.setMood(aS),xe=!0,rt=-.01),i>=0)ge=i,de=i,(ye||t!==`map`||Math.abs(ue-i)>3&&r!==`map`)&&(ue=i);else if(t===`map`&&r!==`map`){let e=Y.data.last?.world;ge=de=e?_u.indexOf(e):0,ue=de}if(t===`collection`?R(i>=0?i:Math.max(0,N)):st(),A.visible=t===`collection`,w.forEach((e,n)=>{e.visible=t!==`collection`||n!==N-1}),S[de]&&S.forEach((e,n)=>{e.object.visible=t!==`collection`||n!==N}),ye)for(let e=0;e<40;e++)D.forEach(t=>t.p.update(.05,e*.05)),S.forEach(t=>t?.update(.05,e*.05));b2.uMeltRadius.value=0,b2.uMeltBase.value=1,h2(ye?.5:.3,e=>{ie&&ve<0&&(I.uA.value*=1-e)})},hide(){ie=!1,xe=!1,st(),b2.uMeltRadius.value=0,b2.uMeltBase.value=1,le=I.uA.value,ce=performance.now(),se.visible=le>0},drag(t,n){if(!ie||ve>=0)return;if(L===`collection`){ne=t*.6,te+=t*.011;return}if(L!==`map`)return;let r=2*Se.distanceTo(Ce)*Math.tan(e.camera.fov*Math.PI/360)/innerHeight,i=(Math.abs(n)>=Math.abs(t)?n/.62:-t)*r/v9;ue=Math.max(-.35,Math.min(9.35,ue+i)),fe=fe*.6+i*.4*60,pe=0},tap(t){if(!ie||ve>=0)return;if(L===`menu`||L===`splash`){let n=-1,r=1/0;if(D.forEach((e,i)=>{e.p.object.getWorldPosition(mS),mS.y+=.6;let a=B(t,mS,.75);a<r&&(r=a,n=i)}),n>=0){let t=D[n],r=t.woke>0;t.woke=3.2,t.p.setMood(`idle`),t.p.squash(.35),t.p.lookAt(e.camera.position),y3.sfx(`coo`,{pitch:1+n*.08}),t.p.object.getWorldPosition(mS),h9.add(mS.x,mS.z,1.5,1.1),ft(t.p),r&&_e?.(t.p.species)}return}if(L===`collection`){if(!M||B(t,mS.copy(A.position).setY(A.position.y+1.5),1.25)===1/0)return;if(ee){let e=[`giggle`,`hop`,`gasp`,`wave`,`victory`];M.react(e[re++%e.length]),y3.sfx(re%2?`giggle`:`coo`),ft(M,Sr[_u[N]].accent)}else M.squash(.12),y3.sfx(`chime`,{pitch:.7,gain:.5}),a4.burst({at:mS.clone().setY(mS.y+.6),color:`#dff1fb`,count:12,speed:1.6,size:.05});_e?.(h7[N]);return}if(L!==`map`)return;let n=-1,r=1/0;if(S9.forEach((e,i)=>{mS.copy(e),mS.y+=1.4;let a=B(t,mS,2.7);a<r&&(r=a,n=i)}),n<0)return;let i=hb(_u[n]);C[n].kick(i?1.6:2.6),mS.copy(S9[n]).add(oS[n]),h9.add(mS.x,mS.z-.6,2.2,i?1.2:.45),y3.sfx(i?`tap`:`nope`),i?S[n]?.react(`hop`):a4.burst({at:mS.clone().setY(mS.y+2),color:`#eaf5fc`,count:16,speed:1.8,size:.07,gravity:3}),dt(n,!1),_e?.(_u[n])},zoom(e){he=Math.max(.62,Math.min(1.7,he*e))},async diveInto(e){let t=_u.indexOf(e);if(!ie||t<0)return;let n=lt();se.visible=!0;let r=I.uA.value;L===`collection`&&st(),A.visible=!1,S[t]?.react(`hop`),y3.sfx(`whoosh`,{gain:.6}),Se.distanceTo(S9[t])>8.5*1.6&&(ue=de=t,n||(L=`world`,await h2(.35,e=>{I.uA.value=r*(1-e)}))),ve=t,I.uC.value.set(`#F4E9DA`),await h2(n?.35:.95,e=>{I.uA.value=Math.max(r*(1-e),w9(.45,.98,e))},m2.linear)},update(t,n){if(!ie)return;let r=e=>1-Math.exp(-t*e),i=L===`menu`||L===`splash`;g9.uTime.value=n,pe+=t,me+=(he-me)*r(8),L===`map`&&(pe<.09||(pe<5&&Math.abs(fe)>.55?(ue+=fe*t,fe*=Math.exp(-t*3.6),(ue<-.3||ue>9.3)&&(fe=0)):(pe<5&&dt(Math.round(ue+fe*.12)),ue+=(de-ue)*r(4.2))));for(let e=0;e<12;e++)g9.uThaw.value[e]+=(it[e]-g9.uThaw.value[e])*r(1.4);ut();let a=ye||lt()?1:r(ve>=0?4.6:L===`map`&&ge>=0&&pe<2?14:3.2);Se.lerp(we,a),Ce.lerp(Te,a),ye=!1,e.aim(Se,Ce,!0),e.post?.focus.set(i?.1:.24,i?.72:.86);let o=i?E.position:ve>=0?S9[ve]:L===`collection`?A.position:Ee,l=Math.round(o.x),u=Math.round(o.z),d=Math.round(o.y);e.key.target.position.set(l,d,u),e.key.position.copy(mS.set(...aS.keyDir).normalize().multiplyScalar(24)).add(e.key.target.position),e.key.target.updateMatrixWorld(),be+=((L===`world`&&ve<0?.46:0)-be)*r(3),ve<0&&(I.uC.value.set(`#33283A`),I.uA.value=be,se.visible=be>.004);let f=innerHeight*e.renderer.getPixelRatio()/(2*Math.tan(e.camera.fov*Math.PI/360));P.mat.uniforms.uPx.value=F.material.uniforms.uPx.value=f,F.material.uniforms.uAt.value.copy(i?E.position:Ee).y+=3,c.position.copy(Se);let p=w9(7.7,9,i?0:ve>=0?ve:L===`map`?ue:de);if(Math.abs(p-rt)>.001&&(rt+=(p-rt)*(rt<0?1:r(3)),s.uNight.value=rt,s.uTop.value.copy(sS[0]).lerp(cS[0],rt),s.uMid.value.copy(sS[1]).lerp(cS[1],rt),e.scene.fog?.color.copy(sS[2]).lerp(cS[2],rt)),g9.uHeatC.value.copy(i?E.position:Ee),i){if(et.on&&et.moved>0){let t=e.ray(et.x,et.y);for(let e=4,n=0;e<34;e+=.12)if(mS.copy(t.direction).multiplyScalar(e).add(t.origin),n=rS(mS.x,mS.z)+(Math.hypot(mS.x/2.3,mS.z-y9.z)<1.4?.35:0),mS.y<n){h9.add(mS.x,mS.z,1.15,Math.min(.5,et.moved*.012)),tt.copy(mS),nt=Math.min(1,nt+et.moved*.02);break}et.moved=0}nt*=Math.exp(-t*.55),b2.uMeltBase.value=.5+.5*Math.min(1,it[0]*1.3),b2.uMeltOrigin.value.lerp(tt,r(9)),b2.uMeltRadius.value=nt>.02?nt*1.7:0}else b2.uMeltBase.value=1;i&&h9.hold(.15,y9.z+.25,2.9,.85),L===`collection`&&ee&&h9.hold(A.position.x,A.position.z,1.9,1.1),h9.tick(t),D.forEach((e,r)=>{if(e.p.object.visible=i,i&&(e.woke>0&&(e.woke-=t)<=0&&(e.p.setMood(`sleepy`),e.p.lookAt(null)),e.p.update(t,n+r*1.3),(e.breath-=t)<0)){e.breath=2.6+r%3*.35,e.p.object.localToWorld(mS.set(0,.42,.55));for(let e=0;e<3;e++)P.add(mS,.05+e*.05,.16+e*.05,.22,1.7+e*.3,.1,.55+e*.15,.34)}});let m=i?-9:ve>=0?ve:L===`map`?ue:de;if(S.forEach((r,i)=>{if(!r)return;let a=Math.abs(i-m)<1.45&&(L!==`collection`||i!==N);r.object.visible=a,a&&Math.abs(i-m)<1.6&&(r.lookAt(i===ge?e.camera.position:null),r.update(t,n+i))}),C.forEach((e,n)=>{(e.v||e.x)&&(e.tick(t),w[n].rotation.z=e.x*.1,w[n].scale.y=1+e.x*.12,Math.abs(e.v)+Math.abs(e.x)<.001&&(e.v=e.x=0))}),!lt())for(let e of x)Math.abs(e.at.z-(i?0:Ee.z))<22.1&&e.f(n,e.m);if(L===`collection`&&M&&(te+=ne*t,ne*=Math.exp(-t*3),Math.abs(ne)<.02&&!lt()&&(te+=Math.sin(n*.5)*.0012),A.rotation.y=te,ee&&M.update(t,n)),Math.random()<t*5){let e=yS[Math.random()*yS.length|0],t=g9.uThaw.value[e[0]+2];t>.2&&Math.abs(e[0]-Math.max(0,m))<3&&P.add(mS.set(e[1],e[2],e[3]).add(S9[e[0]]),.12,.5,0,3.4,.25,1.5,.3*t)}if(Math.random()<t*.9){let e=(i?0:Ee.z)+(Math.random()-.6)*26,t=(Math.random()-.5)*24;P.add(mS.set(t,rS(t,e)+.6,e),.14,.02,0,12,5,8,.16)}P.tick(t)},dispose(){ie=!1,removeEventListener(`pointermove`,z),removeEventListener(`pointerdown`,z),st(),D.forEach(e=>e.p.dispose()),S.forEach(e=>e?.dispose()),i.forEach(e=>e.dispose()),l.dispose(),n.removeFromParent(),se.removeFromParent()}};return D.forEach(e=>e.p.setMood(`sleepy`)),pt}var yS=[[0,2.95,2.5,.22],[0,2.95,2.5,.22],[2,-.75,2.05,-.6],[6,1,4.5,-.85],[7,-1.25,3.7,-1.25],[7,-.35,4.4,-1.4]],bS={back:`<path d="M14.5 5.5 8 12l6.5 6.5"/>`,next:`<path d="M9.5 5.5 16 12l-6.5 6.5"/>`,close:`<path d="m6.5 6.5 11 11m0-11-11 11"/>`,check:`<path d="m5 12.8 4.6 4.7L19 7.5"/>`,pause:`<path d="M8.5 6v12m7-12v12" stroke-width="3.6"/>`,play:`<path class="f" d="M8 5.6c0-.9 1-1.5 1.8-1L18.6 11c.7.5.7 1.5 0 2l-8.8 6.4c-.8.5-1.8 0-1.8-1z"/>`,undo:`<path d="M8.6 4.6 4.4 9l4.4 4.2"/><path d="M4.8 9h8.7a5.3 5.3 0 0 1 0 10.6H9"/>`,restart:`<path d="M19.2 12.6A7.3 7.3 0 1 1 16.6 6.5"/><path d="M17.4 2.9v4.3h-4.3"/>`,hint:`<path class="f" d="M12 3.2c-3.7 0-6.3 2.7-6.3 6 0 2.3 1.2 3.7 2.3 4.9.6.7.9 1.3.9 2.1h6.2c0-.8.3-1.4.9-2.1 1.1-1.2 2.3-2.6 2.3-4.9 0-3.3-2.6-6-6.3-6z"/><path d="M9.7 19.8h4.6M12 16v-4.2l-1.8-1.7m1.8 1.7 1.8-1.7"/>`,map:`<path class="f" d="m3.6 6.6 5.2-2.2 6.4 2.4 5.2-2.2v12.8l-5.2 2.2-6.4-2.4-5.2 2.2z"/><path d="M8.8 4.6V17m6.4-10v12.4"/>`,daily:`<path class="f" d="M4.2 7.4c0-1.2.8-2 2-2h11.6c1.2 0 2 .8 2 2v10.4c0 1.2-.8 2-2 2H6.2c-1.2 0-2-.8-2-2z"/><path d="M8.3 3.2v4m7.4-4v4M4.4 10.3h15.2M12 12.7v4.6m-2.3-2.3h4.6"/>`,pals:`<path class="f" d="M12 11.6c-2.8 0-5.4 2.6-5.4 5 0 1.8 1.4 2.7 3 2.5 1-.1 1.6-.4 2.4-.4s1.4.3 2.4.4c1.6.2 3-.7 3-2.5 0-2.4-2.6-5-5.4-5z"/><ellipse class="f" cx="5" cy="10.6" rx="1.7" ry="2.2"/><ellipse class="f" cx="19" cy="10.6" rx="1.7" ry="2.2"/><ellipse class="f" cx="9.3" cy="6.2" rx="1.8" ry="2.5"/><ellipse class="f" cx="14.7" cy="6.2" rx="1.8" ry="2.5"/>`,settings:`<path d="M4 7.2h5m5 0h6M4 16.8h7m5 0h4"/><circle class="f" cx="11.5" cy="7.2" r="2.5"/><circle class="f" cx="13.5" cy="16.8" r="2.5"/>`,lock:`<path class="f" d="M5.6 12.2c0-1 .7-1.7 1.7-1.7h9.4c1 0 1.7.7 1.7 1.7v6c0 1-.7 1.7-1.7 1.7H7.3c-1 0-1.7-.7-1.7-1.7z"/><path d="M8.2 10.4V8.2a3.8 3.8 0 0 1 7.6 0v2.2M12 14.2v2"/>`,secret:`<circle class="f" cx="8" cy="8.6" r="4.3"/><path d="m11.2 11.7 7.6 7.5m-3-3 2.3-2.3m-4.8-.2 1.7-1.7"/>`,photo:`<path class="f" d="M3.6 9c0-1.2.8-2 2-2h2.2l1.5-2.3h5.4L16.2 7h2.2c1.2 0 2 .8 2 2v8.2c0 1.2-.8 2-2 2H5.6c-1.2 0-2-.8-2-2z"/><circle cx="12" cy="12.8" r="3.3"/>`,share:`<path d="M12 14.5V3.6M8.2 7 12 3.3 15.8 7"/><path class="f" d="M8 10.3H6.8c-1 0-1.8.7-1.8 1.7v6.5c0 1 .8 1.8 1.8 1.8h10.4c1 0 1.8-.8 1.8-1.8V12c0-1-.8-1.7-1.8-1.7H16"/>`,save:`<path d="M12 3.8v10.8m-4-3.7 4 3.9 4-3.9M4.6 15.5v2.7c0 1.1.8 1.9 1.9 1.9h11c1.1 0 1.9-.8 1.9-1.9v-2.7"/>`,copy:`<rect class="f" x="8.4" y="8.2" width="11.2" height="12" rx="2.2"/><path d="M15.5 5.2c-.3-.9-1-1.4-1.9-1.4H6.7c-1.2 0-2.1.9-2.1 2.1v8c0 .9.5 1.6 1.3 1.9"/>`,watch:`<path class="f" d="M2.8 12.2C5 8 8.3 5.9 12 5.9s7 2.1 9.2 6.3c-2.2 4-5.5 6-9.2 6s-7-2-9.2-6z"/><circle cx="12" cy="12" r="2.7"/>`,ribbon:`<path d="m8.5 13.7-1.7 7 5.2-2.5 5.2 2.5-1.7-7"/><circle class="f" cx="12" cy="8.7" r="5.7"/><path d="m9.8 8.8 1.6 1.6 2.9-3.1"/>`,numbers:`<path d="M5 19.6V12m4.7 7.6V5m4.7 14.6v-9M19 19.6v-5" stroke-width="3"/>`,trash:`<path class="f" d="m6 7.5.9 10.9c.1 1 .8 1.7 1.8 1.7h6.6c1 0 1.7-.7 1.8-1.7L18 7.5"/><path d="M4 7.2h16M9.4 6.8V5c0-.7.5-1.2 1.2-1.2h2.8c.7 0 1.2.5 1.2 1.2v1.8"/>`,heart:`<path class="f" d="M12 19.6C6.6 15.9 3.7 12.8 3.7 9.3c0-2.6 1.9-4.5 4.2-4.5 1.7 0 3.2 1 4.1 2.7.9-1.7 2.4-2.7 4.1-2.7 2.3 0 4.2 1.9 4.2 4.5 0 3.5-2.9 6.6-8.3 10.3z"/>`,flame:`<path class="f" d="M12.3 3.3c.4 3.4 5.4 5.2 5.4 10.4 0 3.7-2.6 6.7-5.9 6.7s-5.6-2.7-5.6-6c0-2.5 1.3-3.9 2.4-5.2.3 1.5.9 2.3 1.9 2.7.2-3.1.3-6 1.8-8.6z"/>`,star:`<path class="f" d="m12 4 2.4 5 5.5.8-4 3.8 1 5.5-4.9-2.7-4.9 2.7 1-5.5-4-3.8 5.5-.8z"/>`,sun:`<circle class="f" cx="12" cy="12" r="4.4"/><path d="M12 2.8v2m0 14.4v2M2.8 12h2m14.4 0h2M5.5 5.5l1.4 1.4m10.2 10.2 1.4 1.4m0-13-1.4 1.4M6.9 17.1l-1.4 1.4"/>`,puzzle:`<path class="f" d="M4.5 8.5h4c-1-3.5 4.5-3.5 3.5 0h4.5v4c3.5-1 3.5 4.5 0 3.5v4h-12v-4c3 .8 3-4.3 0-3.5z"/>`,mountain:`<path class="f" d="m2.8 19 6.7-12.5 3.7 6.5 2.2-3.5L21.2 19z"/><path d="m7.3 10.8 2.2 1.7 2-2.2"/>`,flag:`<path class="f" d="M6.5 4.8c4-2 6.5 2 11.5 0v8.5c-5 2-7.5-2-11.5 0z"/><path d="M6.5 3.8v17"/>`,home:`<path class="f" d="M5.5 10.5V19c0 .6.4 1 1 1h11c.6 0 1-.4 1-1v-8.5"/><path d="m3 12 9-8 9 8M10 20v-5h4v5"/>`,crown:`<path class="f" d="m4 8 4 4 4-6.5 4 6.5 4-4-1.5 10.5h-13z"/><path d="M6 15.5h12"/>`,leaf:`<path class="f" d="M5 19c-2-9 4-14.5 14.5-14.5C20 14.5 14.5 20.5 5 19z"/><path d="M4 20.5 14 10"/>`,path:`<path d="M6 20c-3-5 11-4 11-8.5S7 8 9 3.8" stroke-dasharray="3.5 3.5"/><circle class="f" cx="17.5" cy="5" r="2"/>`,spoon:`<ellipse class="f" cx="12" cy="7" rx="3.6" ry="4.3"/><path d="M12 11.5v9.3"/>`,gem:`<path class="f" d="M7.5 4.5h9l4 5.5L12 20 3.5 10z"/><path d="M3.5 10h17M9 10l3 9.5L15 10l-3-5.3z"/>`,moon:`<path class="f" d="M19.5 14.5A8.3 8.3 0 1 1 10.3 3.8a6.6 6.6 0 0 0 9.2 10.7z"/>`,clover:`<circle class="f" cx="12" cy="7.3" r="3.3"/><circle class="f" cx="8" cy="12.8" r="3.3"/><circle class="f" cx="16" cy="12.8" r="3.3"/><path d="M12 11.5c0 4 .5 6.5 2.5 9"/>`,liquid:`<path class="f" d="M6.5 8.5h11v9.2c0 1.6-1 2.6-2.6 2.6H9.1c-1.6 0-2.6-1-2.6-2.6z"/><path d="M7.2 4h9.6v3.3H7.2zM6.7 13.2c1.8-1.5 3.5 1.3 5.3 0s3.5-1.2 5.3 0"/>`,gravity:`<path class="f" d="m9.3 4.3 10.5 5-5 10.5-10.5-5z"/><circle cx="10.9" cy="13.8" r="2.1"/><path d="M4 7.8c.2-1.6 1-2.9 2.2-3.8"/>`,particle:`<path d="M12 12.5v8.3M12 10 7.3 6.3M12 10l4.7-3.7M12 10V4.2M12 10H6.2M12 10h5.8"/><circle class="f" cx="12" cy="3.8" r="1.3"/><circle class="f" cx="6.6" cy="5.7" r="1.3"/><circle class="f" cx="17.4" cy="5.7" r="1.3"/><circle class="f" cx="5" cy="10.6" r="1.3"/><circle class="f" cx="19" cy="10.6" r="1.3"/><circle class="f" cx="12" cy="10.4" r="2"/>`,marble:`<circle class="f" cx="12" cy="9.5" r="5.7"/><path d="M8.6 11.3c1.7-3.2 4.5 0 6.7-3.5M3.5 14.5c1.8 4 5 5.6 8.5 5.6s6.7-1.6 8.5-5.6"/>`,bubble:`<circle class="f" cx="10" cy="13" r="6.7"/><path d="M6.7 12.3c.2-1.4 1-2.3 2.3-2.8"/><circle class="f" cx="18.3" cy="6.3" r="2.5"/><circle cx="19" cy="15.5" r="1"/>`,light:`<path class="f" d="m12.8 5 6.2 11.3H6.6z"/><path d="m2.6 13.8 6.3-2.6m7.9.4 4.6-1.9m-4 4 4.2.2"/>`,magnet:`<path class="f" d="M5.4 4.2h4.2v8.3a2.4 2.4 0 0 0 4.8 0V4.2h4.2v8.3a6.6 6.6 0 0 1-13.2 0z"/><path d="M5.4 8h4.2m4.8 0h4.2"/>`,slime:`<path class="f" d="M3.7 17.5c0-2.6 2.2-2.8 3-6C7.5 8.2 9.2 5.7 12 5.7s4.5 2.5 5.3 5.8c.8 3.2 3 3.4 3 6 0 1.7-1.4 2.6-3 2.6-1.9 0-2.2-1.4-3.5-1.4s-1.4 1.4-3 1.4-1.5-1.1-2.9-1.1-1.5 1.1-2.7 1.1-1.5-1-1.5-2.6z"/><path d="M9.8 11.6v.6m4.4-.6v.6"/>`,sound:`<ellipse class="f" cx="7.6" cy="17" rx="3.2" ry="2.6"/><path d="M10.8 17V5.3c4 .1 2.7 3.3 6.7 3.8M17 13.5c1 .9 1.5 2 1.5 3.3M19.6 11.5c1.4 1.4 2.1 3.1 2.1 5.2"/>`,cosmic:`<circle class="f" cx="12" cy="12" r="5"/><path d="M7.3 14c-3 1.8-4.9 3.6-4.3 4.6.9 1.5 6-.3 11.3-3.4s8.7-7 7.8-8.5c-.6-1-3-.4-6.1 1M5.5 5.2v.1M18.5 18.7v.1"/>`},xS={paw:`pals`,bulb:`hint`,eye:`watch`,key:`secret`,calendar:`daily`,repeat:`restart`},SS=e=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${bS[xS[e]??e]??bS.ribbon}</svg>`,CS=e=>SS(e),wS=`M12 4.2l2.3 4.9 5.3.7-3.9 3.7 1 5.3L12 16.2l-4.7 2.6 1-5.3-3.9-3.7 5.3-.7z`,TS=`M3.8 18.9c0-1.7 2.7-1.9 4-2.8 1.1-.8 1-2.5 2-3.6.7-.7 1.3-1.5 2.2-1.5s1.6.8 2.2 1.6c.9 1.2.9 2.7 2 3.5 1.3.9 4 1.1 4 2.8 0 1.3-3.7 1.7-8.2 1.7s-8.2-.4-8.2-1.7z`,ES=e=>`<svg class="star ${e}" viewBox="0 0 24 24" aria-hidden="true"><g class="up"><path class="st" d="${wS}"/><path class="gl" d="M8.5 10.5l1.8-.3 1-2.1"/></g><path class="pd" d="${TS}"/></svg>`,eC=e=>`<span class="stars" aria-hidden="true">${[0,1,2].map(t=>ES(t<e?`full`:`empty`)).join(``)}</span>`,tC=(e,t,n,r,i)=>`<text x="${t}" y="${n}" dy="${r}" rotate="${i}">${e}</text>`,nC=tC(`Melty`,20,104,`0 5 -7 4 2`,`-4 3 -2 4 -3`)+tC(`Pals`,104,196,`0 -3 5 -4`,`3 -4 3 -5`),rC=`<path d="M46 98h22v26c0 14-15 14-15 0 0-8-7-9-7-20zM205 100h20v18c0 5 1 9 1 13 0 9-13 9-13 0 0-7-8-9-8-20zM128 190h22v16c0 13-14 13-14 0 0-5-8-5-8-12zM262 190h18v12c0 11-12 11-12 0 0-4-6-4-6-8z"/>`,iC=e=>`<svg class="wordmark" viewBox="4 12 394 226" role="img" aria-label="${e}"><defs>
<linearGradient id="wmA" gradientUnits="userSpaceOnUse" x1="0" y1="24" x2="0" y2="216"><stop offset="0" stop-color="#ffd08c"/><stop offset=".36" stop-color="#f2a65a"/><stop offset=".45" stop-color="#d9743f"/><stop offset=".55" stop-color="#ffc57d"/><stop offset=".85" stop-color="#ee9a50"/><stop offset="1" stop-color="#c8623f"/></linearGradient>
<clipPath id="wmC">${nC}</clipPath></defs>
<g class="wm-shadow">${nC}${rC}</g><g class="wm-paper">${nC}${rC}</g><g class="wm-ink">${nC}${rC}</g><g fill="url(#wmA)">${nC}${rC}</g>
<g clip-path="url(#wmC)" fill="#fff" opacity=".38"><path d="M0 18h360v32c-60 16-120-6-180 6S60 62 0 52zM60 108h300v36c-60 14-120-4-180 6s-80 4-120 0z"/></g></svg>`,aC=e=>`<svg class="vignette" viewBox="0 0 320 190" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${e}</svg>`,oC=(e,t,n)=>`<path fill="${e}" d="M0 104c50-30 84-28 132-6s112 10 188-22v114H0z"/><path fill="${t}" d="M0 138c44-24 98-22 150-4s110 12 170-14v70H0z"/><path fill="${n}" d="M0 166c70-20 150-10 206-4s86-2 114-8v36H0z"/>`,sC=(e,t,n,r,i,a)=>`<g transform="translate(${e} ${t}) scale(${n})"><path fill="${r}" d="M4 22h36v26H4z"/><path fill="${i}" d="M22 0 46 25c-8 3-12-2-18 1s-12-2-17 1-9-1-13-2z"/><rect fill="${a}" x="16" y="30" width="12" height="18" rx="6"/></g>`,cC=(e,t,n,r,i)=>`<g transform="translate(${e} ${t})"><path fill="${n}" d="M-36 40c-6-30 0-56 12-62-4-14 4-22 10-18 4 2 6 8 6 12h16c0-4 2-10 6-12 6-4 14 4 10 18 12 6 18 32 12 62z"/><path fill="${r}" d="M-20 40c-4-22 4-36 20-36s24 14 20 36z"/><g fill="none" stroke="#3a2a3f" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">${i}<path d="M-4-1c1 3 3 3 4 0 1 3 3 3 4 0"/></g><ellipse fill="#3a2a3f" cy="-4" rx="3.5" ry="2.5"/></g>`,lC=[aC(`<path fill="#7fa3a6" d="M0 0h320v190H0z"/>${oC(`#9fbcbd`,`#c5d6d3`,`#eef1ea`)}${sC(66,88,1,`#8fa9ab`,`#f7f5ec`,`#5d7f83`)}${sC(196,92,.9,`#9ab2b2`,`#f7f5ec`,`#5d7f83`)}<path fill="#fbf7ea" d="M-10 0h340v30c-16 14-34 10-46 0-12 18-40 18-52 2-14 20-46 20-60 0-12 16-40 16-54-2-16 18-44 16-56 0-14 14-48 16-72-2z"/><g fill="#fff"><circle cx="40" cy="66" r="3"/><circle cx="142" cy="74" r="4"/><circle cx="250" cy="74" r="3"/><circle cx="288" cy="96" r="4"/><circle cx="150" cy="120" r="3"/><circle cx="270" cy="130" r="3"/><circle cx="20" cy="116" r="4"/></g>`),aC(`<path fill="#8fb0b1" d="M0 0h320v190H0z"/>${oC(`#a9c3c2`,`#cbdad6`,`#eef1ea`)}${cC(150,118,`#b9c9c4`,`#dfe6dd`,`<path d="M-17-14c3 4 8 4 11 0M6-14c3 4 8 4 11 0"/>`)}<path stroke="#7a6a72" stroke-width="5" stroke-linecap="round" d="m192 128 16-34"/><ellipse fill="#7a6a72" cx="211" cy="88" rx="8" ry="11" transform="rotate(24 211 88)"/><path fill="#fbf7ea" d="M124 78c8-10 40-12 52 0 4 6-2 10-8 6-6 8-14 6-18 0-6 6-14 6-18 0-6 4-12 0-8-6zM102 158c20-12 78-12 98 0 8 6-4 14-49 14s-57-8-49-14z"/><path fill="none" stroke="#3a2a3f" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" d="M222 62h12l-12 14h12m10-38h16l-16 18h16"/>`),aC(`<path fill="#f6c98a" d="M0 0h320v190H0z"/><circle fill="#fbe3b2" cx="160" cy="96" r="84"/><circle fill="#fff3d3" cx="160" cy="96" r="52"/>${oC(`#e59a5c`,`#a9b46a`,`#7e9b5a`)}${sC(38,96,1,`#fbf1df`,`#c8623f`,`#ffd98f`)}${sC(244,100,.86,`#fbf1df`,`#2f6f73`,`#ffd98f`)}${cC(160,126,`#d98a52`,`#f8dcb4`,`<path d="M-12-15v3M12-15v3"/>`)}<g fill="#fbf7ea"><path d="M0 176c20-6 40-4 52 4s-20 10-52 10zM320 174c-22-6-44-2-54 6s24 10 54 10z"/></g>`)],uC={"app.name":`MeltyPals`,"app.tag":`Thaw small places. Wake soft creatures.`,"splash.loading":`Warming up`,"splash.begin":`Tap to begin`,"nav.back":`Back`,"nav.close":`Close`,"menu.start":`Start`,"menu.continue":`Continue`,"menu.where":`{world}, level {n}`,"menu.map":`Map`,"menu.daily":`Daily`,"menu.pals":`Pals`,"menu.settings":`Settings`,"menu.nav":`Main menu`,"intro.skip":`Skip`,"intro.next":`Go on`,"intro.go":`Warm the first one`,"intro.step":`{n} of {total}`,"intro.1.h":`It started with a cold snap.`,"intro.1.p":`They called it the Hush. It came in on a Tuesday and frosted ten small places.`,"intro.2.h":`The Mindpaws nodded off.`,"intro.2.p":`Mid-chore, mostly. One of them was holding a spoon.`,"intro.3.h":`Good thinking is warm.`,"intro.3.p":`Solve what is in front of you and the frost lets go. No timer, no fuss.`,"map.title":`World map`,"map.count":`World {n} of {total}`,"map.enter":`Go in`,"map.need":`{n} more stars and this one opens.`,"map.need1":`One more star and this one opens.`,"map.prev":`Previous world`,"map.next":`Next world`,"stars.of":`{n} of {total} stars`,"stars.total":`{n} stars in total`,"levels.node":`Level {n}`,"levels.node.title":`Level {n}, {title}`,"levels.locked":`locked`,"levels.new":`not played yet`,"levels.stars":`{n} of 3 stars`,"levels.secret":`secret found`,"levels.special":`handmade`,"levels.play":`Play level {n}`,"levels.hint":`Clear any of the three levels before it to open this one.`,"levels.legend":`Scalloped patches were made by hand. A key means its secret is found.`,"tier.gentle":`A gentle start`,"tier.easy":`Finding your feet`,"tier.medium":`Getting sticky`,"tier.tricky":`Properly tricky`,"tier.expert":`For stubborn people`,"hud.pause":`Pause`,"hud.undo":`Undo`,"hud.restart":`Restart`,"hud.hint":`Hint`,"hud.level":`{world}, level {n}`,"hud.daily":`Daily puzzle`,"hud.moves":`moves`,"hud.moves.aria":`{n} moves, par {par}, on course for {stars} of 3 stars`,"hud.new":`New here`,"hud.gotit":`Got it`,"hud.replay":`Watching the solution`,"hud.stop":`Stop watching`,"hud.tryit":`Play it yourself`,"hud.setting":`Setting the table`,"pause.title":`Paused`,"pause.resume":`Carry on`,"pause.restart":`Start over`,"pause.photo":`Photo`,"pause.settings":`Settings`,"pause.leave":`Leave`,"pause.secret":`Secret: {text}`,"win.3":`Thawed to the last drop.`,"win.2":`Nicely thawed.`,"win.1":`Thawed. The scenic route counts.`,"win.replay":`And that is how it melts.`,"win.moves":`Moves`,"win.par":`Par`,"win.best":`Best`,"win.newbest":`New best`,"win.secret.yes":`Secret found`,"win.secret.no":`Secret still hiding`,"win.next":`Next level`,"win.done":`Done`,"win.tomap":`Back to the map`,"win.again":`Again`,"win.watch":`Watch`,"win.photo":`Photo`,"win.map":`Map`,"win.open":`{name} has opened`,"win.other":`New: {name}`,"win.earned":`Ribbon: {name}`,"win.more":`and {n} more on the shelf`,"win.aria":`Solved in {moves} moves, par {par}. {stars} of 3 stars.`,"stuck.title":`This one has seized up.`,"stuck.text":`There may be no way through from here. A step back usually does it.`,"hint.none":`No hint from here. Undo a few moves and ask again.`,"photo.title":`Photo`,"photo.help":`Drag to turn. Pinch or scroll to get closer.`,"photo.shoot":`Take the photo`,"photo.save":`Save`,"photo.again":`Another`,"photo.fail":`The camera jammed. Try once more.`,"photo.alt":`Your photo of {title}`,"file.saved":`Saved.`,"file.fail":`That could not be saved. Try again.`,"set.title":`Settings`,"set.sound":`Sound and feel`,"set.sfx":`Sound effects`,"set.music":`Music`,"set.vibration":`Vibration`,"set.comfort":`Comfort`,"set.bigText":`Bigger text`,"set.colorblind":`Colour helpers`,"set.colorblind.d":`Bolder symbols and safer colours on pieces.`,"set.reducedMotion":`Less motion`,"set.reducedMotion.d":`No camera sweeps, no bouncing.`,"set.easy":`Easy going`,"set.easy.d":`More moves allowed for each star.`,"set.quality":`Picture quality`,"set.quality.auto":`Auto`,"set.quality.low":`Low`,"set.quality.medium":`Medium`,"set.quality.high":`High`,"set.keys":`Keyboard`,"set.keys.press":`Press a key`,"set.keys.help":`Choose an action, then press the key you want. Escape cancels. The arrow keys always work too.`,"set.keys.aria":`{action}: {key}. Change key`,"set.keys.reset":`Default keys`,"set.keys.arrow":`The arrow keys are already spoken for.`,"key.undo":`Undo`,"key.restart":`Restart`,"key.hint":`Hint`,"key.pause":`Pause`,"key.up":`Up`,"key.down":`Down`,"key.left":`Left`,"key.right":`Right`,"key.space":`Space`,"key.none":`None`,"set.save":`Your progress`,"set.save.d":`It lives on this device only. Keep a copy if you care about it.`,"set.save.file":`Save a copy`,"set.save.copy":`Copy as text`,"set.save.copied":`Copied. Paste it somewhere safe.`,"set.save.nocopy":`Copying is blocked here. Save a file instead.`,"set.save.restore":`Restore`,"set.reset":`Erase progress`,"set.about":`About`,"set.credits":`Credits and licences`,"set.install":`Add to home screen`,"restore.title":`Restore progress`,"restore.text":`Paste a saved copy, or pick the file. It is added to what is here, and the better result wins on every level.`,"restore.label":`Saved copy`,"restore.file":`Pick a file`,"restore.go":`Add it to my progress`,"restore.done":`Welcome back. Your saved copy is in.`,"restore.empty":`There is nothing in the box yet.`,"reset.title":`Erase your progress?`,"reset.text":`All {stars} stars, your ribbons and your numbers go for good. Your settings stay. There is no undo for this one.`,"reset.go":`Erase it`,"reset.keep":`Keep my progress`,"reset.done":`Fresh snow. You can start over.`,"credits.title":`Credits`,"credits.intro":`MeltyPals is free, has no adverts and collects nothing.`,"credits.fonts":`Lettering`,"credits.code":`Built with`,"credits.assets":`Models, textures and sound`,"credits.none":`The asset list could not be loaded.`,"credits.by":`by {name}`,"credits.source":`Source of {name}`,"install.title":`Keep it close`,"install.text":`On your home screen it opens full screen, straight into the snow.`,"install.go":`Install`,"install.ios.1":`Tap the Share button in Safari.`,"install.ios.2":`Choose Add to Home Screen.`,"install.ios.3":`Tap Add. That is all of it.`,"install.done":`Installed.`,"shelf.tabs":`Collection`,"pals.title":`Pals`,"pals.likes":`Likes {list}.`,"pals.asleep":`Still asleep. Reach {place} to meet them.`,"pals.prev":`Previous pal`,"pals.next":`Next pal`,"pals.unknown":`Somebody`,"ach.title":`Ribbons`,"ach.count":`{n} of {total} earned`,"ach.secret":`You will know it when it happens.`,"ach.done":`Earned`,"ach.none":`No ribbons to show yet.`,"stats.title":`Numbers`,"stats.head":`The running tally`,"stats.wins":`Levels solved`,"stats.stars":`Stars`,"stats.secrets":`Secrets found`,"stats.moves":`Moves made`,"stats.undos":`Second thoughts`,"stats.hints":`Hints taken`,"stats.restarts":`Fresh starts`,"stats.time":`Time well spent`,"stats.foot":`Thank you. Come again.`,"time.h":`{h} h {m} min`,"time.m":`{m} min`,"daily.title":`Daily puzzle`,"daily.text":`One puzzle a day, the same for everyone. Miss a day and nothing bad happens.`,"daily.play":`Play today`,"daily.again":`Play it again`,"daily.done":`Done in {n} moves`,"daily.week":`The last week`,"daily.missed":`not played`,"crash.title":`Something slipped.`,"crash.text":`Not your fault. Your progress is saved.`,"crash.retry":`Try the level again`,"crash.map":`Back to the map`,"crash.reload":`Reload the game`,"crash.details":`What happened`},dC={en:uC}[navigator.language.slice(0,2)]??uC,X=(e,t={})=>(dC[e]??uC[e]).replace(/\{(\w+)\}/g,(e,n)=>String(t[n]??``)),fC={liquid:{line:`Tastes everything twice, to be fair to it.`,likes:`warm spoons, labels and the second batch`},gravity:{line:`Has fallen off every shelf in the box and rates them.`,likes:`soft landings, slopes and being underneath`},particle:{line:`Sneezes at the worst time and calls it gardening.`,likes:`light wind, tall grass and other people’s hats`},marble:{line:`Listens to a track before trusting it.`,likes:`long corners, echoes and a good clack`},bubble:{line:`Will stay in the bath until somebody makes a decision.`,likes:`warm water, quiet pops and towels`},light:{line:`Notices the one lantern you missed. Says so kindly.`,likes:`four in the afternoon, clean glass and red`},magnet:{line:`Collects screws. Gives them names. Loses them.`,likes:`drawers, humming and things that click shut`},slime:{line:`Commits to every hug and regrets nothing.`,likes:`long stretches, short queues and elbows`},sound:{line:`Hums the note you need, slightly before you need it.`,likes:`rests, rain on leaves and being asked`},cosmic:{line:`Has seen the whole sky and still prefers your window.`,likes:`orbits, small lights and coming home`}};function Z(e,t={},...n){let r=document.createElement(e);for(let[e,n]of Object.entries(t))n!==!1&&n!=null&&(e===`html`?r.innerHTML=String(n):typeof n==`function`?r.addEventListener(e.slice(2),n):r.setAttribute(e,n===!0?``:String(n)));for(let e of n)(e||e===``)&&r.append(e);return r}var pC=e=>Z(`span`,{style:`display:contents`,html:e});function Q(e,t){return Z(`button`,{type:`button`,class:`btn ${t.cls??``}`,"aria-label":t.aria,title:e?null:t.aria,"data-focus":t.focus,disabled:t.disabled,onclick:()=>{t.quiet||y3.sfx(`ui`),t.on()}},t.icon?pC(SS(t.icon)):null,e?Z(`span`,{},e,t.sub?Z(`small`,{},t.sub):null):null)}var mC=(e,t,n,r=`cream`)=>Z(`button`,{type:`button`,class:`mini`,onclick:()=>{y3.sfx(`ui`),n()}},Z(`span`,{class:`btn round ${r}`,html:SS(t)}),e),hC=(e,t=`paper label`)=>Z(`h1`,{class:t,tabindex:-1},e);function gC(e){let t=Sr[e].accent,n=[1,3,5].map(e=>parseInt(t.slice(e,e+2),16)),r=n.map(e=>(e/=255)<=.04?e/12.92:((e+.055)/1.055)**2.4),i=.2126*r[0]+.7152*r[1]+.0722*r[2];return`--c:${t};--accent:${t};--accent-d:rgb(${n.map((e,t)=>Math.round(e*.62+[58,42,63][t]*.38)).join(`,`)});--on:${i>.2?`#2b1d30`:`#fff8ea`}`}async function _C(e,t){let n=window.AndroidFiles;if(n){let r=await new Promise((e,n)=>{let r=new FileReader;r.onload=()=>e(String(r.result)),r.onerror=()=>n(r.error),r.readAsDataURL(t)});return n.save(e,t.type.split(`;`)[0],r.slice(r.indexOf(`,`)+1)),!0}let r=[new File([t],e,{type:t.type})];if(matchMedia(`(pointer:coarse)`).matches&&navigator.canShare?.({files:r}))try{return await navigator.share({files:r}),!0}catch(e){if(e.name===`AbortError`)return!1}let i=URL.createObjectURL(t),a=Z(`a`,{href:i,download:e});return document.body.append(a),a.click(),a.remove(),setTimeout(()=>URL.revokeObjectURL(i),3e4),!0}var vC=e=>X(e===1?`map.need1`:`map.need`,{n:e}),$={app:null,now:`splash`,opts:{},hud:null,last:null,defs:{}},yC={root:null,stage:Z(`div`),hud:Z(`div`,{class:`hud`,hidden:!0}),toasts:Z(`div`,{class:`toasts`,role:`status`}),live:Z(`div`,{class:`sr`,"aria-live":`polite`,"aria-atomic":`true`})};function bC(){yC.root||(yC.root=document.getElementById(`ui`)??document.body.appendChild(Z(`div`,{id:`ui`})),yC.root.append(yC.hud,yC.stage,yC.toasts,yC.live),SC(),matchMedia(`(prefers-reduced-motion:reduce)`).addEventListener(`change`,SC))}var xC=()=>Y.data.settings.reducedMotion||matchMedia(`(prefers-reduced-motion:reduce)`).matches;function SC(){document.documentElement.classList.toggle(`calm`,xC()),document.documentElement.classList.toggle(`big-text`,Y.data.settings.bigText)}function CC(e,t={}){bC(),$.defs[$.now]?.leave?.(),$.now=e,$.opts=t,yC.root.dataset.screen=e;let n=$.defs[e].render(t);yC.stage.replaceChildren(...n?[n]:[]);let r=[`pause`,`crash`].includes(e);n&&r&&(n.setAttribute(`role`,`dialog`),n.setAttribute(`aria-modal`,`true`)),yC.hud.hidden=!$.hud||!!t.from,yC.hud.style.visibility=e===`win`||e===`photo`||e===`crash`?`hidden`:``,yC.hud.inert=e!==`play`&&e!==`stuck`,e===`play`?document.activeElement?.blur?.():e!==`stuck`&&(n?.querySelector(t.focus??`[data-focus]`)??n?.querySelector(`h1`))?.focus({preventScroll:!0}),EC()}function wC(){if($.now===`menu`||$.now===`splash`)return!1;y3.sfx(`uiBack`);let e=$.defs[$.now].back?.($.opts);return e&&CC(...e),!0}var TC=!1;function EC(){!TC&&$.now!==`menu`&&$.now!==`splash`&&(TC=!0,history.pushState({melty:1},``))}addEventListener(`popstate`,()=>{TC=!1,$.app&&wC(),EC()});var ew=``;function tw(e,t={}){let n=e+(t.world??``)+(t.pal??``);(n!==ew||$.hud)&&(ew=n,$.app.backdrop(e,{...t,onPick:iw}))}var nw=()=>{ew=``},rw=()=>{},iw=e=>rw(e),aw=e=>{rw=e};function ow(e){nw(),$.hud=null,CC(`play`),e().catch(e=>CC(`crash`,{msg:String(e?.message??e)}))}var sw=(e,t)=>{$.last={world:e,index:t,daily:!1},ow(()=>$.app.startLevel(e,t))},cw=()=>{$.last&&($.last.daily=!0),ow(()=>$.app.startDaily())},lw=e=>{yC.live.textContent=e};function uw(e){bC();let t=Z(`div`,{class:`felt`},e);for(yC.toasts.append(t);yC.toasts.children.length>2;)yC.toasts.firstChild.remove();setTimeout(()=>t.remove(),Math.max(3200,e.length*85))}var dw=new Map,fw=e=>{let t=dw.get(e);return t||dw.set(e,t=fetch(`./levels/${e}.json`).then(e=>e.ok?e.json():null).catch(()=>null).then(t=>(t||dw.delete(e),t))),t},pw=(e=0)=>{let t=new Date;return t.setDate(t.getDate()-e),{d:t,key:`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,`0`)}-${String(t.getDate()).padStart(2,`0`)}`}},mw=[`undo`,`restart`,`hint`,`pause`,`up`,`down`,`left`,`right`],hw={undo:`z`,restart:`r`,hint:`h`,pause:`p`,up:`ArrowUp`,down:`ArrowDown`,left:`ArrowLeft`,right:`ArrowRight`},gw=e=>hw[e].startsWith(`Arrow`),_w=e=>Y.data.keys[e]??hw[e],vw=e=>e===` `?X(`key.space`):e===``?X(`key.none`):e.startsWith(`Arrow`)?X(`key.${e.slice(5).toLowerCase()}`):e.length===1?e.toUpperCase():e,yw=null;addEventListener(`pointerdown`,()=>document.documentElement.classList.remove(`kbd`),!0),addEventListener(`keydown`,e=>{if(e.isTrusted&&document.documentElement.classList.add(`kbd`),!e.isTrusted||!$.app)return;let t=(e=>e.length===1?e.toLowerCase():e)(e.key),n=()=>{e.preventDefault(),e.stopImmediatePropagation()};if(yw){if([`Shift`,`Control`,`Alt`,`Meta`,`Tab`].includes(t))return;n(),yw(t===`Escape`?null:t);return}if(t===`Escape`){n(),e.repeat||wC();return}if($.now!==`play`&&$.now!==`stuck`||!$.hud||e.target.closest?.(`input,textarea`))return;if(e.ctrlKey||e.metaKey||e.altKey){t===`z`&&!e.altKey&&(n(),$.app.undo());return}let r=mw.find(e=>_w(e)===t),i=!!e.target.closest?.(`button`);if(r&&!gw(r)){n(),r===`pause`?e.repeat||wC():r!==`undo`&&e.repeat||$.app[r]();return}let a=r?hw[r]:t.startsWith(`Arrow`)&&i?t:null;a&&(a!==t||i)&&(n(),document.activeElement?.blur(),document.body.dispatchEvent(new KeyboardEvent(`keydown`,{key:a,bubbles:!0,cancelable:!0})))},!0);var bw=(e,t)=>{Y.set(n=>{n.settings[e]=t}),SC(),$.app.applySettings(Y.data.settings)},xw=(e,t)=>Z(`label`,{class:`set`},Z(`span`,{},Z(`b`,{},X(`set.${e}`)),t?Z(`small`,{},X(t)):null),(()=>{let t=Z(`input`,{type:`checkbox`,role:`switch`,class:`tog`,onchange:()=>{y3.sfx(`click`),bw(e,t.checked),e===`bigText`&&dispatchEvent(new Event(`resize`))}});return t.checked=Y.data.settings[e],t})()),Sw=e=>{let t=Math.round(Y.data.settings[e]*100),n=Z(`input`,{type:`range`,class:`rng`,min:0,max:100,step:5,value:t,style:`--v:${t}%`,oninput:()=>{n.style.setProperty(`--v`,`${n.value}%`),bw(e,n.value/100)},onchange:()=>{e===`sfx`&&y3.sfx(`pop`)}});return Z(`label`,{class:`set`},Z(`b`,{},X(`set.${e}`)),n)},Cw=(e,t,...n)=>Z(`div`,{class:`screen ${e} enter ${$.opts.from&&$.hud?`dim`:``}`},Z(`div`,{class:`head`,style:`width:100%;max-width:640px;margin-inline:auto`},Q(``,{icon:`back`,cls:`round cream`,aria:X(`nav.back`),quiet:!0,on:()=>void wC()}),hC(t)),Z(`div`,{class:`paper page scroll`},...n)),ww=e=>()=>CC(e,{from:$.opts.from}),Tw=null;addEventListener(`beforeinstallprompt`,e=>{e.preventDefault(),Tw=e}),addEventListener(`appinstalled`,()=>{Tw=null,uw(X(`install.done`))}),$.defs.settings={render(e){e.from||(tw(`menu`),aw(()=>{}));let t=Y.data.settings.quality,n=[],r=()=>n.forEach((e,t)=>{e.textContent=vw(_w(mw[t])),e.classList.remove(`wait`),e.setAttribute(`aria-label`,X(`set.keys.aria`,{action:X(`key.${mw[t]}`),key:vw(_w(mw[t]))}))});return mw.forEach(e=>{let t=Z(`button`,{type:`button`,class:`cap`,onclick:()=>{y3.sfx(`ui`),r(),t.textContent=X(`set.keys.press`),t.setAttribute(`aria-label`,X(`set.keys.press`)),t.classList.add(`wait`),yw=t=>{yw=null,t?.startsWith(`Arrow`)&&!gw(e)?uw(X(`set.keys.arrow`)):t&&function(e,t){let n=_w(e),r=mw.find(n=>n!==e&&_w(n)===t);Y.set(i=>{i.keys[e]=t,r&&(i.keys[r]=n)})}(e,t),r()}},onblur:()=>{t.classList.contains(`wait`)&&(yw=null,r())}});n.push(t)}),r(),Cw(`s-settings`,X(`set.title`),Z(`section`,{},Z(`h2`,{},X(`set.sound`)),Sw(`sfx`),Sw(`music`),`vibrate`in navigator?xw(`vibration`):null),Z(`section`,{},Z(`h2`,{},X(`set.comfort`)),xw(`bigText`),xw(`colorblind`,`set.colorblind.d`),xw(`reducedMotion`,`set.reducedMotion.d`),xw(`easy`,`set.easy.d`),Z(`div`,{class:`set col`,role:`radiogroup`,"aria-label":X(`set.quality`)},Z(`b`,{},X(`set.quality`)),Z(`div`,{class:`seg`},...[`auto`,`low`,`medium`,`high`].map(e=>{let n=Z(`input`,{type:`radio`,name:`quality`,onchange:()=>{y3.sfx(`click`),bw(`quality`,e)}});return n.checked=e===t,Z(`label`,{},n,Z(`span`,{},X(`set.quality.${e}`)))})))),Z(`section`,{},Z(`details`,{open:matchMedia(`(pointer:fine)`).matches},Z(`summary`,{},X(`set.keys`),pC(SS(`next`))),Z(`p`,{class:`muted`},X(`set.keys.help`)),Z(`div`,{class:`keys`},...mw.map((e,t)=>Z(`div`,{class:`set`},Z(`span`,{"aria-hidden":`true`},X(`key.${e}`)),n[t]))),Z(`div`,{style:`margin-top:12px`},Q(X(`set.keys.reset`),{cls:`cream`,on:()=>{Y.set(e=>{e.keys={}}),r()}})))),Z(`section`,{},Z(`h2`,{},X(`set.save`)),Z(`p`,{style:`margin-bottom:12px`},X(`set.save.d`)),Z(`div`,{class:`grid2`},Q(X(`set.save.file`),{icon:`save`,cls:`teal`,on:async()=>{try{await _C(`meltypals-${pw().key}.txt`,new Blob([Y.exportText()],{type:`text/plain`}))&&uw(X(`file.saved`))}catch{uw(X(`file.fail`))}}}),Q(X(`set.save.copy`),{icon:`copy`,cls:`cream`,on:async()=>{try{await navigator.clipboard.writeText(Y.exportText()),uw(X(`set.save.copied`))}catch{uw(X(`set.save.nocopy`))}}}),$.hud?null:Q(X(`set.save.restore`),{icon:`undo`,cls:`cream`,on:ww(`restore`)}),$.hud?null:Q(X(`set.reset`),{icon:`trash`,cls:`clay`,on:ww(`reset`)}))),Z(`section`,{},Z(`h2`,{},X(`set.about`)),Z(`div`,{class:`row wrap`},Q(X(`set.credits`),{icon:`heart`,cls:`cream`,on:ww(`credits`)}),Tw||(/iPhone|iPad|iPod/.test(navigator.userAgent)||/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1)&&!navigator.standalone&&!matchMedia(`(display-mode:standalone)`).matches&&!(`AndroidFiles`in window)?Q(X(`set.install`),{icon:`share`,cls:`cream`,on:ww(`install`)}):null)))},leave(){yw=null},back:e=>e.from??[`menu`]};var Ew=e=>[`settings`,{from:e.from}];$.defs.restore={render(){let e=Z(`textarea`,{class:`box`,id:`restore`,spellcheck:`false`,autocapitalize:`off`}),t=Z(`p`,{class:`err`,role:`alert`}),n=Z(`input`,{type:`file`,accept:`.txt,.json,text/plain,application/json`,hidden:!0,onchange:async()=>{let r=n.files?.[0];r&&(e.value=await r.text(),t.textContent=``)}});return Cw(`s-restore`,X(`restore.title`),Z(`section`,{style:`display:grid;gap:12px`},Z(`p`,{},X(`restore.text`)),Z(`label`,{for:`restore`,style:`font-weight:700`},X(`restore.label`)),e,t,n,Z(`div`,{class:`row wrap`},Q(X(`restore.file`),{cls:`cream`,on:()=>n.click()}),Q(X(`restore.go`),{cls:`teal`,on:async()=>{if(!e.value.trim())t.textContent=X(`restore.empty`);else try{await Y.importText(e.value.trim()),SC(),$.app.applySettings(Y.data.settings),CC(`menu`),uw(X(`restore.done`))}catch(e){t.textContent=e instanceof Error?e.message:String(e)}}}))))},back:Ew},$.defs.reset={render:()=>Z(`div`,{class:`screen dim enter`},Z(`div`,{class:`paper sheet`,role:`alertdialog`,"aria-modal":`true`},hC(X(`reset.title`),``),Z(`p`,{},X(`reset.text`,{stars:pb()})),Q(X(`reset.keep`),{cls:`big`,focus:!0,on:()=>void wC()}),Q(X(`reset.go`),{icon:`trash`,cls:`clay`,on:async()=>{await Y.reset(),$.last=null,SC(),$.app.applySettings(Y.data.settings),CC(`menu`),uw(X(`reset.done`))}}))),back:Ew},$.defs.install={render:()=>Z(`div`,{class:`screen dim enter`},Z(`div`,{class:`paper sheet`},hC(X(`install.title`),``),Z(`p`,{},X(`install.text`)),Tw?Q(X(`install.go`),{cls:`big`,focus:!0,on:()=>{let e=Tw;Tw=null,e?.prompt(),wC()}}):Z(`ol`,{style:`display:grid;gap:10px`},...[`share`,`save`,`check`].map((e,t)=>Z(`li`,{class:`row`},Z(`span`,{class:`felt emblem`,style:`width:52px;height:52px`,html:SS(e)}),X(`install.ios.${t+1}`)))),Q(X(`nav.close`),{cls:`cream`,on:()=>void wC(),quiet:!0}))),back:Ew};var eT=(e,...t)=>{for(let n of t)if(typeof e[n]==`string`&&e[n])return e[n];return``},tT=e=>{let t=eT(e,`title`,`name`,`id`,`file`),n=eT(e,`author`,`creator`,`by`),r=eT(e,`license`,`licence`),i=eT(e,`source`,`url`,`sourceUrl`,`link`);return Z(`div`,{class:`credit`},Z(`b`,{},t),n?` ${X(`credits.by`,{name:n})}`:``,r?`, ${r}`:``,/^https?:\/\//.test(i)?Z(`div`,{},Z(`a`,{href:i,target:`_blank`,rel:`noopener noreferrer`},X(`credits.source`,{name:t}))):null)};$.defs.credits={render(){let e=Z(`div`,{});return fetch(`./assets/manifest.json`).then(e=>e.json()).then(t=>{let n=Array.isArray(t)?t:Object.values(t).find(Array.isArray);if(e.append(...(n??[]).map(tT)),!n?.length)throw Error(`empty`)}).catch(()=>e.append(Z(`p`,{},X(`credits.none`)))),Cw(`s-credits`,X(`credits.title`),Z(`section`,{},Z(`p`,{},X(`credits.intro`))),Z(`section`,{},Z(`h2`,{},X(`credits.fonts`)),...[{name:`Gluten`,author:`The Gluten Project Authors`,license:`SIL Open Font License 1.1`,url:`https://github.com/Etcetera-Type-Co/Gluten`},{name:`Andika`,author:`SIL International`,license:`SIL Open Font License 1.1`,url:`https://software.sil.org/andika/`}].map(tT)),Z(`section`,{},Z(`h2`,{},X(`credits.code`)),...[{name:`three.js`,author:`three.js authors`,license:`MIT`,url:`https://threejs.org`},{name:`idb-keyval`,author:`Jake Archibald`,license:`Apache 2.0`,url:`https://github.com/jakearchibald/idb-keyval`}].map(tT)),Z(`section`,{},Z(`h2`,{},X(`credits.assets`)),e))},back:Ew};var nT=()=>Q(``,{icon:`back`,cls:`round cream`,aria:X(`nav.back`),on:()=>void wC(),quiet:!0}),rT=(e,t)=>Z(`span`,{class:`paper tally`,role:`img`,"aria-label":t?X(`stars.of`,{n:e,total:t}):X(`stars.total`,{n:e})},pC(ES(`full`)),t?`${e} / ${t}`:String(e)),iT=e=>Z(`span`,{class:`felt emblem`,style:gC(e),html:CS(e)}),aT=(e,t)=>Y.data.levels[fb(e,t)],oT=(e,t)=>_u[(_u.indexOf(e)+t+_u.length)%_u.length];function sT(){let e=Y.data.last;if(!e)return null;for(let t=e.index;t<=100;t++)if(!aT(e.world,t)?.stars&&gb(e.world,t))return{world:e.world,index:t};return e}var cT=0,lT=Z(`i`),uT=Z(`div`,{class:`splash-foot`});function dT(e){cT=e,lT.style.transform=`scaleX(${Math.max(.04,Math.min(1,e))})`,e>=1&&$.now===`splash`&&!uT.querySelector(`.btn`)&&(uT.replaceChildren(Q(X(`splash.begin`),{cls:`big`,on:fT,focus:!0})),uT.querySelector(`.btn`).focus({preventScroll:!0}))}function fT(){y3.unlock(),Y.data.seenIntro?CC(`menu`):CC(`intro`)}$.defs.splash={render(){return uT.replaceChildren(Z(`b`,{class:`paper label`},X(`splash.loading`)),Z(`div`,{class:`felt thread`,role:`progressbar`,"aria-label":X(`splash.loading`)},lT)),cT>=1&&queueMicrotask(()=>dT(1)),Z(`div`,{class:`screen s-splash`},Z(`div`,{class:`top`},pC(iC(X(`app.name`))),Z(`p`,{class:`paper label`},X(`app.tag`))),uT)}};var pT=()=>{Y.set(e=>{e.seenIntro=!0})};$.defs.intro={render({step:e=1}){tw(`splash`);let t=e===3,n=t=>X(`intro.${e}.${t}`);return Z(`div`,{class:`screen s-intro enter`},Z(`div`,{class:`paper sheet`},pC(lC[e-1]),Z(`div`,{class:`txt`},Z(`h1`,{tabindex:-1},n(`h`)),Z(`p`,{style:`margin-top:6px`},n(`p`))),Z(`div`,{class:`row`},t?null:((e,t)=>Z(`button`,{type:`button`,class:`link`,onclick:()=>{y3.sfx(`ui`),t()}},e))(X(`intro.skip`),()=>{pT(),CC(`menu`)}),Z(`span`,{class:`steps`,role:`img`,"aria-label":X(`intro.step`,{n:e,total:3})},...[1,2,3].map(t=>Z(`i`,{class:t===e?`on`:``}))),Q(X(t?`intro.go`:`intro.next`),{cls:`teal`,on:()=>{t?(pT(),sw(`liquid`,1)):CC(`intro`,{step:e+1})}}))))},back:({step:e=1})=>e>1?[`intro`,{step:e-1}]:(pT(),[`menu`])},$.defs.menu={render(){tw(`menu`),aw(()=>CC(`pals`));let e=sT(),t=(e,t,n,r,i=`#fff8ea`)=>Z(`button`,{type:`button`,class:`felt tag`,style:`--c:${n};--on:${i}`,onclick:()=>{y3.sfx(`ui`),CC(r)}},pC(SS(t)),e);return Z(`div`,{class:`screen s-menu enter`},pC(iC(X(`app.name`))),Z(`div`,{class:`spacer`}),Z(`div`,{class:`menu-col`},e?Q(X(`menu.continue`),{cls:`big`,sub:X(`menu.where`,{world:Sr[e.world].name,n:e.index}),focus:!0,on:()=>sw(e.world,e.index)}):Q(X(`menu.start`),{cls:`big`,focus:!0,on:()=>Y.data.seenIntro?sw(`liquid`,1):CC(`intro`)}),Z(`nav`,{class:`line`,"aria-label":X(`menu.nav`)},pC(`<svg class="rope" viewBox="0 0 500 34" preserveAspectRatio="none" aria-hidden="true"><path vector-effect="non-scaling-stroke" d="M0 2C90 14 170 21 250 21S410 14 500 2"/></svg>`),t(X(`menu.map`),`map`,`#2f6f73`,`map`),t(X(`menu.daily`),`daily`,`#a34a2c`,`daily`),t(X(`menu.pals`),`pals`,`#f0b45f`,`pals`,`#3a2a3f`),t(X(`menu.settings`),`settings`,`#5d7440`,`settings`))))}};var mT=`liquid`;$.defs.map={render(e){let t=mT=e.world??Y.data.last?.world??mT,n=Sr[t],r=hb(t),i=mb[t]-pb(),a=(e,t)=>CC(`map`,{world:e,focus:t});return tw(`map`,{world:t}),aw(e=>{$.now===`map`&&_u.includes(e)&&(y3.sfx(`ui`),e===t&&r?CC(`levels`,{world:t}):a(e))}),Z(`div`,{class:`screen s-map ${e.focus?``:`enter`}`},Z(`div`,{class:`head`},nT(),Z(`div`,{class:`grow`},hC(X(`map.title`))),rT(pb())),Z(`section`,{class:`paper card`,"aria-live":`polite`},Z(`div`,{class:`world`},iT(t),Z(`div`,{},Z(`p`,{class:`muted`},X(`map.count`,{n:n.n,total:_u.length})),Z(`h2`,{style:`font-size:1.5rem`},n.name)),Z(`p`,{style:`font-weight:700`},n.place)),Z(`p`,{style:`margin-top:8px`},n.blurb),r?Z(`p`,{class:`row`,style:`gap:6px;margin-top:4px;font-weight:700`},pC(ES(`full`)),X(`stars.of`,{n:pb(t),total:300})):null,Z(`div`,{class:`stepper`},Q(``,{icon:`back`,cls:`round cream prev`,aria:X(`map.prev`),on:()=>a(oT(t,-1),`.prev`)}),r?Q(X(`map.enter`),{cls:`go`,focus:!0,on:()=>CC(`levels`,{world:t})}):Z(`p`,{class:`need`},pC(SS(`lock`)),vC(i)),Q(``,{icon:`next`,cls:`round cream next`,aria:X(`map.next`),on:()=>a(oT(t,1),`.next`)}))))},back:()=>[`menu`]};var hT=[[`gentle`,1,15],[`easy`,16,40],[`medium`,41,65],[`tricky`,66,85],[`expert`,86,100]],gT=[1,2,3,11,26,41,56,71,86],_T=(()=>{let e=``;for(let t=0;t<=12;t++){let n=t/12*Math.PI*2,r=50+Math.cos(n)*41,i=50+Math.sin(n)*41;e+=t?`A11.5 11.5 0 0 1 ${r.toFixed(1)} ${i.toFixed(1)}`:`M${r} ${i}`}return`<svg class="scal" viewBox="0 0 100 100" aria-hidden="true"><path d="${e}z"/></svg>`})(),vT=e=>e.reduce((t,[n,r],i)=>{if(!i)return`M${n.toFixed(1)} ${r.toFixed(1)}`;let a=t=>e[Math.max(0,Math.min(e.length-1,t))],o=Math.hypot(n-a(i-1)[0],r-a(i-1)[1]),s=e=>{let t=a(e+1)[0]-a(e-1)[0],n=a(e+1)[1]-a(e-1)[1],r=o*.36/(Math.hypot(t,n)||1);return[t*r,n*r]},[c,l]=s(i-1),[u,d]=s(i),f=a(i-1);return`${t}C${(f[0]+c).toFixed(1)} ${(f[1]+l).toFixed(1)} ${(n-u).toFixed(1)} ${(r-d).toFixed(1)} ${n.toFixed(1)} ${r.toFixed(1)}`},``),yT=null;$.defs.levels={render(e){let t=mT=e.world??mT,n=Sr[t];tw(`world`,{world:t}),aw(()=>{});let r=1;for(;r<100&&aT(t,r)?.stars;)r++;gb(t,r)||(r=1);let i=sT();i?.world===t&&gb(t,i.index)&&(r=i.index);let a=pC(``),o=[],s=hT.map(([e])=>Z(`div`,{class:`tier`},Z(`h2`,{class:`paper`},X(`tier.${e}`)))),c=Z(`div`,{class:`path`},a,...s);for(let e=1;e<=100;e++){let n=aT(t,e),i=(n?.stars??0)>0,a=gb(t,e),s=e%10==0||gT.includes(e),l=Z(`button`,{type:`button`,class:`node ${i?`won`:a?`open`:`shut`} ${s?`hand`:``} ${e%10?``:`ten`} ${e===r?`here`:``}`,tabindex:e===r?0:-1,"aria-current":e===r?`step`:null,"aria-disabled":a?null:`true`,"data-focus":e===r,onclick:()=>{a?(y3.sfx(`ui`),sw(t,e)):(y3.sfx(`nope`),l.classList.remove(`nope`),l.offsetWidth,l.classList.add(`nope`),uw(X(`levels.hint`)))}},pC((s?_T:``)+(a?``:SS(`lock`))),Z(`span`,{},String(e)),i?pC(eC(n.stars)):null,n?.secret?Z(`span`,{class:`key`,html:SS(`secret`)}):null);o.push(l),c.append(l)}let l=(e,n)=>{let r=aT(t,e);return[n?X(`levels.node.title`,{n:e,title:n.title}):X(`levels.node`,{n:e}),gb(t,e)?r?.stars?X(`levels.stars`,{n:r.stars}):X(`levels.new`):X(`levels.locked`),r?.secret&&X(`levels.secret`),n?.handmade&&X(`levels.special`)].filter(Boolean).join(`, `)};o.forEach((e,t)=>e.setAttribute(`aria-label`,l(t+1)));let u=4;c.addEventListener(`keydown`,e=>{let t=o.indexOf(document.activeElement),n={ArrowRight:1,ArrowLeft:-1,ArrowDown:u,ArrowUp:-u}[e.key];if(t<0||!n)return;e.preventDefault();let r=o[Math.max(0,Math.min(o.length-1,t+n))];o[t].tabIndex=-1,r.tabIndex=0,r.focus()});let d=Z(`div`,{class:`cloth scroll`},c,Z(`p`,{class:`legend`},X(`levels.legend`))),f=Z(`small`,{style:`display:block`}),p=Q(X(`levels.play`,{n:r}),{cls:`big`,on:()=>sw(t,r)});p.querySelector(`span`).append(f);let m=!0;return(yT=new ResizeObserver(()=>{let e=c.clientWidth;if(!e)return;let t=parseFloat(getComputedStyle(document.documentElement).fontSize)/17,n=function(e,t){let n=Math.max(3,Math.min(8,Math.floor(e/(86*t)))),r=104*t,i=e/n,a=[],o=[],s=0,c=0,l=!1;return hT.forEach(([,e,u])=>{o.push(s+26),s+=118*t;for(let t=e;t<=u;t++){let e=c,o=l?n-1-e:e;a.push([i*(o+.5)+Math.sin(t*2.1)*i*.07,s+Math.sin(o/(n-1)*Math.PI)*15*(l?-1:1)+Math.sin(t*1.7)*5]),(++c===n||t===u)&&(c=0,s+=r,l=t===u?o>(n-1)/2:!l)}}),{pts:a,heads:o,height:s-r/2+20,cols:n}}(e,Math.min(1.2,t));u=n.cols,c.style.height=`${n.height}px`,n.pts.forEach(([e,t],n)=>{o[n].style.left=`${e}px`,o[n].style.top=`${t}px`}),s.forEach((e,t)=>{e.style.top=`${n.heads[t]}px`});let i=vT(n.pts),l=vT(n.pts.slice(0,r));a.innerHTML=`<svg class="thr" aria-hidden="true"><path d="${i}"/><path class="hole" d="${i}"/><path class="done" d="${l}"/><path class="done2" d="${l}"/></svg>`,m&&(m=!1,d.scrollTop=n.pts[r-1][1]-d.clientHeight*.42)})).observe(c),fw(t).then(e=>{e&&(e.forEach((e,n)=>{o[n]&&(o[n].setAttribute(`aria-label`,l(n+1,e)),gb(t,n+1)&&(o[n].title=e.title))}),f.textContent=e[r-1]?.title??``)}),Z(`div`,{class:`screen s-levels`,style:gC(t)},Z(`div`,{class:`head`},nT(),Z(`div`,{class:`grow`},hC(n.name)),rT(pb(t))),d,Z(`div`,{class:`foot`},p))},leave(){yT?.disconnect(),yT=null},back:e=>[`map`,{world:e.world??mT}]},$.defs.daily={render(){tw(`menu`),aw(()=>{});let{d:e,key:t}=pw(),{world:n,index:r}=_6(t),i=Y.data.daily[t],a=(e,t)=>e.toLocaleDateString(void 0,t),o=Sr[n],s=[6,5,4,3,2,1,0].map(e=>{let t=pw(e),n=Y.data.daily[t.key];return Z(`li`,{class:e?``:`now`},Z(`span`,{"aria-hidden":`true`},a(t.d,{weekday:`narrow`})),n?pC(ES(`full`)):Z(`i`,{class:`none`}),Z(`span`,{class:`sr`},`${a(t.d,{weekday:`long`})}: ${n?X(`levels.stars`,{n:n.stars}):X(`daily.missed`)}`))});return Z(`div`,{class:`screen s-daily enter`},Z(`div`,{class:`head`},nT(),hC(X(`daily.title`))),Z(`div`,{class:`spacer`,style:`display:flex;min-height:0`},Z(`div`,{class:`paper leaf scroll`},Z(`p`,{class:`felt month d`},`${a(e,{weekday:`long`})}, ${a(e,{month:`long`})}`),Z(`p`,{class:`day`},String(e.getDate())),Z(`div`,{class:`in`},Z(`p`,{style:`font-weight:700`},i?X(`daily.done`,{n:i.moves}):X(`menu.where`,{world:o.name,n:r}),` `,i?pC(eC(i.stars)):null),Z(`p`,{},X(`daily.text`)),Z(`ul`,{class:`week`,"aria-label":X(`daily.week`)},...s),Q(X(i?`daily.again`:`daily.play`),{cls:`big`,focus:!0,on:cw})))))},back:()=>[`menu`]};var bT=e=>Z(`div`,{class:`head`},nT(),Z(`div`,{class:`tabs`,role:`tablist`,"aria-label":X(`shelf.tabs`)},...[[`pals`,`pals.title`],[`achievements`,`ach.title`],[`stats`,`stats.title`]].map(([t,n])=>Z(`button`,{type:`button`,role:`tab`,"aria-selected":String(t===e),"data-focus":t===e,onclick:()=>{y3.sfx(`ui`),CC(t)}},X(n))))),xT=`liquid`;$.defs.pals={render(e){let t=xT=e.world??xT,n=Sr[t],r=hb(t),i=(e,t)=>CC(`pals`,{world:e,focus:t});return tw(`collection`,{world:t,pal:n.pal.toLowerCase()}),aw(e=>{let t=_u.find(t=>t===e||Sr[t].pal.toLowerCase()===e);t&&$.now===`pals`&&(y3.sfx(`giggle`),i(t))}),Z(`div`,{class:`screen s-pals ${e.focus?``:`enter`}`},bT(`pals`),Z(`section`,{class:`paper card`,"aria-live":`polite`},Z(`div`,{class:`world`},iT(t),Z(`h1`,{tabindex:-1},r?n.pal:X(`pals.unknown`)),Z(`p`,{style:`font-weight:700`},n.place)),Z(`p`,{style:`margin-top:8px;min-height:4.2em`},...r?[fC[t].line,Z(`br`),X(`pals.likes`,{list:fC[t].likes})]:[X(`pals.asleep`,{place:n.place}),` `,vC(mb[t]-pb())]),Z(`div`,{class:`stepper`,style:`justify-content:space-between`},Q(``,{icon:`back`,cls:`round cream prev`,aria:X(`pals.prev`),on:()=>i(oT(t,-1),`.prev`)}),Z(`b`,{},`${n.n} / ${_u.length}`),Q(``,{icon:`next`,cls:`round cream next`,aria:X(`pals.next`),on:()=>i(oT(t,1),`.next`)}))))},back:()=>[`menu`]};var ST=[`#2f6f73`,`#a34a2c`,`#5d7440`,`#7a4a6b`,`#4a5f8a`];$.defs.achievements={render(){tw(`collection`),aw(()=>{});let e=_b.filter(e=>Y.data.achievements[e.id]);return Z(`div`,{class:`screen enter`},bT(`achievements`),Z(`div`,{class:`paper page scroll`},Z(`p`,{style:`padding-top:14px;font-weight:700`},_b.length?X(`ach.count`,{n:e.length,total:_b.length}):X(`ach.none`)),Z(`ul`,{},..._b.map((t,n)=>{let r=e.includes(t),i=r?t.goal:Math.min(t.goal,t.value()),a=t.secret&&!r;return Z(`li`,{class:`ach ${r?``:`no`}`},Z(`span`,{class:`felt emblem`,style:r?`--c:${ST[n%ST.length]}`:null,html:SS(a?`lock`:t.icon)}),Z(`div`,{},Z(`b`,{},a?`???`:t.name),Z(`span`,{},a?X(`ach.secret`):t.text),t.goal>1&&!r&&!a?Z(`span`,{class:`prog`,role:`img`,"aria-label":`${i} / ${t.goal}`},Z(`i`,{style:`width:${100*i/t.goal}%`})):null),r?Z(`span`,{role:`img`,"aria-label":X(`ach.done`),html:SS(`check`)}):t.goal>1&&!a?Z(`span`,{class:`muted`,"aria-hidden":`true`},`${i}/${t.goal}`):null)}))))},back:()=>[`menu`]},$.defs.stats={render(){tw(`collection`),aw(()=>{});let e=Y.data.stats,t=Math.floor(e.seconds/60),n=e=>e.toLocaleString(),r=[[X(`stats.wins`),n(Object.values(Y.data.levels).filter(e=>e.stars).length)],[X(`stats.stars`),n(pb())],[X(`stats.secrets`),n(Object.values(Y.data.levels).filter(e=>e.secret).length)],[X(`stats.moves`),n(e.moves)],[X(`stats.undos`),n(e.undos)],[X(`stats.hints`),n(e.hints)],[X(`stats.restarts`),n(e.restarts)],[X(`stats.time`),t>=60?X(`time.h`,{h:Math.floor(t/60),m:t%60}):X(`time.m`,{m:t})]];return Z(`div`,{class:`screen enter`},bT(`stats`),Z(`div`,{class:`paper page scroll receipt`},Z(`h2`,{},X(`stats.head`)),Z(`dl`,{},...r.map(([e,t])=>Z(`div`,{},Z(`dt`,{},e),Z(`dd`,{},t)))),Z(`p`,{},X(`stats.foot`))))},back:()=>[`menu`]};var CT=``,wT=null,TT=null,ET,eE,tE=-1,nE=0,rE=()=>{let e=$.hud.level;$.hud.daily?cw():sw(e.world,e.index)},iE=()=>{let e=$.hud?.level,t=$.hud?.daily;$.app.quit(),nw(),t?CC(`daily`):CC(`levels`,{world:e?.world??$.last?.world})};$.defs.play={render:()=>$.hud?null:Z(`p`,{class:`paper setting`},X(`hud.setting`)),back(){if($.hud){if($.hud.replay)return iE();CC(`pause`)}}};var aE=()=>{$.app.pause(!1),CC(`play`)};$.defs.pause={render(){$.app.pause(!0);let e=$.hud?.level;return Z(`div`,{class:`screen s-pause dim enter`},Z(`div`,{class:`paper sheet scroll`},Z(`div`,{},hC(X(`pause.title`),``),e?Z(`p`,{style:`margin-top:4px`},Z(`b`,{},e.title),Z(`br`),e.objective):null,e?.tutorial?Z(`p`,{style:`margin-top:4px`},e.tutorial):null,e?.secret?Z(`p`,{class:`muted`,style:`margin-top:4px`},X(`pause.secret`,{text:e.secret})):null),Q(X(`pause.resume`),{cls:`big`,focus:!0,on:aE}),Z(`div`,{class:`grid2`},Q(X(`pause.restart`),{icon:`restart`,cls:`cream`,on:()=>{aE(),$.app.restart()}}),Q(X(`pause.settings`),{icon:`settings`,cls:`cream`,on:()=>CC(`settings`,{from:[`pause`,{}]})}),Q(X(`pause.photo`),{icon:`photo`,cls:`cream`,on:()=>CC(`photo`)}),Q(X(`pause.leave`),{icon:`map`,cls:`cream`,on:()=>{$.app.pause(!1),iE()}}))))},back(){aE()}},$.defs.stuck={render(){return lw(`${X(`stuck.title`)} ${X(`stuck.text`)}`),Z(`div`,{class:`screen s-stuck enter`},Z(`div`,{class:`paper sheet`},Z(`div`,{class:`row`},Z(`h2`,{style:`flex:1`},X(`stuck.title`)),Q(``,{icon:`close`,cls:`round cream`,aria:X(`nav.close`),quiet:!0,on:()=>void wC()})),Z(`p`,{},X(`stuck.text`)),Z(`div`,{class:`grid2`},Q(X(`hud.undo`),{icon:`undo`,disabled:!$.hud?.canUndo,quiet:!0,on:()=>{CC(`play`),$.app.undo()}}),Q(X(`hud.restart`),{icon:`restart`,cls:`cream`,quiet:!0,on:()=>{CC(`play`),$.app.restart()}}))))},back:()=>[`play`]};var oE=[];$.defs.win={render(e){let t=e.win,n=t.level,r=!!$.hud?.replay,i=()=>{iE(),t.daily||CC(`map`,{world:n.world})},a=Q(X(t.daily?`win.done`:t.nextIndex?`win.next`:`win.tomap`),{cls:`big`,focus:!0,on:()=>{t.daily?iE():t.nextIndex?sw(n.world,t.nextIndex):i()}});if(r)return Z(`div`,{class:`screen s-win enter`},Z(`div`,{class:`paper sheet`,style:`padding-top:20px`},hC(X(`win.replay`),``),Q(X(`hud.tryit`),{cls:`big`,focus:!0,on:()=>sw(n.world,n.index)}),Z(`div`,{class:`minis`},mC(X(`win.watch`),`watch`,()=>ow(()=>$.app.replay(n.world,n.index))),mC(X(`win.photo`),`photo`,()=>CC(`photo`,{from:[`win`,{...e,seen:!0}]})),mC(X(`win.map`),`map`,i))));let o=(e,t)=>Z(`div`,{},Z(`dt`,{},e),Z(`dd`,{},t)),s=t.bestBefore===null?t.moves:Math.min(t.bestBefore,t.moves),c=Z(`div`,{class:`felt podium`,"aria-hidden":`true`});oE.forEach(clearTimeout),oE=[];let l=(e,n)=>{let r=pC(ES(e<t.stars?`full`:`empty`)).firstElementChild;n&&r.classList.add(`land`),c.children[e]?c.children[e].replaceWith(r):c.append(r)};for(let n=0;n<3;n++){let r=pC(ES(`empty`)).firstElementChild;c.append(r),e.seen?l(n,!1):n<t.stars&&oE.push(window.setTimeout(()=>{l(n,!xC()),y3.sfx(`star`,{pitch:1+n*.12})},420+n*340))}return e.seen||lw(`${X(`win.${t.stars}`)} ${X(`win.aria`,{moves:t.moves,par:t.par,stars:t.stars})}`),Z(`div`,{class:`screen s-win ${e.seen?``:`enter`}`},Z(`div`,{class:`paper sheet`},c,hC(X(`win.${t.stars}`),``),Z(`dl`,{class:`sums`},o(X(`win.moves`),String(t.moves)),o(X(`win.par`),String(t.par)),o(X(t.bestBefore!==null&&t.moves<t.bestBefore?`win.newbest`:`win.best`),String(s))),Z(`ul`,{class:`news`},n.secret?Z(`li`,{class:t.secret?``:`dimmed`},pC(SS(`secret`)),Z(`span`,{},X(t.secret?`win.secret.yes`:`win.secret.no`),Z(`br`),Z(`span`,{style:`font-weight:400`},n.secret))):null,...t.unlocked.map(e=>{let[t,n]=e.split(`:`),r=t===`world`?Sr[n]:null;return r?Z(`li`,{style:gC(n)},pC(CS(n)),X(`win.open`,{name:r.name})):Z(`li`,{},pC(SS(`heart`)),X(`win.other`,{name:n??t}))}),...t.achievements.map(e=>_b.find(t=>t.id===e)).filter(e=>!!e).slice(0,2).map(e=>Z(`li`,{style:`--c:#a34a2c`},pC(SS(`ribbon`)),X(`win.earned`,{name:e.name}))),t.achievements.length>2&&Z(`li`,{class:`dimmed`},pC(SS(`pals`)),X(`win.more`,{n:t.achievements.length-2}))),a,Z(`div`,{class:`minis`},mC(X(`win.again`),`restart`,rE),t.daily?null:mC(X(`win.watch`),`watch`,()=>ow(()=>$.app.replay(n.world,n.index))),mC(X(`win.photo`),`photo`,()=>CC(`photo`,{from:[`win`,{...e,seen:!0}]})),t.daily?null:mC(X(`win.map`),`map`,i))))},leave(){oE.forEach(clearTimeout)},back(){iE()}};var sE=``;$.defs.photo={render(){$.app.pause(!1),$.app.photoMode(!0);let e=$.hud?.level.title??X(`app.name`),t=Z(`div`,{class:`screen s-photo`}),n=()=>Q(``,{icon:`close`,cls:`round cream`,aria:X(`nav.close`),quiet:!0,on:()=>void wC()}),r=()=>t.replaceChildren(Z(`div`,{class:`finder`,html:`<i></i><i></i><i></i><i></i>`}),Z(`div`,{class:`head`},n(),Z(`p`,{class:`paper label`},X(`photo.help`))),Z(`div`,{class:`row center shut`},i)),i=Q(``,{icon:`photo`,cls:`round shutter`,aria:X(`photo.shoot`),focus:!0,quiet:!0,on:async()=>{i.disabled=!0;try{y3.sfx(`click`);let a=await $.app.photo({title:e});if($.now!==`photo`)return;URL.revokeObjectURL(sE),sE=URL.createObjectURL(a);let o=Z(`img`,{src:sE,alt:X(`photo.alt`,{title:e})}),s=Q(X(`photo.save`),{icon:`save`,on:async()=>{try{await _C(`meltypals-${e.toLowerCase().replace(/[^a-z0-9]+/g,`-`)}.png`,a)&&uw(X(`file.saved`))}catch{uw(X(`file.fail`))}}});t.classList.add(`dim`),t.replaceChildren(Z(`div`,{class:`head`},n()),Z(`figure`,{class:`paper print`},o,Z(`figcaption`,{class:`d`},e)),Z(`div`,{class:`row center`},s,Q(X(`photo.again`),{icon:`photo`,cls:`cream`,on:()=>{t.classList.remove(`dim`),r(),i.focus()}}))),s.focus({preventScroll:!0})}catch{uw(X(`photo.fail`))}finally{i.disabled=!1}}});return r(),t},leave(){yC.hud.hidden=!1,$.app.photoMode(!1)},back:e=>e.from??[`pause`]},$.defs.crash={render(e){let t=$.last;return Z(`div`,{class:`screen s-crash dim enter`},Z(`div`,{class:`paper sheet scroll`},Z(`span`,{style:`text-align:center`,html:SS(`heart`).replace(`class="i"`,`class="i hero"`)}),Z(`div`,{style:`text-align:center`},hC(X(`crash.title`),``),Z(`p`,{style:`margin-top:4px`},X(`crash.text`))),$.app&&t?Q(X(`crash.retry`),{cls:`big`,focus:!0,on:()=>t.daily?cw():sw(t.world,t.index)}):null,$.app?Q(X(`crash.map`),{icon:`map`,cls:`cream`,on:()=>{$.app.quit(),nw(),CC(`map`)}}):null,Q(X(`crash.reload`),{icon:`restart`,cls:`cream`,on:()=>{Y.flush().finally(()=>location.reload())}}),e.msg?Z(`details`,{},Z(`summary`,{style:`font-size:1rem`},X(`crash.details`),pC(SS(`next`))),Z(`pre`,{},e.msg)):null))},back(){$.app&&($.app.quit(),nw(),CC(`map`))}};var cE={boot(e){$.app=e,bC(),SC(),CC(`splash`)},loading:dT,hud:function(e){if($.hud=e,!e){yC.hud.hidden=!0,CT=``;return}let t=`${e.level.id}|${e.daily}|${e.replay}`;if(t!==CT&&(CT=t,function(e){let t=e.level,n=Sr[t.world],r=(e,t)=>Q(``,{icon:e,cls:`round ${t}`,aria:X(`hud.${e}`),quiet:!0,on:()=>$.app[e]()}),i=e.replay?X(`hud.replay`):e.daily?X(`hud.daily`):X(`hud.level`,{world:n.name,n:t.index});if(ET=Z(`div`,{class:`bar`},Q(``,{icon:e.replay?`close`:`pause`,cls:`round cream`,aria:X(e.replay?`hud.stop`:`hud.pause`),quiet:!0,on:()=>void wC()}),Z(`div`,{class:`paper plaque`},Z(`p`,{class:`sr`},i),Z(`h1`,{},t.title,Z(`span`,{class:`num`,"aria-hidden":`true`},String(t.index))),Z(`p`,{},e.replay?X(`hud.replay`):t.objective))),TT=t.tutorial&&!e.replay?Z(`div`,{class:`felt tut`,role:`note`,"aria-label":X(`hud.new`)},Z(`p`,{},t.tutorial),Q(X(`hud.gotit`),{cls:`cream`,on:()=>{TT?.remove(),TT=null,dispatchEvent(new Event(`resize`))}})):null,e.replay)wT=null,eE=Z(`div`,{class:`controls`},Q(X(`hud.tryit`),{icon:`play`,on:()=>sw(t.world,t.index)}));else{let e=[0,1,2].map(()=>Z(`span`,{style:`display:contents`,html:ES(`full`)})),t=Z(`span`,{class:`n`}),n=Z(`div`,{class:`paper count`,role:`img`},Z(`span`,{class:`stars`},...e),t),i=r(`undo`,``);wT={undo:i,stars:e,n:t,count:n},eE=Z(`div`,{class:`controls`},i,r(`restart`,`cream`),n,r(`hint`,`teal`))}yC.hud.replaceChildren(ET,...TT?[TT]:[],eE),tE=-1,yC.hud.onpointerup=()=>setTimeout(()=>document.activeElement?.blur?.())}(e)),$.last={world:e.level.world,index:e.level.index,daily:e.daily},wT){wT.undo.disabled=!e.canUndo,wT.stars.forEach((t,n)=>{t.firstElementChild.setAttribute(`class`,`star ${n<e.stars?`full`:`melted`}`)}),wT.n.replaceChildren(Z(`b`,{},String(e.moves)),` / ${e.par}`,Z(`span`,{class:`w`},` ${X(`hud.moves`)}`));let t=X(`hud.moves.aria`,{n:e.moves,par:e.par,stars:e.stars});wT.count.setAttribute(`aria-label`,t),tE>=0&&tE!==e.moves&&(clearTimeout(nE),nE=window.setTimeout(()=>lw(t),500))}!($.hud&&([`play`,`pause`,`win`,`stuck`,`photo`,`crash`].includes($.now)||$.opts.from))||$.now===`stuck`&&tE!==e.moves?CC(`play`):$.now===`play`&&(yC.hud.hidden=!1,yC.stage.replaceChildren()),tE=e.moves},toast:uw,insets:function(){let e=document.createElement(`div`);e.style.cssText=`position:fixed;visibility:hidden;padding:var(--safe-t) var(--safe-r) var(--safe-b) var(--safe-l)`,document.body.append(e);let t=getComputedStyle(e),n={top:parseFloat(t.paddingTop),right:parseFloat(t.paddingRight),bottom:parseFloat(t.paddingBottom),left:parseFloat(t.paddingLeft)};e.remove();let r={top:n.top+12,bottom:n.bottom+12,left:n.left+12,right:n.right+12};if(!$.hud||yC.hud.hidden)return r;let i=ET.getBoundingClientRect(),a=eE.getBoundingClientRect(),o=TT?.getBoundingClientRect();return matchMedia(`(max-height:520px) and (orientation:landscape)`).matches?(r.left=i.right+10,r.right=innerWidth-a.left+10,o&&(r.bottom=innerHeight-o.top+8)):(r.top=(o&&innerWidth<900?o.bottom:i.bottom)+10,r.bottom=innerHeight-a.top+10),r},back:wC,victory(e){CC(`win`,{win:e})},stuck(){$.hud&&($.now===`play`||$.now===`stuck`)&&CC(`stuck`)},crash(e){CC(`crash`,{msg:e})},open(e,t={}){(e!==`pause`&&e!==`photo`||$.hud)&&CC(e,t)}},lE=new URLSearchParams(location.search),uE=lE.has(`preview`),dE,fE=new s7(document.getElementById(`game`)),pE=null,mE=null,hE=`normal`,gE=!1,_E=!1,vE=0,yE=!1,bE,xE=new Map,SE=e=>{let t=xE.get(e);return t||((t=fetch(`./levels/${e}.json`).then(t=>{if(!t.ok)throw Error(`levels ${e}: ${t.status}`);return t.json()})).catch(()=>xE.delete(e)),xE.set(e,t)),t},CE=()=>{let e=new Date;return`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,`0`)}-${String(e.getDate()).padStart(2,`0`)}`};function wE(){if(!mE)return null;let e=mE.session;return{level:mE.level,moves:e.history.length,par:mE.level.par,stars:e.stars,canUndo:e.history.length>0&&!e.won,hints:e.hints,progress:e.progress,daily:hE===`daily`,replay:hE===`replay`}}function TE(){mE&&(fE.insets=cE.insets(),fE.frame(mE.view.bounds(),!0))}function EE(){vE++,function(){for(let e of[...p2])p2.delete(e),e.f(1),e.done()}(),mE?.dispose(),mE=null,gE=!1}async function eD(e,t,n,r){if(!yE){yE=!0;try{let[i,a]=await Promise.all([l(e),SE(e),pE?.root.visible?pE.diveInto(e):null]);EE();let o=vE,s=a[t-1];if(!s)throw Error(`No level ${e} ${t}`);hE=n;let c=mE=new y5(fE,i,s,bE);if(c.onChange=()=>{mE===c&&cE.hud(wE())},c.onStuck=()=>cE.stuck(),c.onWin=()=>void tD(c),await c.enter(()=>{pE?.hide(),pE&&(pE.root.visible=!1)}),o!==vE)return;if(TE(),y3.music(e),y3.intensity(c.session.progress),n===`normal`&&Y.set(n=>{n.last={world:e,index:t}}),n===`replay`){c.paused=!1;for(let e of r??s.solution){for(await g2(.35);c.busy&&mE===c;)await g2(.05);if(mE!==c||!c.move(e))break}}}catch(e){aD(e)}finally{yE=!1}}}async function tD(e){if(mE!==e)return;let t=e.session.result(),{world:n,index:r}=e.level;if(hE===`replay`){cE.victory({...t,bestBefore:null,firstTime:!1,unlocked:[],achievements:[],nextIndex:r<100?r+1:null,daily:!1});return}let i=function(e,t,n){let{world:r,index:i,id:a}=e.level,o=new Date,s=_u.filter(e=>!hb(e)),c=C6.levels[a],l=!n||!!c||gb(r,i),u=c?.best??null,d=!c;if(Y.set(s=>{if(n){let t=new Date(o);t.setDate(t.getDate()-1);let n=[o,t].map(e=>v6(e)).find(e=>{let t=_6(e);return t.world===r&&t.index===i})??v6(o),a=s.daily[n];l||(u=a?.moves??null,d=!a),s.daily[n]={stars:Math.max(a?.stars??0,e.stars),moves:Math.min(a?.moves??1/0,e.moves)}}if(l){let n=!c?.solution||e.moves<c.best;s.levels[a]={stars:Math.max(c?.stars??0,e.stars),best:Math.min(c?.best??1/0,e.moves),...(c?.secret||e.secret)&&{secret:!0},solution:n?structuredClone(t):c.solution,plays:(c?.plays??0)+1}}s.stats.moves+=e.moves,s.stats.undos+=e.undos,s.stats.hints+=e.hints,s.stats.wins++,function(e,t,n,r){let i=e.marks,a=(e,t=1)=>{i[e]=(i[e]??0)+t},o=(e,t)=>{i[e]=Math.max(i[e]??0,t)},s=r.getHours(),c=r.getTime();n&&t.moves<n.best&&a(`improved`),n?.stars===1&&t.stars===3&&a(`redeemed`),!t.undos&&!t.hints&&t.level.index>=41&&a(`unaided`),i.steady=t.undos?0:(i.steady??0)+1,o(`steadyBest`,i.steady),o(`undosInOne`,t.undos),t.hints&&a(`hinted`),t.moves===t.par+1&&a(`oneOver`),t.moves>=t.par*3&&a(`scenic`),o(`restartsInOne`,e.stats.restarts-(i.restartsSeen??0)),i.restartsSeen=e.stats.restarts,s<5?a(`night`):s<8&&a(`morning`),i.lastWin&&c-i.lastWin>6048e5&&a(`returned`),i.lastWin=c;let l=+v6(r).replace(/-/g,``);i.day!==l&&(i.day=l,i.dayWorlds=0),i.dayWorlds|=1<<_u.indexOf(t.level.world),o(`dayBest`,i.dayWorlds.toString(2).replace(/0/g,``).length)}(s,e,c,o)}),!tb&&!rb){tb=!0;try{navigator.storage?.persist?.()?.catch(()=>{})}catch{}}return{achievements:vb(),unlocked:s.filter(hb).map(e=>`world:${e}`),bestBefore:u,firstTime:d}}(t,e.session.history,hE===`daily`);cE.victory({...t,...i,nextIndex:hE!==`daily`&&r<100&&gb(n,r+1)?r+1:null,daily:hE===`daily`})}var nD=e=>{hE!==`replay`&&Y.set(t=>{t.stats[e]++})},rD={backdrop(e,t){EE(),cE.hud(null),pE&&(pE.root.parent||fE.scene.add(pE.root),pE.root.visible=!0,pE.show(e,t)),y3.music(`menu`)},startLevel:(e,t)=>eD(e,t,`normal`),startDaily(){let e=_6(CE());return eD(e.world,e.index,`daily`)},async replay(e,t){let[{puzzle:n},r]=await Promise.all([l(e),SE(e)]),i=r[t-1],a=Y.data.levels[fb(e,t)]?.solution,o=!1;try{o=!!a&&!!i&&n.isWin(i.data,a.reduce((e,t)=>n.apply(i.data,e,t),n.start(i.data)))}catch{}return eD(e,t,`replay`,o?a:void 0)},undo(){hE!==`replay`&&mE?.undo()&&(nD(`undos`),y3.sfx(`whoosh`,{gain:.5}))},restart(){if(mE){if(hE===`replay`)return void eD(mE.level.world,mE.level.index,`normal`);mE.restart(),nD(`restarts`),y3.sfx(`whoosh`)}},hint(){mE&&hE!==`replay`&&(mE.hint()?nD(`hints`):mE.busy||(mE.session.stuck?cE.stuck():cE.toast(X(`hint.none`))))},pause(e){gE=e,mE&&(mE.paused=e)},quit(){EE(),cE.hud(null)},applySettings(e){bE=e,mE&&(mE.settings=e),y3.volumes(e.sfx,e.music),fE.setQuality(e.quality),a4.reduced=e.reducedMotion,fE.reducedMotion=e.reducedMotion},async photo(){let e=fE;return e.capture?e.capture(innerWidth*2,innerHeight*2):(fE.render(),new Promise((e,t)=>fE.renderer.domElement.toBlob(n=>n?e(n):t(Error(`Could not take the photo`)))))},photoMode(e){_E=e,mE&&(mE.paused=e),fE.orbit?.(e),e||TE()},fps:()=>lD};{let e=fE.renderer.domElement,t=new Map,n=0,r=fE,i=e=>{_E?r.zoomBy?.(e):mE||pE?.zoom(e)};e.addEventListener(`pointerdown`,e=>{y3.unlock(),t.set(e.pointerId,{x:e.clientX,y:e.clientY,far:0})}),e.addEventListener(`pointermove`,e=>{let a=t.get(e.pointerId);if(!a)return;let o=e.clientX-a.x,s=e.clientY-a.y;if(a.x=e.clientX,a.y=e.clientY,a.far+=Math.hypot(o,s),t.size===2){let[e,r]=[...t.values()],a=Math.hypot(e.x-r.x,e.y-r.y);n&&i(a/n),n=a}else _E?r.orbitBy?.(o,s):mE||pE?.drag(o,s)});let a=e=>{let r=t.get(e.pointerId);t.delete(e.pointerId),n=0,r&&e.type===`pointerup`&&r.far<10&&!mE&&!_E&&pE?.tap(fE.ray(e.clientX,e.clientY))};e.addEventListener(`pointerup`,a),e.addEventListener(`pointercancel`,a),e.addEventListener(`wheel`,e=>{e.preventDefault(),i(Math.exp(-e.deltaY*.001))},{passive:!1}),e.addEventListener(`contextmenu`,e=>e.preventDefault()),document.addEventListener(`gesturestart`,e=>e.preventDefault())}var iD=0;function aD(e){console.error(e),performance.now()-iD<4e3||(iD=performance.now(),cE.crash(e instanceof Error?e.message:String(e)))}addEventListener(`error`,e=>{e.error&&aD(e.error)}),addEventListener(`unhandledrejection`,e=>aD(e.reason));var oD=lE.has(`fps`)?1e3/lE.get(`fps`)-3:0,sD=performance.now(),cD=0,lD=60,uD=0,dD=0;function fD(e){if(requestAnimationFrame(fD),e-sD<oD)return;let t=(e-sD)/1e3,n=Math.max(0,Math.min(.05,t));if(sD=e,t>0&&t<1&&(lD+=(1/t-lD)*.05),!document.hidden)try{if(cD+=n,b2.uMeltTime.value=cD,dE!==fE.tier&&x7(dE=fE.tier),!gE&&(_2(n),mE?.update(n,cD),mE&&(dD+=n)>5)){let e=dD;dD=0,Y.set(t=>{t.stats.seconds+=e})}mE||pE?.update(n,cD),fE.update(n,cD),fE.render(),uD=0}catch(e){uD++===3&&(aD(e),EE())}}async function pD(e){let[t,n,r]=e.split(`:`);t===`play`||t===`pause`?(await rD.startLevel(n??`liquid`,+(r??12)),t===`pause`&&cE.open(`pause`)):(mE&&rD.quit(),cE.open(t,{world:n??`liquid`}))}document.addEventListener(`visibilitychange`,()=>{y3.pause(document.hidden),document.hidden&&Y.flush()}),addEventListener(`resize`,()=>requestAnimationFrame(TE)),uE&&addEventListener(`message`,e=>{e.origin===location.origin&&e.source===parent&&typeof e.data?.go==`string`&&pD(e.data.go)}),async function(){if(uE){(lE.get(`safe`)??``).split(`,`).forEach((e,t)=>{e&&document.documentElement.style.setProperty(`--safe-${`ltrb`[t]}`,`${+e||0}px`)});let e=Object.fromEntries(_u.flatMap((e,t)=>Array.from({length:Math.max(3,34-t*3)},(n,r)=>[fb(e,r+1),{stars:(r*7+t)%3+1,best:9,plays:1}])));Y.memoryOnly({levels:e,seenIntro:!0,settings:{...Y.data.settings,quality:lE.get(`quality`)??`auto`},last:{world:`liquid`,index:12}})}else await Y.load();bE=Y.data.settings,cE.boot(rD),rD.applySettings(bE),cE.loading(.15),await C7(),cE.loading(.6),pE=await vS(fE),fE.scene.add(pE.root),pE.show(`splash`),x7(dE=fE.tier),await fE.warm(),requestAnimationFrame(fD),cE.loading(1);let e=uE&&lE.get(`go`);e&&await pD(e),Object.assign(window,{ready:!0,melty:{back:()=>cE.back(),app:rD,ui:cE,save:Y,stage:fE,jump:pD,get play(){return mE}}})}().catch(aD),(`serviceWorker`in navigator&&!uE&&location.protocol===`https:`||location.hostname===`localhost`)&&navigator.serviceWorker.register(`./sw.js`).catch(()=>{});export{fc as A,_d as B,Ti as C,ul as D,yh as E,gd as F,G,np as H,ep as I,vr as K,er as L,pp as M,wi as N,Tf as O,Ef as P,Et as R,vo as S,nl as T,rp as U,tp as V,W,q as _,b2 as a,on as b,m2 as c,gu as d,ho as f,rd as g,t as h,a4 as i,xs as j,K as k,h2 as l,fu as m,d8 as n,w2 as o,as as p,p4 as r,v2 as s,u9 as t,g2 as u,n as v,wf as w,Sf as x,vu as y,dp as z};