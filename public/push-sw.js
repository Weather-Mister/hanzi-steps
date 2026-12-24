self.addEventListener('push',event=>{
 let payload={};
 try{payload=event.data?event.data.json():{}}catch{payload={body:event.data?.text()||''}}
 const title=payload.title||'Hanzi Steps';
 const options={
  body:payload.body||'A little Chinese is waiting for you.',
  tag:payload.tag||'hanzi-steps',
  icon:new URL('pwa-v3-192.png',self.registration.scope).href,
  badge:new URL('pwa-v3-192.png',self.registration.scope).href,
  data:payload.data||{url:'./'},
 };
 event.waitUntil(self.registration.showNotification(title,options));
});

self.addEventListener('notificationclick',event=>{
 event.notification.close();
 const target=new URL(event.notification.data?.url||'./',self.registration.scope).href;
 event.waitUntil((async()=>{
  const windows=await self.clients.matchAll({type:'window',includeUncontrolled:true});
  for(const client of windows){
   if('focus' in client){
    // navigate() throws for a window this worker doesn't control yet; still focus it.
    try{if('navigate' in client)await client.navigate(target)}catch{}
    return client.focus();
   }
  }
  return self.clients.openWindow(target);
 })());
});

// ---------------------------------------------------------------------------
// Offline + instant launch.
// - The app page is fetched from the network first, so a new release always
//   wins when online. If the network takes more than 6 s, or there is none, the
//   last saved page opens instead, and the download still finishes and is saved.
// - Built assets have hashed names. asset-manifest.json lists every asset of the
//   current release; they are all cached (including chunks that only load on
//   demand, like handwriting) and assets of older releases are removed.
// - Only same-origin GET requests inside this scope are touched. Progress sync
//   and every other API call go straight to the network.
// ---------------------------------------------------------------------------
const CACHE_PREFIX='hanzi-steps-offline-';
const CACHE=CACHE_PREFIX+'v2';
// The app asks whether everything it needs is saved, to show "Ready offline".
self.addEventListener('message',event=>{
 if(event.data?.type!=='offline-status')return;
 event.waitUntil((async()=>{
  let ready=false;
  try{
   if(syncing)await syncing;
   const cache=await caches.open(CACHE);
   if(await cache.match(shellUrl())){
    const response=await fetch(manifestUrl(),{cache:'no-store'}).catch(()=>null);
    if(response?.ok){
     const {assets}=await response.json();
     ready=true;
     for(const path of assets)if(!await cache.match(new URL(path,scopeUrl()).href)){ready=false;break}
    }else{
     // Offline: the saved page only replaced the old one once all its assets were stored.
     ready=true;
    }
   }
  }catch{}
  event.ports[0]?.postMessage({ready});
 })());
});
const scopeUrl=()=>new URL(self.registration.scope);
const shellUrl=()=>scopeUrl().href;
const manifestUrl=()=>new URL('asset-manifest.json',scopeUrl()).href;
const isAppPage=url=>{const scope=scopeUrl().pathname;return url.pathname===scope||url.pathname===scope+'index.html'};
const isHtml=response=>(response.headers.get('content-type')||'').includes('text/html');

let syncing=null;
// Download the release's assets first. The new page is cached, and old
// assets removed, only once every asset it needs is safely stored, so an
// offline launch never gets a page whose scripts are missing.
async function syncAssets(shell){
 if(syncing)return syncing.then(()=>syncAssets(shell));
 syncing=(async()=>{
  const response=await fetch(manifestUrl(),{cache:'no-store'});
  if(!response.ok)throw new Error('manifest');
  const {assets,files}=await response.json();
  if(!Array.isArray(assets))throw new Error('manifest');
  const cache=await caches.open(CACHE);
  const wanted=new Set(assets.map(path=>new URL(path,scopeUrl()).href));
  // Icons and flags: cached once and refreshed in the background when used,
  // so a flight never meets a missing picture.
  if(Array.isArray(files))for(const path of files){
   const href=new URL(path,scopeUrl()).href;
   if(await cache.match(href))continue;
   try{const file=await fetch(href);if(file.ok)await cache.put(href,file)}catch{}
  }
  let html='';
  if(shell){
   html=await shell.clone().text();
   for(const match of html.matchAll(/(?:src|href)="([^"]*\/assets\/[^"]+)"/g))wanted.add(new URL(match[1],scopeUrl()).href);
  }
  for(const href of wanted){
   if(await cache.match(href))continue;
   const asset=await fetch(href);
   if(!asset.ok)throw new Error('asset');
   await cache.put(href,asset);
  }
  if(shell)await cache.put(shellUrl(),shell);
  for(const request of await cache.keys()){
   const url=new URL(request.url);
   if(url.pathname.startsWith(scopeUrl().pathname+'assets/')&&!wanted.has(url.href))await cache.delete(request);
  }
 })().catch(()=>{}).finally(()=>{syncing=null});
 return syncing;
}

