'use client';
import {useEffect,useState} from 'react';
import {CloudOff,Plane} from 'lucide-react';

export type OfflineReadiness='checking'|'ready'|'preparing'|'unsupported';

function askWorker(worker:ServiceWorker):Promise<boolean>{
 return new Promise(resolve=>{
  const channel=new MessageChannel();
  const timer=setTimeout(()=>resolve(false),8000);
  channel.port1.onmessage=event=>{clearTimeout(timer);resolve(Boolean(event.data?.ready))};
  worker.postMessage({type:'offline-status'},[channel.port2]);
 });
}

/** Whether the offline worker has saved every part of this release. */
export function useOfflineReadiness():OfflineReadiness{
 const [state,setState]=useState<OfflineReadiness>('checking');
 useEffect(()=>{
  if(typeof navigator==='undefined'||!('serviceWorker' in navigator)||!import.meta.env.PROD){setState('unsupported');return}
  let alive=true;let timer:ReturnType<typeof setTimeout>|undefined;let tries=0;
  const check=async()=>{
   try{
    const registration=await navigator.serviceWorker.ready;
    const worker=registration.active;
    const ready=worker?await askWorker(worker):false;
    if(!alive)return;
    setState(ready?'ready':'preparing');
    if(!ready&&tries++<60)timer=setTimeout(()=>void check(),5000);
   }catch{if(alive)setState('preparing')}
  };
  void check();
  return()=>{alive=false;if(timer)clearTimeout(timer)};
 },[]);
 return state;
}

export function useOnline(){
 const [online,setOnline]=useState(()=>typeof navigator==='undefined'||navigator.onLine!==false);
 useEffect(()=>{
  const update=()=>setOnline(navigator.onLine!==false);
  window.addEventListener('online',update);window.addEventListener('offline',update);
  return()=>{window.removeEventListener('online',update);window.removeEventListener('offline',update)};
 },[]);
 return online;
}

export function OfflineBadge({readiness,online}:{readiness:OfflineReadiness;online:boolean}){
 if(readiness==='unsupported'||readiness==='checking')return null;
 if(!online)return <span className="offline-badge offline" role="status"><CloudOff size={15}/>Offline · saved on this phone</span>;
 return readiness==='ready'
  ?<span className="offline-badge ready" role="status"><Plane size={15}/>Ready offline</span>
  :<span className="offline-badge preparing" role="status"><Plane size={15}/>Saving for offline…</span>;
}
