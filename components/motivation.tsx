'use client';
import {useEffect,useRef,useState} from 'react';
import {ArrowRight,Check,ChevronRight,Flame,Sparkles,Target,Trophy} from 'lucide-react';
import type {Lesson,Session} from '@/lib/curriculum';
import {completionTimestamp,streakFromDays,taipeiDay} from '@/lib/streak';

export type Streak=ReturnType<typeof streakFromDays>;

/** Same day list the header streak uses: synced study days, or local completions when signed out. */
export function useStreak(studyDays:string[]|null,sessions:Session[],needsSignIn:boolean):Streak|null{
 const [now,setNow]=useState<number|null>(null);
 useEffect(()=>{
  const tick=()=>setNow(Date.now());tick();
  const timer=window.setInterval(tick,60_000);
  const visible=()=>{if(document.visibilityState==='visible')tick()};
  window.addEventListener('focus',tick);document.addEventListener('visibilitychange',visible);
  return()=>{window.clearInterval(timer);window.removeEventListener('focus',tick);document.removeEventListener('visibilitychange',visible)};
 },[]);
 if(now===null)return null;
 const local=sessions.filter(s=>s.complete).map(s=>taipeiDay(completionTimestamp(s.updatedAt,now)));
 // A lesson finished today counts at once, even before the server confirms it.
 const today=taipeiDay(now);
 const days=studyDays?[...studyDays,...local.filter(day=>day===today)]:(needsSignIn?local:null);
 return days?streakFromDays(days,now):null;
}

function hoursLeftToday(now=Date.now()){
 // Streak days end at midnight in Taiwan (UTC+8).
 const taipei=new Date(now+8*3_600_000);
 return 24-taipei.getUTCHours()-taipei.getUTCMinutes()/60;
}

function streakLine(streak:Streak|null){
 if(!streak)return {title:'Ready when you are',detail:'One lesson a day builds the habit.'};
 if(streak.practicedToday)return streak.current>1
  ?{title:`${streak.current}-day streak. Today’s done!`,detail:(()=>{const next=nextStreakMilestone(streak.current);const left=next?next.days-streak.current:0;return next&&left<=7?`${left} more day${left===1?'':'s'} to the ${next.name.toLowerCase()} milestone.`:'Anything more today is a bonus.'})()}
  :{title:'Day one, done!',detail:'Come back tomorrow to make it two.'};
 if(streak.current>0){
  const hours=hoursLeftToday();
  return {title:`Keep your ${streak.current}-day streak going`,detail:hours<=4?`Only ${Math.max(1,Math.floor(hours))} ${Math.max(1,Math.floor(hours))===1?'hour':'hours'} left today. One lesson is enough.`:'One lesson today keeps it alive.'};
 }
 return {title:'Start a streak today',detail:'One lesson is all it takes.'};
}

type TodayProps={
 streak:Streak|null;
 nextLesson:Lesson|null;
 nextLessonUnit:string;
 resume:boolean;
 loading:boolean;
 learnedCount:number;
 totalCharacters:number;
 dailyReady:boolean;
 onContinue:()=>void;
 onDaily:()=>void;
 onWall:()=>void;
};
export function TodayCard({streak,nextLesson,nextLessonUnit,resume,loading,learnedCount,totalCharacters,dailyReady,onContinue,onDaily,onWall}:TodayProps){
 const line=streakLine(streak);
 const lit=Boolean(streak&&streak.current>0);
 const done=Boolean(streak?.practicedToday);
 return <section className={`today-card ${lit?'lit':''} ${done?'done':''}`} aria-label="Today">
  <div className="today-top">
   <div className="today-flame" aria-hidden="true"><Flame size={30}/><strong>{streak?.current??'–'}</strong></div>
   <div className="today-copy">
    <p className="today-title">{line.title}</p>
    <p className="today-detail">{line.detail}</p>
   </div>
  </div>
  {streak&&<ol className="today-week" aria-label="Study days this week, Monday to Sunday">
   {streak.week.map(day=><li key={day.date} className={`${day.done?'done ':''}${day.today?'today ':''}${day.future?'future':''}`} aria-label={`${day.label}: ${day.done?'practiced':day.today?'today':day.future?'upcoming':'missed'}`}>
    <span className="today-day-dot">{day.done?<Check size={13} strokeWidth={3.2}/>:null}</span><span className="today-day-label">{day.label.slice(0,1)}</span>
   </li>)}
  </ol>}
  <div className="today-actions">
   {nextLesson?<button className="primary-button today-continue" disabled={loading} onClick={onContinue}>
    <span className="today-continue-copy"><small>{loading?'Loading progress…':`${resume?'Resume':done?'Keep going':'Continue'} · ${nextLessonUnit}`}</small><strong>{nextLesson.title}</strong></span>
    <span className="today-continue-chars" lang="zh-Hant-TW" aria-hidden="true">{nextLesson.chars.slice(0,3).join('')}</span>
    <ArrowRight size={20}/>
   </button>:<div className="today-finished"><Trophy size={22}/><span>You’ve finished every lesson so far. Daily 10 keeps it all fresh.</span></div>}
   {dailyReady&&<button className="secondary-button today-daily" disabled={loading} onClick={onDaily}><Sparkles size={18}/>Daily 10 review</button>}
  </div>
  <button className="today-progress" onClick={onWall} aria-label={`${learnedCount} of ${totalCharacters} characters learned. Open your character wall.`}>
   <Target size={15} aria-hidden="true"/><span><strong>{learnedCount}</strong> / {totalCharacters} characters</span>
   <span className="today-progress-bar" aria-hidden="true"><span style={{width:`${totalCharacters?Math.min(100,learnedCount/totalCharacters*100):0}%`}}/></span>
   <span className="today-wall-link">Character wall<ChevronRight size={15}/></span>
  </button>
 </section>;
}

