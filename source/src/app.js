import {DAYS,SHOPS,TICKETS,SPECIAL,PACK,STAGES,HOTEL_LL,BIKE_MSG} from './data.js';import {SPOTS,CREDIT} from './spots.js';
import {icon} from './icons.js';import {st,save,files,importFile} from './store.js';import {pins,mapSVG} from './map.js';import {createLobby} from './scene.js';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const E=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const WHO={qin:'沁沁',pan:'盼盼'},view=$('#view'),qs=new URLSearchParams(location.search);
const now=()=>{const f=qs.get('now');return f?new Date(f+'+08:00'):new Date()};
const tw=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Taipei',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(now()).map(x=>[x.type,x.value]));return {iso:`${p.year}-${p.month}-${p.day}`,m:+p.hour*60+ +p.minute}};
const M=t=>{const [h,m]=t.split(':');return +h*60+ +m};
/* 天色：依時間取背景色 */
const SKY=[[0,'121a3d'],[200,'18224c'],[285,'2a3370'],[345,'5b5190'],[395,'c57f90'],[425,'f5b16c'],[485,'ffdfa6'],[570,'cfeaf2'],[720,'b6e1f1'],[900,'c6e7f0'],[960,'f8e2b2'],[1020,'f7b57c'],[1060,'cf7c84'],[1105,'65538f'],[1160,'353f79'],[1240,'1f2957'],[1440,'121a3d']];
const hx=c=>[0,2,4].map(i=>parseInt(c.slice(i,i+2),16));
const skyAt=m=>{let i=1;while(i<SKY.length-1&&SKY[i][0]<m)i++;const [a,c]=SKY[i-1],[b,d]=SKY[i],k=Math.max(0,Math.min(1,(m-a)/(b-a))),p=hx(c),q=hx(d);return `rgb(${p.map((v,j)=>Math.round(v+(q[j]-v)*k)).join(',')})`};
const dark=m=>m<372||m>1068;
const tel=t=>t.replace(/(0\d{1,3}-\d{3,4}-?\d{3,4})/g,x=>`<a class="tl" href="tel:${x.replace(/-/g,'')}">${x}</a>`);const T=x=>tel(E(x));
const lineURL=id=>'https://line.me/R/ti/p/'+encodeURIComponent(id);
const lineBt=(id,msg)=>`<a class="bt ln" href="${lineURL(id)}" target="_blank" rel="noopener">${icon('message-circle',17)}LINE 預約</a>${msg?`<button class="bt" data-a="copy">${icon('copy',17)}複製預約訊息</button>`:''}`;
/* 訂位標籤 */
const book=s=>{if(s.spot||s.line)return '';const b=s.b,[c,t]=/一定要先訂|建議先訂|務必先訂/.test(b)&&!/口味建議/.test(b)?['bk-r','要先訂位']:/可先電話|後可電話|可訂位/.test(b)?['bk-o','可電話先訂']:/不接受/.test(b)?['bk-g','不能訂位']:/未查到/.test(b)?['bk-y','先打電話問']:/排隊|候位|抽號|現場排/.test(b)?['bk-y','現場排隊']:/免訂位/.test(b)?['bk-g','免訂位']:['',''];return t?`<span class="bk1 ${c}">${t}</span>`:''};
const mapURL=q=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(q);
/* 營業時間 */
const spans=h=>/^(全天|24 小時)$/.test(h)?[[0,1440]]:h.split('、').map(x=>{const m=x.match(/(\d\d:\d\d)–(隔天 )?(\d\d:\d\d)/);return m&&[M(m[1]),M(m[3])+(m[2]?1440:0)]}).filter(Boolean);
function status(s,d,at){const h=s.h[d],D=DAYS[d];if(h==='?')return {c:'unk',t:'營業時間沒查到'};if(h==='日出後')return {c:'ok',t:h};if(h==='-')return {c:'no',t:`${D.date} 沒開`};
 const o={c:'ok',t:h==='全天'?'全天開放':`${D.date} 有開 ${h}`},sp=spans(h),n=tw();
 if(n.iso===D.iso&&sp.length){const on=sp.find(([a,b])=>n.m>=a&&n.m<b),nx=sp.find(([a])=>a>n.m);o.live=on?'營業中':nx?`${fmt(nx[0])} 開`:'今天已打烊';o.lc=on?'ok':'no'}
 if(at&&sp.length&&s.h[d]!=='全天'){const m=M(at);if(!sp.some(([a,b])=>m>=a&&m<b)){const nx=sp.find(([a])=>a>m);o.warn=nx?`${at} 還沒開，${fmt(nx[0])} 才開`:`${at} 已經打烊`}else{const e=sp.find(([a,b])=>m>=a&&m<b)[1];if(e-m<=30)o.warn=`${fmt(e)} 就打烊，別太晚到`}}
 return o}
