'use client';
import {useEffect,useState} from 'react';
import {ArrowRight,BookOpen,Check,Lock} from 'lucide-react';
import {Dialog,DialogContent,DialogTitle,DialogDescription} from '@/components/ui/dialog';
import {books,units} from '@/course/runtime';
import {readingAvailable,readingCheckpoints,readReadingProgress,type ReadingCheckpoint} from '@/lib/reading-checkpoints';
type Phase='read'|'questions'|'review';
// Compact one-line rows; the full checkpoint card stays on the unit's own path.
function ReadingRow({reading,available,phase,unitNumber,onStart}:{reading:ReadingCheckpoint;available:boolean;phase:Phase;unitNumber?:number;onStart:()=>void}){
 const state=!available?'locked':phase==='review'?'done':'open';
 const label=phase==='review'?'Revisit reading':phase==='questions'?'Resume reading':'Start reading';
 return <section className="reading-row" data-state={state} aria-label="Reading checkpoint">
  <span className="reading-row-icon" aria-hidden="true">{state==='done'?<Check size={18}/>:state==='locked'?<Lock size={16}/>:<BookOpen size={18}/>}</span>
  <div className="reading-row-copy"><h3>{reading.title}</h3><p>{reading.kind} · {reading.questions.length} questions</p></div>
  {available?<button type="button" className="reading-row-action" aria-label={label} onClick={onStart}>{state==='done'?'Revisit':phase==='questions'?'Resume':'Start reading'}{state!=='done'&&<ArrowRight size={15}/>}</button>
  :<button type="button" className="reading-row-action" disabled aria-label={`After Unit ${unitNumber}, unlocks at the end of that unit`}>After Unit {unitNumber}</button>}
 </section>;
}
export function ReadingPath({open,onOpenChange,completed,userKey,theme,currentUnitId,onRead}:{open:boolean;onOpenChange:(open:boolean)=>void;completed:Set<string>;userKey:string;theme:string;currentUnitId?:string;onRead:(reading:ReadingCheckpoint)=>void}){
 const [phases,setPhases]=useState<Record<string,Phase>>({});
 useEffect(()=>{if(!open)return;try{setPhases(Object.fromEntries(readingCheckpoints.map(r=>[r.id,readReadingProgress(localStorage,userKey,r).phase])))}catch{}},[open,userKey]);
 const shown=books.filter(book=>book.available);
 return <Dialog open={open} onOpenChange={onOpenChange}><DialogContent className="learning-path-dialog reading-path-dialog" data-unit-theme={theme} onOpenAutoFocus={()=>{
  // Open at the learner's unit so the list does not start 15 units back.
  requestAnimationFrame(()=>document.querySelector<HTMLElement>('.learning-path-dialog [data-current]')?.scrollIntoView({block:'start'}));
 }}><DialogTitle>Reading Path</DialogTitle>
 {shown.length>1&&<div className="reading-path-books" role="group" aria-label="Jump to book">{shown.map(book=><button type="button" key={book.id} onClick={()=>document.getElementById(`reading-book-${book.id}`)?.scrollIntoView({block:'start',behavior:'smooth'})}>Book {book.number}</button>)}</div>}
 <DialogDescription>Opens at your unit. Each reading unlocks at the end of its unit.</DialogDescription>
 {shown.map(book=><section className="learning-path-group" id={`reading-book-${book.id}`} key={book.id}><h2>Book {book.number}</h2>{book.unitIds.map(unitId=>{const items=readingCheckpoints.filter(r=>r.unitId===unitId);if(!items.length)return null;const unit=units.find(u=>u.id===unitId),number=unit?.displayNumber??unit?.number,current=unitId===currentUnitId,done=items.every(r=>phases[r.id]==='review');return <div className="reading-set-group" data-count={items.length} data-current={current?'':undefined} key={unitId}><h3>Unit {number}{current?' · You are here':done?' · Done':''}</h3>{items.map(r=><ReadingRow key={userKey+r.id} reading={r} available={readingAvailable(r,completed)} phase={phases[r.id]??'read'} unitNumber={number} onStart={()=>{onOpenChange(false);onRead(r)}}/>)}</div>})}</section>)}
 </DialogContent></Dialog>;
}