/** Counts up from `from` to `to` once, after `delay` ms. Shows the final value straight away when motion is off. */
export function CountUp({from=0,to,delay=0,duration=900,animate}:{from?:number;to:number;delay?:number;duration?:number;animate:boolean}){
 const [value,setValue]=useState(animate?from:to);
 useEffect(()=>{
  if(!animate||from===to){setValue(to);return}
  let frame=0;const begin=performance.now()+delay;
  const step=(time:number)=>{
   const t=Math.min(1,Math.max(0,(time-begin)/duration));
   const eased=1-Math.pow(1-t,3);
   setValue(Math.round(from+(to-from)*eased));
   if(t<1)frame=requestAnimationFrame(step);
  };
  frame=requestAnimationFrame(step);
  return()=>cancelAnimationFrame(frame);
 },[from,to,delay,duration,animate]);
 return <>{value}</>;
}

const confettiColors=['#f2b632','#ef6f4a','#4caa75','#4f7fd8','#a46fd0','#f58fb0'];
/** A short burst of confetti from the top of the screen. Purely decorative. */
export function Confetti({run,big=false}:{run:boolean;big?:boolean}){
 const canvas=useRef<HTMLCanvasElement>(null);
 useEffect(()=>{
  if(!run)return;
  const element=canvas.current;const context=element?.getContext('2d');
  if(!element||!context)return;
  const ratio=Math.min(2,window.devicePixelRatio||1);
  const width=window.innerWidth,height=window.innerHeight;
  element.width=width*ratio;element.height=height*ratio;context.scale(ratio,ratio);
  const count=big?170:110;
  const pieces=Array.from({length:count},(_,i)=>{
   const fromLeft=i%2===0;
   return {
    x:fromLeft?width*.15:width*.85,y:height*.32,
    vx:(fromLeft?1:-1)*(2+Math.random()*7)+(Math.random()-.5)*3,
    vy:-(9+Math.random()*9),
    size:5+Math.random()*6,rotation:Math.random()*Math.PI,spin:(Math.random()-.5)*.35,
    color:confettiColors[i%confettiColors.length],shape:i%3,
   };
  });
  let frame=0;const started=performance.now();const life=big?2600:2000;
  const draw=(time:number)=>{
   const elapsed=time-started;
   context.clearRect(0,0,width,height);
   const fade=Math.max(0,1-Math.max(0,elapsed-life*.6)/(life*.4));
   for(const p of pieces){
    p.vy+=.32;p.vx*=.985;p.vy*=.985;p.x+=p.vx;p.y+=p.vy;p.rotation+=p.spin;
    context.save();context.globalAlpha=fade;context.translate(p.x,p.y);context.rotate(p.rotation);context.fillStyle=p.color;
    if(p.shape===0)context.fillRect(-p.size/2,-p.size/4,p.size,p.size/2);
    else if(p.shape===1){context.beginPath();context.arc(0,0,p.size/2.6,0,Math.PI*2);context.fill()}
    else context.fillRect(-p.size/3,-p.size/3,p.size/1.5,p.size/1.5);
    context.restore();
   }
   if(elapsed<life)frame=requestAnimationFrame(draw);else context.clearRect(0,0,width,height);
  };
  frame=requestAnimationFrame(draw);
  return()=>cancelAnimationFrame(frame);
 },[run,big]);
 return <canvas ref={canvas} className="confetti-canvas" aria-hidden="true"/>;
}

export type LessonSnapshot={sessionId:string;streak:Streak|null;learned:Set<string>};

const headlines=['Nice work!','Beautiful.','That’s how it’s done.','Look at you go!','Another one down.','Smooth.','加油! Keep it up.','You’re getting good at this.'];
const perfectHeadlines=['Flawless!','Perfect run!','Not a single slip!','完美! Perfect.'];
export function completionHeadline(seed:string,perfect:boolean){
 const list=perfect?perfectHeadlines:headlines;
 let hash=0;for(const char of seed)hash=(hash*31+char.charCodeAt(0))>>>0;
 return list[hash%list.length];
}