self.addEventListener('install',event=>{
 event.waitUntil((async()=>{
  try{
   const page=await fetch(new Request(shellUrl(),{cache:'reload'}));
   if(page.ok&&isHtml(page))await syncAssets(page);
  }catch{/* Offline install: everything is cached on the next online visit. */}
  await self.skipWaiting();
 })());
});

self.addEventListener('activate',event=>{
 event.waitUntil((async()=>{
  const names=await caches.keys();
  await Promise.all(names.filter(name=>name.startsWith(CACHE_PREFIX)&&name!==CACHE).map(name=>caches.delete(name)));
  await self.clients.claim();
 })());
});

async function networkFirstPage(request,event){
 const cache=await caches.open(CACHE);
 const network=fetch(request).then(async response=>{
  if(response.ok&&response.type==='basic'&&isHtml(response))event.waitUntil(syncAssets(response.clone()));
  return response;
 });
 event.waitUntil(network.catch(()=>{}));
 try{
  const response=await Promise.race([network,new Promise((_,reject)=>setTimeout(()=>reject(new Error('timeout')),6000))]);
  // A failed or odd answer (for example in-flight wifi before it is paid for)
  // opens the saved app instead.
  if(response.ok&&isHtml(response))return response;
  return (await cache.match(shellUrl()))||response;
 }catch{
  return (await cache.match(shellUrl()))||network;
 }
}

async function cacheFirst(request){
 const cache=await caches.open(CACHE);
 const cached=await cache.match(request);
 if(cached)return cached;
 const response=await fetch(request);
 if(response.ok&&response.type==='basic')await cache.put(request,response.clone());
 return response;
}

async function staleWhileRevalidate(request,event){
 const cache=await caches.open(CACHE);
 const cached=await cache.match(request);
 const refresh=fetch(request).then(async response=>{
  if(response.ok&&response.type==='basic')await cache.put(request,response.clone());
  return response;
 });
 if(cached){event.waitUntil(refresh.catch(()=>{}));return cached}
 return refresh;
}

// Handwriting data is bundled with the app. If a character ever falls back to
// the public stroke-data CDN, the answer is kept so it also works offline.
const STROKE_CDN=url=>url.hostname==='cdn.jsdelivr.net'&&url.pathname.includes('/hanzi-writer-data');
async function cachedCdn(request){
 const cache=await caches.open(CACHE);
 const cached=await cache.match(request.url);
 if(cached)return cached;
 const response=await fetch(request);
 if(response.ok)await cache.put(request.url,response.clone());
 return response;
}

self.addEventListener('fetch',event=>{
 const request=event.request;
 if(request.method!=='GET')return;
 const url=new URL(request.url);
 if(STROKE_CDN(url)){event.respondWith(cachedCdn(request));return}
 const scope=scopeUrl();
 if(url.origin!==scope.origin||!url.pathname.startsWith(scope.pathname))return;
 if(url.pathname.endsWith('/push-sw.js')||url.pathname.endsWith('/asset-manifest.json'))return;
 if(request.mode==='navigate'){
  // Only the app itself is cached as the app. Other pages in scope, such as
  // credits.txt and the licence files, load normally.
  if(isAppPage(url))event.respondWith(networkFirstPage(request,event));
  return;
 }
 if(url.pathname.startsWith(scope.pathname+'assets/')){event.respondWith(cacheFirst(request));return}
 if(/\.(png|svg|ico|webmanifest)$/.test(url.pathname))event.respondWith(staleWhileRevalidate(request,event));
});
