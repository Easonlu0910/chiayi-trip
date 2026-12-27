set -e
python3 build_data.py >/dev/null; python3 build_park.py >/dev/null; node gen_icons.mjs
rm -rf dist; mkdir dist; cp -r public/* dist/
npx esbuild src/app.js --bundle --splitting --format=esm --minify --target=es2020,safari15 --outdir=dist --log-level=warning
cp node_modules/pdfjs-dist/legacy/build/pdf.worker.min.mjs dist/pdf.worker.js; cp -r node_modules/pdfjs-dist/cmaps dist/cmaps; cp -r node_modules/pdfjs-dist/standard_fonts dist/fonts-pdf
node -e "
const fs=require('fs');eval(fs.readFileSync('src/icons.gen.js','utf8').replace('export const I','globalThis.I'));
const ic=(n,s)=>'<svg class=\"ic\" width=\"'+s+'\" height=\"'+s+'\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">'+I[n]+'</svg>';
let h=fs.readFileSync('dist/index.html','utf8').replace('NAV1',ic('list-checks',25)).replace('NAV2',ic('tram-front',33)).replace('NAV3',ic('ticket',25));fs.writeFileSync('dist/index.html',h)"
python3 - <<'P'
import glob,subprocess
t=''.join(open(f,encoding='utf8').read() for f in glob.glob('src/*.js*')+['public/index.html','public/style.css'])
t+=''.join(chr(i) for i in range(32,127))+'，。、；：？！（）「」…％＋－'
open('/tmp/chars.txt','w').write(''.join(sorted(set(t))))
subprocess.run(['pyftsubset','/tmp/huninn.ttf','--text-file=/tmp/chars.txt','--flavor=woff2','--layout-features=*','--output-file=dist/huninn.woff2'],check=True)
P
cat > dist/manifest.webmanifest <<'J'
{"name":"嘉義三日","short_name":"嘉義三日","start_url":"./","scope":"./","display":"standalone","background_color":"#7cc0d8","theme_color":"#7cc0d8","lang":"zh-Hant","icons":[{"src":"icon-192.png","sizes":"192x192","type":"image/png"},{"src":"icon-512.png","sizes":"512x512","type":"image/png","purpose":"any"}]}
J
cp assets/icon-*.png dist/ 2>/dev/null || true
touch dist/.nojekyll
node -e "
const fs=require('fs'),c=require('crypto');const f=fs.readdirSync('dist').filter(x=>/\.(js|css|woff2|png|webp|webmanifest|html)$/.test(x)&&x!=='sw.js');f.push(...fs.readdirSync('dist/ph').map(x=>'ph/'+x));const h=c.createHash('md5');f.forEach(x=>h.update(fs.readFileSync('dist/'+x)));const v=h.digest('hex').slice(0,8);
fs.writeFileSync('dist/sw.js','const V=\"trip-'+v+'\",F='+JSON.stringify(['./',...f.filter(x=>x!=='index.html')])+';\nself.addEventListener(\"install\",e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:\"reload\"})))).then(()=>self.skipWaiting())));\nself.addEventListener(\"activate\",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith(\"trip-\")&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));\nself.addEventListener(\"fetch\",e=>{const u=new URL(e.request.url);if(e.request.method!==\"GET\"||u.origin!==location.origin)return;if(e.request.mode===\"navigate\"&&(u.pathname.endsWith(\"/\")||u.pathname.endsWith(\"index.html\"))){e.respondWith(caches.match(\"./\").then(r=>r||fetch(e.request)));return}e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(n=>{if(n.ok){const k=n.clone();caches.open(V).then(c=>c.put(e.request,k))}return n})))});');console.log(v)"
du -sh dist; ls -la dist | awk '{print $5,$9}'
