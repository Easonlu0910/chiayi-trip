import {Scene,PerspectiveCamera,WebGLRenderer,Group,Mesh,SphereGeometry,CapsuleGeometry,LatheGeometry,CylinderGeometry,ConeGeometry,TorusGeometry,CircleGeometry,BoxGeometry,MeshStandardMaterial,MeshBasicMaterial,HemisphereLight,DirectionalLight,CanvasTexture,SRGBColorSpace,PCFShadowMap,PMREMGenerator,Color,Raycaster,Vector2,Vector3,DoubleSide,ACESFilmicToneMapping} from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
const M=(c,r=.78,o={})=>new MeshStandardMaterial({color:c,roughness:r,metalness:0,envMapIntensity:.42,...o});
const mesh=(g,m,x=0,y=0,z=0,s)=>{const o=new Mesh(g,m);o.position.set(x,y,z);if(s)o.scale.set(...(Array.isArray(s)?s:[s,s,s]));o.castShadow=o.receiveShadow=true;return o};
const sph=(r,m,x,y,z,s)=>mesh(new SphereGeometry(r,36,28),m,x,y,z,s);
const cap=(r,l,m,x,y,z)=>mesh(new CapsuleGeometry(r,l,8,20),m,x,y,z);

function hero(c){
 const g=new Group(),skin=M(c.skin,.62),hair=M(c.hair,.62),coat=M(c.coat,.7),coat2=M(c.coat2,.7),pants=M(c.pants,.85),boot=M(c.boot,.6),scarf=M(c.scarf,.95),dark=M('#2a1d1b',.25),white=new MeshBasicMaterial({color:'#fff'});
 // 腿和鞋
 for(const s of [-1,1]){g.add(cap(.15,.2,pants,.18*s,.3,0));const b=mesh(new RoundedBoxGeometry(.3,.2,.42,5,.09),boot,.19*s,.1,.05);g.add(b)}
 // 羽絨外套
 const torso=new Group();torso.position.y=.5;g.add(torso);
 const puffs=[[.43,.1,.5],[.45,.27,.52],[.41,.44,.52],[.34,.58,.5]].map(([r,y,k],i)=>{const p=sph(r,i%2?coat2:coat,0,y,0,[1,k,.86]);torso.add(p);return p});
 const zip=mesh(new CapsuleGeometry(.018,.42,4,8),M(c.zip,.4),0,.33,.385);zip.rotation.x=-.12;torso.add(zip);
 for(const s of [-1,1]){const pk=mesh(new RoundedBoxGeometry(.17,.06,.05,3,.024),M(c.zip,.6),.22*s,.2,.375);pk.rotation.y=.45*s;torso.add(pk)}
 // 背包
 const bag=new Group();bag.add(mesh(new RoundedBoxGeometry(.56,.6,.28,6,.12),M(c.bag,.8),0,.38,-.46));bag.add(mesh(new RoundedBoxGeometry(.36,.24,.12,5,.05),M(c.bag2,.8),0,.27,-.62));const roll=mesh(new CapsuleGeometry(.095,.46,6,16),M(c.zip,.9),0,.75,-.46);roll.rotation.z=Math.PI/2;bag.add(roll);torso.add(bag);
 for(const s of [-1,1]){const st=mesh(new TorusGeometry(.25,.035,8,24,Math.PI*1.05),M(c.bag2,.8),.23*s,.4,.02);st.rotation.y=Math.PI/2;st.rotation.x=0;st.scale.set(1.3,1.02,1);st.rotation.z=-.05;torso.add(st)}
 // 手
 const arms=[-1,1].map(s=>{const a=new Group();a.position.set(.37*s,.54,.02);[[.155,0],[.15,-.13],[.135,-.25]].forEach(([r,y],i)=>a.add(sph(r,i%2?coat2:coat,.03*s,y,0,[1,.82,1])));a.add(sph(.115,M(c.glove,.9),.04*s,-.38,.02));const th=sph(.05,M(c.glove,.9),-.05*s,-.35,.08);a.add(th);a.rotation.z=.28*s;torso.add(a);return a});
 // 圍巾
 const sc=mesh(new TorusGeometry(.235,.105,14,36),scarf,0,.69,.01);sc.rotation.x=Math.PI/2+.08;sc.scale.set(1.08,1,1.05);torso.add(sc);
 const tail=mesh(new RoundedBoxGeometry(.15,.34,.07,4,.03),scarf,.15,.5,.36);tail.rotation.set(-.12,.2,.1);torso.add(tail);
 for(let i=0;i<3;i++)tail.add(mesh(new BoxGeometry(.028,.06,.03),M(c.scarf2,.9),-.045+i*.045,-.19,0));
 tail.add(mesh(new BoxGeometry(.152,.035,.072),M(c.scarf2,.9),0,-.1,0));
 // 頭
 const head=new Group();head.position.y=1.72;g.add(head);
 head.add(sph(.58,skin,0,0,0,[1.06,.95,.98]));
 const eyes=[];
 for(const s of [-1,1]){
  if(!c.long)head.add(sph(.11,skin,.6*s,-.06,0,[.7,1,.8]));
  const e=new Group();e.position.set(.215*s,-.045,.535);e.rotation.y=.33*s;e.add(sph(.078,dark,0,0,0,[.86,1.22,.38]));const h1=sph(.024,white,-.018,.04,.03),h2=sph(.012,white,.022,-.032,.03);h1.castShadow=h2.castShadow=false;e.add(h1,h2);
  if(c.lash)for(const k of [0,1]){const l=mesh(new CapsuleGeometry(.009,.05,4,8),dark,(.058+k*.004)*s,.055-k*.035,.016);l.rotation.z=(-.9-k*.35)*s;e.add(l)}
  head.add(e);eyes.push(e);
  const br=mesh(new CapsuleGeometry(.014,.085,4,8),hair,.22*s,.125,.548);br.rotation.set(0,.35*s,Math.PI/2+(c.long?.16:.1)*-s);head.add(br);
  const bl=mesh(new CircleGeometry(.085,24),new MeshBasicMaterial({color:c.blush,transparent:true,opacity:.5}),.36*s,-.185,.468);bl.rotation.set(.16,.62*s,0);bl.scale.y=.68;bl.castShadow=false;head.add(bl)}
 head.add(sph(.03,M('#f5b99a',.6),0,-.115,.572,[1,.75,.6]));
 const mo=mesh(new TorusGeometry(.066,.0135,8,20,Math.PI*.86),M('#8f3a35',.5),0,-.185,.546);mo.rotation.set(.18,0,Math.PI+.22);head.add(mo);
 // 頭髮
 const capHair=mesh(new SphereGeometry(.625,40,28,0,Math.PI*2,0,Math.PI*.56),hair,0,.02,-.045,[1.06,1,1]);capHair.rotation.x=-.42;head.add(capHair);
 if(c.long){
  head.add(sph(.56,hair,0,-.3,-.24,[1.08,1.12,.62]));
  head.add(sph(.36,hair,0,-.78,-.27,[1.32,.7,.62]));
  const lp=[[.02,-.62],[.07,-.56],[.125,-.42],[.15,-.22],[.145,0],[.12,.2],[.06,.34],[.001,.38]].map(p=>new Vector2(...p));
  for(const s of [-1,1]){const l=mesh(new LatheGeometry(lp,24),hair,.54*s,-.16,.13);l.rotation.set(.04,0,.1*s);l.scale.set(.92,1,.78);head.add(l)}
  [[-.27,.31,.37,.36,[.95,.62,.5],.62],[.2,.33,.38,.38,[1.05,.56,.5],-.5],[-.5,.13,.24,.25,[.5,1,.62],.35],[.5,.13,.24,.25,[.5,1,.62],-.35]].forEach(([x,y,z,r,sc,t])=>{const b=sph(r,hair,x,y,z,sc);b.rotation.set(-.5,x*.9,t);head.add(b)});
  const wool=M(c.hat,1);for(const s of [-1,1]){head.add(sph(.2,wool,.63*s,-.02,.02,[.62,1,1]));head.add(sph(.13,M(c.scarf2,1),.73*s,-.02,.02,[.5,1,1]))}
  const band=mesh(new TorusGeometry(.655,.032,10,40,Math.PI),M(c.scarf2,.6),0,-.01,.02);head.add(band);
 }else{
  const hat=M(c.hat,.95),rim=M(c.hat2,.95);
  const h=mesh(new SphereGeometry(.655,40,24,0,Math.PI*2,0,Math.PI*.46),hat,0,.1,-.03,[1.05,1.06,1.03]);h.rotation.x=-.16;head.add(h);
  const r=mesh(new TorusGeometry(.655,.085,14,48),rim,0,.2,-.045,[1.03,1,1]);r.rotation.x=Math.PI/2-.16;r.scale.set(1.03,1.02,1.15);head.add(r);
  head.add(sph(.15,rim,0,.83,-.14));
  [[-.34,.12,.43,.17,.55],[-.16,.13,.52,.17,.35],[.03,.13,.54,.16,.2],[.21,.13,.51,.16,-.1],[.37,.1,.42,.15,-.35]].forEach(([x,y,z,r,t])=>{const b=sph(r,hair,x,y,z,[.6,.72,.34]);b.rotation.set(-.12,x*1.2,t);head.add(b)});
  for(const s of [-1,1])head.add(sph(.13,hair,.555*s,.02,.12,[.4,1.15,.85]));
 }
 if(c.camera){const cm=new Group();cm.position.set(-.02,.28,.46);cm.add(mesh(new RoundedBoxGeometry(.26,.17,.1,4,.035),M('#3b3636',.5)));const ln=mesh(new CylinderGeometry(.06,.068,.09,24),M('#1f1c1c',.3),0,-.005,.08);ln.rotation.x=Math.PI/2;cm.add(ln);cm.add(mesh(new BoxGeometry(.262,.045,.102),M('#d8cfc2',.5),0,.065,0));torso.add(cm)}
 return {g,torso,puffs,arms,head,eyes};
}
const LOOK={
 qin:{skin:'#ffcba6',hair:'#2c211f',coat:'#33549b',coat2:'#3c60ad',pants:'#8a7356',boot:'#5a3a28',scarf:'#f2b134',scarf2:'#fff1cf',zip:'#ffd36b',bag:'#2f6b57',bag2:'#245445',glove:'#f2b134',hat:'#28407a',hat2:'#f4ead6',blush:'#ff9c86'},
 pan:{long:true,lash:true,camera:true,skin:'#ffd3b8',hair:'#4a2d25',coat:'#ea7f95',coat2:'#f093a6',pants:'#f3ece2',boot:'#8a5442',scarf:'#fff6ea',scarf2:'#e2607c',zip:'#fff1df',bag:'#f2c14e',bag2:'#d99f2c',glove:'#fff6ea',hat:'#fffaf2',hat2:'#fff',blush:'#ff8f9d'}};
