'use client';

import {useEffect,useState,type ReactNode} from 'react';
import {ArrowRight,BookOpen,Sparkles} from 'lucide-react';
import type {Unit} from '@/lib/curriculum';

const COMPACT_QUERY='(max-width:700px)';

// Phones get the rearranged home (one unit card); wider screens keep the sidebar layout.
export function useCompactHome(){
 const [compact,setCompact]=useState(()=>typeof window!=='undefined'&&typeof window.matchMedia==='function'&&window.matchMedia(COMPACT_QUERY).matches);
 useEffect(()=>{
  if(typeof window.matchMedia!=='function')return;
  const query=window.matchMedia(COMPACT_QUERY),update=()=>setCompact(query.matches);
  update();query.addEventListener('change',update);
  return ()=>query.removeEventListener('change',update);
 },[]);
 return compact;
}

type HeroLesson={id:string;title:string;chars:string[]};
export function UnitHero({unit,picker,lessons,completed,next,nextIndex,nextAvailable,resume,loading,onContinue,onDaily,onReadingPath,streak,locked}:{unit:Unit;streak?:ReactNode;locked?:{unitNumber:number;onGo:()=>void};picker:ReactNode;lessons:HeroLesson[];completed:Set<string>;next:HeroLesson;nextIndex:number;nextAvailable:boolean;resume:boolean;loading:boolean;onContinue:()=>void;onDaily:()=>void;onReadingPath:()=>void}){
 const done=lessons.filter(lesson=>completed.has(lesson.id)).length,allDone=done===lessons.length;
 const label=loading?'Loading progress…':allDone?'Practice the unit':`${resume?'Resume':done?'Next':'Start'} · Lesson ${nextIndex+1} of ${lessons.length}`;
 return <>
  <section className="unit-banner unit-hero" aria-label={`Unit ${unit.displayNumber??unit.number}: ${unit.title}`}>
   <div className="unit-hero-top">
    <div className="unit-hero-copy">{picker}<h1>{unit.title}</h1><p>{unit.label}</p></div>
    <div className="unit-hero-characters" lang="zh-Hant-TW" aria-hidden="true">{Array.from(unit.banner.text.replace(/\s/g,'')).slice(0,4).map((c,i)=><span key={i}>{c}</span>)}</div>
   </div>
   <div className="unit-hero-steps" role="img" aria-label={`${done} of ${lessons.length} lessons complete`}>{lessons.map(lesson=><span key={lesson.id} className={completed.has(lesson.id)?'done':''}/>)}</div>
   <div className="unit-hero-action">
   {streak&&<div className="unit-hero-streak">{streak}</div>}
   {nextAvailable&&<button type="button" className="unit-hero-continue" disabled={loading} onClick={onContinue}>
    <span className="unit-hero-continue-copy"><small>{label}</small><strong>{allDone?unit.title:next.title}</strong></span>
    {!allDone&&<span className="unit-hero-continue-chars" lang="zh-Hant-TW" aria-hidden="true">{next.chars.join('')}</span>}
    <ArrowRight size={20} aria-hidden="true"/>
   </button>}
   {!nextAvailable&&locked&&<button type="button" className="unit-hero-continue unit-hero-locked" onClick={locked.onGo}>
    <span className="unit-hero-continue-copy"><small>Locked · Finish Unit {locked.unitNumber} first</small><strong>Go to Unit {locked.unitNumber}</strong></span>
    <ArrowRight size={20} aria-hidden="true"/>
   </button>}
   </div>
  </section>
  <div className="unit-hero-links">
   <button type="button" onClick={onDaily}><Sparkles size={17} aria-hidden="true"/>Daily 10 review</button>
   <button type="button" onClick={onReadingPath}><BookOpen size={17} aria-hidden="true"/>Reading Path</button>
  </div>
 </>;
}
