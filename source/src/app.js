import {DAYS,SHOPS,TICKETS,SPECIAL,PACK,STAGES,HOTEL_LL} from './data.js';
import {icon} from './icons.js';import {st,save,files,importFile} from './store.js';import {pins,mapSVG} from './map.js';import {createLobby} from './scene.js';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const E=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const WHO={qin:'沁沁',pan:'盼盼'},view=$('#view'),qs=new URLSearchParams(location.search);
const now=()=>{const f=qs.get('now');return f?new Date(f+'+08:00'):new Date()};
const tw=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Taipei',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(now()).map(x=>[x.type,x.value]));return {iso:`${p.year}-${p.month}-${p.day}`,m:+p.hour*60+ +p.minute}};
const M=t=>{const [h,m]=t.split(':');return +h*60+ +m};
const mapURL=q=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(q);
/* 營業時間 */
const spans=h=>/^(全天|24 小時)$/.test(h)?[[0,1440]]:h.split('、').map(x=>{const m=x.match(/(\d\d:\d\d)–(隔天 )?(\d\d:\d\d)/);return m&&[M(m[1]),M(m[3])+(m[2]?1440:0)]}).filter(Boolean);
function status(s,d,at){const h=s.h[d],D=DAYS[d];if(h==='?')return {c:'unk',t:'營業時間沒查到'};if(h==='日出後')return {c:'ok',t:h};if(h==='-')return {c:'no',t:`${D.date} 沒開`};
 const o={c:'ok',t:h==='全天'?'全天開放':`${D.date} 有開 ${h}`},sp=spans(h),n=tw();
 if(n.iso===D.iso&&sp.length){const on=sp.find(([a,b])=>n.m>=a&&n.m<b),nx=sp.find(([a])=>a>n.m);o.live=on?'營業中':nx?`${fmt(nx[0])} 開`:'今天已打烊';o.lc=on?'ok':'no'}
 if(at&&sp.length&&s.h[d]!=='全天'){const m=M(at);if(!sp.some(([a,b])=>m>=a&&m<b)){const nx=sp.find(([a])=>a>m);o.warn=nx?`排 ${at} 到還沒開，${fmt(nx[0])} 才開`:`排 ${at} 到已經打烊`}else{const e=sp.find(([a,b])=>m>=a&&m<b)[1];if(e-m<=30)o.warn=`${fmt(e)} 就打烊，別太晚到`}}
 return o}
