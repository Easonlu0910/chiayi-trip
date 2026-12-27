import D from './park.json';import {icon} from './icons.js';
const K=.917,XY=(la,lo)=>[(lo-120.79)*1e5*K,2400-(la-23.5)*1e5];
export const metres=(a,b)=>Math.hypot((a[0]-b[0])*110900,(a[1]-b[1])*102000);
const poly=(a,close)=>{const p=new Path2D();a.forEach(l=>{p.moveTo(l[0]/2,l[1]/2);for(let i=2;i<l.length;i+=2)p.lineTo(l[i]/2,l[i+1]/2);if(close)p.closePath()});return p};
const L={};for(const k in D.L)L[k]=poly(D.L[k],'bwp'.includes(k));const RT={};for(const k in D.R)RT[k]=poly([D.R[k]]);
const PTS=k=>{const a=D.R[k],o=[];for(let i=0;i<a.length;i+=2)o.push([a[i]/2,a[i+1]/2]);return o};const LINE={up:PTS('up'),train:PTS('train'),walk:PTS('walk')};
const CUM={};for(const k in LINE){let s=0;CUM[k]=LINE[k].map((p,i,a)=>i?s+=Math.hypot(p[0]-a[i-1][0],p[1]-a[i-1][1]):0)}
const at=(k,s)=>{const c=CUM[k],p=LINE[k];let i=1;while(i<c.length-1&&c[i]<s)i++;const t=(s-c[i-1])/((c[i]-c[i-1])||1),a=p[i-1],b=p[i];return [a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,Math.atan2(b[1]-a[1],b[0]-a[0])]};
const DAY={bg:'#9ccb8f',t1:'#5f9f63',t2:'#7ab573',t3:'#4b8a57',halo:'#c9e6b4',road:'#fffaf0',roadC:'#c9b48c',foot:'#fbe9bf',footC:'#c0995f',step:'#b47c49',dk:'#8a5a34',rail:'#4f5f5c',tie:'#7a5236',water:'#7fcfe6',waterC:'#4b9ebb',lot:'#dcd9cb',roof:['#e07b5a','#e9a45c','#d8655a','#c98d63'],wall:'#8f5a45',txt:'#143a37',th:'rgba(255,255,255,.9)',case:'#fff',up:'#33449b',train:'#c8352c',walk:'#d9741a',x:'#c3271f'};
const NIGHT={...DAY,bg:'#1c3a44',t1:'#17313c',t2:'#234650',t3:'#122a34',halo:'#2a525a',road:'#c5d2d6',roadC:'#13282f',foot:'#93a9a6',footC:'#13282f',step:'#8a7762',dk:'#6b5a48',rail:'#8fa3a5',tie:'#4e4038',water:'#3f7f9c',waterC:'#234f63',lot:'#4a6066',roof:['#a5604d','#a87b4c','#9a524a','#8f6a50'],wall:'#3a2a28',txt:'#f2f7f6',th:'rgba(16,36,43,.9)',case:'#0f242b',up:'#8fa8ff',train:'#ff7a6e',walk:'#ffb35c',x:'#ff8278'};
function tile(c){const n=300,e=document.createElement('canvas');e.width=e.height=n;const g=e.getContext('2d');g.fillStyle=c.bg;g.fillRect(0,0,n,n);let s=7;const r=()=>(s=(s*16807)%2147483647)/2147483647;
 const T=[];for(let i=0;i<520&&T.length<74;i++){const x=r()*n,y=r()*n;if(T.every(q=>{let dx=Math.abs(q[0]-x),dy=Math.abs(q[1]-y);dx=Math.min(dx,n-dx);dy=Math.min(dy,n-dy);return dx*dx+dy*dy*1.6>620}))T.push([x,y,r()])}
 T.sort((a,b)=>a[1]-b[1]);for(const [x,y,k] of T)for(const ox of [-n,0,n])for(const oy of [-n,0,n]){const X=x+ox,Y=y+oy;if(X<-30||X>n+30||Y<-40||Y>n+40)continue;const h=30+k*14,w=17+k*5;g.fillStyle='rgba(0,0,0,.10)';g.beginPath();g.ellipse(X+3,Y+2,w*.62,5,0,0,7);g.fill();g.fillStyle=c.tie;g.fillRect(X-1.8,Y-7,3.6,8);
  if(k<.74){for(let j=0;j<3;j++){const b=Y-5-j*h*.24,q=w*(1-j*.24)/1.7;g.fillStyle=j%2?c.t2:k<.36?c.t1:c.t3;g.beginPath();g.moveTo(X-q,b);g.lineTo(X,b-h*.46);g.lineTo(X+q,b);g.quadraticCurveTo(X,b+4,X-q,b);g.fill()}}else{g.fillStyle=c.t1;g.beginPath();g.arc(X,Y-15,w*.52,0,7);g.fill();g.fillStyle=c.t2;g.beginPath();g.arc(X-2.5,Y-18,w*.32,0,7);g.fill()}}
 return e}
