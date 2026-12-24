'use client';
import {useCallback,useEffect,useRef,useState} from 'react';
import {backend} from '@/pages/backend';

const storageKey=(userKey:string)=>'hanzi-steps-mastered-v1-'+userKey;
// Changes made with no connection wait here (word id -> mastered) and are sent
// when the app is back online, so a flight never loses a mastered word.
const pendingKey=(userKey:string)=>'hanzi-steps-mastered-pending-v1-'+userKey;
const reversePrefix='reverse:';
const offlineNote='Mastered words are saved on this phone and sync when you are online.';

function readLocal(userKey:string):Set<string>{
 try{
  const value:unknown=JSON.parse(localStorage.getItem(storageKey(userKey))||'[]');
  return new Set(Array.isArray(value)?value.filter(item=>typeof item==='string'):[]);
 }catch{return new Set();}
}

function writeLocal(userKey:string,values:Set<string>){
 try{localStorage.setItem(storageKey(userKey),JSON.stringify([...values]));}catch{}
}

function readPending(userKey:string):Map<string,boolean>{
 try{
  const value:unknown=JSON.parse(localStorage.getItem(pendingKey(userKey))||'{}');
  if(!value||typeof value!=='object'||Array.isArray(value))return new Map();
  return new Map(Object.entries(value).filter((entry):entry is [string,boolean]=>typeof entry[1]==='boolean'));
 }catch{return new Map();}
}

function writePending(userKey:string,pending:Map<string,boolean>){
 try{
  if(pending.size)localStorage.setItem(pendingKey(userKey),JSON.stringify(Object.fromEntries(pending)));
  else localStorage.removeItem(pendingKey(userKey));
 }catch{}
}

// A definite refusal from the server (not a missing connection) undoes the change.
const refused=(status:number,code:string|undefined)=>status>=400&&status<500&&status!==408&&status!==429&&code!=='NETWORK_ERROR';

export function useMegaMastery(userKey:string){
 const [mastered,setMastered]=useState<Set<string>>(new Set());
 const [loading,setLoading]=useState(true);
 const [saving,setSaving]=useState(false);
 const [error,setError]=useState('');
 const pending=useRef<Map<string,boolean>>(new Map());
 const flushing=useRef<Promise<string[]>|null>(null);

 const applyLocal=useCallback((id:string,value:boolean)=>{
  setMastered(previous=>{
   const next=new Set(previous);
   if(value)next.add(id);else next.delete(id);
   writeLocal(userKey,next);
   return next;
  });
 },[userKey]);

 // Sends waiting changes in order. Returns the ids the server refused.
 const flush=useCallback(async():Promise<string[]>=>{
  if(userKey==='signed-out')return [];
  if(flushing.current)await flushing.current.catch(()=>[]);
  const run=(async()=>{
   const refusedIds:string[]=[];
   setSaving(true);
   try{
    let next=[...pending.current][0];
    while(next){
     const [id,value]=next;
     const {error:saveError,status}=await backend.rpc('hanzi_set_mastered',{expected_account:userKey,p_vocab_id:id,p_mastered:value}) as {error:{code?:string}|null;status:number};
     if(saveError&&!refused(status,saveError.code)){setError(offlineNote);return refusedIds}
     if(saveError)refusedIds.push(id);
     if(pending.current.get(id)===value)pending.current.delete(id);
     writePending(userKey,pending.current);
     next=[...pending.current][0];
    }
    setError('');
    return refusedIds;
   }finally{setSaving(false)}
  })();
  flushing.current=run;
  try{return await run}finally{if(flushing.current===run)flushing.current=null}
 },[userKey]);
 const flushRef=useRef(flush);flushRef.current=flush;

 useEffect(()=>{
  let cancelled=false;
  const cached=readLocal(userKey);
  pending.current=readPending(userKey);
  setMastered(cached);
  setError('');
  if(userKey==='signed-out'){
   setLoading(false);
   return()=>{cancelled=true};
  }
  setLoading(true);
  void backend.rpc('hanzi_read_mastered',{expected_account:userKey}).then(({data,error:readError})=>{
   if(cancelled)return;
   if(readError){
    setError(pending.current.size?offlineNote:'Mastered words could not sync. Your local list is still available.');
    setLoading(false);
    return;
   }
   const values=new Set(Array.isArray(data)?data.filter(item=>typeof item==='string') as string[]:[]);
   // Changes made offline win over the older server copy until they are sent.
   for(const [id,value] of pending.current)if(value)values.add(id);else values.delete(id);
   setMastered(values);
   writeLocal(userKey,values);
   setLoading(false);
   if(pending.current.size)void flushRef.current();
  });
  const online=()=>{if(pending.current.size)void flushRef.current()};
  window.addEventListener('online',online);
  return()=>{cancelled=true;window.removeEventListener('online',online)};
 },[userKey]);

 const setMasteredValue=useCallback(async(id:string,value:boolean)=>{
  // Update the local mastery set first so the challenge and Statistics react
  // immediately. With no connection the change waits on this phone; only a
  // definite refusal from the server rolls it back.
  applyLocal(id,value);
  if(userKey==='signed-out')return true;
  pending.current.set(id,value);
  writePending(userKey,pending.current);
  const refusedIds=await flush();
  if(refusedIds.includes(id)){
   applyLocal(id,!value);
   setError('Mastered words could not sync. The change was rolled back; try again later.');
   return false;
  }
  return true;
 },[userKey,applyLocal,flush]);

 // Keep the two challenges in the same synced table, but with independent
 // mastery: knowing how to write a word does not mean its pinyin is mastered.
 const handwritingMastered=new Set([...mastered].filter(id=>!id.startsWith(reversePrefix)));
 const reverseMastered=new Set([...mastered].filter(id=>id.startsWith(reversePrefix)).map(id=>id.slice(reversePrefix.length)));
 const setReverseMastered=(id:string,value:boolean)=>setMasteredValue(reversePrefix+id,value);
 return {mastered:handwritingMastered,reverseMastered,loading,saving,error,setMastered:setMasteredValue,setReverseMastered};
}

export type MegaMasteryController=ReturnType<typeof useMegaMastery>;