const fmt=m=>`${String(Math.floor(m/60)%24).padStart(2,'0')}:${String(m%60).padStart(2,'0')}`;
/* 路由：記住上一頁的名字 */
const NAME=r=>{const [a,b]=r.split('/');return a==='day'?`${DAYS.find(d=>d.id===b)?.date} 日行程`:({'':'行程大廳',special:'特別餐廳',bag:'備忘清單',tickets:'票券',map:'園區地圖'}[a]||'行程大廳')};
const cur=()=>location.hash.replace(/^#\/?/,'')||'';
const mem={},open=new Set();let mkt=0,flat=false,lobby,stage='out',edit=false,urls=[],dir=0,fileList=[];
history.scrollRestoration='manual';if(!history.state)history.replaceState({i:0},'');
function go(r,o={}){if(r===cur()){if(o.stop)focusStop(o.stop);else scrollTo({top:0,behavior:'smooth'});return}
 mem[history.state?.i||0]=scrollY;const i=(history.state?.i||0)+1;history.pushState({i,prev:cur()},'','#/'+r);dir=o.tab?0:1;render(o)}
function back(){if(history.state?.prev!==undefined)history.back();else{const m=cur()==='map';history.replaceState({i:0},'',m?'#/day/0101':'#/');dir=-1;render(m?{y:0}:{})}}
addEventListener('popstate',()=>{dir=-1;render({y:mem[history.state?.i||0]||0})});
const toggle=()=>`<button class="tog" role="switch" aria-checked="${st.who==='pan'}" aria-label="切換沁沁或盼盼" data-a="who"><i></i><span>沁沁</span><span>盼盼</span></button>`;
const head=()=>{const p=history.state?.prev;return `<header class="hd"><button class="bk" data-a="back">${icon('chevron-left',20)}<span>回到${NAME(p??'')}</span></button>${toggle()}</header>`};
/* 店家細節 */
const stars=r=>`<span class="stars" style="--r:${r/5*100}%" aria-hidden="true"></span>`;
function info(s,d,at){const x=status(s,d,at),row=(k,v)=>v?`<div class="rw"><dt>${k}</dt><dd>${v}</dd></div>`:'';
 return `<dl>${row(s.spot?'開放時間':'營業時間',`<b class="tx-${x.c}">${E(x.t)}</b>${x.live?` <em class="lv ${x.lc}">${x.live}</em>`:''}${x.warn?`<span class="wn">${E(x.warn)}</span>`:''}`)}
 ${row('Google 評價',s.r?`${stars(s.r)} <b>${s.r.toFixed(1)}</b>（${s.c.toLocaleString()} 則）`:'')}
 ${row(s.spot?'看什麼':'主打',E(s.sp||s.f))}${row(s.spot?'怎麼逛':s.line?'預約':'訂位',E(s.spot?s.v:s.b))}${s.spot?'':row('氛圍',E(s.v))}${row('價位',E(s.p))}${row('EL 說',s.el?`「${E(s.el)}」`:'')}${row('提醒',E(s.w))}${row('電話',s.t?T(s.t):'')}${row('地址',E(s.a))}</dl>`}
const acts=(s,t,extra='')=>`<div class="ac"><a class="bt" href="${mapURL(s.n+' '+s.a)}" target="_blank" rel="noopener">${icon('navigation',17)}導航</a>${s.t?`<a class="bt" href="tel:${s.t.replace(/-/g,'')}">${icon('phone',17)}打電話</a>`:''}${s.line?lineBt(s.line,1):''}${extra}</div>`;
const chip=(s,d,at)=>{const x=status(s,d,at);return `<span class="st ${x.warn&&x.c==='ok'?'wa':x.c}">${E(x.t)}</span>`};
const pickOf=(D,s)=>st.picks[D.id+'.'+s.id]||s.shop;
/* 大廳 */
function vLobby(){const n=tw(),days=Math.round((Date.parse('2026-12-31')-Date.parse(n.iso))/864e5);let pill='';
 if(days>0)pill=`<span class="cd">再 <b>${days}</b> 天出發</span>`;else{const D=DAYS.find(d=>d.iso===n.iso),s=D&&(D.stops.find(x=>M(x.t)>=n.m)||null);const T=s?[D,s]:D?(()=>{const q=DAYS[DAYS.indexOf(D)+1];return q&&[q,q.stops[0]]})():null;pill=T?`<button class="cd" data-go="day/${T[0].id}" data-stop="${T[1].id}">下一站 <b>${T[1].t}</b> ${E(T[1].title||SHOPS[pickOf(T[0],T[1])].n)}</button>`:'<span class="cd">旅程完成，辛苦了</span>'}
 const left=SPECIAL[0].list.filter(x=>!st.done[x.s+x.d]).length;
 return `<section class="lob"><div class="sky" aria-hidden="true"><svg viewBox="0 0 390 300" preserveAspectRatio="none"><path d="M0 170 60 120 118 158 190 84 262 150 322 112 390 160V300H0Z" fill="#8fc3cf"/><path d="M0 214 52 184 120 212 196 168 280 214 342 186 390 206V300H0Z" fill="#6fb0ad"/><path d="M0 254Q90 226 190 246T390 238V300H0Z" fill="#5a9f8f"/></svg></div>
 <header class="lh"><div><h1>嘉義三日</h1>${pill}</div>${toggle()}</header>
 <div class="stg"><canvas id="cv" aria-label="${WHO[st.who]}的 3D 人物，點一下會打招呼"></canvas><p class="bub" id="bub" aria-live="polite"></p></div>
 <div class="gd"><div class="tr">${DAYS.map(d=>`<button class="car${d.iso===n.iso?' tdy':''}" data-go="day/${d.id}"><span class="wd">${d.iso===n.iso?'今天':'星期'+d.wd}</span><b>${d.date}</b><span class="nm">${d.name}</span></button>`).join('')}</div>
 <button class="sp" data-go="special">${icon('phone',20)}<b>特別餐廳</b><span>${left?`還有 ${left} 間要先聯絡`:'要聯絡的都好了'}</span>${icon('arrow-right',18)}</button></div></section>`}
const say=()=>{const w=st.who,l=left('up',w),a=[`上山清單還有 ${l} 項沒打勾`,w==='qin'?'駕照記得帶，要騎車':'相機充好電了嗎？','山上很冷，外套要穿厚的','觀日列車的紙本票，上山前要先取','點我可以跳一下'];if(!l)a[0]='上山的東西都帶好了';const i=(say.i=(say.i??-1)+1)%a.length;const b=$('#bub');if(!b)return;b.textContent=a[i];b.classList.add('on');clearTimeout(say.t);say.t=setTimeout(()=>b.classList.remove('on'),2800)};
/* 日行程 */
const key=(D,s)=>D.id+'.'+s.id;
const DEF=['liulizhang','diguaqiu','taocheng'],wants=id=>st.done['w~'+id]??DEF.includes(id);
function altCard(D,s,id,d,mk){const x=SHOPS[id],k=key(D,s)+'~'+id;return `<li class="alt${open.has(k)?' open':''}" data-k="${k}"><button class="al" data-a="fold" aria-expanded="${open.has(k)}"><span class="an">${E(x.n)}${x.r?`<i>${x.r.toFixed(1)}</i>`:''}</span><span class="af">${E(x.f)}</span>${chip(x,d,s.at||s.t)}${book(x)}${mk?`<span class="want"${wants(id)?'':' hidden'}>${icon('heart',13)}想吃</span>`:''}${icon('chevron-down',18)}</button><div class="fold"><div>${info(x,d,s.at||s.t)}${acts(x,s,mk?`<button class="bt pr" data-a="want" data-id="${id}" aria-pressed="${wants(id)}">${icon('heart',17)}<span>${wants(id)?'不吃了':'想吃這家'}</span></button>`:`<button class="bt pr" data-a="pick" data-day="${D.id}" data-s="${s.id}" data-id="${id}">${icon('shuffle',17)}換成首選</button>`)}</div></div></li>`}
const groups=(D,s,d)=>{const g=mkt;return `<div class="gt" role="tablist">${s.groups.map(([n,l],i)=>`<button role="tab" aria-selected="${i===g}" data-a="mkt" data-id="${i}"><b>${n}</b><span>${l.length} 家</span></button>`).join('')}</div>${s.groups.map(([,l],i)=>`<ul class="gl"${i===g?'':' hidden'}>${[...l].sort((a,b)=>wants(b)-wants(a)).map(id=>altCard(D,s,id,d,1)).join('')}</ul>`).join('')}`};
function stopCard(D,s,P,d){const k=key(D,s),id=s.shop&&pickOf(D,s),x=id&&SHOPS[id],p=P.num[s.id],mine=st.picks[k]&&st.picks[k]!==s.shop;
 const list=s.alts?[s.shop,...s.alts].filter(a=>a!==id):[];const tk=s.ticket&&TICKETS.find(t=>t.id===s.ticket);
 const ex=tk?`<button class="bt" data-go="tickets" data-stop="${tk.id}">${icon('ticket',17)}看票券</button>`:'';
 const mp=s.spot||s.phase?`<button class="bt mpb" data-go="map" ${s.phase?`data-phase="${s.phase}"`:`data-spot="${s.spot}"`}>${icon('map',17)}${s.phase?'看地圖上怎麼走':'看園區地圖'}</button>`:'';
 const body=x?info(x,d,s.t)+acts(x,s,ex+mp):`${s.steps?`<ol class="stp">${s.steps.map(([a,b])=>`<li><b>${a}</b>${E(b)}</li>`).join('')}</ol><p class="nog">${icon('octagon-x',20)}<span>${E(s.no)}</span></p>`:''}${s.facts?`<dl>${s.facts.map(([a,b])=>`<div class="rw"><dt>${a}</dt><dd>${T(b)}</dd></div>`).join('')}</dl>`:''}${s.go||s.ll||s.nav||tk||mp?`<div class="ac">${s.go?`<button class="bt pr" data-go="${s.go[0]}" data-stage="${s.go[1]}">${icon('list-checks',17)}${s.go[2]}</button>`:''}${s.live?[7211,7212].map(n=>`<a class="bt" href="https://www.taiwanbus.tw/eBUSPage/Query/QueryResult.aspx?rno=${n}0&lan=C" target="_blank" rel="noopener">${icon('bus',17)}${n} 到哪了</a>`).join(''):''}${s.ll||s.nav?`<a class="bt" href="${s.nav?mapURL(s.nav):tk?.mapUrl||mapURL(s.ll===HOTEL_LL?'煙波城行 阿里山北門館 嘉義市東區忠孝路306號':s.map||s.ll.join(','))}" target="_blank" rel="noopener">${icon('navigation',17)}導航</a>`:''}${mp}${ex}</div>`:''}${s.groups?groups(D,s,d):''}`;
 return `<li class="stop${open.has(k)?' open':''}" id="s-${s.id}" data-k="${k}"><span class="mk${p?p.h?' mh':' mp':''}" aria-hidden="true">${p&&!p.h?p.n:icon(p?'house':s.ic,p?15:14)}</span>
 <div class="cdx"><button class="cb" data-a="fold" aria-expanded="${open.has(k)}"><span class="tm">${s.t}</span><span class="kd">${icon(s.ic,15)}${s.kind}</span>${s.tbd&&!st.picks[k]?'<span class="tb">暫定</span>':''}${mine?'<span class="tb my">自己換的</span>':''}
 <span class="tt">${E(x?x.n:s.title)}${x?.r?`<i>${x.r.toFixed(1)}</i>`:''}</span><span class="ln">${E(x?x.f:s.line)}</span>${x?chip(x,d,s.t)+book(x):''}<span class="cv">${icon('chevron-down',20)}</span></button>
 <div class="fold"><div>${body}</div></div>${s.tip?`<p class="tip">${T(s.tip)}</p>`:''}
 ${list.length?`<div class="alts${open.has(k+'+')?' open':''}" data-k="${k}+"><button class="ab" data-a="fold" aria-expanded="${open.has(k+'+')}">${icon('shuffle',16)}看 ${list.length} 個備選${icon('chevron-down',18)}</button><div class="fold"><ul>${list.map(a=>altCard(D,s,a,d)).join('')}</ul></div></div>`:''}</div></li>`}
function vDay(id){const d=DAYS.findIndex(x=>x.id===id),D=DAYS[d];if(!D)return vLobby();const P=pins(D,s=>s.shop?SHOPS[pickOf(D,s)].ll:s.ll,HOTEL_LL);
 const m0=M(D.stops[0].t),m1=M(D.stops.at(-1).t);
 return `${head()}<section class="day${dark(m0)?' dk0':''}${dark(m1)?' dk1':''}" style="--s1:${skyAt(m0)};--s2:${skyAt(m1)}"><div class="dh"><h1>${D.date}<small>星期${D.wd}</small></h1><p>${D.name}<br>${D.sum}</p></div>
 ${D.map==='park'?`<button class="mc mcp" data-go="map"><canvas id="mini" width="10" height="10"></canvas><span>${icon('map',19)}打開阿里山園區地圖</span></button>`:`<div class="mc">${mapSVG(D,P)}<p>點號碼看那一站，房子是飯店</p></div>`}
 <ol class="lnx"><div class="rail" aria-hidden="true"><div class="loc"><svg viewBox="0 0 30 44" width="30" height="44"><rect x="3" y="2" width="24" height="40" rx="8" fill="#c8352c"/><rect x="3" y="26" width="24" height="5" fill="#fff0d0"/><rect x="7" y="8" width="16" height="9" rx="3" fill="#ffe28a"/><circle cx="10" cy="37" r="2.4" fill="#ffe28a"/><circle cx="20" cy="37" r="2.4" fill="#ffe28a"/></svg></div></div>${D.stops.map(s=>stopCard(D,s,P,d)).join('')}</ol>
 <p class="nt">營業時間和評分是 12/27 查的，元旦連假可能會變，重要的店先打電話。</p>
 <nav class="pn">${d?`<button data-go="day/${DAYS[d-1].id}">前一天 ${DAYS[d-1].date}</button>`:'<span></span>'}${DAYS[d+1]?`<button data-go="day/${DAYS[d+1].id}">下一天 ${DAYS[d+1].date}</button>`:''}</nav></section>`}
/* 園區地圖 */
const D1=DAYS[1];let PK,park,G={on:false},phase=null;
const spotList=()=>{const P=pins(D1,s=>s.shop?SHOPS[pickOf(D1,s)].ll:s.ll,HOTEL_LL);return SPOTS.map(s=>({...s,ph1:s.ph1||[],n:s.stop&&P.num[s.stop]?.n,t:s.stop&&D1.stops.find(x=>x.id===s.stop).t}))};
const PH=[[null,'全部',''],['up','走路上山','03:15'],['train','小火車','08:00'],['walk','逛神木','08:40']];
const isNight=()=>{const n=tw();return n.iso===D1.iso&&n.m<375};
const card=s=>`<li><button class="sc1" data-a="spot" data-id="${s.id}">${s.ph?`<img src="ph/${s.ph[0]}.webp" alt="">`:`<span class="noim">${icon(s.ic,30)}</span>`}<span class="ct">${s.n?`<b>${s.n}</b>`:''}${s.t?`<i>${s.t}</i>`:'<i>路口</i>'}</span><strong>${s.name}</strong><em data-d="${s.id}">${s.how}</em></button></li>`.replace('<i>路口</i>',s.id==='st'?'<i>車站</i>':'<i>路口</i>');
const cards=()=>spotList().filter(s=>!s.ex&&(!phase||s.ph1.includes(phase))).map(card).join('');
function vMap(){return `<section class="pkm${isNight()?' nt1':''}" id="mp"><div class="ps"><canvas aria-label="阿里山園區地圖，可以用手滑動和放大"></canvas><div class="pl"></div></div>
 <header class="mph"><h1>阿里山園區</h1><button class="xx" data-a="back" aria-label="關閉地圖，回到時間軸">${icon('x',32)}</button></header>
 <div class="mt1" role="tablist">${PH.map(([k,n,t])=>`<button role="tab" class="c-${k||'all'}" aria-selected="${phase===k}" data-a="phase" data-id="${k||''}">${n}</button>`).join('')}</div>
 <p class="gw" id="gw" role="status" hidden></p>
 <div class="mb1"><button data-a="ghelp" aria-label="教我怎麼看自己的位置">${icon('circle-question-mark',24)}</button><button data-a="mhome" aria-label="看整個園區">${icon('map',23)}</button><button class="lo" data-a="gps" aria-label="顯示我的位置">${icon('locate-fixed',27)}<span>我在哪</span></button></div>
 <ul class="cr" id="cr">${cards()}</ul><a class="osm" href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap 貢獻者</a></section>`}
const gmsg=(t,b)=>{const e=$('#gw');if(!e)return;e.hidden=!t;e.innerHTML=t?`<span>${t}</span>${b||''}`:''};
let quiet=0,crT;const crTo=id=>{const c=$('#cr'),e=c?.querySelector(`[data-id="${id}"]`)?.parentElement;if(!e)return false;quiet=Date.now()+700;c.scrollTo({left:e.offsetLeft-(c.clientWidth-e.offsetWidth)/2,behavior:'smooth'});$$('.sc1',c).forEach(x=>x.classList.toggle('on',x.dataset.id===id));return true};
async function openMap(o={}){PK??=await import('./park.js');if(cur()!=='map'||!$('#mp'))return;const root=$('#mp');park?.stop();park=PK.createPark(root,{spots:spotList(),night:isNight(),onPick:id=>{park.focus(id);if(!crTo(id))sheet(id);else if(openMap.last===id)sheet(id);openMap.last=id},onMove:()=>{if(G.follow){G.follow=false;lamp()}}});openMap.last=null;
 if(phase)park.phase(phase,0);if(o.spot)setTimeout(()=>{park.focus(o.spot);crTo(o.spot);openMap.last=o.spot},120);
 const c=$('#cr');c.addEventListener('scroll',()=>{clearTimeout(crT);crT=setTimeout(()=>{if(Date.now()<quiet||!$('#cr'))return;const m=c.scrollLeft+c.clientWidth/2;let b,d=1e9;for(const l of c.children){const q=Math.abs(l.offsetLeft+l.offsetWidth/2-m);if(q<d){d=q;b=l}}const id=b?.firstChild.dataset.id;if(id&&id!==openMap.last){openMap.last=id;park.focus(id);$$('.sc1',c).forEach(x=>x.classList.toggle('on',x.dataset.id===id))}},130)},{passive:true});
 if(G.on)place();window.__trip.park=park}
function closeMap(){if(park){park.stop();park=null}if(G.w!=null)navigator.geolocation.clearWatch(G.w);G.off?.();G={on:false};$$('dialog.sht').forEach(d=>d.close())}
const lamp=()=>{const b=$('.lo');if(b){b.classList.toggle('on',!!G.on);b.classList.toggle('fo',!!G.follow)}};
const mt=m=>m>=1000?(m/1000).toFixed(m<1e4?1:0)+' 公里':Math.round(m/5)*5+' 公尺';
function place(){const p=G.p;if(!p||!park)return;park.gps({ll:p.ll,acc:p.acc},G.follow&&PK.inPark(p.ll));
 if(!PK.inPark(p.ll)){gmsg(`你還沒到阿里山園區，直線還有 ${mt(PK.metres(p.ll,[23.5118,120.8105]))}。到了以後，藍點會出現在地圖上。`);return}
 for(const s of spotList()){const e=$(`[data-d="${s.id}"]`);if(e)e.textContent=`離你 ${mt(PK.metres(p.ll,s.ll))}。${s.how}`}
 if(PK.nearClosed(p.ll)<18+Math.min(p.acc,12)&&p.acc<40)gmsg('這附近有封閉的步道。看到石階或封閉牌不要進去，走車道。');
 else gmsg(p.acc>60?`大概在這一帶，誤差約 ${Math.round(p.acc)} 公尺，走到空曠處會更準`:`藍點就是你，誤差約 ${Math.round(p.acc)} 公尺`)}
function gps(){if(!navigator.geolocation)return gmsg('這個瀏覽器不能定位，改用 Safari 或 Chrome 開');if(G.on){G.follow=true;lamp();if(G.p)place();return}
 G={on:true,follow:true};lamp();gmsg('正在找你的位置，第一次可能要等 30 秒');
 const q=e=>{const a=e.webkitCompassHeading??(e.absolute&&e.alpha!=null?360-e.alpha:null);if(a!=null)park?.head(a)};const on=()=>{const n='ondeviceorientationabsolute' in window?'deviceorientationabsolute':'deviceorientation';addEventListener(n,q);G.off=()=>removeEventListener(n,q)};
 const D=window.DeviceOrientationEvent;if(D?.requestPermission)D.requestPermission().then(x=>x==='granted'&&on()).catch(()=>{});else if(D)on();
 G.w=navigator.geolocation.watchPosition(p=>{G.p={ll:[p.coords.latitude,p.coords.longitude],acc:p.coords.accuracy};place()},e=>{if(e.code===1){if(G.w!=null)navigator.geolocation.clearWatch(G.w);G.off?.();G={on:false};lamp();gmsg('手機還沒允許定位',`<button data-a="ghelp">教我打開</button>`)}else if(!G.p)gmsg('還抓不到位置，走到沒有樹擋住的地方再等一下')},{enableHighAccuracy:true,maximumAge:4000,timeout:45000})}
function dlg(h,cls=''){const d=document.createElement('dialog');d.className='sht '+cls;d.innerHTML=`<button class="xx sm" data-x aria-label="關閉">${icon('x',24)}</button><div class="shb">${h}</div>`;document.body.append(d);d.showModal();d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-x]')||e.target.closest('[data-go]')||e.target.closest('[data-gps]'))d.close();if(e.target.closest('[data-gps]'))gps()});d.addEventListener('close',()=>d.remove());return d}
function sheet(id){const s=spotList().find(x=>x.id===id);if(!s)return;const row=(a,b)=>b?`<div class="rw"><dt>${a}</dt><dd>${T(b)}</dd></div>`:'';
 dlg(`${s.ph?`<div class="pho">${s.ph.map(p=>`<img src="ph/${p}.webp" alt="${s.name}">`).join('')}</div>`:''}<div class="sht1"><h2>${s.n?`<b>${s.n}</b>`:''}${s.name}</h2><dl>${row('時間',s.t&&`${s.t} 左右`)}${row(s.x?'這是':'看什麼',s.see)}${row(s.x?'怎麼辦':'怎麼走',s.how)}${row('提醒',s.tip)}${G.p&&PK.inPark(G.p.ll)?row('離你',`直線 ${mt(PK.metres(G.p.ll,s.ll))}`):''}</dl><div class="ac">${s.stop||s.go?`<button class="bt pr" data-go="day/0101" data-stop="${s.stop||s.go}">${icon('clock',17)}看時間軸這一站</button>`:''}${s.x?'':`<a class="bt" href="${mapURL(s.ll.join(','))}" target="_blank" rel="noopener">${icon('navigation',17)}Google 地圖</a>`}</div>${s.ph?`<p class="crd">照片：${s.ph.map(p=>CREDIT[p]).join('；')}</p>`:''}</div>`)}
const help=()=>dlg(`<div class="sht1"><h2>怎麼看自己在哪裡</h2><ol class="stp"><li><b>按右下角「我在哪」</b>手機會問能不能用你的位置</li><li><b>選「允許」</b>iPhone 選「使用 App 期間允許」或「允許一次」</li><li><b>看藍點</b>藍點就是你，外圈越大代表越不準；箭頭是你面對的方向</li><li><b>跟著路線走</b>走路時藍點會跟著動。用手滑開地圖後，再按一次「我在哪」就會回到你身上</li></ol>
 <button class="bt pr big" data-gps>${icon('locate-fixed',19)}現在就試試看</button>
 <h3>按了沒反應</h3><dl><div class="rw"><dt>iPhone</dt><dd>設定 → 隱私權與安全性 → 定位服務（打開）→ Safari 網站 → 使用 App 期間，並打開「精確位置」</dd></div><div class="rw"><dt>Android</dt><dd>先打開手機的定位，再到 Chrome 網址列左邊的圖示 → 權限 → 位置</dd></div><div class="rw"><dt>從 LINE 打開</dt><dd>改用 Safari 或 Chrome 開這個網站，LINE 裡面常常不能定位</dd></div></dl>
 <h3>山上沒訊號也能用</h3><p>定位靠衛星，不用網路。出門前在飯店先打開這張地圖一次，照片和路線就會存在手機裡。樹很多的地方會偏個 10–30 公尺，看路牌為準。</p></div>`,'hp');
/* 特別餐廳 */
function vSpecial(){return `${head()}<section class="pg"><h1>特別餐廳</h1><p class="ld">要先訂位，或先打電話比較好的店。聯絡好就打勾，時間和名字記在下面。</p>
 ${SPECIAL.map(g=>`<h2>${g.g}</h2><ul class="sl">${g.list.map(x=>{const s=SHOPS[x.s],k='sp~'+x.s+x.d,id=x.s+x.d,D=DAYS[x.d],S=D.stops.find(q=>q.id===x.stop);return `<li class="alt sc${open.has(k)?' open':''}${st.done[id]?' dn':''}" data-k="${k}"><div class="sr"><button class="ck" role="checkbox" aria-checked="${!!st.done[id]}" aria-label="${E(s.n)}聯絡好了" data-a="done" data-id="${id}">${icon('check',18)}</button><button class="al" data-a="fold" aria-expanded="${open.has(k)}"><span class="an">${E(s.n)}${s.r?`<i>${s.r.toFixed(1)}</i>`:''}</span><span class="af">${E(x.act)}</span>${chip(s,x.d)}${icon('chevron-down',18)}</button></div>
 <div class="qa">${s.line?lineBt(s.line,1):''}${s.t?`<a class="bt${s.line?'':' pr'}" href="tel:${s.t.replace(/-/g,'')}">${icon('phone',17)}${s.t}</a>`:''}<button class="bt" data-go="day/${D.id}" data-stop="${S.id}">看 ${D.date} ${S.kind}</button></div>
 <div class="fold"><div>${info(s,x.d)}${acts({...s,t:'',line:''},S)}</div></div><input class="mi" data-memo="${id}" value="${E(st.memo[id]||'')}" placeholder="訂位時間、名字、人數" aria-label="${E(s.n)}的訂位備註"></li>`}).join('')}</ul>`).join('')}</section>`}
/* 備忘清單 */
const items=(sg,w)=>[...PACK[w][sg].map(([g,l])=>[g,l.filter(i=>!(st.hide[w]?.[sg]||[]).includes(i))]),['自己加的',st.custom[w]?.[sg]||[]]].filter(([,l])=>l.length);
const chk=(sg,w)=>(st.pack[w]??={})[sg]??={};
const left=(sg,w)=>items(sg,w).flatMap(x=>x[1]).filter(i=>!chk(sg,w)[i]).length;
function vBag(){const w=st.who,L=items(stage,w),all=L.flatMap(x=>x[1]).length,lf=left(stage,w),done=all-lf;
 return `${head()}<section class="pg bag"><h1>${WHO[w]}的清單</h1><div class="sg" role="tablist">${STAGES.map(([k,n,h])=>`<button role="tab" aria-selected="${k===stage}" data-a="stage" data-id="${k}"><b>${n}</b><span>${left(k,w)?`剩 ${left(k,w)}`:'好了'}</span></button>`).join('')}</div>
 <div class="pb"><div><i style="transform:scaleX(${all?done/all:0})"></i></div><p><b>${done}</b> / ${all}<span>${STAGES.find(x=>x[0]===stage)[2]}檢查</span></p></div>
 ${lf?'':`<p class="okx">都帶好了，可以出發。</p>`}
 ${L.map(([g,l])=>`<h2>${g}</h2><ul class="cl">${l.map(i=>`<li><button class="it" role="checkbox" aria-checked="${!!chk(stage,w)[i]}" data-a="tick" data-i="${E(i)}"><span class="bx">${icon('check',18)}</span>${E(i)}</button>${edit?`<button class="rm" data-a="rm" data-i="${E(i)}" aria-label="刪掉${E(i)}">${icon('trash-2',18)}</button>`:''}</li>`).join('')}</ul>`).join('')}
 <form class="ad" data-f="add"><input name="n" maxlength="30" placeholder="還要帶什麼" aria-label="新增物品" autocomplete="off"><button class="bt pr">${icon('plus',18)}加進清單</button></form>
 <div class="ac"><button class="bt" data-a="edit">${icon('pencil',16)}${edit?'編輯完成':'刪除項目'}</button><button class="bt" data-a="reset">${icon('refresh-ccw',16)}全部重新勾</button></div>
 <p class="nt">這是${WHO[w]}自己的清單，打勾、新增、刪除都不會動到${WHO[w==='qin'?'pan':'qin']}的。紀錄存在這支手機裡，兩支手機不會同步。</p></section>`}
/* 票券 */
function vTickets(){const n=tw();return `${head()}<section class="pg tk"><h1>票券</h1><p class="ld">把 QR code 截圖或 PDF 放進來，山上沒訊號也打得開。檔案只存在這支手機，不會上傳。</p>
 ${DAYS.map((D,d)=>`<h2>${D.date} 星期${D.wd}</h2>${TICKETS.filter(t=>t.day===d).map(t=>`<article class="tc d${d}" id="t-${t.id}"><div class="tp"><span class="ti">${icon(t.ic,20)}${E(t.name)}</span><b>${t.t}</b></div>
 <div class="ft"><span>${E(t.from)}</span>${icon('arrow-right',22)}<span>${E(t.to)}</span></div>
 <dl><div class="rw"><dt>時間</dt><dd>${E(t.when)}</dd></div><div class="rw"><dt>地點</dt><dd>${E(t.place)}</dd></div><div class="rw"><dt>要帶</dt><dd>${E(t.bring)}</dd></div></dl>
 ${t.todo?`<button class="td" role="checkbox" aria-checked="${!!st.done['t-'+t.id]}" data-a="tdone" data-id="t-${t.id}"><span class="bx">${icon('check',16)}</span>${E(t.todo)}</button>`:''}
 <div class="fs" data-files="${t.id}"></div>
 <div class="ac"><label class="bt pr">${icon('qr-code',17)}放 QR code 或 PDF<input type="file" accept="image/*,application/pdf" multiple data-up="${t.id}"></label>${t.map||t.mapUrl?`<a class="bt" href="${t.mapUrl||mapURL(t.map)}" target="_blank" rel="noopener">${icon('navigation',17)}導航</a>`:''}${t.tel?`<a class="bt" href="tel:${t.tel.replace(/-/g,'')}">${icon('phone',17)}打電話</a>`:''}${t.line?lineBt(t.line,t.msg):''}${(t.links||[]).map(([a,b])=>`<a class="bt" href="${b}" target="_blank" rel="noopener">${icon('link',17)}${a}</a>`).join('')}</div>
 <input class="mi" data-memo="t-${t.id}" value="${E(st.memo['t-'+t.id]||'')}" placeholder="訂位代號、座位（只存這支手機）" aria-label="${E(t.name)}備註"></article>`).join('')}`).join('')}</section>`}
async function paintFiles(){try{fileList=await files.all()}catch{return}urls.forEach(URL.revokeObjectURL);urls=[];$$('[data-files]').forEach(el=>{el.innerHTML=fileList.filter(f=>f.ticket===el.dataset.files).sort((a,b)=>a.ts-b.ts).map(f=>{const u=URL.createObjectURL(new Blob([f.pages[0]],{type:'image/png'}));urls.push(u);return `<button data-a="view" data-id="${f.id}" aria-label="打開${E(f.name)}"><img src="${u}" alt=""><span>${E(f.name)}</span></button>`}).join('')})}
function viewer(id){const f=fileList.find(x=>x.id===id);if(!f)return;const T=TICKETS.find(t=>t.id===f.ticket),us=f.pages.map(p=>URL.createObjectURL(new Blob([p],{type:'image/png'})));const d=document.createElement('dialog');d.className='vw';d.innerHTML=`<header><b>${E(T.name)}</b><button data-x aria-label="關閉">${icon('x',24)}</button></header><div>${us.map(u=>`<img src="${u}" alt="${E(f.name)}">`).join('')}</div><footer><span>${E(T.when)}</span><button class="bt" data-d>${icon('trash-2',17)}刪除檔案</button></footer>`;document.body.append(d);d.showModal();let sure=0,wl;navigator.wakeLock?.request('screen').then(w=>wl=w).catch(()=>{});
 d.addEventListener('click',async e=>{if(e.target.closest('[data-x]'))d.close();const b=e.target.closest('[data-d]');if(b){if(!sure){sure=1;b.lastChild.textContent='再點一次就刪除';return}await files.del(id);d.close();paintFiles();toast('已刪除')}});d.addEventListener('close',()=>{us.forEach(URL.revokeObjectURL);wl?.release?.();d.remove()})}
let toT;function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(toT);toT=setTimeout(()=>t.classList.remove('on'),2600)}
/* 繪製 */
let ro;function sky(){const L=$('.lnx');ro?.disconnect();view.style.background='';if(!L)return;const D=DAYS.find(x=>cur()==='day/'+x.id),els=D.stops.map(s=>$('#s-'+s.id));const go_=()=>{const H=L.clientHeight;if(!H)return;L.style.backgroundImage=`linear-gradient(${skyAt(M(D.stops[0].t))} 0,${els.map((e,i)=>`${skyAt(M(D.stops[i].t))} ${((e.offsetTop+34)/H*100).toFixed(2)}%`).join(',')})`};go_();let q=0;ro=new ResizeObserver(()=>q||(q=requestAnimationFrame(()=>{q=0;go_()})));ro.observe(L);view.style.background=skyAt(M(D.stops.at(-1).t))}
async function miniMap(){const c=$('#mini');if(!c)return;PK??=await import('./park.js');const f=()=>{const e=$('#mini');if(e)PK.mini(e,spotList(),false)};f();document.fonts?.ready.then(f)}
function paint(){const [a,b]=cur().split('/');closeMap();document.body.classList.toggle('full',a==='map');document.body.dataset.who=st.who;view.innerHTML=a==='day'?vDay(b):a==='special'?vSpecial():a==='bag'?vBag():a==='tickets'?vTickets():a==='map'?vMap():vLobby();sky();miniMap();
 $$('.fold',view).forEach(f=>f.inert=!f.parentElement.classList.contains('open'));$$('#nav button').forEach(n=>n.setAttribute('aria-current',(n.dataset.go===(a==='day'||a==='special'?'':a))?'page':'false'));
 if(a==='tickets')paintFiles();document.title=(NAME(cur())==='行程大廳'?'':NAME(cur())+'｜')+'嘉義三日';
 lobby?.stop();if(!['day','special','bag','tickets','map'].includes(a)){const c=$('#cv');if(flat)poser();else if(lobby){c.replaceWith(lobby.cv);lobby.start()}else{try{lobby=createLobby(c,st.who,say);lobby.cv=c;lobby.start();setTimeout(say,900)}catch(e){console.warn(e);flat=true;poser()}}}}
