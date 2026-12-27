const K='chiayi-trip-v1';let mem={};
try{mem=JSON.parse(localStorage.getItem(K)||'{}')}catch{}
export const st=Object.assign({who:'qin',picks:{},pack:{},custom:{},hide:{},done:{},memo:{}},mem);
export const save=()=>{try{localStorage.setItem(K,JSON.stringify(st));return true}catch{return false}};
let dbp;const db=()=>dbp||(dbp=new Promise((ok,no)=>{const r=indexedDB.open('chiayi-files',1);r.onupgradeneeded=()=>r.result.createObjectStore('f',{keyPath:'id'});r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)}));
const tx=(m,f)=>db().then(d=>new Promise((ok,no)=>{const t=d.transaction('f',m),q=f(t.objectStore('f'));t.oncomplete=()=>ok(q.result);t.onerror=t.onabort=()=>no(t.error)}));
export const files={all:()=>tx('readonly',s=>s.getAll()),put:o=>tx('readwrite',s=>s.put(o)),del:id=>tx('readwrite',s=>s.delete(id))};
const toBuf=(cv)=>new Promise(r=>cv.toBlob(b=>b.arrayBuffer().then(r),'image/png'));
export async function importFile(f){
 if(f.type==='application/pdf'||/\.pdf$/i.test(f.name)){
  const {pdfPages}=await import('./pdf.js');return pdfPages(await f.arrayBuffer(),toBuf)}
 const url=URL.createObjectURL(f);
 try{const im=await new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=()=>no(new Error('img'));i.src=url});
  const k=Math.min(1,2400/Math.max(im.naturalWidth,im.naturalHeight)),c=document.createElement('canvas');c.width=Math.round(im.naturalWidth*k);c.height=Math.round(im.naturalHeight*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);return [await toBuf(c)]}finally{URL.revokeObjectURL(url)}}