const cache={};const pat=c=>cache[c.bg]??=[1,.5,.25].map(f=>{const t=tile(c);if(f===1)return [t,f];const e=document.createElement('canvas');e.width=e.height=300*f;const g=e.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(t,0,0,300*f,300*f);return [e,f]});
export const LABEL=[['祝山林道（車道，走這條）',23.5082,120.8107,.42,'up'],['祝山觀日步道 封閉',23.5144,120.8186,.42,'x'],['巨木群棧道（一）封閉',23.5181,120.8071,.62,'x'],['塔山步道',23.5204,120.8166,.4],['往對高岳',23.5196,120.8262,.4],['祝山線小火車',23.5150,120.8218,.42,'train'],['阿里山公路',23.5064,120.7990,.42]];
export function draw(g,o){const {w,h,z,x,y,dpr=1,night,phase,pt}=o,c=night?NIGHT:DAY,W=(world,min)=>Math.max(world,min/z);
 g.setTransform(dpr,0,0,dpr,0,0);g.globalAlpha=1;const [im,f]=pat(c).find(([,f])=>f<=Math.max(.25,z*dpr*1.01))||pat(c)[2];const p=g.createPattern(im,'repeat');p.setTransform(new DOMMatrix([z/f,0,0,z/f,x,y]));g.fillStyle=p;g.fillRect(0,0,w,h);
 const M=()=>g.setTransform(z*dpr,0,0,z*dpr,x*dpr,y*dpr);M();g.lineJoin=g.lineCap='round';
 const S=(p,col,lw,dash)=>{g.strokeStyle=col;g.lineWidth=lw;g.setLineDash(dash||[]);g.stroke(p)};
 for(const [k,q] of [['h',46],['r',34],['f',22],['d',20],['s',20],['t',28],['b',30],['w',34],['p',26]])S(L[k],c.halo,q);
 g.fillStyle=c.halo;g.fill(L.w);g.fill(L.p);g.fillStyle=c.lot;g.fill(L.p);g.fillStyle=c.water;g.fill(L.w);S(L.w,c.waterC,W(2,1));
 S(L.h,c.roadC,W(17,4));S(L.r,c.roadC,W(11.5,2.6));S(L.f,c.footC,W(6,1.6));S(L.h,c.road,W(13,2.6));S(L.r,c.road,W(8.5,1.6));if(z>.2)S(L.f,c.foot,W(3.8,1));
 S(L.d,c.dk,W(6.5,1.6));if(z>.35)S(L.d,c.step,W(4,1),[1.8,1.2]);S(L.s,c.dk,W(6.5,1.5));if(z>.35){g.lineCap='butt';S(L.s,c.foot,W(4,1),[1.6,1.5]);g.lineCap='round'}
 if(z>.3){g.lineCap='butt';S(L.t,c.tie,8,[2.4,4.2]);S(L.t,c.rail,5.4);S(L.t,c.halo,3)}else{S(L.t,c.rail,3.4/z);g.lineCap='butt';S(L.t,c.halo,1.6/z,[4/z,4/z])}g.lineCap='round';
 g.save();g.translate(1.5,5);g.fillStyle=c.wall;g.fill(L.b);g.restore();D.L.b.forEach((b,i)=>{g.fillStyle=c.roof[i%4];g.beginPath();g.moveTo(b[0]/2,b[1]/2);for(let j=2;j<b.length;j+=2)g.lineTo(b[j]/2,b[j+1]/2);g.fill()});
 S(L.x,c.case,W(9,5));S(L.x,c.x,W(5,2.6),[W(5,4),W(9,7)]);
 for(const k of ['train','walk','up']){const on=!phase||phase===k;g.globalAlpha=on?1:.22;const b=o.mini?2.8:on&&phase?6:4.6;S(RT[k],c.case,(b+3.6)/z);S(RT[k],c[k],b/z,k==='train'?[9/z,7/z]:null);
  if(!o.mini&&on){const st=(phase?62:96)/z,T=CUM[k].at(-1);for(let s=st*.6;s<T;s+=st){const [a,b2,r]=at(k,s);const X=a*z+x,Y=b2*z+y;if(X<-9||Y<-9||X>w+9||Y>h+9)continue;g.setTransform(dpr*Math.cos(r),dpr*Math.sin(r),-dpr*Math.sin(r),dpr*Math.cos(r),X*dpr,Y*dpr);g.setLineDash([]);g.fillStyle=c[k];g.strokeStyle=c.case;g.lineWidth=1.6;g.beginPath();g.moveTo(-5,-6.5);g.lineTo(7.5,0);g.lineTo(-5,6.5);g.closePath();g.fill();g.stroke();M()}}}
 g.globalAlpha=1;g.setLineDash([]);
 if(pt){const [a,b]=pt.xy;g.fillStyle=night?'rgba(120,170,255,.2)':'rgba(38,110,235,.16)';g.strokeStyle='rgba(38,110,235,.5)';g.lineWidth=1.4/z;g.beginPath();g.arc(a,b,Math.min(pt.acc/1.109,600),0,7);g.fill();g.stroke()}
 g.setTransform(dpr,0,0,dpr,0,0);
 for(const [a,b] of o.stems||[]){g.strokeStyle=c.txt;g.lineWidth=2;g.beginPath();g.moveTo(...a);g.lineTo(...b);g.stroke();g.fillStyle=c.txt;g.beginPath();g.arc(a[0],a[1],3.2,0,7);g.fill()}
 if(!o.mini){g.font='13px Huninn,"PingFang TC",sans-serif';g.textAlign='center';g.lineJoin='round';for(const [t,la,lo,mz,k] of LABEL){if(z<mz)continue;const [a,b]=XY(la,lo),X=a*z+x,Y=b*z+y;if(X<-90||X>w+90||Y<0||Y>h)continue;g.lineWidth=4.5;g.strokeStyle=c.th;g.strokeText(t,X,Y);g.fillStyle=k?c[k]:c.txt;g.fillText(t,X,Y)}}
}
const PARK=[[23.5057,120.8010],[23.5215,120.8262]].map(p=>XY(...p));const box=ps=>{const a=ps.map(p=>p[0]),b=ps.map(p=>p[1]);return [Math.min(...a),Math.min(...b),Math.max(...a),Math.max(...b)]};
const fitTo=(b,w,h,p)=>{const z=Math.min((w-p[1]-p[3])/(b[2]-b[0]),(h-p[0]-p[2])/(b[3]-b[1]));return {z,x:p[3]+(w-p[1]-p[3]-(b[2]-b[0])*z)/2-b[0]*z,y:p[0]+(h-p[0]-p[2]-(b[3]-b[1])*z)/2-b[1]*z}};
const push=(ps,min,W,H)=>{for(let k=0;k<24;k++)for(let i=0;i<ps.length;i++)for(let j=i+1;j<ps.length;j++){const a=ps[i],b=ps[j];let dx=b.x-a.x||.1,dy=b.y-a.y||.1,d=Math.hypot(dx,dy);if(d<min){const m=(min-d)/2/d;a.x-=dx*m;a.y-=dy*m;b.x+=dx*m;b.y+=dy*m}}};
export function mini(cv,spots,night){const r=cv.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2.5),w=r.width,h=r.height;if(!w)return;cv.width=w*d;cv.height=h*d;const v=fitTo(box(PARK),w,h,[12,14,10,14]),g=cv.getContext('2d');draw(g,{w,h,...v,dpr:d,mini:1,night});
 const ps=spots.filter(s=>s.n).map(s=>{const [a,b]=XY(...s.ll);return {n:s.n,x:a*v.z+v.x,y:b*v.z+v.y}});push(ps,21);g.textAlign='center';g.font='12px Huninn,sans-serif';for(const p of ps){g.fillStyle='#143a37';g.strokeStyle='#fff';g.lineWidth=2;g.beginPath();g.arc(p.x,p.y,10,0,7);g.fill();g.stroke();g.fillStyle='#fff';g.fillText(p.n,p.x,p.y+4.3)}}

