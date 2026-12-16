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
    if('navigate' in client)await client.navigate(target);
    return client.focus();
   }
  }
  return self.clients.openWindow(target);
 })());
});

// ---------------------------------------------------------------------------
// Offline + instant launch. The page is fetched from the network first so an
// update always wins when online; built assets have hashed names and are served
// from the cache. Only same-origin GET requests inside this scope are touched:
// progress sync and every other API call go straight to the network.
// ---------------------------------------------------------------------------
const CACHE_PREFIX='hanzi-steps-offline-';
const CACHE=CACHE_PREFIX+'v1';
const MAX_ASSETS=40;
const scopeUrl=()=>new URL(self.registration.scope);
const shellUrl=()=>scopeUrl().href;

self.addEventListener('install',event=>{
 event.waitUntil((async()=>{
  try{
   const cache=await caches.open(CACHE);
   await cache.add(new Request(shellUrl(),{cache:'reload'}));
  }catch{/* Offline install: the shell is cached on the next online visit. */}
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

async function trimAssets(cache){
 const keys=(await cache.keys()).filter(request=>new URL(request.url).pathname.includes('/assets/'));
 for(const request of keys.slice(0,Math.max(0,keys.length-MAX_ASSETS)))await cache.delete(request);
}

async function networkFirstPage(request){
 const cache=await caches.open(CACHE);
 try{
  const response=await Promise.race([
   fetch(request),
   new Promise((_,reject)=>setTimeout(()=>reject(new Error('timeout')),6000)),
  ]);
  if(response.ok&&response.type==='basic')await cache.put(shellUrl(),response.clone());
  return response;
 }catch{
  const cached=await cache.match(shellUrl());
  if(cached)return cached;
  return fetch(request);
 }
}

async function cacheFirst(request){
 const cache=await caches.open(CACHE);
 const cached=await cache.match(request);
 if(cached)return cached;
 const response=await fetch(request);
 if(response.ok&&response.type==='basic'){await cache.put(request,response.clone());void trimAssets(cache)}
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

self.addEventListener('fetch',event=>{
 const request=event.request;
 if(request.method!=='GET')return;
 const url=new URL(request.url);
 const scope=scopeUrl();
 if(url.origin!==scope.origin||!url.pathname.startsWith(scope.pathname))return;
 if(url.pathname.endsWith('/push-sw.js'))return;
 if(request.mode==='navigate'){event.respondWith(networkFirstPage(request));return}
 if(url.pathname.includes('/assets/')){event.respondWith(cacheFirst(request));return}
 event.respondWith(staleWhileRevalidate(request,event));
});
