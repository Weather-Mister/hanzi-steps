// Runs public/push-sw.js against a fake browser: one online visit, then no
// connection at all. Every part of the app must still open from the cache.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const source=fs.readFileSync(new URL('../public/push-sw.js',import.meta.url),'utf8');
const SCOPE='https://example.test/hanzi-steps/';

const site={
 '':{body:'<!doctype html><script type="module" src="/hanzi-steps/assets/index-a.js"></script><link rel="stylesheet" href="/hanzi-steps/assets/index-a.css">',type:'text/html'},
 'asset-manifest.json':{body:JSON.stringify({assets:['assets/index-a.js','assets/index-a.css','assets/writer-a.js','assets/course-a.js'],files:['pwa-v3-192.png','manifest.webmanifest','extras/flags/jp.svg']}),type:'application/json'},
 'assets/index-a.js':{body:'app',type:'text/javascript'},
 'assets/index-a.css':{body:'css',type:'text/css'},
 'assets/writer-a.js':{body:'writer',type:'text/javascript'},
 'assets/course-a.js':{body:'course',type:'text/javascript'},
 'pwa-v3-192.png':{body:'png',type:'image/png'},
 'manifest.webmanifest':{body:'{}',type:'application/manifest+json'},
 'extras/flags/jp.svg':{body:'<svg/>',type:'image/svg+xml'},
};

function createWorker(){
 let online=true;const requested=[];
 const stores=new Map();
 const keyOf=input=>typeof input==='string'?input:input.url;
 const caches={
  async open(name){
   if(!stores.has(name))stores.set(name,new Map());
   const store=stores.get(name);
   return {
    async match(input){const hit=store.get(keyOf(input));return hit?hit.clone():undefined},
    async put(input,response){store.set(keyOf(input),response.clone())},
    async keys(){return [...store.keys()].map(url=>({url}))},
    async delete(input){return store.delete(keyOf(input))},
   };
  },
  async keys(){return [...stores.keys()]},
  async delete(name){return stores.delete(name)},
 };
 async function fetch(input){
  const url=keyOf(input);requested.push(url);
  if(!online)throw new TypeError('Failed to fetch');
  if(!url.startsWith(SCOPE))return new Response('cdn',{status:200});
  const file=site[url.slice(SCOPE.length).replace(/^index\.html$/,'')];
  if(!file)return new Response('missing',{status:404,headers:{'content-type':'text/plain'}});
  const response=new Response(file.body,{status:200,headers:{'content-type':file.type}});
  Object.defineProperty(response,'type',{value:'basic'});
  return response;
 }
 const listeners={};
 const self={
  registration:{scope:SCOPE,showNotification(){}},
  clients:{async claim(){},async matchAll(){return []}},
  async skipWaiting(){},
  addEventListener(type,fn){listeners[type]=fn},
 };
 vm.runInNewContext(source,{self,caches,fetch,Request,Response,URL,Set,Map,Promise,setTimeout,clearTimeout,Error,TypeError,JSON,Array,console});
 async function dispatch(type,extra={}){
  const waits=[];let responded;
  const event={...extra,waitUntil(p){waits.push(Promise.resolve(p).catch(()=>{}))},respondWith(p){responded=Promise.resolve(p)}};
  listeners[type](event);
  const response=responded?await responded:undefined;
  await Promise.all(waits);
  return response;
 }
 const get=(path,mode='no-cors')=>dispatch('fetch',{request:{method:'GET',url:SCOPE+path,mode}});
 return {dispatch,get,setOnline:value=>{online=value},requested,stores};
}

test('after one online visit the whole app opens with no connection',async()=>{
 const worker=createWorker();
 await worker.dispatch('install');
 await worker.dispatch('activate');
 worker.setOnline(false);
 const page=await worker.get('','navigate');
 assert.ok(page,'the app page is served');
 assert.match(await page.text(),/index-a\.js/);
 for(const path of ['assets/index-a.js','assets/index-a.css','assets/writer-a.js','assets/course-a.js','pwa-v3-192.png','manifest.webmanifest','extras/flags/jp.svg']){
  const response=await worker.get(path);
  assert.ok(response?.ok,path+' is served offline');
 }
});

test('the worker reports ready offline once everything is saved',async()=>{
 const worker=createWorker();
 const ask=async()=>{let answer;await worker.dispatch('message',{data:{type:'offline-status'},ports:[{postMessage(value){answer=value?.ready}}]});return answer};
 assert.equal(await ask(),false);
 await worker.dispatch('install');
 assert.equal(await ask(),true);
 worker.setOnline(false);
 assert.equal(await ask(),true);
});

test('a broken network answer opens the saved app instead',async()=>{
 const worker=createWorker();
 await worker.dispatch('install');
 const original=site[''];
 site['']={body:'portal',type:'text/plain'};
 try{
  const page=await worker.get('','navigate');
  assert.match(await page.text(),/index-a\.js/);
 }finally{site['']=original}
});

test('handwriting data fetched from the stroke CDN is kept for offline use',async()=>{
 const worker=createWorker();
 const url='https://cdn.jsdelivr.net/npm/hanzi-writer-data@2.0/x.json';
 const first=await worker.dispatch('fetch',{request:{method:'GET',url,mode:'cors'}});
 assert.ok(first.ok);
 worker.setOnline(false);
 const again=await worker.dispatch('fetch',{request:{method:'GET',url,mode:'cors'}});
 assert.equal(await again.text(),'cdn');
});
