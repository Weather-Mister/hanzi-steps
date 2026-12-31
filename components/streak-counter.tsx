'use client';
import {useEffect,useState} from 'react';
import {Check,Flame,Trophy} from 'lucide-react';
import {Dialog,DialogContent,DialogDescription,DialogTitle} from '@/components/ui/dialog';
import type {Session} from '@/lib/curriculum';
import {streakDays,streakFromDays} from '@/lib/streak';

type Streak=ReturnType<typeof streakFromDays>;
export function StreakSummary({streak}:{streak:Streak}){
 const message=streak.practicedToday?'Today is done. Keep it going tomorrow!':streak.current>0?'Keep your streak going with one lesson today.':'Complete a lesson to start your streak.';
 // The Apple style shows a one-line status; classic keeps the full sentence.
 const short=streak.practicedToday?'Done for today':streak.current>0?'Practice today to keep it':'Practice today to start one';
 return <>
  <div className={`streak-hero ${streak.current>0?'lit':''}`}>
   <Flame size={54} aria-hidden="true"/>
   <svg className="streak-sheet-flame" viewBox="18 -6 28 41" aria-hidden="true" focusable="false"><path d="M36.5 -4.2C33.1 5.4 44.2 10.4 44.2 20.6C44.2 27.9 38.9 33.2 32 33.2C25.2 33.2 20.1 27.9 20.1 20.3C20.1 16.3 21.8 12.8 23.2 11.2Q23.9 10.5 23.9 11.6C23.9 17.1 29 20.8 28.2 16.9C26.6 9.3 29.1 -0.4 36.5 -4.2Z"/></svg>
   <strong>{streak.current}</strong><span>day streak</span>
  </div>
  <p className="streak-message" role="status"><span className="streak-message-full">{message}</span><span className="streak-message-short">{short}</span></p>
  <ol className="streak-week" aria-label="Study days this week, Monday to Sunday">
   {streak.week.map(day=><li key={day.date} className={`${day.done?'done ':''}${day.today?'today ':''}${day.future?'future':''}`} aria-current={day.today?'date':undefined} aria-label={`${day.label}, ${day.date}: ${day.done?'practiced':day.today?'today, not yet practiced':day.future?'upcoming':'not practiced'}`}>
    <span><span className="streak-day-name">{day.label}</span><span className="streak-day-letter" aria-hidden="true">{day.label.slice(0,1)}</span></span><span className="streak-day">{day.done?<Check size={18} aria-hidden="true"/>:Number(day.date.slice(-2))}</span>
   </li>)}
  </ol>
  <p className="streak-best"><Trophy size={18} aria-hidden="true"/>Best streak <strong>{streak.best} {streak.best===1?'day':'days'}</strong></p>
 </>;
}

type Props={studyDays:string[]|null;sessions:Session[];unsynced:Session[];loading:boolean;loadError:string;needsSignIn:boolean;saveState:'saved'|'saving'|'error';onRetry:()=>void;offline?:boolean;compact?:boolean;theme?:string};
export function StreakCounter({studyDays,sessions,unsynced,loading,loadError,needsSignIn,saveState,onRetry,offline=false,compact=false,theme}:Props){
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
   {compact?(
    <svg className="streak-tile" viewBox="0 0 64 64" preserveAspectRatio="none" aria-hidden="true" focusable="false">
     {/* The gap between the tile and the raised flame reveals the unit gradient. */}
     <path d="M12 0H29C27 2.4 25.6 5.4 25 8.6C21.9 7 17.3 13.4 17.3 20.3C17.3 29.5 23.8 36 32 36C40.4 36 47 29.6 47 20.6C47 11.4 38.2 8.4 38.2 0H52A12 12 0 0 1 64 12V52A12 12 0 0 1 52 64H12A12 12 0 0 1 0 52V12A12 12 0 0 1 12 0Z"/>
     <path d="M36.5 -4.2C33.1 5.4 44.2 10.4 44.2 20.6C44.2 27.9 38.9 33.2 32 33.2C25.2 33.2 20.1 27.9 20.1 20.3C20.1 16.3 21.8 12.8 23.2 11.2Q23.9 10.5 23.9 11.6C23.9 17.1 29 20.8 28.2 16.9C26.6 9.3 29.1 -0.4 36.5 -4.2Z"/>
    </svg>
   ):<Flame size={23} aria-hidden="true"/>}
   <strong aria-live="polite">{ready?streak.current:'—'}</strong>
   <span className="streak-button-label">{compact?(ready&&streak.current===1?'day':'days'):'day streak'}</span>
  </button>
  <Dialog open={open} onOpenChange={setOpen}>
   <DialogContent className="streak-dialog" data-unit-theme={theme}>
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
