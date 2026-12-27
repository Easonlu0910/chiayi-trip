const names=['train-front','bus','motorbike','luggage','soup','utensils','camera','bed-double','coffee','cup-soda','moon','ice-cream-cone','gift','list-checks','car-taxi-front','ticket','footprints','music','sunrise','tram-front','trees','tree-pine','donut','bath','phone','navigation','star','chevron-down','chevron-left','check','plus','x','trash-2','refresh-ccw','house','link','file-text','qr-code','pencil','calendar-check','shuffle','arrow-right'];
import * as raw from './icons.gen.js';
export const icon=(n,s=20)=>`<svg class="ic" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${raw.I[n]||''}</svg>`;
export {names};
