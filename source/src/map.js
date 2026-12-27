import {icon} from './icons.js';
const IN={city:([a,o])=>o>120.43&&o<120.49,park:([a,o])=>o>120.795};
export function pins(day,llOf,hotel){let n=0;const out=[],num={};
 day.stops.forEach(s=>{const ll=llOf(s);if(!ll||!IN[day.map](ll))return;const h=ll[0]===hotel[0];let p=out.find(q=>Math.hypot(q.ll[0]-ll[0],q.ll[1]-ll[1])<.00012);if(!p){p={ll,h,n:h?0:++n,ids:[]};out.push(p)}p.ids.push(s.id);num[s.id]=p});
 return {out,num,seq:day.stops.map(s=>num[s.id]).filter(Boolean).filter((p,i,a)=>p!==a[i-1])}}
export function mapSVG(day,P){const W=346,H=day.map==='park'?236:222,pad=30;
 const deco=day.map==='city'?[[23.4791,120.4412]]:[];
 const all=[...P.out.map(p=>p.ll),...deco],la=all.map(a=>a[0]),lo=all.map(a=>a[1]),kx=.917;
 const minA=Math.min(...la),maxA=Math.max(...la),minO=Math.min(...lo),maxO=Math.max(...lo);
 const sx=(W-pad*2)/((maxO-minO)*kx),sy=(H-pad*2-6)/(maxA-minA);
 const xy=([a,o])=>[pad+(o-minO)*kx*sx,pad+6+(maxA-a)*sy];
 P.out.forEach(p=>{[p.x,p.y]=xy(p.ll);p.x0=p.x;p.y0=p.y});
 for(let k=0;k<160;k++)for(let i=0;i<P.out.length;i++)for(let j=i+1;j<P.out.length;j++){const a=P.out[i],b=P.out[j];let dx=b.x-a.x||.1,dy=b.y-a.y||.1,d=Math.hypot(dx,dy);if(d<27){const m=(27-d)/2/d;a.x-=dx*m;a.y-=dy*m;b.x+=dx*m;b.y+=dy*m}for(const q of [a,b]){q.x=Math.max(16,Math.min(W-16,q.x));q.y=Math.max(18,Math.min(H-16,q.y))}}
 let d='';P.seq.forEach((p,i)=>{if(!i){d=`M${p.x.toFixed(1)} ${p.y.toFixed(1)}`;return}const q=P.seq[i-1],mx=(p.x+q.x)/2,my=(p.y+q.y)/2,nx=-(p.y-q.y)*.16,ny=(p.x-q.x)*.16;d+=`Q${(mx+nx).toFixed(1)} ${(my+ny).toFixed(1)} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`});
 let bg='';
 if(day.map==='city'){const [rx]=xy([0,120.4405]),[sx0,sy0]=xy([23.4791,120.4412]);const [nx,n1]=xy([23.4806,120.4492]),[,n2]=xy([23.4764,120.4492]);const [gx,gy]=xy([23.4822,120.4676]);
  bg=`<path d="M${rx-6} 0V${H}" class="mr"/><path d="M${rx-6} 0V${H}" class="mr2"/><rect x="${nx-9}" y="${n1}" width="18" height="${n2-n1}" rx="9" class="mn"/><ellipse cx="${Math.min(gx,W-44)}" cy="${gy}" rx="34" ry="22" class="mg"/><text x="${Math.min(gx,W-44)}" y="${gy+4}" text-anchor="middle" class="mt">嘉義公園</text><text x="${rx+4}" y="${H-9}" class="mt">火車站</text>`}
 else bg=`<ellipse cx="120" cy="62" rx="92" ry="44" class="mg"/><ellipse cx="292" cy="196" rx="46" ry="26" class="mg"/><ellipse cx="60" cy="196" rx="52" ry="26" class="mn"/><text x="292" y="224" text-anchor="middle" class="mt">祝山</text><text x="66" y="229" text-anchor="middle" class="mt">大門、商店區</text><text x="96" y="22" text-anchor="middle" class="mt">神木區</text>`;
 return `<svg class="map" viewBox="0 0 ${W} ${H}" role="group" aria-label="${day.date} 路線圖">${bg}<path d="${d}" class="ml0"/><path d="${d}" class="ml" pathLength="1"/>${P.out.map(p=>`<g class="pin${p.h?' ph':''}" data-pin="${p.ids[0]}" role="button" tabindex="0" aria-label="第 ${p.n||''} 站"><circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="17" fill="transparent"/><circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="12.5" class="pc"/>${p.h?`<g transform="translate(${p.x-7.5} ${p.y-8})">${icon('house',15)}</g>`:`<text x="${p.x.toFixed(1)}" y="${(p.y+4.6).toFixed(1)}" text-anchor="middle">${p.n}</text>`}</g>`).join('')}</svg>`}
