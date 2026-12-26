var e=new WeakMap,t=[0,1,0,-1],n=[-1,0,1,0];function r(t){let n=e.get(t);if(n)return n;let r=t.t.length,i=()=>new Int8Array(r).fill(-1);return n={rot:[],of:i(),rail:i(),railOf:i(),flowers:[],lamps:[],twin:i(),iris:!1,wakes:[]},t.t.forEach((e,r)=>{e&&(((e.k===`m`||e.k===`p`)&&!e.bolt||e.v)&&(n.of[r]=n.rot.length,n.rot.push(r)),e.k===`F`&&n.flowers.push(r),e.k===`L`&&n.lamps.push(r),(e.k===`S`||e.k===`A`)&&n.wakes.push(r),e.k===`A`&&(n.iris=!0),e.k===`H`&&(n.twin[r]=t.t.findIndex((t,n)=>n!==r&&t?.k===`H`&&t.p===e.p)))}),(t.rails??[]).forEach((e,t)=>{e.cells.forEach(e=>n.rail[e]=t),n.railOf[e.cells[e.at]]=t}),e.set(t,n),n}var i=(e,t,n)=>{let i=r(e).railOf[t];return i<0?t:e.rails[i].cells[n[i]]},a=(e,t)=>e.v?t:e.d;function o(e,i,a){let o=r(e),s=e.t.length,{w:c,h:l}=e,u=0;for(;;){let r=new Uint8Array(s*4),d=new Uint8Array(s),f=[],p=!1,m=(e,i,a)=>{let o=e%c+t[i],s=(e/c|0)+n[i];if(o<0||s<0||o>=c||s>=l)return p=!0,-1;let u=(s*c+o)*4+i,d=a&~r[u];return d&&(r[u]|=d,f.push(u,d)),-1},h=e=>({beam:r,got:d,on:u,spill:p,unknown:e});for(let t of o.lamps){let n=e.t[t],r=o.of[t];if(r>=0&&i[r]<0)return h(r);m(t,r>=0?i[r]:n.d,n.c)}for(;f.length;){let t=f.pop(),n=f.pop(),r=n>>2,s=n&3,c=o.rail[r],l=r;if(c>=0){if(a[c]<0)return h(100+c);let n=e.rails[c];if(n.cells[a[c]]!==r){m(r,s,t);continue}l=n.cells[n.at]}let p=e.t[l];if(!p){m(r,s,t);continue}let g=o.of[l];if(g>=0&&i[g]<0)return h(g);switch(p.k){case`m`:case`p`:case`a`:{let e=g>=0?i[g]:p.o;p.k===`a`&&u>>p.p&1&&(e=e+2&3),m(r,e-s+6&3,t),p.k===`p`&&m(r,s,t);break}case`f`:d[r]|=t,t&p.c&&m(r,s,t&p.c);break;case`O`:s===p.d&&m(r,s,t);break;case`H`:m(o.twin[l],s,t);break;case`D`:u>>p.p&1&&m(r,s,t);break;case`X`:{let e=g>=0?i[g]:p.d;if(s!==(e+2&3)){let n=t&~d[r];d[r]|=t,n&&m(r,e,n)}break}case`F`:case`S`:d[r]|=t,m(r,s,t);break;default:d[r]|=t}}let g=!1;for(let t of o.wakes)d[t]&&!(u>>e.t[t].p&1)&&(u|=1<<e.t[t].p,g=!0);if(!g)return h(-1)}}var s=e=>({o:r(e).rot.map(t=>e.t[t].v?e.t[t].d:e.t[t].o),p:(e.rails??[]).map(e=>e.at)}),c=(e,t)=>r(e).flowers.every(n=>t.got[n]===e.t[n].c),l=(e,t)=>c(e,o(e,t.o,t.p)),u=(e,t,n)=>e.map((e,r)=>r===t?n:e);function d(e,t,n){return n?`s`in n?!e.rails?.[n.s]||t.p[n.s]===n.to||e.rails[n.s].cells[n.to]===void 0?t:{o:t.o,p:u(t.p,n.s,n.to)}:t.o[n.i]===void 0||n.q!==1&&n.q!==-1?t:{o:u(t.o,n.i,t.o[n.i]+n.q+4&3),p:t.p}:t}function f(e,t,n={}){let i=r(e),a=new Int8Array(t.o.length).fill(-1),s=new Int8Array(t.p.length).fill(-1),l=n.nodes??2e5,u=0,d=!1,f=()=>[t.o.map((e,t)=>a[t]<0?e:a[t]),t.p.map((e,t)=>s[t]<0?e:s[t])],m=r=>{if(++u>l)return!1;let p=o(e,a,s);if(!i.iris){for(let t of i.flowers)if(p.got[t]&~e.t[t].c)return!1}let h=p.unknown;if(h<0){if(!c(e,p))return!1;if(!n.ok)return!0;let[t,r]=f();return n.ok(t,r,p)}if(h>=100){let n=h-100,i=e.rails[n].cells;for(let e=0;e<i.length;e++){let a=(t.p[n]+e)%i.length;if(e&&r<1){d=!0;break}if(s[n]=a,m(r-+!!e))return!0}return s[n]=-1,!1}for(let e of[0,1,3,2]){let i=e===3?1:e;if(!(n.once&&i>1)){if(i>r)d=!0;else if(a[h]=t.o[h]+e&3,m(r-i))return!0}}return a[h]=-1,!1};for(let e=0;e<=(n.max??30);e++){if(d=!1,a.fill(-1),s.fill(-1),m(e)){let[e,n]=f();return{moves:p(t,e,n),nodes:u}}if(u>l||!d)return null}return null}function p(e,t,n){let r=[];return e.p.forEach((e,t)=>{n[t]!==e&&r.push({s:t,to:n[t]})}),e.o.forEach((e,n)=>{let i=t[n]-e+4&3;if(i===3)r.push({i:n,q:-1});else for(let e=0;e<i;e++)r.push({i:n,q:1})}),r}var m={R:1,Y:2,O:3,B:4,P:5,G:6,W:7},h=`NESW`,g=e=>e()<.88?e()<.5?1:3:e.int(0,3);function _(e,t){let{w:n,h:r}=e,i=n*r,a=Array(i).fill(null),c={w:n,h:r,t:a},l=new Set,u=()=>[...Array(i).keys()].filter(e=>!a[e]&&!l.has(e)),d=(e,n,r=e=>!0)=>{for(let i=0;i<e;i++){let e=u().filter(r);if(!e.length)return!1;a[t.pick(e)]=n()}return!0},f=()=>t()<.88?t()<.5?1:3:t.int(0,3);e.lamps.forEach((o,s)=>{let c=u().filter(e=>!(e%n>0&&e%n<n-1&&e>=n&&e<i-n)),l=t.pick(c),d=l%n,f=l/n|0,p=[f?0:-1,d<n-1?1:-1,f<r-1?2:-1,d?3:-1].filter(e=>e>=0);a[l]={k:`L`,c:o,d:t.pick(p)},s<(e.swivel??0)&&(a[l].v=1)});for(let i=0;i<(e.rails??0);i++){let e=t()<.5,i=t.int(3,3),o=t.int(0,n-(e?i:1)),s=t.int(0,r-(e?1:i)),u=Array.from({length:i},(t,r)=>(s+(e?0:r))*n+o+(e?r:0));if(u.some(e=>a[e]||l.has(e)))return null;let d=t.int(0,i-1);a[u[d]]={k:`m`,o:f()},u.forEach(e=>l.add(e)),(c.rails??=[]).push({cells:u,at:d})}if(!d(e.rocks,()=>({k:`W`})))return null;let p=(e=1)=>{v(c);let t=o(c,s(c).o,s(c).p);return{f:t,o:u().filter(n=>{let r=0;for(let e=0;e<4;e++)t.beam[n*4+e]&&r++;return r>=e})}},m=(e,n,r=1)=>{for(let i=0;i<e;i++){let e=p().o,i=e.length&&t()<r?e:u();if(!i.length)return!1;a[t.pick(i)]=n()}return!0},h=e.mirrors>>1;if(!m(h,()=>({k:`m`,o:f()})))return null;for(let t=0;t<(e.moons??0);t++)if(!m(1,()=>({k:`H`,p:t}))||!d(1,()=>({k:`H`,p:t})))return null;if(!m(e.prisms??0,()=>({k:`p`,o:t()<.5?1:3}))||!m(e.lens??0,()=>({k:`X`,d:t.int(0,3)}))||!m(e.mirrors-h,()=>({k:`m`,o:f()}),.75))return null;let g=(e,t)=>[0,1,2,3].filter(n=>e.beam[t*4+n]);for(let n=0;n<(e.oneway??0);n++){let{f:e,o:n}=p();if(!n.length)return null;let r=t.pick(n);a[r]={k:`O`,d:t.pick(g(e,r))},v(c)}for(let n=0;n<(e.glass??0);n++){let{f:e,o:n}=p(),r=n.filter(t=>g(e,t).some(n=>[3,5,6,7].includes(e.beam[t*4+n])));if(!r.length)return null;let i=t.pick(r),o=e.beam[i*4+g(e,i)[0]];a[i]={k:`f`,c:t.pick([1,2,4,3,5,6].filter(e=>e&o&&(e&o)!==o))},v(c)}let _=0;for(let n=0;n<(e.bells??0)+(e.iris??0);n++){let r=n>=(e.bells??0),{o:i}=p();if(i.length<2)return null;let o=t.pick(i);if(a[o]={k:r?`A`:`S`,p:_},v(c),i=p().o,!i.length)return null;a[t.pick(i)]=r?{k:`a`,p:_,o:t()<.5?1:3}:{k:`D`,p:_},v(c),_++}for(let n=0;n<e.flowers;n++){let{o:r}=p(n<(e.mix??0)?2:1);if(!r.length)return null;a[t.pick(r)]={k:`F`,c:0},v(c)}let y=[...Array(i).keys()].filter(e=>a[e]?.k===`m`&&!l.has(e));return t.shuffle(y).slice(0,e.bolts??0).forEach(e=>a[e].bolt=1),c}var v=t=>{e.delete(t)},y=(e,t)=>r(t).rot.filter(n=>[0,1,2,3].some(t=>e.beam[n*4+t])||t.t[n].v).length;function b(e,t,n,i,a,c,u=()=>!0){let p=null,m=-1,h=t;for(let g=0,_=0;g<c&&_<a&&!(g>c/4&&_);g++){g>c/4&&(t=[h[0]-1-Math.floor(g/c*2),h[1]+2]);let a=e(i);if(!a)continue;v(a);let b=s(a),x=o(a,b.o,b.p),S=r(a);if(S.flowers.some(e=>!x.got[e]||a.t[e].c&&a.t[e].c!==x.got[e])||S.flowers.filter(e=>![1,2,4].includes(x.got[e])).length<n)continue;a={...a,t:a.t.map((e,t)=>e?.k===`F`?{...e,c:x.got[t]}:e)};let C=a.rails?.map(e=>({cells:e.cells,at:e.at})),w=r(a),T=b.o.slice(),E=b.p.slice(),D=i.int(h[0],h[1]+1),O=i.shuffle(w.rot.map((e,t)=>t).concat((C??[]).map((e,t)=>100+t)));for(let e of O){if(e>=100){E[e-100]=i.int(0,C[e-100].cells.length-1);continue}let t=i.pick([1,3,2,1,3]),n=t===2?2:1;(D>=n||i()<.3)&&(T[e]=T[e]+t&3,D-=n)}let k=a.t.map(e=>e);if(w.rot.forEach((e,t)=>{k[e]=a.t[e].v?{...a.t[e],d:T[t]}:{...a.t[e],o:T[t]}}),C){let e=C.map(e=>k[e.cells[e.at]]);C.forEach(e=>k[e.cells[e.at]]=null),C.forEach((t,n)=>{t.at=E[n],k[t.cells[t.at]]=e[n]}),a={...a,rails:C,t:k}}else a={...a,t:k};let A=s(a);if(l(a,A))continue;let j=f(a,A,{nodes:c<100?5e5:c<5e3?4e4:2e4,max:t[1]});if(!j||j.moves.length<t[0])continue;let M=A;for(let e of j.moves)M=d(a,M,e);let N=o(a,M.o,M.p);if(r(a).wakes.some(e=>!N.got[e]&&N.on>>a.t[e].p&1)||!u(a,M,N)||S.lamps.length>1&&y(N,a)<2)continue;_++,c<5e3&&g>(c<100?22:120)&&_&&(g=c);let P=Math.log2(j.nodes)+j.moves.length*.4+new Set(j.moves.map(e=>`i`in e?e.i:100+e.s)).size*.5;P>m&&(m=P,p={data:a,solution:j.moves})}if(!p)throw Error(`light: no board for par `+t);return p}var x=`Somebody Left the Lamp On|Around the Corner|Two Rights Make a Left|The Long Way In|Edge-On|A Lantern With a Neck|Light Sleeper|Good Morning, Tulip|Second Thoughts, Third Mirror|A Heart, Lightly
Red Meets Yellow|Paint With Nothing|Green Around the Edges|Purple Reasons|A Very Small Sunset|Who Ordered Orange|Crossed Beams, No Hard Feelings|The Colour of Nearly|Borrowed Blue|Paw Print in the Glass
Marmalade|Plum Job|Moss Has Opinions|Primary School|The Third Lantern|Half for You|Sharing Is Refracting|Split Decision|One Lamp, Two Beds|A Face Full of Light
Forked Sunbeam|Divided Attention|Mirror on Rails|Shuffle Along|The Sliding Scale|A Little to the Left|Platform Two|Mind the Gleam|All Change Please|The Butterfly Window
Everything White Contains|Stained, Not Spoiled|Rose-Tinted|Take the Yellow Out|Sieve for Sunbeams|What the Red Glass Kept|Custard Filter|Pane Relief|Leftover Blue|The Hourglass Window
Strictly Purple|Nothing Orange Survives|Cathedral for Beetles|Chapel of Small Errors|Subtraction by Daylight|In by the Moon|Out by the Other Moon|Shortcut Through the Night|Two Moons, One Lamp|Moonflower
Tide Tables|The Door Is a Circle|Light Goes Missing|Found Behind the Hedge|Lunar Post|Return to Sender|Half Moon Street|Moon Over Matters|The Other Side Says Hello|The Owl Window
Ring for Service|Open Sesame Seed|The Shutter Clause|Knock With Light|A Chain of Small Favours|Somebody Get the Door|Bell, Book and Beam|Iris Holds Something|Iris Is Helping|A Fish in the Window
Please Do Not Wake Iris|Actually, Do Wake Iris|Iris, Again|The Doorbell Sonata|Domino Daylight|The Gathering Lens|Everybody Into the Lens|Mixed Company|One Beam, Three Opinions|Mushroom Cathedral
Focus, Please|Soup of the Day|This Way Only|No Entry for Moonlight|One-Way Weather|The Glazier's Headache|Seven Kinds of Dusk|Iris Checks Your Working|The Last Sleeping Lantern|The Grove Remembers Colour`.split(/[|\n]/),S={1:{map:`LRE . m? .
 . . . .
 . . . .
 . . FR .`,par:[1,1],tip:`Tap a mirror to turn it. Drag it to turn either way. Bring the light to the sleeping flower.`},2:{map:`. . FY .
 . . . .
 m? . m? .
 . . . .
 LYN . . W`,par:[2,3]},3:{map:`LBE . m? .
 . W . .
 m? . m? .
 . . . .
 . . W FB
 m? . . m?`,par:[3,6]},6:{map:`. . LR?v .
 FR . . .
 . . . m?
 m? F? m? .
 . W . .`,par:[2,4],tip:`Lanterns on a brass swivel can be turned as well.`},10:{map:`_ LRS _ _ LYS _
 ~ m? ~ ~ m? ~
 ~ F? ~ ~ F? ~
 _ ~ m? m? ~ _
 _ _ F? m? _ _`,par:[4,7]},11:{map:`LRE . m? .
 . . . .
 . . FO .
 . . . .
 LYE . m? .`,par:[2,4],tip:`Two colours in one flower mix like paint. Red and yellow make orange.`},20:{map:`_ LRS _ _ LBS _
 F? p? _ _ p? F?
 _ ~ ~ ~ ~ _
 ~ ~ F? ~ ~ ~
 ~ ~ ~ ~ ~ ~
 _ LYN ~ ~ F? _`,par:[6,9],mix:2},26:{map:`. . FR . .
 LRE . p? . m?
 . . . . .
 . . . W .
 . . . . FR`,par:[1,3],tip:`A prism does both: half the light goes on, half turns the corner.`},30:{map:`_ ~ ~ ~ ~ _
 ~ LYS ~ ~ LBS ~
 ~ p? ~ ~ p? ~
 ~ ~ F? ~ ~ ~
 ~ F? ~ F? F? ~
 _ ~ ~ ~ ~ _`,par:[6,9],mix:2},33:{map:`LRE . . . .
 . . . W .
 . . FR . .
 . . . . .
 LBE . . m? FB`,rails:[[[1,0],[2,0],[3,0]]],par:[2,3],tip:`Mirrors on rails can be dragged along to a new spot.`},40:{map:`~ ~ _ _ ~ ~
 ~ p? ~ ~ p? ~
 ~ F? LRS LYS F? ~
 _ ~ m? m? ~ _
 ~ p? ~ ~ m? ~
 ~ F? _ _ F? ~`,par:[7,10],mix:2},41:{map:`LWE . p? . fB FB
 . . . . . .
 . . fR . . .
 . . . . . .
 . . m? . . FR`,par:[2,4],tip:`White light carries every colour. Stained glass lets only its own through.`},50:{map:`LWS ~ ~ ~ LYS
 ~ ~ fR ~ ~
 _ ~ p? ~ _
 _ _ m? _ _
 _ ~ p? ~ _
 F? ~ ~ fB ~
 F? ~ F? ~ F?`,par:[7,10],mix:1},56:{map:`LYE . m? . W
 . . . . W
 W W H0 W W
 . . W H0 .
 FY . . m? .`,par:[2,4],tip:`Light that enters one moon door leaves the other, still heading the same way.`},60:{map:`_ F? ~ F? _
 F? p? m? p? F?
 ~ H0 p? H0 ~
 ~ ~ p? ~ ~
 _ ~ m? ~ _
 LRE m? ~ m? LBW`,par:[7,10],mix:1},70:{map:`~ _ _ _ _ ~
 ~ ~ ~ ~ ~ ~
 ~ LYS m? m? LBS ~
 ~ p? H0 ~ p? ~
 _ F? ~ F? ~ _
 _ ~ H0 ~ F? _
 _ ~ F? ~ ~ _`,par:[8,11],mix:2},71:{map:`LRE . m? . .
 . . . . .
 . . S0 . .
 . . W . .
 LBE . m? D0 FB`,par:[2,4],tip:`Light a sun bell and its shutter opens.`},78:{map:`LYE . m? . .
 . . . . .
 . . A0 . W
 . . . . .
 LBE . . a0 .
 . . . . .
 . . . m? FB`,par:[2,4],tip:`Shine on Iris and she swings the mirror she is minding a quarter turn.`},80:{map:`_ ~ ~ ~ _ F?
 ~ ~ m? p? m? ~
 LRE S0 ~ D0 ~ _
 LYE ~ p? ~ m? ~
 _ ~ F? F? _ F?`,par:[7,10],mix:1,fill:[.6,.05]},86:{map:`. LRS . LYS .
 . . . . .
 . m? XS m? .
 . . . . .
 . . m? . FO`,par:[3,5],tip:`A lens gathers whatever reaches it and sends one mixed beam out of its spout.`},90:{map:`_ ~ LBS ~ LRS _
 ~ ~ ~ p? ~ ~
 ~ m? XS ~ m? ~
 F? _ ~ p? _ F?
 _ _ p? ~ _ _
 _ F? m? ~ F? _`,par:[8,11],mix:2},93:{map:`LRE . . OE m?
 . . . . .
 LYE . m? . FO
 . . OS . .
 . . m? . m?`,par:[3,6],tip:`One-way glass lets light through along its arrow and stops the rest.`},100:{map:`F? ~ LRS LYS ~ F?
 ~ p? ~ ~ p? ~
 ~ m? S0 ~ m? ~
 _ ~ ~ XS ~ _
 F? D0 ~ p? ~ F?
 ~ ~ m? ~ m? ~
 _ LBN ~ ~ ~ _`,par:[9,12],mix:1}};function C(e,t){let n=(e-1)/99,r=e%10==1?-2:[0,0,0,0,1,1,1,2,2][e%10-1]-1,i=[[1,2],[15,4.5],[40,6],[65,7.5],[85,9],[100,10.5]].reduce((t,[n,r],i,a)=>e>=n?a[i+1]?r+(e-n)/(a[i+1][0]-n)*(a[i+1][1]-r):r:t,2),a=Math.max(2,Math.round(i+r*.7)),o=e<11?1+ +(e>6):e<24?2:t.int(2,3),s=t.shuffle([1,2,4]),c=(n,r,i=.35)=>e>=n&&e<r?1:+(e>=r&&t()<i),l={w:Math.round(4+2*Math.min(1,n*1.6)),h:Math.round(5+2*n),lamps:s.slice(0,o),mirrors:Math.round(3+a*.6),flowers:Math.min(5,1+Math.floor(e/22)+ +(e%3==0)),rocks:t.int(1,3+Math.floor(n*3)),par:[a,a+1]};return e>11&&(l.mix=1+ +(e>45&&t()<.5),l.bolts=t.int(0,2)),e>6&&(l.swivel=+(t()<.3)),l.prisms=c(26,33,.7)+ +(e>60&&t()<.4),l.rails=c(33,41),e>40&&(l.glass=c(41,56,.35),l.glass&&(l.lamps[0]=7)),l.moons=c(56,71,.3),l.bells=c(71,78,.35),l.iris=c(78,86,.25),l.lens=c(86,93,.5),l.oneway=c(93,101)*t.int(1,2),e<26&&(l.prisms=0),l}function w(e,t,n){let i=e.sec??``,a=o(e,n.o,n.p);if(i===`spill`)return!a.spill;if(i.startsWith(`dark`))return r(e).rot.length-T(e,n,a)>=+i.slice(5);if(i.startsWith(`last`)){let n=s(e);for(let r of t.slice(0,-1))n=d(e,n,r);let a=o(e,n.o,n.p).got;return r(e).flowers.every(t=>a[t]===e.t[t].c!=(t===+i.slice(5)))}if(i===`right`)return t.every(e=>!(`i`in e)||e.q===1);let c=t.map(e=>`i`in e?e.i:100+e.s);return new Set(c).size===c.length}var T=(e,t,n)=>r(e).rot.filter(r=>e.t[r].v||[0,1,2,3].some(a=>n.beam[i(e,r,t.p)*4+a])).length,E={id:`light`,start:s,apply:d,isWin:l,solve:function(e,t){let n=f(e,t,{nodes:4e4})?.moves;if(n||!e.ans)return n??null;let r=p(t,e.ans.o,e.ans.p),i=[];for(let n of r){if(l(e,t))break;i.push(n),t=d(e,t,n)}return i},key:e=>e.o.join(``)+`|`+e.p.join(``),generate(e,t){let n=S[e],i;if(n)i=b(e=>function(e,t){let n=e.map.trim().split(`
`).map(e=>e.trim().split(/\s+/)),i=n[0].length,a=[],c=e.fill??[.35,.12],l=n.flat().map((e,n)=>{let r=e[0];if(r===`.`)return null;if(r===`_`)return a.push(n),null;if(r===`~`){let e=t();return e<c[0]?{k:`m`,o:t()<.85?t()<.5?1:3:t.int(0,3)}:e<c[0]+c[1]?{k:`W`}:null}if(r===`L`){let n={k:r,c:m[e[1]],d:e[2]===`?`?t.int(0,3):h.indexOf(e[2])};return e[3]===`v`&&(n.v=1),n}if(r===`F`)return{k:r,c:m[e[1]]??0};if(r===`f`)return{k:r,c:m[e[1]]};if(r===`O`||r===`X`)return{k:r,d:h.indexOf(e[1])};if(`HDSA`.includes(r))return{k:r,p:+e[1]};if(r===`a`)return{k:r,p:+e[1],o:t()<.5?1:3};if(r===`W`)return{k:r};let i={k:r,o:e[1]===`?`?t()<.85?t()<.5?1:3:t.int(0,3):+e[1]};return e[2]===`!`&&(i.bolt=1),i}),u={w:i,h:n.length,t:l};return a.length&&(u.gap=a),e.rails&&(u.rails=e.rails.map(e=>{let n=e.map(([e,t])=>t*i+e),r=t.int(0,n.length-1);return l[n[r]]={k:`m`,o:g(t)},{cells:n,at:r}})),function(e,t,n,i,a,c){let l=()=>{v(e);let t=s(e),n=o(e,t.o,t.p),i=0,c=0;for(let t of r(e).flowers){let r=n.got[t],a=e.t[t].c;(a?r===a:r>0)&&i++,[0,1,2,4].includes(r)||c++}return i+Math.min(c,a)},u=l(),d=r(e).flowers.length+a;for(let r=0;r<260&&u<d&&t.length;r++){let r=c.pick(t),a=e.t[r];if(a&&a.k!==`W`&&(c()<.7||!n.has(r)))e.t[r]=a.k===`L`?{...a,d:c.int(0,3)}:{...a,o:g(c)};else if(n.has(r)){let t=c();e.t[r]=t<i[0]?{k:`m`,o:g(c)}:t<i[0]+i[1]?{k:`W`}:null}let o=l();o>=u?u=o:e.t[r]=a}return v(e),e}(u,n.flat().map((e,t)=>e===`~`||e[1]===`?`&&`mp`.includes(e[0])||e[0]===`a`||e[0]===`L`&&e[2]===`?`?t:-1).filter(e=>e>=0),new Set(n.flat().flatMap((e,t)=>e===`~`?[t]:[])),c,e.mix??0,t)}(n,e),n.par,n.mix??0,t,e<12?6:e===100?1:3,e%10||e<20?400:90);else for(let n=0;;n++)try{let n=C(e,t);i=b(e=>_(n,e),n.par,n.mix??0,t,4,12e3,(e,t,r)=>{let i=t=>e.t.some((e,n)=>e?.k===t&&(r.got[n]||[0,1,2,3].some(e=>r.beam[n*4+e])));return(!n.prisms||i(`p`))&&(!n.moons||i(`H`))&&(!n.bells||i(`D`)&&i(`S`))&&(!n.iris||i(`a`)&&i(`A`))&&(!n.lens||i(`X`))&&(!n.glass||i(`f`))&&(!n.oneway||i(`O`))});break}catch(e){if(n>6)throw e}let a={tier:e<=15?`gentle`:e<=40?`easy`:e<=65?`medium`:e<=85?`tricky`:`expert`,title:x[e-1],objective:i.data.t.some(e=>e?.k===`F`&&![1,2,4].includes(e.c))?`Give every sleeping flower exactly the colour it dreams of.`:`Wake every flower with its own colour.`,par:i.solution.length,data:i.data,solution:i.solution},c=s(i.data);for(let e of i.solution)c=d(i.data,c,e);return i.data.ans=c,n&&(a.handmade=!0),n?.tip&&(a.tutorial=n.tip),e%10==0&&(i.data.sec=function(e,t){let n=s(e);for(let r of t)n=d(e,n,r);let i=s(e),a=r(e).rot.length-T(e,n,o(e,n.o,n.p));for(let r of[`spill`,`dark:`+(a+1),`once`]){let a={...e,sec:r};if(!w(a,t,n)&&f(e,i,{nodes:4e4,max:t.length+6,once:r===`once`,ok:r===`once`?void 0:(e,t)=>w(a,[],{o:[...e],p:[...t]})}))return r}let c=r(e).flowers,l=[...t.keys()].flatMap(r=>{let i=t.filter((e,t)=>t!==r).concat(t[r]);return c.filter(r=>{let a={...e,sec:`last:`+r};return c.every(t=>t===r||e.t[t].c!==e.t[r].c)&&w(a,i,n)&&!w(a,t,n)})});return l.length?`last:`+l[0]:`right`}(i.data,i.solution),a.secret=((e,t)=>t===`spill`?`Finish with no light escaping the grove.`:t.startsWith(`dark`)?`Finish with ${+t.slice(5)==1?`one mirror`:t.slice(5)+` mirrors`} left in the dark.`:t.startsWith(`last`)?`Wake the ${[``,`red`,`yellow`,`orange`,`blue`,`purple`,`green`,`white`][e.t[+t.slice(5)].c]} flower last.`:t===`once`?`Never move the same piece twice.`:`Turn everything to the right, never left.`)(i.data,i.data.sec)),a},moves:(e,t)=>l(e,t)?[]:[...r(e).rot.flatMap((e,t)=>[{i:t,q:1},{i:t,q:-1}]),...(e.rails??[]).flatMap((e,n)=>e.cells.map((e,t)=>({s:n,to:t})).filter(e=>e.to!==t.p[n]))],progress(e,t){let n=o(e,t.o,t.p),i=r(e).flowers;return i.reduce((t,r)=>{let i=n.got[r],a=e.t[r].c;return t+(i===a?1:i&~a?0:i?.4:0)},0)/i.length},secret:(e,t,n)=>w(e,t,n)};export{r as compile,a as dirOf,o as flow,E as puzzle,f as search,i as where};