const fmt=m=>`${String(Math.floor(m/60)%24).padStart(2,'0')}:${String(m%60).padStart(2,'0')}`;
/* 路由：記住上一頁的名字 */
const NAME=r=>{const [a,b]=r.split('/');return a==='day'?`${DAYS.find(d=>d.id===b)?.date} 日行程`:({'':'行程大廳',special:'特別餐廳',bag:'備忘清單',tickets:'票券'}[a]||'行程大廳')};
const cur=()=>location.hash.replace(/^#\/?/,'')||'';
const mem={},open=new Set();let flat=false,lobby,stage='out',edit=false,urls=[],dir=0,fileList=[];
history.scrollRestoration='manual';if(!history.state)history.replaceState({i:0},'');
function go(r,o={}){if(r===cur()){if(o.stop)focusStop(o.stop);else scrollTo({top:0,behavior:'smooth'});return}
 mem[history.state?.i||0]=scrollY;const i=(history.state?.i||0)+1;history.pushState({i,prev:cur()},'','#/'+r);dir=o.tab?0:1;render(o)}
function back(){if(history.state?.prev!==undefined)history.back();else{history.replaceState({i:0},'','#/');dir=-1;render()}}
addEventListener('popstate',()=>{dir=-1;render({y:mem[history.state?.i||0]||0})});
const toggle=()=>`<button class="tog" role="switch" aria-checked="${st.who==='pan'}" aria-label="切換沁沁或盼盼" data-a="who"><i></i><span>沁沁</span><span>盼盼</span></button>`;
const head=()=>{const p=history.state?.prev;return `<header class="hd"><button class="bk" data-a="back">${icon('chevron-left',20)}<span>回到${NAME(p??'')}</span></button>${toggle()}</header>`};
/* 店家細節 */
const stars=r=>`<span class="stars" style="--r:${r/5*100}%" aria-hidden="true"></span>`;
function info(s,d,at){const x=status(s,d,at),row=(k,v)=>v?`<div class="rw"><dt>${k}</dt><dd>${v}</dd></div>`:'';
 return `<dl>${row(s.spot?'開放時間':'營業時間',`<b class="tx-${x.c}">${E(x.t)}</b>${x.live?` <em class="lv ${x.lc}">${x.live}</em>`:''}${x.warn?`<span class="wn">${E(x.warn)}</span>`:''}`)}
 ${row('Google 評價',s.r?`${stars(s.r)} <b>${s.r.toFixed(1)}</b>（${s.c.toLocaleString()} 則）`:'')}
 ${row(s.spot?'看什麼':'主打',E(s.sp||s.f))}${row(s.spot?'怎麼逛':'訂位',E(s.spot?s.v:s.b))}${s.spot?'':row('氛圍',E(s.v))}${row('價位',E(s.p))}${row('EL 說',s.el?`「${E(s.el)}」`:'')}${row('提醒',E(s.w))}${row('地址',E(s.a))}</dl>`}
const acts=(s,t,extra='')=>`<div class="ac"><a class="bt" href="${mapURL(s.n+' '+s.a)}" target="_blank" rel="noopener">${icon('navigation',17)}導航</a>${s.t?`<a class="bt" href="tel:${s.t.replace(/-/g,'')}">${icon('phone',17)}打電話</a>`:''}${extra}</div>`;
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
function altCard(D,s,id,d){const x=SHOPS[id],k=key(D,s)+'~'+id;return `<li class="alt${open.has(k)?' open':''}" data-k="${k}"><button class="al" data-a="fold" aria-expanded="${open.has(k)}"><span class="an">${E(x.n)}${x.r?`<i>${x.r.toFixed(1)}</i>`:''}</span><span class="af">${E(x.f)}</span>${chip(x,d,s.t)}${icon('chevron-down',18)}</button><div class="fold"><div>${info(x,d,s.t)}${acts(x,s,`<button class="bt pr" data-a="pick" data-day="${D.id}" data-s="${s.id}" data-id="${id}">${icon('shuffle',17)}換成首選</button>`)}</div></div></li>`}
function stopCard(D,s,P,d){const k=key(D,s),id=s.shop&&pickOf(D,s),x=id&&SHOPS[id],p=P.num[s.id],mine=st.picks[k]&&st.picks[k]!==s.shop;
 const list=s.alts?[s.shop,...s.alts].filter(a=>a!==id):[];const T=s.ticket&&TICKETS.find(t=>t.id===s.ticket);
 const ex=T?`<button class="bt" data-go="tickets" data-stop="${T.id}">${icon('ticket',17)}看票券</button>`:'';
 const body=x?info(x,d,s.t)+acts(x,s,ex):`${s.facts?`<dl>${s.facts.map(([a,b])=>`<div class="rw"><dt>${a}</dt><dd>${E(b)}</dd></div>`).join('')}</dl>`:''}${s.go||s.ll||T?`<div class="ac">${s.go?`<button class="bt pr" data-go="${s.go[0]}" data-stage="${s.go[1]}">${icon('list-checks',17)}${s.go[2]}</button>`:''}${s.ll?`<a class="bt" href="${T?.mapUrl||mapURL(s.ll===HOTEL_LL?'煙波城行 阿里山北門館 嘉義市東區忠孝路306號':s.map||s.ll.join(','))}" target="_blank" rel="noopener">${icon('navigation',17)}導航</a>`:''}${ex}</div>`:''}`;
 return `<li class="stop${open.has(k)?' open':''}" id="s-${s.id}" data-k="${k}"><span class="mk${p?p.h?' mh':' mp':''}" aria-hidden="true">${p&&!p.h?p.n:icon(p?'house':s.ic,p?15:14)}</span>
 <div class="cdx"><button class="cb" data-a="fold" aria-expanded="${open.has(k)}"><span class="tm">${s.t}</span><span class="kd">${icon(s.ic,15)}${s.kind}</span>${s.tbd&&!st.picks[k]?'<span class="tb">暫定</span>':''}${mine?'<span class="tb my">自己換的</span>':''}
 <span class="tt">${E(x?x.n:s.title)}${x?.r?`<i>${x.r.toFixed(1)}</i>`:''}</span><span class="ln">${E(x?x.f:s.line)}</span>${x?chip(x,d,s.t):''}<span class="cv">${icon('chevron-down',20)}</span></button>
 <div class="fold"><div>${body}</div></div>${s.tip?`<p class="tip">${E(s.tip)}</p>`:''}
 ${list.length?`<div class="alts${open.has(k+'+')?' open':''}" data-k="${k}+"><button class="ab" data-a="fold" aria-expanded="${open.has(k+'+')}">${icon('shuffle',16)}看 ${list.length} 個備選${icon('chevron-down',18)}</button><div class="fold"><ul>${list.map(a=>altCard(D,s,a,d)).join('')}</ul></div></div>`:''}</div></li>`}
function vDay(id){const d=DAYS.findIndex(x=>x.id===id),D=DAYS[d];if(!D)return vLobby();const P=pins(D,s=>s.shop?SHOPS[pickOf(D,s)].ll:s.ll,HOTEL_LL);
 return `${head()}<section class="day ${D.sky}"><div class="dh"><h1>${D.date}<small>星期${D.wd}</small></h1><p>${D.name}<br>${D.sum}</p></div>
 <div class="mc">${mapSVG(D,P)}<p>${D.map==='park'?'阿里山園區內的路線，點號碼看那一站':'點號碼看那一站，房子是飯店'}</p></div>
 <ol class="lnx"><div class="rail" aria-hidden="true"><div class="loc"><svg viewBox="0 0 30 44" width="30" height="44"><rect x="3" y="2" width="24" height="40" rx="8" fill="#c8352c"/><rect x="3" y="26" width="24" height="5" fill="#fff0d0"/><rect x="7" y="8" width="16" height="9" rx="3" fill="#ffe28a"/><circle cx="10" cy="37" r="2.4" fill="#ffe28a"/><circle cx="20" cy="37" r="2.4" fill="#ffe28a"/></svg></div></div>${D.stops.map(s=>stopCard(D,s,P,d)).join('')}</ol>
 <p class="nt">營業時間和評分是 12/27 查的，元旦連假可能會變，重要的店先打電話。</p>
 <nav class="pn">${d?`<button data-go="day/${DAYS[d-1].id}">前一天 ${DAYS[d-1].date}</button>`:'<span></span>'}${DAYS[d+1]?`<button data-go="day/${DAYS[d+1].id}">下一天 ${DAYS[d+1].date}</button>`:''}</nav></section>`}
/* 特別餐廳 */
function vSpecial(){return `${head()}<section class="pg"><h1>特別餐廳</h1><p class="ld">要先訂位，或先打電話比較好的店。聯絡好就打勾，時間和名字記在下面。</p>
 ${SPECIAL.map(g=>`<h2>${g.g}</h2><ul class="sl">${g.list.map(x=>{const s=SHOPS[x.s],k='sp~'+x.s+x.d,id=x.s+x.d,D=DAYS[x.d],S=D.stops.find(q=>q.id===x.stop);return `<li class="alt sc${open.has(k)?' open':''}${st.done[id]?' dn':''}" data-k="${k}"><div class="sr"><button class="ck" role="checkbox" aria-checked="${!!st.done[id]}" aria-label="${E(s.n)}聯絡好了" data-a="done" data-id="${id}">${icon('check',18)}</button><button class="al" data-a="fold" aria-expanded="${open.has(k)}"><span class="an">${E(s.n)}${s.r?`<i>${s.r.toFixed(1)}</i>`:''}</span><span class="af">${E(x.act)}</span>${chip(s,x.d)}${icon('chevron-down',18)}</button></div>
 <div class="qa">${s.t?`<a class="bt pr" href="tel:${s.t.replace(/-/g,'')}">${icon('phone',17)}${s.t}</a>`:''}<button class="bt" data-go="day/${D.id}" data-stop="${S.id}">看 ${D.date} ${S.kind}</button></div>
 <div class="fold"><div>${info(s,x.d)}${acts({...s,t:''},S)}</div></div><input class="mi" data-memo="${id}" value="${E(st.memo[id]||'')}" placeholder="訂位時間、名字、人數" aria-label="${E(s.n)}的訂位備註"></li>`}).join('')}</ul>`).join('')}</section>`}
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
 <p class="nt">打勾記在這支手機裡，關掉再開也還在。右上角可以切換另一個人的清單。</p></section>`}
/* 票券 */
function vTickets(){const n=tw();return `${head()}<section class="pg tk"><h1>票券</h1><p class="ld">把 QR code 截圖或 PDF 放進來，山上沒訊號也打得開。檔案只存在這支手機，不會上傳。</p>
 ${DAYS.map((D,d)=>`<h2>${D.date} 星期${D.wd}</h2>${TICKETS.filter(t=>t.day===d).map(t=>`<article class="tc d${d}" id="t-${t.id}"><div class="tp"><span class="ti">${icon(t.ic,20)}${E(t.name)}</span><b>${t.t}</b></div>
 <div class="ft"><span>${E(t.from)}</span>${icon('arrow-right',22)}<span>${E(t.to)}</span></div>
 <dl><div class="rw"><dt>時間</dt><dd>${E(t.when)}</dd></div><div class="rw"><dt>地點</dt><dd>${E(t.place)}</dd></div><div class="rw"><dt>要帶</dt><dd>${E(t.bring)}</dd></div></dl>
 ${t.todo?`<button class="td" role="checkbox" aria-checked="${!!st.done['t-'+t.id]}" data-a="tdone" data-id="t-${t.id}"><span class="bx">${icon('check',16)}</span>${E(t.todo)}</button>`:''}
 <div class="fs" data-files="${t.id}"></div>
 <div class="ac"><label class="bt pr">${icon('qr-code',17)}放 QR code 或 PDF<input type="file" accept="image/*,application/pdf" multiple data-up="${t.id}"></label>${t.map||t.mapUrl?`<a class="bt" href="${t.mapUrl||mapURL(t.map)}" target="_blank" rel="noopener">${icon('navigation',17)}導航</a>`:''}${t.tel?`<a class="bt" href="tel:${t.tel.replace(/-/g,'')}">${icon('phone',17)}打電話</a>`:''}${(t.links||[]).map(([a,b])=>`<a class="bt" href="${b}" target="_blank" rel="noopener">${icon('link',17)}${a}</a>`).join('')}</div>
 <input class="mi" data-memo="t-${t.id}" value="${E(st.memo['t-'+t.id]||'')}" placeholder="訂位代號、座位（只存這支手機）" aria-label="${E(t.name)}備註"></article>`).join('')}`).join('')}</section>`}
async function paintFiles(){try{fileList=await files.all()}catch{return}urls.forEach(URL.revokeObjectURL);urls=[];$$('[data-files]').forEach(el=>{el.innerHTML=fileList.filter(f=>f.ticket===el.dataset.files).sort((a,b)=>a.ts-b.ts).map(f=>{const u=URL.createObjectURL(new Blob([f.pages[0]],{type:'image/png'}));urls.push(u);return `<button data-a="view" data-id="${f.id}" aria-label="打開${E(f.name)}"><img src="${u}" alt=""><span>${E(f.name)}</span></button>`}).join('')})}
function viewer(id){const f=fileList.find(x=>x.id===id);if(!f)return;const T=TICKETS.find(t=>t.id===f.ticket),us=f.pages.map(p=>URL.createObjectURL(new Blob([p],{type:'image/png'})));const d=document.createElement('dialog');d.className='vw';d.innerHTML=`<header><b>${E(T.name)}</b><button data-x aria-label="關閉">${icon('x',24)}</button></header><div>${us.map(u=>`<img src="${u}" alt="${E(f.name)}">`).join('')}</div><footer><span>${E(T.when)}</span><button class="bt" data-d>${icon('trash-2',17)}刪除檔案</button></footer>`;document.body.append(d);d.showModal();let sure=0,wl;navigator.wakeLock?.request('screen').then(w=>wl=w).catch(()=>{});
 d.addEventListener('click',async e=>{if(e.target.closest('[data-x]'))d.close();const b=e.target.closest('[data-d]');if(b){if(!sure){sure=1;b.lastChild.textContent='再點一次就刪除';return}await files.del(id);d.close();paintFiles();toast('已刪除')}});d.addEventListener('close',()=>{us.forEach(URL.revokeObjectURL);wl?.release?.();d.remove()})}
let toT;function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(toT);toT=setTimeout(()=>t.classList.remove('on'),2600)}
/* 繪製 */
function paint(){const [a,b]=cur().split('/');document.body.dataset.who=st.who;view.innerHTML=a==='day'?vDay(b):a==='special'?vSpecial():a==='bag'?vBag():a==='tickets'?vTickets():vLobby();
 $$('.fold',view).forEach(f=>f.inert=!f.parentElement.classList.contains('open'));$$('#nav button').forEach(n=>n.setAttribute('aria-current',(n.dataset.go===(a==='day'||a==='special'?'':a))?'page':'false'));
 if(a==='tickets')paintFiles();document.title=(NAME(cur())==='行程大廳'?'':NAME(cur())+'｜')+'嘉義三日';
 lobby?.stop();if(!['day','special','bag','tickets'].includes(a)){const c=$('#cv');if(flat)poser();else if(lobby){c.replaceWith(lobby.cv);lobby.start()}else{try{lobby=createLobby(c,st.who,say);lobby.cv=c;lobby.start();setTimeout(say,900)}catch(e){console.warn(e);flat=true;poser()}}}}
const poser=()=>{const g=$('.stg');if(!g)return;$('#cv')?.remove();$('.pose')?.remove();const i=document.createElement('button');i.className='pose';i.setAttribute('aria-label',WHO[st.who]+'，點一下會說話');i.innerHTML=`<img src="hero-${st.who}.webp" alt="">`;i.onclick=say;g.prepend(i)};
function render(o={}){const calm=matchMedia('(prefers-reduced-motion: reduce)').matches,d=dir;edit=false;if(o.stage)stage=o.stage;paint();
 const D=DAYS.find(x=>cur()==='day/'+x.id),n=tw();
 if(o.stop)focusStop(o.stop,true);else if(o.y!==undefined)scrollTo(0,o.y);else{scrollTo(0,0);if(D&&D.iso===n.iso){const s=[...D.stops].reverse().find(x=>M(x.t)<=n.m);if(s)$('#s-'+s.id)?.scrollIntoView({block:'center'})}}
 if(!calm)view.animate(d?[{transform:`translateX(${d*42}px)`,opacity:0},{transform:'none',opacity:1}]:[{opacity:0},{opacity:1}],{duration:d?300:180,easing:'cubic-bezier(.2,.8,.2,1)'});dir=0}
function focusStop(id,now_){const el=$('#s-'+id)||$('#t-'+id);if(!el)return;if(el.classList.contains('stop')&&!el.classList.contains('open'))setFold(el,true);const y=el.getBoundingClientRect().top+scrollY-76;scrollTo({top:y,behavior:now_?'instant':'smooth'});el.classList.add('hit');setTimeout(()=>el.classList.remove('hit'),1400)}
function setFold(el,on){el.classList.toggle('open',on);open[on?'add':'delete'](el.dataset.k);const f=el.classList.contains('stop')?el.querySelector('.cdx>.fold'):el.querySelector(':scope>.fold');f.inert=!on;const b=el.classList.contains('stop')?el.querySelector('.cb'):el.querySelector('[data-a=fold]');b.setAttribute('aria-expanded',on)}
const keep=f=>{const y=scrollY;f();paint();scrollTo(0,y)};
let rs=0;
document.addEventListener('click',e=>{const pin=e.target.closest('[data-pin]');if(pin)return focusStop(pin.dataset.pin);
 const g=e.target.closest('[data-go]');if(g)return go(g.dataset.go,{tab:g.closest('#nav'),stop:g.dataset.stop,stage:g.dataset.stage});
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
 else if(a==='view')viewer(id)});
document.addEventListener('keydown',e=>{const p=e.target.closest?.('[data-pin]');if(p&&(e.key==='Enter'||e.key===' ')){e.preventDefault();focusStop(p.dataset.pin)}});
document.addEventListener('submit',e=>{e.preventDefault();const f=e.target;if(f.dataset.f==='add'){const n=f.n.value.trim();if(!n)return f.n.focus();const w=st.who,all=items(stage,w).flatMap(x=>x[1]);if(all.includes(n))return toast('清單裡已經有了');const h=st.hide[w]?.[stage];if(h?.includes(n))h.splice(h.indexOf(n),1);else((st.custom[w]??={})[stage]??=[]).push(n);save();keep(()=>{});toast(`已加進：${n}`)}});
document.addEventListener('input',e=>{const m=e.target.dataset?.memo;if(m){st.memo[m]=e.target.value;save()}});
document.addEventListener('change',async e=>{const t=e.target.dataset?.up;if(!t)return;const fs=[...e.target.files];e.target.value='';navigator.storage?.persist?.();for(const f of fs){toast(`正在放進：${f.name}`);try{const pages=await importFile(f);await files.put({id:Date.now()+'-'+Math.random().toString(36).slice(2,7),ticket:t,name:f.name,pages,ts:Date.now()});toast('放好了，點圖就能打開')}catch(x){console.warn(x);toast(x?.name==='PasswordException'?'這份 PDF 有密碼，改放截圖':'這個檔案打不開，改放截圖試試')}}paintFiles()});
document.addEventListener('visibilitychange',()=>{if(!lobby)return;document.hidden?lobby.stop():lobby.cv.isConnected&&lobby.start()});
render();
if('serviceWorker' in navigator&&location.protocol==='https:'||qs.has('sw'))navigator.serviceWorker?.register('sw.js').catch(()=>{});
window.__trip={lobby:()=>lobby,st};
