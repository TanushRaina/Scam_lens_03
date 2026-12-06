import { mkdirSync, rmSync, cpSync, readdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
const dist=resolve('dist');rmSync(dist,{recursive:true,force:true});mkdirSync(dist,{recursive:true});
const local=resolve('node_modules/typescript/bin/tsc');const exe=existsSync(local)?process.execPath:'tsc';const args=existsSync(local)?[local]:[];
const cmd=spawnSync(exe,[...args,'-p','tsconfig.workspace.json'],{stdio:'inherit',shell:process.platform==='win32'&&!existsSync(local)});if(cmd.status!==0)process.exit(cmd.status||1);
function files(dir){return readdirSync(dir,{withFileTypes:true}).flatMap(x=>x.isDirectory()?files(join(dir,x.name)):[join(dir,x.name)]);}
for(const f of files(dist).filter(f=>f.endsWith('.js'))){let s=readFileSync(f,'utf8');s=s.replace(/(from\s+['"])(\.\.?\/[^'"]+)(['"])/g,(m,a,p,z)=>{const target=resolve(f,'..',p);return a+p+(existsSync(target+'.js')?'.js':existsSync(join(target,'index.js'))?'/index.js':'')+z;});writeFileSync(f,s);}
// TSC emits worker in web/; keep it there and reference it from the root.
for(const f of ['index.html','app.js','styles.css','icon.svg','icon-192.png','icon-512.png','manifest.webmanifest','_headers'])cpSync(join('web',f),join(dist,f));
const app=join(dist,'app.js');writeFileSync(app,readFileSync(app,'utf8').replace("new Worker('./worker.js'","new Worker('./web/worker.js'"));
const assets=files(dist).filter(p=>!p.endsWith('/_headers')&&!p.endsWith('\\_headers')).map(p=>'./'+p.slice(dist.length+1).replaceAll('\\','/')).sort();const hash=createHash('sha256');for(const p of assets)hash.update(readFileSync(join(dist,p)));const version='scamlens-workspace-'+hash.digest('hex').slice(0,16);
writeFileSync(join(dist,'sw.js'),`const CACHE=${JSON.stringify(version)};const ASSETS=${JSON.stringify(assets)};self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS))));self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('scamlens-workspace-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||!u.pathname.startsWith(new URL(self.registration.scope).pathname))return;if(e.request.mode==='navigate'){e.respondWith(caches.open(CACHE).then(c=>c.match('./index.html')).then(r=>r||fetch(e.request)));return;}e.respondWith(caches.open(CACHE).then(c=>c.match(e.request)).then(r=>r||fetch(e.request)));});`);
console.log(`Built ${assets.length} assets in dist/ (${version}).`);
