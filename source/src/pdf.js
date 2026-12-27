import * as P from 'pdfjs-dist/legacy/build/pdf.mjs';
P.GlobalWorkerOptions.workerSrc=new URL('pdf.worker.js',document.baseURI).href;
export async function pdfPages(buf,toBuf){const base=new URL('.',document.baseURI).href;const d=await P.getDocument({data:buf,cMapUrl:base+'cmaps/',cMapPacked:true,standardFontDataUrl:base+'fonts-pdf/'}).promise;const out=[];
 for(let i=1;i<=Math.min(d.numPages,12);i++){const p=await d.getPage(i),v0=p.getViewport({scale:1}),v=p.getViewport({scale:Math.min(3,1800/Math.max(v0.width,v0.height)*1)});const c=document.createElement('canvas');c.width=v.width;c.height=v.height;await p.render({canvas:c,canvasContext:c.getContext('2d'),viewport:v}).promise;out.push(await toBuf(c))}return out}