export const PHASE=k=>box(LINE[k]);
/* 離封閉步道多近（公尺） */
const closed=D.L.x.map(l=>{const o=[];for(let i=0;i<l.length;i+=2)o.push([l[i]/2,l[i+1]/2]);return o});
const toLine=(p,l)=>{let m=1e9;for(let i=1;i<l.length;i++){const [a,b]=l[i-1],dx=l[i][0]-a,dy=l[i][1]-b,t=Math.max(0,Math.min(1,((p[0]-a)*dx+(p[1]-b)*dy)/(dx*dx+dy*dy||1)));m=Math.min(m,Math.hypot(p[0]-a-t*dx,p[1]-b-t*dy))}return m*1.109};
export const nearClosed=ll=>Math.min(...closed.map(l=>toLine(XY(...ll),l)));
export const inPark=([a,b])=>a>23.500&&a<23.530&&b>120.795&&b<120.832;
export function createPark(root,{spots,night,onPick,onMove}){
 const cv=root.querySelector('canvas'),lay=root.querySelector('.pl'),g=cv.getContext('2d'),dpr=Math.min(devicePixelRatio||1,2.5);let w=0,h=0,v={z:.2,x:0,y:0},pad=[128,20,176,20],phase=null,sel=null,raf=0,pt=null,anim=0,alive=true,minZ=.1;const maxZ=2.6;
 const S=spots.map(s=>{const e=document.createElement('button');e.className='sp1'+(s.n?' main':' ex')+(s.x?' no':'');e.setAttribute('aria-label',s.name);e.innerHTML=s.n||s.ph?`<span class="ph">${s.ph?`<img src="ph/${s.ph[0]}.webp" alt="" loading="lazy">`:icon(s.ic,s.n?24:17)}</span>${s.n?`<b>${s.n}</b>`:''}<em>${s.name}</em>`:`<span class="ph">${icon(s.ic,16)}</span><em>${s.name}</em>`;e.onclick=()=>onPick(s.id);lay.append(e);const [X,Y]=XY(...s.ll);return {...s,e,X,Y,main:!!s.n}});
 const WC=D.wc.map(([X,Y])=>{const e=document.createElement('i');e.className='wc';e.textContent='WC';lay.append(e);return {X,Y,e}});
 const me=document.createElement('div');me.className='me';me.innerHTML='<u></u><s></s>';me.hidden=true;lay.append(me);
 const tr=document.createElement('div');tr.className='tn';tr.innerHTML=icon('tram-front',19);lay.prepend(tr);
 const put=(e,x,y)=>e.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;
 function frame(){raf=0;if(!alive||!w)return;const big=v.z>=.42,stems=[],M=S.filter(s=>s.main&&(!phase||s.ph1.includes(phase))||s.id===sel);
  const ps=M.map(s=>({s,x:s.X*v.z+v.x,y:s.Y*v.z+v.y,x0:s.X*v.z+v.x,y0:s.Y*v.z+v.y}));push(ps,big?76:27);
  lay.classList.toggle('big',big);for(const s of S)if(!ps.some(p=>p.s===s)&&s.main)s.e.hidden=true;
  for(const p of ps){p.s.e.hidden=p.x<-60||p.x>w+60||p.y<-60||p.y>h+60;put(p.s.e,p.x,p.y);if(Math.hypot(p.x-p.x0,p.y-p.y0)>9)stems.push([[p.x0,p.y0],[p.x,p.y]])}
  const taken=ps.map(p=>[p.x,p.y,big?38:17]);for(const s of S)if(!s.main&&s.id!==sel){const X=s.X*v.z+v.x,Y=s.Y*v.z+v.y,ok=v.z>=(s.mz||.3)&&X>-40&&X<w+40&&Y>-40&&Y<h+40&&taken.every(t=>Math.hypot(t[0]-X,t[1]-Y)>t[2]+13);s.e.hidden=!ok;if(ok){put(s.e,X,Y);taken.push([X,Y,14])}s.e.classList.toggle('lb',v.z>=.7)}
  for(const c of WC){const X=c.X*v.z+v.x,Y=c.Y*v.z+v.y,ok=v.z>.5&&X>-20&&X<w+20&&Y>-20&&Y<h+20&&taken.every(t=>Math.hypot(t[0]-X,t[1]-Y)>t[2]+8);c.e.hidden=!ok;if(ok)put(c.e,X,Y)}
  draw(g,{w,h,...v,dpr,night,phase,pt,stems});if(pt){me.hidden=false;put(me,pt.xy[0]*v.z+v.x,pt.xy[1]*v.z+v.y)}moveTrain()}
 const kick=()=>raf||(raf=requestAnimationFrame(frame));
 const clamp=()=>{v.z=Math.max(minZ,Math.min(maxZ,v.z));const c=[(w/2-v.x)/v.z,(h/2-v.y)/v.z],a=Math.max(750,Math.min(3400,c[0])),b=Math.max(-300,Math.min(2050,c[1]));v.x=w/2-a*v.z;v.y=h/2-b*v.z};
 function to(t,ms=520){cancelAnimationFrame(anim);if(matchMedia('(prefers-reduced-motion: reduce)').matches)ms=0;const a={...v},cx=w/2,cy=h/2,wa=[(cx-a.x)/a.z,(cy-a.y)/a.z],wb=[(cx-t.x)/t.z,(cy-t.y)/t.z],t0=performance.now();const st=n=>{if(!alive)return;const k=ms?Math.min(1,(n-t0)/ms):1,e=1-(1-k)**3,z=a.z*(t.z/a.z)**e;v={z,x:cx-(wa[0]+(wb[0]-wa[0])*e)*z,y:cy-(wa[1]+(wb[1]-wa[1])*e)*z};kick();if(k<1)anim=requestAnimationFrame(st)};st(t0)}
 const fit=(b,ms)=>to(fitTo(b,w,h,pad),ms);const center=(X,Y,z)=>to({z,x:w/2+(pad[3]-pad[1])/2-X*z,y:pad[0]+(h-pad[0]-pad[2])/2-Y*z});
 let ts=0,tdir=1,last=0;function moveTrain(){const [a,b]=at('train',ts*CUM.train.at(-1));put(tr,a*v.z+v.x,b*v.z+v.y);tr.hidden=phase&&phase!=='train'}
 const run=n=>{if(!alive)return;if(last&&!document.hidden){ts+=(n-last)/42000;if(ts>1)ts=0;moveTrain()}last=n;requestAnimationFrame(run)};if(!matchMedia('(prefers-reduced-motion: reduce)').matches)requestAnimationFrame(run);
 /* 手勢 */
 const P=new Map();let vel=[0,0],lt=0,moved=0;const stg=root.querySelector('.ps');
 stg.addEventListener('pointerdown',e=>{cancelAnimationFrame(anim);P.set(e.pointerId,[e.clientX,e.clientY]);vel=[0,0];moved=0;lt=e.timeStamp});
 addEventListener('pointermove',mv);addEventListener('pointerup',up);addEventListener('pointercancel',up);
 function mv(e){if(!P.has(e.pointerId))return;const q=[...P.values()].map(p=>[...p]),o=P.get(e.pointerId),r=cv.getBoundingClientRect();P.set(e.pointerId,[e.clientX,e.clientY]);const n=[...P.values()];moved+=Math.hypot(e.clientX-o[0],e.clientY-o[1]);if(moved<5)return;stg.classList.add('drag');
  if(n.length===1){const dx=e.clientX-o[0],dy=e.clientY-o[1],dt=Math.max(1,e.timeStamp-lt);v.x+=dx;v.y+=dy;vel=[vel[0]*.6+dx/dt*.4,vel[1]*.6+dy/dt*.4];lt=e.timeStamp}
  else{const m=a=>[(a[0][0]+a[1][0])/2-r.left,(a[0][1]+a[1][1])/2-r.top],l=a=>Math.hypot(a[0][0]-a[1][0],a[0][1]-a[1][1])||1,A=m(q),B=m(n),z=Math.max(minZ,Math.min(maxZ,v.z*l(n)/l(q))),k=z/v.z;v={z,x:B[0]-(A[0]-v.x)*k,y:B[1]-(A[1]-v.y)*k}}
  clamp();onMove?.();kick()}
 function up(e){if(!P.delete(e.pointerId))return;setTimeout(()=>stg.classList.remove('drag'),0);if(!P.size&&moved>5&&e.timeStamp-lt<60){let [a,b]=vel,t=performance.now();const gl=n=>{if(!alive||P.size)return;const d=n-t;t=n;v.x+=a*d;v.y+=b*d;const f=.994**d;a*=f;b*=f;clamp();kick();if(Math.hypot(a,b)>.02)anim=requestAnimationFrame(gl)};anim=requestAnimationFrame(gl)}moved=P.size?0:moved}
 stg.addEventListener('click',e=>{if(moved>5){e.stopPropagation();e.preventDefault()}},true);
 const zoomAt=(k,X=w/2,Y=pad[0]+(h-pad[0]-pad[2])/2,ms=260)=>{const z=Math.max(minZ,Math.min(maxZ,v.z*k)),q=z/v.z;to({z,x:X-(X-v.x)*q,y:Y-(Y-v.y)*q},ms)};
 stg.addEventListener('wheel',e=>{e.preventDefault();const r=cv.getBoundingClientRect();zoomAt(Math.exp(-e.deltaY*.0016),e.clientX-r.left,e.clientY-r.top,0)},{passive:false});
 stg.addEventListener('dblclick',e=>{const r=cv.getBoundingClientRect();zoomAt(1.8,e.clientX-r.left,e.clientY-r.top)});
 let first=true;const ro=new ResizeObserver(()=>{const r=root.getBoundingClientRect();if(!r.width)return;w=r.width;h=r.height;pad[1]=h<740?70:20;cv.width=w*dpr;cv.height=h*dpr;minZ=Math.min(w/3300,h/2300)*.9;if(first){first=false;api.home(0)}else clamp();kick()});ro.observe(root);
 const api={home:ms=>fit(phase?PHASE(phase):box(PARK),ms),phase(k,ms){phase=k;api.home(ms)},focus(id,z){sel=id;S.forEach(s=>s.e.classList.toggle('on',s.id===id));const s=S.find(q=>q.id===id);if(s)center(s.X,s.Y,z||Math.max(v.z,.78))},
  unsel(){sel=null;S.forEach(s=>s.e.classList.remove('on'));kick()},zoom:zoomAt,gps(p,follow){if(!p){pt=null;me.hidden=true;return kick()}pt={xy:XY(...p.ll),acc:p.acc};if(follow)center(...pt.xy,Math.max(v.z,.9));kick()},head(a){me.classList.toggle('hd1',a!=null);me.style.setProperty('--a',(a||0)+'deg')},
  stop(){alive=false;ro.disconnect();cancelAnimationFrame(raf);cancelAnimationFrame(anim);removeEventListener('pointermove',mv);removeEventListener('pointerup',up);removeEventListener('pointercancel',up)},view:()=>v};
 return api}
