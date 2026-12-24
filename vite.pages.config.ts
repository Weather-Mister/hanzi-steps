import {defineConfig,type Plugin} from 'vite';
import react from '@vitejs/plugin-react';
import {fileURLToPath} from 'node:url';
import fs from 'node:fs';
const cloudflare=Boolean(process.env.VITE_HANZI_API_URL);
const local=(path:string)=>fileURLToPath(new URL(path,import.meta.url));
// Lists every built asset so the offline worker can keep exactly the current
// release cached (including chunks that only load on demand) and drop old ones.
const assetManifest=():Plugin=>({
 name:'hanzi-asset-manifest',
 apply:'build',
 generateBundle(_options,bundle){
  const assets=Object.keys(bundle).filter(file=>file.startsWith('assets/')&&!file.endsWith('.map')).sort();
  // Icons, the app manifest and the country flags live in public/, outside the
  // bundle. They are listed too, so the whole app is ready offline after one visit.
  const publicDir=local('./public/');
  const walk=(dir:string):string[]=>fs.readdirSync(publicDir+dir,{withFileTypes:true}).flatMap(entry=>entry.isDirectory()?walk(dir+entry.name+'/'):[dir+entry.name]);
  const files=walk('').filter(file=>/\.(png|svg|ico|webmanifest)$/.test(file)).sort();
  this.emitFile({type:'asset',fileName:'asset-manifest.json',source:JSON.stringify({assets,files})});
 },
});
export default defineConfig({
 base:'/hanzi-steps/',
 plugins:[react(),assetManifest()],
 resolve:{alias:[
  {find:'./progress-transport',replacement:local(cloudflare?'./pages/cloudflare-progress.ts':'./pages/progress-transport.ts')},
  ...(cloudflare?[{find:'./backend',replacement:local('./pages/cloudflare-backend.ts')},{find:'@/pages/backend',replacement:local('./pages/cloudflare-backend.ts')}]:[]),
  {find:'@',replacement:local('./')},
 ]},
 build:{
  outDir:'dist-pages',emptyOutDir:true,
  // Split the libraries and the large course data away from the app code, so
  // they download in parallel and stay cached across releases that only
  // change the app.
  rolldownOptions:{output:{codeSplitting:{groups:[
   {name:'vendor',test:/node_modules/,priority:30},
   {name:'strokes',test:/lib[\\/]stroke-data\.json/,priority:25},
   {name:'dictionary',test:/lib[\\/](character-common-words|character-meanings|vocabulary-lookup)/,priority:20},
   {name:'course',test:/[\\/]course[\\/]/,priority:10},
  ]}}},
 },
 server:{host:'0.0.0.0'},
});