function stumpTex(){const c=document.createElement('canvas');c.width=c.height=512;const x=c.getContext('2d');x.fillStyle='#e9bd84';x.fillRect(0,0,512,512);for(let i=0;i<22;i++){const r=248-i*11.2;x.beginPath();for(let a=0;a<=64;a++){const t=a/64*Math.PI*2,q=r+Math.sin(t*3+i*.35)*3+Math.sin(t*5+1)*2;x.lineTo(262+Math.cos(t)*q,250+Math.sin(t)*q)}x.closePath();x.strokeStyle=i%4?'rgba(168,104,54,.42)':'rgba(134,72,36,.7)';x.lineWidth=i%4?2:3.6;x.stroke()}const t=new CanvasTexture(c);t.colorSpace=SRGBColorSpace;t.anisotropy=4;return t}
export function createLobby(canvas,who,onTap){
 const R=new WebGLRenderer({canvas,antialias:true,alpha:true,powerPreference:'low-power'});R.outputColorSpace=SRGBColorSpace;R.toneMapping=ACESFilmicToneMapping;R.toneMappingExposure=.92;R.shadowMap.enabled=true;R.shadowMap.type=PCFShadowMap;
 const S=new Scene(),C=new PerspectiveCamera(27,1,.1,60);
 const pm=new PMREMGenerator(R);S.environment=pm.fromScene(new RoomEnvironment(),.05).texture;
 S.add(new HemisphereLight('#fff4df','#4f7f78',.75));
 const sun=new DirectionalLight('#ffdfae',2.35);sun.position.set(3.6,6,4.6);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-3.4,right:3.4,top:3.6,bottom:-3,near:1,far:16});sun.shadow.radius=5;sun.shadow.bias=-.0006;sun.shadow.normalBias=.03;S.add(sun);
 const rim=new DirectionalLight('#bfe4ff',.9);rim.position.set(-4,3,-4);S.add(rim);
 const world=new Group();S.add(world);
 // 浮島
 const moss=M('#6fae72',.95),moss2=M('#5a9a66',.95);
 const isl=mesh(new CylinderGeometry(4.3,4.3,.2,72),moss,0,-.47,0);world.add(isl);
 // 樹樁
 const top=M('#ffffff',.85);top.map=stumpTex();const bark=M('#8d5a39',1);
 const st=new Mesh(new CylinderGeometry(1.1,1.22,.38,56),[bark,top,bark]);st.position.y=-.19;st.castShadow=st.receiveShadow=true;world.add(st);
 for(let i=0;i<9;i++){const a=i/9*Math.PI*2+.2,rt=sph(.2,bark,Math.cos(a)*1.17,-.33,Math.sin(a)*1.17,[1,.6,1]);world.add(rt)}
 // 鐵軌與小火車
 const rr=1.92;for(const d of [-.085,.085]){const t=mesh(new TorusGeometry(rr+d,.018,6,90),M('#6d5b52',.45,{metalness:.3}),0,-.33,0);t.rotation.x=Math.PI/2;world.add(t)}
 for(let i=0;i<44;i++){const a=i/44*Math.PI*2,s=mesh(new BoxGeometry(.3,.03,.07),M('#7b4d30',1),Math.cos(a)*rr,-.355,Math.sin(a)*rr);s.rotation.y=-a;world.add(s)}
 const red=M('#c8352c',.45),cream=M('#fff0d0',.6),black=M('#2c2a2b',.5),glass=M('#ffe28a',.3,{emissive:'#ffc94d',emissiveIntensity:.45});
 const cars=[0,1,2].map(i=>{const c=new Group();c.add(mesh(new RoundedBoxGeometry(.27,.25,.5,4,.05),red,0,.17,0));c.add(mesh(new BoxGeometry(.278,.035,.49),cream,0,.13,0));c.add(mesh(new RoundedBoxGeometry(.3,.05,.53,3,.02),i?cream:black,0,.31,0));for(const z of i?[-.15,0,.15]:[-.14])for(const s of [-1,1])c.add(mesh(new BoxGeometry(.012,.09,.1),glass,.136*s,.22,z));if(!i){const ch=mesh(new CylinderGeometry(.045,.035,.14,14),black,0,.39,.15);c.add(ch);const l=mesh(new CylinderGeometry(.045,.045,.03,16),glass,0,.18,.26);l.rotation.x=Math.PI/2;c.add(l)}for(const z of [-.15,.15])for(const s of [-1,1]){const w=mesh(new CylinderGeometry(.055,.055,.03,14),black,.1*s,.03,z);w.rotation.z=Math.PI/2;c.add(w)}world.add(c);return c});
 const puffsS=[0,1,2,3].map(()=>{const p=sph(.09,new MeshStandardMaterial({color:'#fff',transparent:true,opacity:.8,roughness:1}));p.castShadow=false;world.add(p);return p});
 // 樹
 const tree=(x,z,s,m=moss2)=>{const t=new Group();t.add(mesh(new CylinderGeometry(.07,.1,.4,10),bark,0,.2,0));[[.46,.62,.62],[.37,.56,.98],[.26,.5,1.32]].forEach(([r,h,y],i)=>t.add(mesh(new ConeGeometry(r,h,9),M(['#2f7a5c','#3a8b66','#4b9d72'][i],.95),0,y,0)));t.position.set(x,-.38,z);t.scale.setScalar(s);t.rotation.y=x*3;world.add(t);return t};
 const trees=[tree(-1.36,-1.0,1.25),tree(1.42,-.92,1.05),tree(-.6,-1.42,.95),tree(.72,-1.4,1.35),tree(-2.24,.18,.52),tree(2.24,.28,.58)];
 // 雲
 const cm=new MeshStandardMaterial({color:'#ffffff',roughness:1,transparent:true,opacity:.92,emissive:'#fff',emissiveIntensity:.12});
 const clouds=[[-1.75,2.35,-2.6,.55],[1.85,1.95,-2.9,.62],[.2,3.0,-3.4,.42]].map(([x,y,z,s])=>{const c=new Group();[[0,0,.42],[.42,-.05,.3],[-.44,-.06,.32],[.14,.17,.3]].forEach(([a,b,r])=>{const p=sph(r,cm,a,b,0,[1,.72,.8]);p.castShadow=false;p.receiveShadow=false;c.add(p)});c.position.set(x,y,z);c.scale.setScalar(s);c.userData={x,y};S.add(c);return c});
 const H={qin:hero(LOOK.qin),pan:hero(LOOK.pan)};
 for(const k in H){H[k].g.visible=k===who;world.add(H[k].g)}
 let cur=who,swapT=-9,next=null,jump=-9,wave=-9,spin=0,vel=0,drag=null,blink=2,look=new Vector2(),lookT=new Vector2(),lookN=1,t0=performance.now(),run=true,raf=0;
 const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const ease=x=>1-Math.pow(1-x,3),back=x=>{const c=1.9;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
 function size(){const b=canvas.parentElement.getBoundingClientRect();if(!b.width||!b.height)return;R.setPixelRatio(Math.min(devicePixelRatio||1,2));R.setSize(b.width,b.height,false);C.aspect=b.width/b.height;const f=2*Math.tan(27/2*Math.PI/180),d=Math.max(3.85/f,3.75/(f*C.aspect));C.position.set(0,1.9,d);C.lookAt(0,.95,0);C.updateProjectionMatrix()}
 function frame(now){if(!run)return;raf=requestAnimationFrame(frame);draw((now-t0)/1000)}
 function draw(t){
  const h=H[cur],br=Math.sin(t*1.9),amp=calm?.35:1;
  if(t-swapT<.24&&next){const k=(t-swapT)/.24;h.g.scale.setScalar(Math.max(.001,1-ease(k)));h.g.rotation.y=k*3}
  else if(next){h.g.visible=false;h.g.scale.setScalar(1);cur=next;next=null;H[cur].g.visible=true;swapT=t-.24;wave=t+.35}
  const a=H[cur];const sk=(t-swapT-.24)/.5;const pop=sk<1&&sk>=0&&!next?Math.max(.001,back(sk)):null;
  let y=0,sx=1,sy=1;const j=(t-jump)/.72;
  if(j>=0&&j<1){if(j<.18){const k=j/.18;sy=1-.14*k;sx=1+.08*k}else if(j<.8){const k=(j-.18)/.62;y=Math.sin(k*Math.PI)*.55;sy=1.05;sx=.97}else{const k=(j-.8)/.2;sy=.9+.1*k;sx=1.06-.06*k}}
  if(!next){const p=pop??1;a.g.scale.set(p*sx,p*sy,p*sx);a.g.position.y=y;a.g.rotation.y=(pop!==null?(1-Math.min(1,sk))*-2.4:0)+Math.sin(t*.55)*.07*amp}
  // 呼吸
  a.puffs.forEach((p,i)=>{const k=1+(.012+.016*i)*br*amp;p.scale.x=k;p.scale.z=.86*(1+(.02+.02*i)*br*amp)});
  a.torso.scale.y=1+.017*br*amp;a.head.position.y=1.72+.028*br*amp;a.torso.rotation.z=Math.sin(t*.8)*.014*amp;
  const wv=(t-wave)/1.9;a.arms.forEach((m,i)=>{const s=i?1:-1;let z=(.28+.05*br*amp)*s,x=Math.sin(t*.95+i)*.05*amp;if(i===1&&wv>=0&&wv<1){const e=Math.min(1,wv/.16)*Math.min(1,(1-wv)/.16);z=z*(1-e)+(2.5+Math.sin(wv*30)*.28)*e}if(j>0&&j<1)z+=.5*Math.sin(j*Math.PI)*s;m.rotation.z=z;m.rotation.x=x});
  if(t>blink+.14)blink=t+1.8+Math.random()*3.4;const bl=t>blink?Math.abs((t-blink)/.07-1):1;a.eyes.forEach(e=>e.scale.y=Math.max(.08,bl));
  if(t>lookN){lookT.set((Math.random()-.5)*.7,(Math.random()-.4)*.22);lookN=t+1.6+Math.random()*3}
  look.lerp(lookT,.045);a.head.rotation.set(look.y+.012*br,look.x-world.rotation.y*.0,Math.sin(t*.7)*.025*amp);
  // 火車
  const w=calm?.05:.34;cars.forEach((c,i)=>{const q=-t*w+i*.315;c.position.set(Math.cos(q)*rr,-.335,Math.sin(q)*rr);c.rotation.y=-q+Math.PI});
  puffsS.forEach((p,i)=>{const k=(t*.8+i/4)%1,q=-(t-k*1.1)*w-.07;p.position.set(Math.cos(q)*rr,.12+k*.65,Math.sin(q)*rr);p.scale.setScalar(.5+k*1.5);p.material.opacity=.75*(1-k)});
  trees.forEach((q,i)=>q.rotation.z=Math.sin(t*.9+i)*.014*amp);
  clouds.forEach((c,i)=>{c.position.x=c.userData.x+Math.sin(t*.22+i*2)*.22*amp;c.position.y=c.userData.y+Math.sin(t*.5+i)*.05});
  if(!drag){spin+=vel;vel*=.94;spin+=(0-spin)*.018}world.rotation.y=spin;world.position.y=Math.sin(t*.7)*.035*amp;
  R.render(S,C)}
 canvas.addEventListener('pointerdown',e=>{drag={x:e.clientX,x0:e.clientX,y0:e.clientY,t:e.timeStamp};canvas.setPointerCapture(e.pointerId)});
 canvas.addEventListener('pointermove',e=>{if(!drag)return;const d=(e.clientX-drag.x)*.011;spin+=d;vel=d;drag.x=e.clientX});
 const up=e=>{if(!drag)return;const tap=Math.hypot(e.clientX-drag.x0,e.clientY-drag.y0)<8&&e.timeStamp-drag.t<400;drag=null;if(tap){hi();onTap&&onTap()}};
 canvas.addEventListener('pointerup',up);canvas.addEventListener('pointercancel',()=>drag=null);
 const T=()=>(performance.now()-t0)/1000;
 function hi(){const t=T();if(t-jump>.8){jump=t;wave=t+.1;lookT.set(0,-.05);lookN=t+2}}
 const ro=new ResizeObserver(size);ro.observe(canvas.parentElement);size();
 return {set(k){if(k===cur&&!next)return;if(k===cur){next=null;return}next=k;swapT=T()},hi,start(){if(!run||!raf){run=true;raf=requestAnimationFrame(frame)}},stop(){run=false;cancelAnimationFrame(raf);raf=0},snap(t,k){if(k){for(const q in H)H[q].g.visible=q===k;cur=k;next=null}run=false;draw(t)}};
}
