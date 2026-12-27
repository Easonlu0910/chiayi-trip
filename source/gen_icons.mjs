import fs from 'fs';
const src=fs.readFileSync('src/icons.js','utf8');const names=eval(src.match(/names=(\[.*?\])/s)[1]);
const o={};for(const n of names){o[n]=fs.readFileSync(`node_modules/lucide-static/icons/${n}.svg`,'utf8').replace(/<!--.*?-->/gs,'').replace(/<svg[^>]*>|<\/svg>/g,'').replace(/\s+/g,' ').trim()}
fs.writeFileSync('src/icons.gen.js','export const I='+JSON.stringify(o));
