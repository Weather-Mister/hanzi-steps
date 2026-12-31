'use client';
import {useEffect,useState} from 'react';
import {Check,Flame,Trophy} from 'lucide-react';
import {Dialog,DialogContent,DialogDescription,DialogTitle} from '@/components/ui/dialog';
import type {Session} from '@/lib/curriculum';
import {streakDays,streakFromDays} from '@/lib/streak';

type Streak=ReturnType<typeof streakFromDays>;
export function StreakSummary({streak}:{streak:Streak}){
 const message=streak.practicedToday?'Today is done. Keep it going tomorrow!':streak.current>0?'Keep your streak going with one lesson today.':'Complete a lesson to start your streak.';
 return <>
  <div className={`streak-hero ${streak.current>0?'lit':''}`}>
   <Flame size={54} aria-hidden="true"/>
   <strong>{streak.current}</strong><span>day streak</span>
  </div>
  <p className="streak-message" role="status">{message}</p>
  <ol className="streak-week" aria-label="Study days this week, Monday to Sunday">
   {streak.week.map(day=><li key={day.date} className={`${day.done?'done ':''}${day.today?'today ':''}${day.future?'future':''}`} aria-current={day.today?'date':undefined} aria-label={`${day.label}, ${day.date}: ${day.done?'practiced':day.today?'today, not yet practiced':day.future?'upcoming':'not practiced'}`}>
    <span>{day.label}</span><span className="streak-day">{day.done?<Check size={18} aria-hidden="true"/>:Number(day.date.slice(-2))}</span>
   </li>)}
  </ol>
  <p className="streak-best"><Trophy size={18} aria-hidden="true"/>Best streak <strong>{streak.best} {streak.best===1?'day':'days'}</strong></p>
 </>;
}

type Props={studyDays:string[]|null;sessions:Session[];unsynced:Session[];loading:boolean;loadError:string;needsSignIn:boolean;saveState:'saved'|'saving'|'error';onRetry:()=>void;offline?:boolean;compact?:boolean};
export function StreakCounter({studyDays,sessions,unsynced,loading,loadError,needsSignIn,saveState,onRetry,offline=false,compact=false}:Props){
 const [open,setOpen]=useState(false),[now,setNow]=useState<number|null>(null);
 useEffect(()=>{
  const tick=()=>setNow(Date.now());tick();
  const timer=window.setInterval(tick,30_000);
  const visible=()=>{if(document.visibilityState==='visible')tick()};
  window.addEventListener('focus',tick);document.addEventListener('visibilitychange',visible);
  return()=>{window.clearInterval(timer);window.removeEventListener('focus',tick);document.removeEventListener('visibilitychange',visible)};
 },[]);
 const days=now===null?null:streakDays(studyDays,sessions,unsynced,needsSignIn,now);
 const ready=now!==null&&days!==null;
 const streak=streakFromDays(days||[],now??0);
 const unavailable=!loading&&!ready;
 const label=ready?`${streak.current}-day streak. ${streak.practicedToday?'Practiced today.':'Complete one lesson today.'} Open streak details.`:loading?'Loading streak.':'Streak unavailable. Open details.';
 return <>
  <button className={`streak-button ${ready&&streak.current>0?'lit':''} ${ready&&streak.practicedToday?'today-done':''}`} aria-label={label} aria-haspopup="dialog" onClick={()=>setOpen(true)}>
   {compact?<svg className="streak-flame-outline" viewBox="0 0 24 28" aria-hidden="true" focusable="false"><path vectorEffect="non-scaling-stroke" d="M12 1.5c.6 3.4 2.9 5.6 5.1 7.9C19.4 11.8 21 14.3 21 17.6 21 22.8 17 26.5 12 26.5S3 22.8 3 17.6c0-2.6 1.1-4.7 2.7-6.4.3 1.9 1.2 3.2 2.6 3.9C8.1 10.2 9.6 5.4 12 1.5Z"/></svg>:<Flame size={23} aria-hidden="true"/>}<strong aria-live="polite">{ready?streak.current:'—'}</strong><span className="streak-button-label">{compact?(ready&&streak.current===1?'day':'days'):'day streak'}</span>
  </button>
  <Dialog open={open} onOpenChange={setOpen}>
   <DialogContent className="streak-dialog">
    <DialogTitle>Your daily streak</DialogTitle>
    <DialogDescription>Finish one lesson, review, or character-practice session each day. More practice on the same day still counts as one day.</DialogDescription>
    {ready?<StreakSummary streak={streak}/>:<p className="streak-message" role="status">{loading?'Loading your study days…':'Your streak could not load. Your saved work has not been reset.'}</p>}
    {(unavailable||loadError)&&!needsSignIn&&!offline&&<button className="secondary-button" onClick={onRetry}>Retry loading</button>}
    {!needsSignIn&&saveState!=='saved'&&<p className="streak-sync" role="status">{offline&&saveState==='error'?'You’re offline. Today’s practice is saved on this phone and already counts. It syncs when you’re back online.':saveState==='saving'?'Syncing your practice. The counter updates after saving.':'Your latest practice is waiting to sync. Your streak updates when it saves.'}</p>}
    <p className="streak-timezone">A new day starts at midnight in Taiwan (UTC+8). Missing a full day resets the current streak.</p>
    {needsSignIn&&<p className="streak-sync">Sign in to save your streak across devices.</p>}
   </DialogContent>
  </Dialog>
 </>;
}