const poser=()=>{const g=$('.stg');if(!g)return;$('#cv')?.remove();$('.pose')?.remove();const i=document.createElement('button');i.className='pose';i.setAttribute('aria-label',WHO[st.who]+'，點一下會說話');i.innerHTML=`<img src="hero-${st.who}.webp" alt="">`;i.onclick=say;g.prepend(i)};
function render(o={}){if(cur()==='map'){const n=tw();phase=o.phase||(o.spot||n.iso!==D1.iso?null:n.m<450?'up':n.m<520?'train':n.m<830?'walk':null)}const calm=matchMedia('(prefers-reduced-motion: reduce)').matches,d=dir;edit=false;if(o.stage)stage=o.stage;paint();if(cur()==='map')openMap(o);
 const D=DAYS.find(x=>cur()==='day/'+x.id),n=tw();
 if(o.stop)focusStop(o.stop,true);else if(o.y!==undefined)scrollTo(0,o.y);else{scrollTo(0,0);if(D&&D.iso===n.iso){const s=[...D.stops].reverse().find(x=>M(x.t)<=n.m);if(s)$('#s-'+s.id)?.scrollIntoView({block:'center'})}}
 if(!calm)view.animate(d&&cur()!=='map'?[{transform:`translateX(${d*42}px)`,opacity:0},{transform:'none',opacity:1}]:[{opacity:0},{opacity:1}],{duration:d?300:180,easing:'cubic-bezier(.2,.8,.2,1)'});dir=0}