type CelebrationProps={
 snapshot:LessonSnapshot|null;
 independent:number;
 assisted:number;
 bestRun:number;
 newCharacters:string[];
 learnedTotal:number;
 totalCharacters:number;
 animate:boolean;
};
/** The rewarding part of a finished lesson: streak moment, accuracy, best run and character total. */
export const STREAK_MILESTONES:{days:number;name:string;line:string}[]=[
 {days:3,name:'Warming up',line:'Three days in a row. A habit is starting.'},
 {days:7,name:'One full week',line:'Seven days straight. That is a real habit now.'},
 {days:14,name:'Two weeks',line:'Fourteen days without a break.'},
 {days:30,name:'One month',line:'A whole month of Chinese, every single day.'},
 {days:50,name:'Fifty days',line:'Fifty days. Most people never get here.'},
 {days:100,name:'One hundred',line:'One hundred days in a row. Incredible.'},
 {days:200,name:'Two hundred',line:'Two hundred days. This is who you are now.'},
 {days:365,name:'One full year',line:'A full year, every day. 太厲害了！'},
];
export function streakMilestone(days:number){return STREAK_MILESTONES.find(m=>m.days===days)??null}
export function nextStreakMilestone(days:number){return STREAK_MILESTONES.find(m=>m.days>days)??null}

export function CompletionCelebration({snapshot,independent,assisted,bestRun,newCharacters,learnedTotal,totalCharacters,animate}:CelebrationProps){
 const before=snapshot?.streak;
 const extended=Boolean(before&&!before.practicedToday);
 const newStreak=before?(extended?before.current+1:before.current):null;
 const milestone=newStreak!==null&&extended?streakMilestone(newStreak):null;
 const nextUp=newStreak!==null?nextStreakMilestone(newStreak):null;
 const assessed=independent+assisted;
 const accuracy=assessed?Math.round(independent/assessed*100):null;
 return <div className="celebration">
  {extended&&newStreak!==null&&<div className={`celebration-streak${milestone?' milestone':''}`} role="status">
   <div className="celebration-flame" aria-hidden="true">{milestone?<Trophy size={40}/>:<Flame size={44}/>}</div>
   <div>{milestone&&<em className="celebration-milestone-name">Milestone · {milestone.name}</em>}<strong><CountUp from={Math.max(0,newStreak-1)} to={newStreak} delay={500} duration={500} animate={animate}/>-day streak!</strong>
   <span>{milestone?milestone.line:newStreak===1?'Day one. Come back tomorrow for day two.':before&&newStreak>before.best?'That’s a new personal best.':nextUp?`${nextUp.days-newStreak} more day${nextUp.days-newStreak===1?'':'s'} to ${nextUp.name.toLowerCase()}.`:'Today counts. See you tomorrow.'}</span></div>
  </div>}
  <div className="celebration-stats">
   {accuracy!==null&&<div className="celebration-stat"><strong><CountUp to={accuracy} animate={animate} delay={250}/>%</strong><span>{accuracy===100?'Perfect accuracy':'On your own'}</span></div>}
   {bestRun>=3&&<div className="celebration-stat"><strong><CountUp to={bestRun} animate={animate} delay={350}/></strong><span>Best run in a row</span></div>}
   <div className="celebration-stat"><strong><CountUp from={Math.max(0,learnedTotal-newCharacters.length)} to={learnedTotal} animate={animate} delay={450}/></strong><span>{newCharacters.length?`+${newCharacters.length} new · of ${totalCharacters}`:`of ${totalCharacters} characters`}</span></div>
  </div>
 </div>;
}

export function ComboChip({combo}:{combo:number}){
 if(combo<3)return null;
 const label=combo>=10?'Unstoppable':combo>=7?'On fire':combo>=5?'Great run':'Nice';
 return <span key={combo} className={`combo-chip ${combo>=7?'hot':''}`} role="status" aria-live="polite"><Flame size={14} aria-hidden="true"/>{combo} in a row<span className="combo-label"> · {label}</span></span>;
}


type UnitFinishProps={unitNumber:number;bookNumber:number|null;chars:string[];unitsDone:number;unitsTotal:number;animate:boolean;onChar:(char:string)=>void};
/** The end of a unit: every character it taught, lit, and how far through the book this puts you. */
export function UnitFinish({unitNumber,bookNumber,chars,unitsDone,unitsTotal,animate,onChar}:UnitFinishProps){
 const percent=unitsTotal?Math.round(unitsDone/unitsTotal*100):0;
 return <div className="unit-finish">
  {chars.length>0&&<><p className="unit-finish-label">{chars.length===1?'The character':`All ${chars.length} characters`} from Unit {unitNumber}</p>
  <div className="unit-finish-chars" lang="zh-Hant-TW">{chars.map((char,index)=><button key={char} type="button" style={{animationDelay:animate?`${Math.min(index,24)*45}ms`:undefined}} className={animate?'animate':''} onClick={()=>onChar(char)}>{char}</button>)}</div></>}
  {unitsTotal>0&&<div className="unit-finish-book">
   <div><strong>{bookNumber?`Book ${bookNumber}`:'Course'}</strong><span><CountUp from={Math.max(0,unitsDone-1)} to={unitsDone} animate={animate} delay={400}/> of {unitsTotal} units</span></div>
   <i><b style={{width:`${percent}%`}}/></i>
  </div>}
 </div>;
}