function focusStop(id,now_){const el=$('#s-'+id)||$('#t-'+id);if(!el)return;if(el.classList.contains('stop')&&!el.classList.contains('open'))setFold(el,true);const y=el.getBoundingClientRect().top+scrollY-76;scrollTo({top:y,behavior:now_?'instant':'smooth'});el.classList.add('hit');setTimeout(()=>el.classList.remove('hit'),1400)}
function setFold(el,on){el.classList.toggle('open',on);open[on?'add':'delete'](el.dataset.k);const f=el.classList.contains('stop')?el.querySelector('.cdx>.fold'):el.querySelector(':scope>.fold');f.inert=!on;const b=el.classList.contains('stop')?el.querySelector('.cb'):el.querySelector('[data-a=fold]');b.setAttribute('aria-expanded',on)}
const keep=f=>{const y=scrollY;f();paint();scrollTo(0,y)};
let rs=0;
document.addEventListener('click',e=>{const pin=e.target.closest('[data-pin]');if(pin)return focusStop(pin.dataset.pin);
 const g=e.target.closest('[data-go]');if(g)return go(g.dataset.go,{tab:g.closest('#nav'),stop:g.dataset.stop,stage:g.dataset.stage,spot:g.dataset.spot,phase:g.dataset.phase});
 const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a,id=b.dataset.id,w=st.who;
 if(a==='back')back();
 else if(a==='who'){st.who=w==='qin'?'pan':'qin';save();document.body.dataset.who=st.who;$$('.tog').forEach(t=>t.setAttribute('aria-checked',st.who==='pan'));lobby?.set(st.who);if(flat){poser();setTimeout(say,300)}if($('#cv')||lobby?.cv?.isConnected){lobby?.cv?.setAttribute('aria-label',WHO[st.who]+'的 3D 人物，點一下會打招呼');say.i=-1;setTimeout(say,650)}if(cur()==='bag')setTimeout(()=>{if(cur()==='bag')keep(()=>{})},240)}
 else if(a==='fold'){const el=b.closest('[data-k]');setFold(el,!el.classList.contains('open'))}
 else if(a==='pick'){const D=DAYS.find(x=>x.id===b.dataset.day),s=D.stops.find(x=>x.id===b.dataset.s),k=key(D,s);st.picks[k]=id;save();open.delete(k+'~'+id);open.delete(k+'+');open.add(k);keep(()=>{});focusStop(s.id);toast(`${D.date} ${s.kind}換成${SHOPS[id].n}`)}
 else if(a==='done'){st.done[id]=!st.done[id];save();b.setAttribute('aria-checked',!!st.done[id]);b.closest('li').classList.toggle('dn',!!st.done[id])}
 else if(a==='tdone'){st.done[id]=!st.done[id];save();b.setAttribute('aria-checked',!!st.done[id])}
 else if(a==='stage'){stage=id;edit=false;paint();scrollTo(0,0)}
 else if(a==='tick'){const c=chk(stage,w),i=b.dataset.i;c[i]=!c[i];if(!c[i])delete c[i];if(!save())toast('手機沒讓網站存資料，請關掉無痕模式');b.setAttribute('aria-checked',!!c[i]);navigator.vibrate?.(8);const lf=left(stage,w),all=items(stage,w).flatMap(x=>x[1]).length;$('.pb i').style.transform=`scaleX(${(all-lf)/all})`;$('.pb b').textContent=all-lf;const t=$('.sg [aria-selected=true] span');t.textContent=lf?`剩 ${lf}`:'好了';if(!lf)setTimeout(()=>{keep(()=>{});toast('這一階段都帶好了')},260);else $('.okx')?.remove()}
 else if(a==='edit')keep(()=>edit=!edit)
 else if(a==='rm'){const i=b.dataset.i,c=st.custom[w]?.[stage];if(c?.includes(i))c.splice(c.indexOf(i),1);else((st.hide[w]??={})[stage]??=[]).push(i);delete chk(stage,w)[i];save();keep(()=>{})}
 else if(a==='reset'){if(Date.now()-rs>3000){rs=Date.now();toast('再點一次，這一頁的勾就全部清掉')}else{rs=0;st.pack[w][stage]={};save();keep(()=>{});toast('已清空，可以重新勾')}}
 else if(a==='view')viewer(id)
 else if(a==='mkt'){mkt=+id;const r=b.closest('.gt').parentElement;$$('.gt button',r).forEach((x,i)=>x.setAttribute('aria-selected',i===mkt));$$('.gl',r).forEach((x,i)=>x.hidden=i!==mkt)}
 else if(a==='want'){const v=!wants(id);st.done['w~'+id]=v;save();b.setAttribute('aria-pressed',v);b.querySelector('span').textContent=v?'不吃了':'想吃這家';b.closest('.alt').querySelector('.want').hidden=!v}
 else if(a==='copy'){const ok=()=>toast('複製好了，到 LINE 貼上就能送出');(navigator.clipboard?.writeText(BIKE_MSG)??Promise.reject()).then(ok).catch(()=>{const t=document.createElement('textarea');t.value=BIKE_MSG;document.body.append(t);t.select();document.execCommand('copy');t.remove();ok()})}
 else if(a==='spot'){if(openMap.last===id)sheet(id);else{openMap.last=id;park?.focus(id);crTo(id);sheet(id)}}
 else if(a==='phase'){phase=id||null;$$('.mt1 button').forEach(x=>x.setAttribute('aria-selected',(x.dataset.id||null)===phase));openMap.last=null;park?.unsel();park?.phase(phase);const c=$('#cr');quiet=Date.now()+500;c.innerHTML=cards();c.scrollLeft=0;if(G.p)place()}
 else if(a==='mhome'){G.follow=false;lamp();openMap.last=null;park?.unsel();park?.home()}
 else if(a==='gps')gps()
 else if(a==='ghelp')help()});
document.addEventListener('keydown',e=>{const p=e.target.closest?.('[data-pin]');if(p&&(e.key==='Enter'||e.key===' ')){e.preventDefault();focusStop(p.dataset.pin)}});
document.addEventListener('submit',e=>{e.preventDefault();const f=e.target;if(f.dataset.f==='add'){const n=f.n.value.trim();if(!n)return f.n.focus();const w=st.who,all=items(stage,w).flatMap(x=>x[1]);if(all.includes(n))return toast('清單裡已經有了');const h=st.hide[w]?.[stage];if(h?.includes(n))h.splice(h.indexOf(n),1);else((st.custom[w]??={})[stage]??=[]).push(n);save();keep(()=>{});toast(`已加進：${n}`)}});
document.addEventListener('input',e=>{const m=e.target.dataset?.memo;if(m){st.memo[m]=e.target.value;save()}});
document.addEventListener('change',async e=>{const t=e.target.dataset?.up;if(!t)return;const fs=[...e.target.files];e.target.value='';navigator.storage?.persist?.();for(const f of fs){toast(`正在放進：${f.name}`);try{const pages=await importFile(f);await files.put({id:Date.now()+'-'+Math.random().toString(36).slice(2,7),ticket:t,name:f.name,pages,ts:Date.now()});toast('放好了，點圖就能打開')}catch(x){console.warn(x);toast(x?.name==='PasswordException'?'這份 PDF 有密碼，改放截圖':'這個檔案打不開，改放截圖試試')}}paintFiles()});
document.addEventListener('visibilitychange',()=>{if(!lobby)return;document.hidden?lobby.stop():lobby.cv.isConnected&&lobby.start()});
render();
if('serviceWorker' in navigator&&location.protocol==='https:'||qs.has('sw'))navigator.serviceWorker?.register('sw.js').catch(()=>{});
window.__trip={lobby:()=>lobby,st};
