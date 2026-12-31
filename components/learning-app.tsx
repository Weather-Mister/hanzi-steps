'use client';
import {Fragment,useEffect,useMemo,useRef,useState,type ReactNode} from 'react';
import {Activity,ArrowRight,BookOpen,Check,CheckCircle2,ChevronRight,CloudCheck,CloudUpload,Flame,GraduationCap,Lightbulb,Lock,Play,RotateCcw,Settings2,Sparkles,Volume2,X,PenLine,Shapes,Trophy,Pause,Search} from 'lucide-react';
import {Tabs,TabsList,TabsTrigger,TabsContent} from '@/components/ui/tabs';
import {Dialog,DialogContent,DialogTitle,DialogDescription} from '@/components/ui/dialog';
import {SettingsToggle} from './settings-toggle';
import {Progress} from '@/components/ui/progress';
import {Character,characterPracticeAvailable,characters,characterOrder,findLesson,GrammarRule,grammarRules,Lesson,lessonAvailable,lessons,phrases,Session,shuffled,Step,Unit,units,books,vocabulary,wordMeaning,unitLibraryCharacters,completedLessonIds,previousLessonLengths} from '@/lib/curriculum';
import {useProgress} from '@/lib/use-progress';
import {OfflineBadge,useOfflineReadiness,useOnline} from './offline-ready';
import {useSpeech} from '@/lib/use-speech';
import {CharacterArt} from './character-art';
import {CharacterParts} from './character-parts';
import {KnowledgeNotes} from './knowledge-notes';
import {knowledgeAttemptTargets} from '@/lib/cumulative-knowledge';
import {CharacterMeanings} from './character-meanings';
import {characterMeanings} from '@/lib/character-meanings';
import {WritingPad} from './writing-pad';
import {UnitPicker} from './unit-picker';
import {UnitHero,useCompactHome} from './unit-hero';
import {ReadingPath} from './reading-path';
import {ListeningPath} from './listening-path';
import '@/app/learning-paths.css';
import {ReadingCheckpoint,ReadingStage} from './reading-checkpoint';
import {readingsForUnit,readingAvailable,type ReadingCheckpoint as Reading} from '@/lib/reading-checkpoints';
import '@/app/reading.css';
import '@/app/home-compact.css';
import {StreakCounter} from './streak-counter';
import {InteractionFeedback,useInteractionFeedback} from './interaction-feedback';
import {SmartPractice,type PracticeEntry} from './smart-practice';
import {MegaChallenge} from './mega-challenge';
import {ExamStudy} from './exam-study';
import {PinyinSearch} from './pinyin-search';
import {UnguidedWritingPractice} from './unguided-writing-practice';
import {StatisticsScreen} from './statistics-screen';
import {visualUnitTheme} from '@/lib/unit-theme';
import {adaptivePracticeItems,learnedPracticeItems,megaCheckpointCount,practiceAttemptForStep,unguidedPracticeCount,unguidedPracticeItemId,type PracticeItem} from '@/lib/practice-engine';
import {isOrderAnswerAccepted} from '@/lib/order-answer';
import {usePracticeMastery} from '@/lib/use-practice-mastery';
import {useMegaMastery} from '@/lib/use-mega-mastery';
import {unitSourceReference} from '@/lib/unit-source-reference';
import {ProductionExercise} from './production-exercise';
import {ExtraExercise} from './extra-exercise';
import {ExtraUnitHome} from './extra-unit-home';
import {extraUnits,extraLessons,extraUnitComplete,isExtraLesson,wordsForExtraUnit} from '../course/extras/units';
import '@/app/extras.css';
import {SentenceBuilder} from './sentence-builder';
import {buildLessonOrderBank,lessonOrderUnitNumber} from '@/lib/lesson-order-bank';
import {cumulativeEncounterForUnit,engagementPrompt,sentenceOrderHeading} from '@/lib/lesson-engagement';
import {lineExerciseForStep,lineIncoming} from '@/lib/line-exercises';
import {orderFollowUpForStep} from '@/lib/order-follow-ups';
import {LineMessage} from './line-message';
import {CharacterWall} from './character-wall';
import {AppearancePicker,StylePicker,useAppearance,useVisualStyle} from './appearance';
import {ComboChip,CompletionCelebration,Confetti,TodayCard,UnitFinish,completionHeadline,useStreak,type LessonSnapshot} from './motivation';

type Preferences={pinyin:boolean};

function AudioButton({text,slow=false,className=''}:{text:string;slow?:boolean;className?:string}){const {speak,playing,message}=useSpeech();return <span className={`audio-control ${className}`} data-feedback="quiet"><button className="audio-button" aria-label={`Listen to ${text}`} disabled={playing} onClick={()=>void speak(text,slow)}><Volume2 size={19}/>{playing?'Playing…':slow?'Slow':'Listen'}</button>{message&&<span className="audio-message" role="status">{message}</span>}</span>}
function Phonetics({character,prefs}:{character:Character;prefs:Preferences}){return <>{prefs.pinyin&&<span className="pinyin">{character.pinyin}</span>}</>}

// Pattern cards list key words. Most are vocabulary entries; a few are
// two-word forms (不是) that only appear inside patterns, so they need a
// fallback instead of crashing the whole card.
const PATTERN_WORD_FALLBACK:Record<string,{pinyin:string;meaning:string}>={'不是':{pinyin:'bú shì',meaning:'is not; not'}};
function patternWord(text:string){const word=vocabulary.find(w=>w.text===text);if(word)return word;const fallback=PATTERN_WORD_FALLBACK[text];return {text,pinyin:fallback?.pinyin||Array.from(text).map(char=>characters[char]?.pinyin||'').join(' ').trim(),meaning:fallback?.meaning||wordMeaning(text)}}
function GrammarCard({rule,prefs}:{rule:GrammarRule;prefs:Preferences}){
 return <article className="pattern-card"><div className="pattern-title"><Lightbulb size={20}/><h2>{rule.title}</h2></div><p className="pattern-formula">{rule.pattern}</p><p className="pattern-explanation">{rule.explanation}</p>{!!rule.words?.length&&<div className="pattern-words">{rule.words.map(text=>{const word=patternWord(text);return <div key={text}><strong lang="zh-Hant-TW">{word.text}</strong>{prefs.pinyin&&<span>{word.pinyin}</span>}<small>{word.meaning}</small></div>})}</div>}<div className="pattern-examples">{rule.examples.map(example=><div key={example.text}><div><p lang="zh-Hant-TW">{example.text}</p>{prefs.pinyin&&<span className="pattern-pinyin">{example.pinyin}</span>}<p className="pattern-translation">{example.meaning}</p></div><AudioButton text={example.text}/></div>)}</div><p className="pattern-remember"><strong>Keep in mind</strong>{rule.remember}</p></article>
}

export function UnitNotes({unit,prefs,completed}:{unit:Unit;prefs:Preferences;completed:Set<string>}){
 const words=vocabulary.filter(w=>unit.lessonIds.includes(w.lessonId));
 return <div className="unit-notes"><div className="character-page-heading"><p className="eyebrow">UNIT {String(unit.displayNumber??unit.number).padStart(2,'0')} · WORDS & PATTERNS</p><h1>A little help, whenever you need it.</h1><p>{words.length} words and forms in this unit. Read the notes here, then try them in a lesson.</p></div><section className="vocabulary-section"><h2>Your word list</h2><div className="vocabulary-grid">{words.map(word=><article className="vocabulary-card" key={word.text}><div className="vocabulary-heading"><strong lang="zh-Hant-TW">{word.text}</strong>{completed.has(word.lessonId)&&<span className="learned-badge"><Check size={14}/>Practiced</span>}</div>{prefs.pinyin&&<p className="pinyin">{word.pinyin}</p>}<p>{word.meaning}</p>{word.note&&<small>{word.note}</small>}<AudioButton text={word.text}/><KnowledgeNotes word={word.text} completed={completed} showPinyin={prefs.pinyin}/></article>)}</div></section><section className="unit-patterns"><h2>How the words fit together</h2>{unit.grammarIds.length?unit.grammarIds.map(id=><GrammarCard key={id} rule={grammarRules[id]} prefs={prefs}/>):Object.entries(phrases).filter(([id])=>['hello','student','identity','question'].includes(id)).map(([id,phrase])=><article className="pattern-card" key={id}><h3 lang="zh-Hant-TW">{phrase.text}</h3>{prefs.pinyin&&<p className="pinyin">{phrase.pinyin}</p>}<p>{phrase.meaning}</p><p className="pattern-explanation">{phrase.note}</p><AudioButton text={phrase.text}/></article>)}</section><p className="frequency-note">Hanzi Steps follows <em>A Course in Contemporary Chinese</em>, teaching Taiwan Mandarin through structured vocabulary, grammar, characters, listening, culture, and cumulative review. Each unit is designed around the textbook’s actual learning goals, with frequency data used only as a secondary reference for everyday usefulness.</p></div>
}

function MatchExercise({chars,seed,onComplete,onMistake}:{chars:string[];seed:string;onComplete:()=>void;onMistake:()=>void}){
 const {feedback:feel}=useInteractionFeedback();
 const [left,setLeft]=useState<string|null>(null);const [right,setRight]=useState<string|null>(null);const [matched,setMatched]=useState<string[]>([]);const [wrong,setWrong]=useState(false);const [note,setNote]=useState('Choose a character and its meaning.');
 const rightOrder=shuffled(chars,seed+'meanings');
 function choose(char:string,side:'left'|'right'){if(matched.includes(char))return;let a=left,b=right;if(wrong){a=null;b=null;setLeft(null);setRight(null);setWrong(false)}if(side==='left'){a=char;setLeft(char)}else{b=char;setRight(char)}if(a&&b){if(a===b){const next=[...matched,a];setMatched(next);setLeft(null);setRight(null);setNote('Matched!');if(next.length===chars.length)onComplete();else feel('success')}else{feel('retry');setWrong(true);setNote('Those do not match. Pick a new pair.');onMistake()}}}
 return <div className="match-exercise"><div className="match-columns"><div>{chars.map(c=><button key={c} disabled={matched.includes(c)} className={`match-tile hanzi ${matched.includes(c)?'matched':''} ${left===c?(wrong?'wrong':'selected'):''}`} onClick={()=>choose(c,'left')} lang="zh-Hant-TW">{c}{matched.includes(c)&&<Check size={18}/>}</button>)}</div><div>{rightOrder.map(c=><button key={c} disabled={matched.includes(c)} className={`match-tile ${matched.includes(c)?'matched':''} ${right===c?(wrong?'wrong':'selected'):''}`} onClick={()=>choose(c,'right')}>{characters[c].meaning}{matched.includes(c)&&<Check size={18}/>}</button>)}</div></div><p className="exercise-note" aria-live="polite">{note}</p></div>
}
// A follow-up's tiles are stored in answer order, so mix them up (never leaving them already solved).
function followUpBank(tokens:string[],seed:string){const mixed=shuffled(tokens,seed+':new');return tokens.length>1&&mixed.every((token,index)=>token===tokens[index])?[...mixed.slice(1),mixed[0]]:mixed}
export function Exercise({step,lesson,prefs,onAdvance,onAttempt,completed,sessionSeed}:{step:Step;lesson:Lesson;prefs:Preferences;completed:Set<string>;sessionSeed:string;onAdvance:(assessed:boolean,assisted:boolean)=>void;onAttempt?:(step:Step,correct:boolean,assisted:boolean)=>void}){
 const {feedback:feel}=useInteractionFeedback();
 const [selected,setSelected]=useState('');const [picked,setPicked]=useState<number[]>([]);const [feedback,setFeedback]=useState<'good'|'wrong'|null>(null);const [explanation,setExplanation]=useState('');const [hadHelp,setHadHelp]=useState(false);const hadHelpRef=useRef(false);const [retry,setRetry]=useState(0);const [textCue,setTextCue]=useState(false);const [heard,setHeard]=useState(false);const [hint,setHint]=useState(false);const [stage,setStage]=useState<'main'|'follow'>('main');const heading=useRef<HTMLHeadingElement>(null);const {speak,stop,playing,message}=useSpeech();
 const c=step.char?characters[step.char]:undefined;const phrase=step.phrase?phrases[step.phrase]:undefined;
 // After a sentence the learner was just shown, one brand-new sentence follows inside the same step.
 const followUp=step.type==='order'&&phrase?orderFollowUpForStep(step.id):undefined;const inFollow=stage==='follow'&&!!followUp;
 const target=inFollow&&followUp?{text:followUp.text,pinyin:followUp.pinyin,meaning:followUp.meaning,note:'',tokens:followUp.tokens,acceptedTokenOrders:followUp.acceptedTokenOrders}:phrase;
 const introduction=step.type==='intro'||step.type==='phrase'||step.type==='grammar'||step.type==='visual';const writing=step.type==='trace'||step.type==='complete'||step.type==='memory';
 const support=()=>{setHadHelp(true);hadHelpRef.current=true};
 function result(ok:boolean,text:string,assisted=false){const masteryAssisted=ok&&(assisted||hadHelpRef.current||step.type==='trace'||step.type==='complete');if(!inFollow)onAttempt?.(step,ok,masteryAssisted);if(assisted)support();if(!ok)support();feel(ok?'success':'retry');setFeedback(ok?'good':'wrong');setExplanation(text)}
 useEffect(()=>{heading.current?.focus({preventScroll:true});window.scrollTo({top:0,behavior:'instant'})},[step.id,stage]);
 const engagedPrompt=engagementPrompt(step,lesson);
 const lineExercise=inFollow?undefined:lineExerciseForStep(step,lesson,phrases);const lineMessage=lineExercise?lineIncoming(lineExercise,phrases):undefined;
 const prompts:Record<string,string>={intro:'Meet a new character',trace:'Trace the character',complete:'Finish the missing strokes',memory:'Write it from memory',parts:step.prompt||'Look inside the character',build:'Build the character',match:'Match the pairs',phrase:'Put it into words',grammar:'A useful pattern',visual:step.prompt||'Use the source role prompt',order:inFollow?'Now write a new sentence':sentenceOrderHeading(step.prompt),listen:engagedPrompt||(step.semanticAnswer?'Choose the meaning you hear':textCue?'Match the pinyin':'Which character do you hear?'),select:engagedPrompt||'Choose the character'};
 // Apple style shows one short instruction per exercise type; questions keep their own wording.
 const shortTitles:Record<string,string>={intro:'New character',trace:'Trace the character',complete:'Finish the strokes',memory:'Write it from memory',build:'Build the character',match:'Match the pairs',phrase:'New phrase',grammar:'New pattern',order:'Translate this sentence'};
 const shortTitle=lineExercise?(step.type==='order'?'Reply to the message':'Choose a reply'):shortTitles[step.type]??prompts[step.type];
 const choices=shuffled(step.options||[],step.id);const parts=c?.parts||[];const partOrder=shuffled(parts.map((_,i)=>i),step.id+'parts');const baseTokens=inFollow&&followUp?followUpBank(followUp.tokens,step.id):step.tokens||[];
 const orderUnit=lessonOrderUnitNumber(step.id);
 const learnedOrderItems=useMemo(()=>step.type==='order'&&phrase?learnedPracticeItems(completed):[],[step.id,phrase,completed]);
 const currentOrderItem:PracticeItem|undefined=step.type==='order'&&target?{
  id:'lesson-order:'+step.id+(inFollow?':new':''),
  kind:'phrase',
  traditional:target.text,
  pinyin:target.pinyin,
  meaning:target.meaning,
  characters:Array.from(target.text).filter(char=>Boolean(characters[char])),
  unitId:orderUnit?`unit-${orderUnit}`:undefined,
  unitNumber:orderUnit,
  bookId:orderUnit?'book-1':undefined,
  bookNumber:orderUnit?1:undefined,
  lessonId:step.id,
  tokens:target.tokens,
  acceptedTokenOrders:target.acceptedTokenOrders,
 }:undefined;
 const orderBank=currentOrderItem&&target?buildLessonOrderBank({
  stepId:step.id,
  baseTokens,
  answerTokens:target.tokens,
  learnedItems:learnedOrderItems,
  currentItem:currentOrderItem,
  seed:sessionSeed+':'+step.id+':'+retry+(inFollow?':new':''),
 }):{tokens:baseTokens,order:baseTokens.map((_,index)=>index),distractors:[]};
 const tokens=orderBank.tokens;
 // Never show a sentence's tiles already lined up in the answer order.
 const tokenOrder=target&&orderBank.order.length>1&&orderBank.order.map(i=>tokens[i]).join('\u0000')===target.tokens.join('\u0000')?[...orderBank.order.slice(1),orderBank.order[0]]:orderBank.order;
 async function listen(slow=false){const ok=await speak(step.audioText||step.char!,slow);if(ok)setHeard(true);else{setTextCue(true);support()}}
 function check(){if(step.type==='build')result(picked.length===parts.length&&picked.every((v,i)=>v===i),`${c!.hanzi} is arranged ${c!.partOrderLabel||(c!.layout==='side'?'left to right':'from top to bottom')}: ${parts.map(p=>p.name).join(' + ')}.`);else if(step.type==='order'&&inFollow)result(isOrderAnswerAccepted(picked.map(i=>tokens[i]),target!.tokens,{strict:false,alternatives:target!.acceptedTokenOrders}),`${target!.text} ${target!.pinyin} — ${target!.meaning}`);else if(step.type==='order')result(isOrderAnswerAccepted(picked.map(i=>tokens[i]),phrase!.tokens,{strict:step.strictOrder,alternatives:phrase!.acceptedTokenOrders}),`${phrase!.text} ${phrase!.pinyin} — ${phrase!.meaning}${phrase!.note?` ${phrase!.note}`:''}`);else result(selected===step.answer,step.explanation||'')}
 function proceed(){if(feedback==='wrong'){setFeedback(null);setSelected('');setPicked([]);setRetry(r=>r+1);return}stop();if(followUp&&!inFollow){setStage('follow');setFeedback(null);setExplanation('');setPicked([]);setHint(false);setRetry(0);return}onAdvance(!introduction,hadHelpRef.current)}
 const ready=introduction||feedback==='good'||feedback==='wrong'||(step.type==='build'?picked.length===parts.length:step.type==='order'?picked.length>0:(step.type==='select'||step.type==='parts'||step.type==='listen')?!!selected:false);
 useEffect(()=>{
  function onKeyDown(event:KeyboardEvent){
   if(event.key!=='Enter'||event.repeat||event.isComposing||event.altKey||event.ctrlKey||event.metaKey||event.shiftKey||!ready)return;
   const target=event.target instanceof HTMLElement?event.target:null;
   if(target?.closest('input,textarea,select,a,summary,[contenteditable="true"]'))return;
   const button=target?.closest('button');
   // Enter on a tile or an unselected choice presses that button; Enter checks only from Continue or the selected choice.
   if(button&&!button.matches('.continue-button')&&!(button.matches('.choice')&&button.classList.contains('selected')))return;
   event.preventDefault();
   if(introduction||feedback)proceed();else check();
  }
  window.addEventListener('keydown',onKeyDown);
  return ()=>window.removeEventListener('keydown',onKeyDown);
 },[ready,introduction,feedback,selected,picked,retry,step.id,stage]);
 return <><section className="exercise-body"><div className="exercise-kind">{writing?<PenLine size={16}/>:step.type==='intro'||step.type==='parts'||step.type==='build'?<Shapes size={16}/>:step.type==='listen'?<Volume2 size={16}/>:<BookOpen size={16}/>}<span>{inFollow?'Practice · New sentence':step.type==='memory'?'Independent writing':step.type==='trace'?'Guided writing':step.type==='complete'?'Fading the guide':introduction?'Learn':'Practice'}</span></div><h1 ref={heading} tabIndex={-1} className="exercise-prompt"><span className="prompt-full">{lineExercise?(step.type==='order'?'Build a LINE reply':'Choose a LINE reply'):prompts[step.type]}</span><span className="prompt-short">{shortTitle}</span></h1>
 {lineExercise&&lineMessage&&<LineMessage exercise={lineExercise} incoming={lineMessage} onHelp={support} sentReply={feedback==='good'?{text:phrase?.text||step.answer!,pinyin:prefs.pinyin?phrase?.pinyin:undefined}:undefined}/>}
 {step.type==='intro'&&c&&<><div className="character-intro"><div><WritingPad char={c.hanzi} mode="intro"/></div><div className="character-definition"><span className="character-label">TRADITIONAL CHARACTER</span><h2 lang="zh-Hant-TW">{c.hanzi}</h2><Phonetics character={c} prefs={prefs}/><h3>{c.meaning}</h3><AudioButton text={c.audioText||c.hanzi}/><p>{c.note}</p></div></div><CharacterParts character={c}/><CharacterMeanings hanzi={c.hanzi} completed={completed} showPinyin={prefs.pinyin}/><KnowledgeNotes word={c.hanzi} completed={completed} showPinyin={prefs.pinyin}/></>}
 {writing&&c&&<><div className="writing-cue">{step.type!=='memory'&&<span lang="zh-Hant-TW">{c.hanzi}</span>}<div><strong>{c.pinyin}</strong><p>{c.meaning}</p></div><AudioButton text={c.audioText||c.hanzi}/></div><WritingPad char={c.hanzi} mode={step.type as 'trace'|'complete'|'memory'} onComplete={help=>result(true,step.type==='memory'?(help?'You finished with support. Another round will help it stick.':'You wrote the character from memory, in stroke order.'):'You completed every stroke in order.',help)}/></>}
 {(step.type==='select'||step.type==='parts'||step.type==='listen')&&<>{step.type==='parts'&&c&&<CharacterArt char={c.hanzi} className="question-character"/>}{step.type==='listen'&&<div className="listening-cue" data-feedback="quiet"><button className="listen-large" onClick={()=>void listen()} disabled={playing}><Volume2 size={32}/><span>{playing?'Playing…':'Play audio'}</span></button><button className="text-button" onClick={()=>void listen(true)} disabled={playing}>Play slowly</button>{(textCue||hint)&&<p className="pinyin-cue" lang={step.semanticAnswer?'zh-Hant-TW':undefined}>{step.semanticAnswer?step.audioText:c!.pinyin}</p>}{message&&<p className="exercise-note">{message}</p>}{!textCue&&!hint&&<button className="text-button" onClick={()=>{setTextCue(true);support()}}>{step.semanticAnswer?'Use text instead':'Use pinyin instead'}</button>}</div>}<div className={`choice-grid ${choices.some(x=>x.length>5)?'long-options':''}`}>{choices.map((option,i)=><button key={option} disabled={!!feedback||(step.type==='listen'&&!heard&&!textCue)} className={`choice ${selected===option?'selected':''} ${selected===option&&feedback?feedback==='good'?'correct':'wrong':''}`} onClick={()=>setSelected(option)} aria-pressed={selected===option}><span className="choice-key">{i+1}</span><span className={Array.from(option).length===1&&/[\u3400-\u9fff]/.test(option)?'choice-character hanzi':''} lang={/[\u3400-\u9fff]/.test(option)?'zh-Hant-TW':undefined}>{option}</span>{selected===option&&feedback==='good'&&<Check size={20}/>}</button>)}</div></>}
 {step.type==='build'&&c&&<><div className="build-cue"><span lang="zh-Hant-TW">{c.hanzi}</span><p>{c.pinyin} · {c.meaning}</p></div><p className="exercise-note">Tap the parts in order: {c.partOrderLabel||(c.layout==='side'?'left to right':'top to bottom')}.</p><div className={`component-slots ${c.layout}`} aria-label="Your component arrangement">{parts.map((_,slot)=><button key={slot} className={`component-slot ${picked[slot]!==undefined?'filled':''}`} disabled={!!feedback||picked[slot]===undefined} aria-label={`Position ${slot+1}${picked[slot]!==undefined?`: ${parts[picked[slot]].name}; remove`:': empty'}`} onClick={()=>setPicked(p=>p.filter((__,i)=>i!==slot))}>{picked[slot]!==undefined?<CharacterArt char={c.hanzi} only={parts[picked[slot]].strokes}/>:<span>{slot+1}</span>}</button>)}</div><div className="component-bank">{partOrder.map(i=><button key={i} className={`component-tile ${picked.includes(i)?'used':''}`} disabled={picked.includes(i)||!!feedback||picked.length===parts.length} onClick={()=>setPicked(p=>[...p,i])}><CharacterArt char={c.hanzi} only={parts[i].strokes}/><span>{parts[i].name}</span></button>)}</div></>}
 {step.type==='match'&&<MatchExercise key={retry} chars={step.chars!} seed={step.id} onComplete={()=>result(true,'Every character found its meaning.')} onMistake={support}/>}
 {step.type==='grammar'&&step.grammar&&<GrammarCard rule={grammarRules[step.grammar]} prefs={prefs}/>}
  {step.type==='visual'&&<div className="source-visual-card"><div className="source-visual-figure"><svg className="source-visual-scene" viewBox="0 0 140 168" role="img" aria-label={step.visualCue}>{step.visualScene==='restroom'?<><rect x="82" y="22" width="42" height="112" rx="4" className="scene-fill"/><rect x="92" y="38" width="22" height="34" rx="2" className="scene-panel"/><circle cx="103" cy="48" r="5" className="scene-ink"/><path d="M103 55v10m-7-5h14m-7 5-6 13m6-13 6 13" className="scene-line"/><circle cx="40" cy="50" r="13" className="scene-fill"/><path d="M42 63c-10 8-13 25-8 42l6 22h25l-3-22c-2-16-7-28-20-42Z" className="scene-fill"/><path d="M34 82c8 7 18 9 28 5M35 91c8 7 17 8 27 4" className="scene-line"/></>:step.visualScene==='bed'?<><rect x="14" y="28" width="112" height="118" rx="22" className="scene-bed-bg"/><rect x="29" y="35" width="82" height="40" rx="15" className="scene-pillow"/><circle cx="70" cy="70" r="21" className="scene-fill"/><path d="M53 67c5-4 10-5 17-5s13 1 18 5M58 77c4 3 8 4 12 4s8-1 12-4" className="scene-line"/><path d="M21 101c20-18 78-18 98 0v41H21Z" className="scene-blanket"/></>:<><circle cx="76" cy="48" r="23" className="scene-fill"/><path d="M61 69c-8 9-12 24-10 41l3 32h48l2-30c1-18-5-33-18-42" className="scene-fill"/><path d="M88 72c-8 7-13 16-16 27M72 98c8 1 14-2 19-8" className="scene-line"/><circle cx="71" cy="97" r="5" className="scene-ink"/><path d="M58 46c5 1 9 1 13-1" className="scene-line"/></>}</svg></div><div className="source-visual-copy"><p className="source-visual-source">{step.visualSource}</p><h2 lang="zh-Hant-TW">{step.visualRole}</h2><p className="source-visual-instruction">{step.visualInstruction}</p><p className="source-visual-cue">{step.visualCue}</p><div className="source-visual-dialogue"><span>A</span><p lang="zh-Hant-TW">你怎麼了？</p><span>B</span><p lang="zh-Hant-TW">我……</p><span>A</span><p lang="zh-Hant-TW">你應該／最好……</p><span>B</span><p lang="zh-Hant-TW">{step.visualClosing}</p></div><p className="source-visual-bank" lang="zh-Hant-TW">{step.visualSuggestions?.join('　·　')}</p></div></div>}
 {step.type==='phrase'&&phrase&&<><div className="phrase-card"><div className="phrase-text" lang="zh-Hant-TW">{phrase.text}</div>{prefs.pinyin&&<p className="phrase-pinyin">{phrase.pinyin}</p>}<h2>{phrase.meaning}</h2><AudioButton text={phrase.text}/></div><div className="grammar-note"><Lightbulb size={22}/><div><strong>{step.phrase==='hello'?'A note on pronunciation':'How the phrase works'}</strong><p>{phrase.note}</p></div></div><div className="phrase-tokens">{phrase.tokens.map((word,i)=><div key={i}><span lang="zh-Hant-TW">{word}</span><p>{wordMeaning(word)}</p></div>)}</div></>}
 {step.type==='phrase'&&phrase&&<KnowledgeNotes phraseId={step.phrase} completed={completed} showPinyin={prefs.pinyin}/>}
 {step.type==='order'&&target&&<>{!lineExercise&&<div className={`translation-prompt${inFollow?' follow-up-prompt':''}`}><BookOpen size={24}/><div><h2>{target.meaning}</h2>{inFollow&&<p>A new sentence with words from this lesson and earlier ones.</p>}</div></div>}<SentenceBuilder tokens={tokens} order={tokenOrder} picked={picked} disabled={!!feedback} onPick={i=>setPicked(p=>[...p,i])} onRemove={position=>setPicked(p=>p.filter((_,j)=>j!==position))}/><button className="text-button translation-hint" onClick={()=>{setHint(true);support()}}><Lightbulb size={16}/>Show a hint</button>{hint&&<p className="hint-copy">{target.pinyin}{target.note&&<><br/>{target.note}</>}</p>}</>}
 {!introduction&&!!(step.grammarIds||phrase?.grammarIds)?.length&&<details className="exercise-pattern-help" onToggle={event=>{if(event.currentTarget.open)support()}}><summary><Lightbulb size={16}/>Review the pattern</summary>{(step.grammarIds||phrase?.grammarIds)!.map(id=><GrammarCard key={id} rule={grammarRules[id]} prefs={prefs}/>)}</details>}
 </section><footer className={`exercise-footer ${feedback==='good'?'success':feedback==='wrong'?'error':''}`}><div className="feedback-area" aria-live="polite">{feedback?<><span className="feedback-icon">{feedback==='good'?<Check size={27}/>:<RotateCcw size={25}/>}</span><div><strong>{feedback==='good'?(hadHelp?'Good practice!':'Nicely done!'):'Let’s try that again'}</strong><p>{explanation}</p></div></>:<p>{introduction?(step.type==='intro'?'Take your time. Learn the shape and its parts.':'Notice the pattern. You will use it next.'):writing?'One stroke at a time. You have unlimited tries.':'Take your time. There is no timer.'}</p>}</div><button className="primary-button continue-button" disabled={!ready} onClick={introduction||feedback?proceed:check}>{feedback==='wrong'?'Try again':feedback==='good'&&followUp&&!inFollow?'Next: a new sentence':introduction||feedback==='good'?'Continue':lineExercise?'Send reply':'Check answer'}<ArrowRight size={19}/></button></footer></>
}


function CumulativeEncounter({unit,onOpen}:{unit:Unit;onOpen:(reading:Reading)=>void}){
 const encounter=cumulativeEncounterForUnit(unit,units);
 const reading=encounter?readingsForUnit(unit.id).find(item=>item.id===encounter.readingId):undefined;
 const [selected,setSelected]=useState<number|null>(null);
 const [showPinyin,setShowPinyin]=useState(false);
 if(!encounter||!reading)return null;
 const question=reading.questions[0];
 if(!question)return null;
 const correct=selected===question.answer;
 const previewLines=reading.lines.slice(0,Math.min(3,reading.lines.length));
 return <section className={`cumulative-encounter cumulative-${reading.presentation||'reading'}`} aria-label={encounter.title}>
  <div className="cumulative-encounter-heading"><div><p>THREE-UNIT ENCOUNTER</p><h3>{reading.title}</h3><small>{encounter.title} · {reading.kind}</small></div><Sparkles size={22}/></div>
  <p className="cumulative-encounter-setup">{reading.setup}</p>
  <div className="cumulative-encounter-snapshot">{previewLines.map((line,index)=><div key={index} className="cumulative-encounter-line">{line.speaker&&<strong>{line.speaker}</strong>}<span lang="zh-Hant-TW">{line.text}</span>{showPinyin&&<small>{line.pinyin}</small>}</div>)}</div>
  <fieldset className="cumulative-encounter-question"><legend>{question.prompt}</legend>{question.options.map((option,index)=><button key={option} className={selected===index?(index===question.answer?'correct':'wrong'):''} onClick={()=>setSelected(index)} aria-pressed={selected===index}>{option}</button>)}</fieldset>
  {selected!==null&&<p className={`cumulative-encounter-feedback ${correct?'correct':'retry'}`}>{correct?question.explanation:'Not quite — reread the snapshot and try another answer.'}</p>}
  <div className="cumulative-encounter-actions"><button className="text-button" onClick={()=>setShowPinyin(value=>!value)}>{showPinyin?'Hide pinyin':'Reveal pinyin'}</button><button className="secondary-button" onClick={()=>onOpen(reading)}>Open full reading<ArrowRight size={16}/></button></div>
 </section>;
}

type BonusStageKind='daily'|'mixed'|'mega';
function BonusStage({kind,onStart}:{kind:BonusStageKind;onStart:()=>void}){
 const meta={
  daily:{label:'BONUS STAGE',title:'Daily 10',subtitle:'A quick adaptive mix from what you have been learning.',icon:Flame},
  mixed:{label:'POWER CHECK',title:'Mixed Mastery',subtitle:'A surprise four-unit checkpoint with sentence clozes, contextual recall, typing, and memory writing.',icon:Sparkles},
  mega:{label:'HANDWRITING BOSS',title:'Mega Challenge',subtitle:'A longer handwriting run when you feel like going for it.',icon:Trophy},
 }[kind];
 const Icon=meta.icon;
 return <div className={`path-row bonus-stage bonus-${kind}`}>
  <div className="path-track"><button className="path-node bonus-stage-node" onClick={onStart} aria-label={`Play optional bonus stage: ${meta.title}`}><Icon size={27}/></button></div>
  <div className="path-copy bonus-stage-card">
   <p className="path-step">{meta.label}<span>OPTIONAL</span></p>
   <h3>{meta.title}</h3><p>{meta.subtitle}</p>
   <button className="bonus-stage-action" onClick={onStart}>Play bonus stage<ArrowRight size={16}/></button>
  </div>
 </div>;
}

function chooseBonusStage(seed:string,ready:Record<BonusStageKind,boolean>):BonusStageKind|null{
 const weighted:BonusStageKind[]=(['daily','daily','mixed','mega'] as BonusStageKind[]).filter(kind=>ready[kind]);
 if(!weighted.length)return null;
 let hash=2166136261;
 for(let i=0;i<seed.length;i++){hash^=seed.charCodeAt(i);hash=Math.imul(hash,16777619)}
 return weighted[(hash>>>0)%weighted.length]??null;
}

type UnitChallengeTarget={unitId:string;label:string};
function UnitChallengePair({unitNumber,onMega,onPinyin,completion=false}:{unitNumber:number;onMega:()=>void;onPinyin:()=>void;completion?:boolean}){
 return <section className={`unit-challenge-wrap${completion?' completion-unit-challenges':''}`} aria-label={`Optional Unit ${unitNumber} challenges`}>
  <div className="unit-challenge-heading"><p>OPTIONAL UNIT CHALLENGES</p><span>Unit {unitNumber}</span></div>
  <div className="unit-challenge-pair">
   <button className="unit-challenge-card unit-challenge-mega" onClick={onMega} aria-label={`Start Unit ${unitNumber} Mega Challenge`}>
    <span className="unit-challenge-icon"><Trophy size={22}/></span>
    <span className="unit-challenge-copy"><small>HANDWRITING</small><strong>Mega Challenge</strong><span>Write this unit’s words character by character from pinyin and meaning.</span></span>
    <ArrowRight className="unit-challenge-arrow" size={18}/>
   </button>
   <button className="unit-challenge-card unit-challenge-pinyin" onClick={onPinyin} aria-label={`Start Unit ${unitNumber} Pinyin Gauntlet`}>
    <span className="unit-challenge-icon"><Sparkles size={22}/></span>
    <span className="unit-challenge-copy"><small>PINYIN RECALL</small><strong>Pinyin Gauntlet</strong><span>See this unit’s Traditional words and type their pinyin from memory.</span></span>
    <ArrowRight className="unit-challenge-arrow" size={18}/>
   </button>
  </div>
 </section>;
}

type AppProps={userKey:string;accountPanel:ReactNode;signInPanel:ReactNode;notificationSettings?:ReactNode};
export function LearningApp({userKey,accountPanel,signInPanel,notificationSettings}:AppProps){
 return <InteractionFeedback><LearningExperience userKey={userKey} accountPanel={accountPanel} signInPanel={signInPanel} notificationSettings={notificationSettings}/></InteractionFeedback>;
}
function LearningExperience({userKey,accountPanel,signInPanel,notificationSettings}:AppProps){
 const {preferences:feedbackPrefs,updatePreferences:updateFeedbackPrefs,soundAvailable,reducedMotion,feedback:feel,stopFeedback}=useInteractionFeedback();
 const {appearance,setAppearance}=useAppearance();
 const {style:visualStyle,setStyle:setVisualStyle}=useVisualStyle();
 const {offline:progressOffline,sessions,loading,loadError,saveError,saveState:writeState,needsSignIn,save,retrySave:retryWrite,reload,studyDays,unsynced}=useProgress(userKey);const online=useOnline();const offlineReady=useOfflineReadiness();const offlineMode=!needsSignIn&&(!online||progressOffline);const practiceMastery=usePracticeMastery(userKey);const megaMastery=useMegaMastery(userKey);const saveState=needsSignIn?'error':loading?'saving':loadError?'error':writeState;const retrySave=()=>needsSignIn?setSettings(true):loadError?reload():retryWrite();const [active,setActive]=useState<Session|null>(null);const [tab,setTab]=useState('learn');const [settings,setSettings]=useState(false);const [practiceOpen,setPracticeOpen]=useState(false);const [practiceStart,setPracticeStart]=useState<PracticeEntry>('hub');const [megaOpen,setMegaOpen]=useState(false);const [reverseMegaOpen,setReverseMegaOpen]=useState(false);const [unitMegaTarget,setUnitMegaTarget]=useState<UnitChallengeTarget|null>(null);const [unitPinyinTarget,setUnitPinyinTarget]=useState<UnitChallengeTarget|null>(null);const [examStudyOpen,setExamStudyOpen]=useState(false);const [statsOpen,setStatsOpen]=useState(false);const [searchOpen,setSearchOpen]=useState(false);const [exitOpen,setExitOpen]=useState(false);const [detail,setDetail]=useState<string|null>(null);const [freePractice,setFreePractice]=useState<string|null>(null);const [prefs,setPrefs]=useState<Preferences>({pinyin:true});
 const [bookId,setBookId]=useState('book-1');
 const streakNow=useStreak(studyDays,sessions,unsynced,needsSignIn);
 const [combo,setCombo]=useState(0),[bestRun,setBestRun]=useState(0),[wallOpen,setWallOpen]=useState(false);
 const snapshot=useRef<LessonSnapshot|null>(null);
 const extraBook={id:'extras',number:0,title:'Optional extras',available:true,unitIds:extraUnits.map(u=>u.id)};
 const navigationBooks=[...books.filter(b=>b.number!==3),extraBook];
 const isExtras=bookId==='extras';
 const book=isExtras?extraBook:books.find(b=>b.id===bookId)||books[0];
 const [reading,setReading]=useState<Reading|null>(null);
 const compactHome=useCompactHome();
 const [readingPathOpen,setReadingPathOpen]=useState(false),[listeningPathOpen,setListeningPathOpen]=useState(false);
 const [unitId,setUnitId]=useState('unit-1');const unitChosen=useRef(false);
 useEffect(()=>{try{const p=JSON.parse(localStorage.getItem('hanzi-steps-preferences')||'null');if(p&&typeof p.pinyin==='boolean')setPrefs({pinyin:p.pinyin})}catch{}},[]);
 function updatePrefs(next:Preferences){setPrefs(next);try{localStorage.setItem('hanzi-steps-preferences',JSON.stringify(next))}catch{}}
 const completed=completedLessonIds(sessions.filter(s=>s.complete&&!s.lessonId.startsWith('practice-')).map(s=>s.lessonId));
 const bookUnits=(isExtras?extraUnits:units).filter(u=>book.unitIds.includes(u.id));
 const unit=bookUnits.find(u=>u.id===unitId)||bookUnits[0]||units[0];
 const sourceReference=isExtras?undefined:unitSourceReference(unit,book.number);
 const unitReadings=readingsForUnit(unit.id);
 const nextUnit=bookUnits[bookUnits.findIndex(u=>u.id===unit.id)+1];
 const finishedBookUnits=bookUnits.filter(u=>isExtras?extraUnitComplete(u,completed):completed.has(u.lessonIds[u.lessonIds.length-1])).length;
 const unitLessons=lessons.filter(l=>l.unitId===unit.id);
 const learned=characterOrder.filter(c=>lessons.some(l=>!l.review&&l.chars.includes(c)&&completed.has(l.id)));
 const learnedSet=useMemo(()=>new Set(learned),[learned.join("")]);
 const unitCharacters=unitLibraryCharacters(unit);
 const practicedCharacters=new Set([...learned,...sessions.filter(s=>s.complete&&s.lessonId.startsWith('practice-')).map(s=>s.lessonId.slice(9))]);
 const unitLearned=unitCharacters.filter(c=>practicedCharacters.has(c));
 const unitCompleted=unitLessons.filter(l=>completed.has(l.id)).length;
 const nextLesson=unitLessons.find(l=>!completed.has(l.id))||unitLessons[unitLessons.length-1];
 const globalNext=lessons.find(l=>!completed.has(l.id)&&lessonAvailable(l.id,completed))||null;
 const globalNextUnit=globalNext?units.find(u=>u.id===globalNext.unitId):undefined;
 const globalNextBook=globalNextUnit?books.find(b=>b.unitIds.includes(globalNextUnit.id)):undefined;
 const globalNextLabel=globalNextUnit?`${globalNextBook&&globalNextBook.number>1?`Book ${globalNextBook.number} · `:''}Unit ${globalNextUnit.displayNumber??globalNextUnit.number}`:'';
 const globalNextResume=Boolean(globalNext&&sessions.some(s=>s.lessonId===globalNext.id&&!s.complete));
 const practiceItems=adaptivePracticeItems(learnedPracticeItems(completed),megaMastery.mastered);
 const mixedReady=megaCheckpointCount(completed)>0;
 const completedUnitsTotal=units.filter(candidate=>completed.has(candidate.lessonIds[candidate.lessonIds.length-1])).length;
 const bonusReady:Record<BonusStageKind,boolean>={
  daily:practiceItems.length>=3,
  mixed:mixedReady,
  mega:completedUnitsTotal>=2&&practiceItems.length>=8,
 };
 // Bonus stages should feel discovered rather than scheduled. The pick is
 // pseudo-random per user + unit, so it stays stable while the page rerenders.
 // Daily 10 gets a little extra weight; the remaining bonus stages stay
 // available whenever their prerequisites are ready.
 const bonusKind=chooseBonusStage(userKey+':'+unit.id,bonusReady);
 const bonusAfterIndex=Math.max(0,Math.min(unitLessons.length-2,Math.floor((unitLessons.length-1)/2)));
 const bonusVisible=Boolean(bonusKind&&completed.has(unitLessons[bonusAfterIndex]?.id));
 const current=active?findLesson(active.lessonId):undefined;
 const currentExtra=Boolean(current&&isExtraLesson(current.id));
 const currentExtraPractice=Boolean(current?.id.startsWith('extra-practice-'));
 const currentUnit=[...units,...extraUnits].find(u=>u.id===current?.unitId)||(current?.id.startsWith('practice-')?units.find(u=>unitLibraryCharacters(u).includes(current.chars[0])):undefined)||unit;
 const currentBook=navigationBooks.find(b=>b.unitIds.includes(currentUnit.id));
 const currentTheme=visualUnitTheme(currentUnit,currentBook?.number??1);
 const followingUnit=[...units,...extraUnits].find(u=>u.id===currentBook?.unitIds[(currentBook?.unitIds.indexOf(currentUnit.id)??-1)+1]);
 useEffect(()=>{if(loading||unitChosen.current||(loadError&&!sessions.length))return;unitChosen.current=true;const done=completedLessonIds(sessions.filter(s=>s.complete).map(s=>s.lessonId));const next=lessons.find(l=>!done.has(l.id));setUnitId(next?.unitId||units[units.length-1].id);setBookId(books.find(b=>b.unitIds.includes(next?.unitId||units[units.length-1].id))?.id||'book-1')},[loading,sessions,loadError]);
 function chooseUnit(id:string){setBookId(navigationBooks.find(b=>b.unitIds.includes(id))?.id||'book-1');unitChosen.current=true;setUnitId(id)}
 function beginSession(sessionId:string){setCombo(0);setBestRun(0);snapshot.current={sessionId,streak:streakNow,learned:new Set(learned)}}
 function start(lesson:Lesson){if(loading)return;if(lesson.id.startsWith('practice-')){const char=lesson.id.slice(9);if(!characterPracticeAvailable(char,completed))return}else if(!lessonAvailable(lesson.id,completed))return;const checkpoint=sessions.find(s=>s.lessonId===lesson.id&&!s.complete);const s=checkpoint||{id:crypto.randomUUID(),lessonId:lesson.id,index:0,independent:0,assisted:0,complete:false,updatedAt:Date.now()};beginSession(s.id);setDetail(null);setReading(null);setActive(s);if(!checkpoint)save(s);window.scrollTo({top:0,behavior:'instant'})}
 function advance(assessed:boolean,assisted:boolean){if(!active||!current)return;const next={...active,index:active.index+1,independent:active.independent+Number(assessed&&!assisted),assisted:active.assisted+Number(assessed&&assisted),complete:active.index+1===current.steps.length,updatedAt:Date.now()};setActive(next);save(next);if(next.complete)feel(current.review||(snapshot.current?.sessionId===active.id&&snapshot.current.streak&&!snapshot.current.streak.practicedToday)?'celebrate':'complete')}
 function openReading(value:Reading){if(loading||!readingAvailable(value,completed))return;setActive(null);setReading(value);window.scrollTo({top:0,behavior:'instant'})}
 function home(){setReading(null);if('speechSynthesis' in window)window.speechSynthesis.cancel();setActive(null);setExitOpen(false);window.scrollTo({top:0,behavior:'instant'})}
 function practiceFromSearch(char:string){const lesson=findLesson(`practice-${char}`);if(!lesson||loading)return;const checkpoint=sessions.find(s=>s.lessonId===lesson.id&&!s.complete);const s=checkpoint||{id:crypto.randomUUID(),lessonId:lesson.id,index:0,independent:0,assisted:0,complete:false,updatedAt:Date.now()};setSearchOpen(false);beginSession(s.id);setDetail(null);setReading(null);setActive(s);if(!checkpoint)save(s);window.scrollTo({top:0,behavior:'instant'})}
 function recordLessonAttempt(step:Step,correct:boolean,assisted:boolean){if(!correct)setCombo(0);else if(!assisted)setCombo(value=>{const next=value+1;setBestRun(best=>Math.max(best,next));return next});const target=practiceAttemptForStep(step);if(target)void practiceMastery.record({...target,correct,assisted,sessionKind:'lesson'});for(const linked of knowledgeAttemptTargets(step,completed,current?.id))void practiceMastery.record({...linked,correct,assisted,sessionKind:'lesson'})}
 function openBonusStage(kind:BonusStageKind){
  if(kind==='mega'){setMegaOpen(true);return}
  const entry:PracticeEntry=kind==='mixed'?'mixed':kind;
  setPracticeStart(entry);setPracticeOpen(true);
 }
 function openUnitChallenge(mode:'handwriting'|'pinyin',targetUnit:Unit){
  const target={unitId:targetUnit.id,label:String(targetUnit.displayNumber??targetUnit.number)};
  if(mode==='pinyin')setUnitPinyinTarget(target);
  else setUnitMegaTarget(target);
 }
 const offlineSaved=offlineMode&&!loading&&(Boolean(loadError)||saveState==='error');const syncClass=offlineSaved?'offline':saveState;
 const saveLabel=needsSignIn?'Sign in to save':offlineSaved?'Saved on this phone':loading?'Loading progress…':loadError?'Retry loading':saveState==='error'?'Retry saving':saveState==='saving'?'Saving progress…':'Progress saved';
 return <div data-unit-theme={currentTheme} className={active||reading?'learning-app in-lesson':'learning-app'} onClick={event=>{const control=event.target instanceof Element?event.target.closest('button,summary,[role=button]'):null;if(control&&!control.matches(':disabled,[aria-disabled=true],[data-disabled]')){if(control.closest('[data-feedback=quiet]'))stopFeedback();else feel('tap')}}}><header className="topbar"><button className="brand" aria-label="Hanzi Steps home" onClick={()=>active&&!active.complete?setExitOpen(true):home()}><span className="brand-mark" lang="zh-Hant-TW">字</span><span>hanzi<span className="brand-light">steps</span><small>TRADITIONAL CHINESE</small></span></button><div className="header-tools"><StreakCounter studyDays={studyDays} sessions={sessions} unsynced={unsynced} loading={loading} loadError={loadError} needsSignIn={needsSignIn} saveState={saveState} onRetry={reload} offline={offlineMode} theme={currentTheme}/><span className="course-label">Taiwanese Mandarin</span><button className="learned-count" aria-label={`Character wall: ${learned.length} of ${characterOrder.length} characters practiced`} title="Your character wall" onClick={()=>setWallOpen(true)}><PenLine size={19}/><strong>{learned.length}</strong><span>/ {characterOrder.length}</span></button><button className="practice-header-button" aria-label="Practice" title="Practice" onClick={()=>{setPracticeStart('hub');setPracticeOpen(true)}}><Sparkles size={19}/><span>Practice</span></button><button className="icon-button" aria-label="Statistics" title="Statistics" onClick={()=>setStatsOpen(true)}><Activity size={20}/></button><button className="icon-button" aria-label="Search by pinyin" title="Search by pinyin" onClick={()=>setSearchOpen(true)}><Search size={20}/></button><button className="icon-button" aria-label="Learning settings" title="Learning settings" onClick={()=>setSettings(true)}><Settings2 size={21}/></button></div></header>
 {active&&needsSignIn&&<div className="lesson-account-notice">{signInPanel}</div>}
 {reading?<ReadingCheckpoint key={userKey+reading.id} reading={reading} completed={completed} userKey={userKey} onClose={home}/>:!active ? <main className="home-main">
  {needsSignIn&&signInPanel}
  <Tabs value={tab} onValueChange={setTab}>
   <div className="course-workspace">
    <aside className="course-navigation">
     <div className="course-navigation-heading"><span>COURSE</span><strong>Taiwanese Mandarin</strong></div>
     <section className="course-navigation-section course-navigation-books">
      <p className="course-navigation-label">Book</p>
      <nav className="book-switcher" aria-label="Choose a book">{navigationBooks.map(b=><button key={b.id} aria-pressed={bookId===b.id} className={bookId===b.id?'selected':''} onClick={()=>setBookId(b.id)}><BookOpen size={19}/><span><strong>{b.id==='extras'?'Extras':`Book ${b.number}`}</strong><small>{b.available?`${b.unitIds.length} ${b.unitIds.length===1?'unit':'units'}`:'Coming later'}</small></span></button>)}</nav>
     </section>
     {book.available&&compactHome&&!isExtras?<section className="course-navigation-section unit-hero-section">
      <UnitHero unit={unit} lessons={unitLessons} completed={completed} next={nextLesson} nextIndex={Math.max(0,unitLessons.findIndex(l=>l.id===nextLesson.id))} nextAvailable={lessonAvailable(nextLesson.id,completed)} resume={sessions.some(s=>s.lessonId===nextLesson.id&&!s.complete)} loading={loading} onContinue={()=>start(nextLesson)} onDaily={()=>{setPracticeStart('daily');setPracticeOpen(true)}} onReadingPath={()=>setReadingPathOpen(true)} locked={unit.number>1&&!lessonAvailable(unit.lessonIds[0],completed)?{unitNumber:unit.number-1,onGo:()=>chooseUnit(units[unit.number-2].id)}:undefined} streak={<StreakCounter compact studyDays={studyDays} sessions={sessions} unsynced={unsynced} loading={loading} loadError={loadError} needsSignIn={needsSignIn} saveState={saveState} onRetry={reload} offline={offlineMode} theme={currentTheme}/>} picker={<UnitPicker variant="pill" unit={unit} units={bookUnits} allUnits={[...units,...extraUnits]} books={navigationBooks} bookId={bookId} bookNumber={book.number} completed={completed} loading={loading} onSelect={chooseUnit}/>}/>
     </section>:     book.available&&<section className="course-navigation-section">
      <p className="course-navigation-label">Unit</p>
      <UnitPicker unit={unit} units={bookUnits} allUnits={[...units,...extraUnits]} books={navigationBooks} bookId={bookId} bookNumber={book.number} completed={completed} loading={loading} onSelect={chooseUnit}/>
      <div className="course-milestone"><div><span>{isExtras?'Extra-unit':`Book ${book.number}`} progress</span><strong>{finishedBookUnits}<small> / {book.unitIds.length}</small></strong></div><Progress value={finishedBookUnits/book.unitIds.length*100} aria-label={isExtras?'Optional units completed':`Available Book ${book.number} units completed`}/></div>
     </section>}
     {book.available&&<section className="course-navigation-section course-navigation-tabs"><TabsList className="main-tabs"><TabsTrigger value="learn"><BookOpen size={18}/>Learn</TabsTrigger><TabsTrigger value="characters"><PenLine size={18}/>Characters</TabsTrigger><TabsTrigger value="notes"><Lightbulb size={18}/>Notes</TabsTrigger></TabsList></section>}
    </aside>
    <div className="course-content">
     {isExtras ? <ExtraUnitHome unit={unit} completed={completed} sessions={sessions} loading={loading} pinyin={prefs.pinyin} onStart={start} onSelect={chooseUnit} onNotes={()=>setTab('notes')}/> : book.available ? <>
     <TabsContent value="learn">
      {!compactHome&&<TodayCard streak={streakNow} nextLesson={globalNext} nextLessonUnit={globalNextLabel} resume={globalNextResume} loading={loading} learnedCount={learned.length} totalCharacters={characterOrder.length} dailyReady={bonusReady.daily} onContinue={()=>{if(!globalNext)return;if(globalNextUnit)chooseUnit(globalNextUnit.id);start(globalNext)}} onDaily={()=>{setPracticeStart('daily');setPracticeOpen(true)}} onWall={()=>setWallOpen(true)}/>}
      {!compactHome&&<div className="unit-banner mobile-unit-banner"><div><p className="eyebrow">UNIT {String(unit.displayNumber??unit.number).padStart(2,'0')} <span>·</span> {unit.label.toUpperCase()}</p><h1>{unit.title}</h1><p>{unit.description}</p></div><div className="banner-characters" lang="zh-Hant-TW" aria-hidden="true">{unit.banner.text}<span>{unit.banner.pinyin}</span></div></div>}
      {sourceReference&&<p className="unit-source-footer mobile-source-footer">{sourceReference}</p>}
      {unit.number>1&&!lessonAvailable(unit.lessonIds[0],completed)&&<div className="unit-prerequisite"><Lock size={17}/><p>Finish the Unit {unit.number-1} review to start these lessons. You can explore the characters and notes now.</p><button className="text-button" onClick={()=>chooseUnit(units[unit.number-2].id)}>Go to Unit {unit.number-1}<ArrowRight size={16}/></button></div>}
      {sessions.some(s=>!s.complete&&Object.hasOwn(previousLessonLengths,s.lessonId)&&s.lessonId.startsWith(unit.id==='unit-7'?'u7-':unit.id==='unit-8'?'u8-':'none-'))&&<p className="book-reference">This unit now has shorter lessons. Completed work is kept; unfinished lessons restart with the new sequence.</p>}
      <div className="course-layout"><section className="lesson-path main-lesson-path" aria-label={`Unit ${unit.displayNumber??unit.number} lessons`}>
       <div className="path-intro"><h2>Your learning path</h2><span>{unitCompleted} / {unitLessons.length} complete</span></div>
       {unitLessons.map((lesson,i)=>{
        const done=completed.has(lesson.id),available=lessonAvailable(lesson.id,completed);
        const resume=sessions.some(s=>s.lessonId===lesson.id&&!s.complete),next=lesson.id===nextLesson.id&&available;
        return <Fragment key={lesson.id}><div className={`path-row ${done?'completed':''} ${next?'current':''} ${available?'':'locked'}`}>
         <div className="path-track"><button className="path-node" disabled={!available||loading} aria-label={`${done?'Practice again:':available?'Start:':'Locked:'} ${lesson.title}`} onClick={()=>start(lesson)}>{done?<Check size={32}/>:!available?<Lock size={25}/>:lesson.review?<Trophy size={29}/>:<span lang="zh-Hant-TW">{lesson.chars[0]}</span>}</button></div>
         <div className="path-copy"><p className="path-step">{lesson.review?'UNIT CHALLENGE':`LESSON ${String(i+1).padStart(2,'0')}`} {done&&<span>COMPLETE</span>}</p><h3>{lesson.title}</h3><p>{lesson.subtitle}</p><div className="lesson-meta"><span lang="zh-Hant-TW">{lesson.chars.join(' · ')}</span><span>{lesson.minutes}</span></div>{next&&<button className="primary-button start-button" disabled={loading} onClick={()=>start(lesson)}>{loading?'Loading progress…':done?'Practice the unit':resume?'Resume lesson':'Start lesson'}<ArrowRight size={18}/></button>}</div>
        </div>{bonusVisible&&i===bonusAfterIndex&&bonusKind&&<BonusStage kind={bonusKind} onStart={()=>openBonusStage(bonusKind)}/>}</Fragment>
       })}
       {completed.has(unit.lessonIds[unit.lessonIds.length-1])&&<UnitChallengePair unitNumber={unit.displayNumber??unit.number} onMega={()=>openUnitChallenge('handwriting',unit)} onPinyin={()=>openUnitChallenge('pinyin',unit)}/>}
       {completed.has(unit.lessonIds[unit.lessonIds.length-1])&&cumulativeEncounterForUnit(unit,units)&&<CumulativeEncounter unit={unit} onOpen={openReading}/>}
       {unitReadings.map(item=><ReadingStage key={userKey+item.id} reading={item} available={!loading&&readingAvailable(item,completed)} userKey={userKey} onStart={()=>openReading(item)}/>)}
       {nextUnit&&completed.has(unit.lessonIds[unit.lessonIds.length-1])&&<button className="primary-button next-unit-button" onClick={()=>chooseUnit(nextUnit.id)}>Continue to Unit {nextUnit.displayNumber??nextUnit.number}<ArrowRight size={19}/></button>}
      </section><aside className="course-sidebar">
       <section className="unit-overview-card"><div className="unit-overview-heading"><div><p className="eyebrow">UNIT {String(unit.displayNumber??unit.number).padStart(2,'0')} · {unit.label.toUpperCase()}</p><h1>{unit.title}</h1></div><div className="unit-overview-characters" lang="zh-Hant-TW" aria-hidden="true">{unit.banner.text}<span>{unit.banner.pinyin}</span></div></div><p className="unit-overview-description">{unit.description}</p></section>
       {sourceReference&&<p className="unit-source-footer desktop-source-footer">{sourceReference}</p>}
       <section className="sidebar-card"><div className="card-heading"><h2>This unit’s characters</h2><span>{unitLearned.length}/{unitCharacters.length}</span></div><Progress className="unit-progress" value={unitCharacters.length?unitLearned.length/unitCharacters.length*100:0} aria-label="Unit characters practiced"/><div className="character-mini-grid">{unitCharacters.map(c=><button key={c} className={practicedCharacters.has(c)?'learned':''} onClick={()=>setDetail(c)} aria-label={`Explore ${c}, ${characters[c].meaning}`}><span lang="zh-Hant-TW">{c}</span>{prefs.pinyin&&<small>{characters[c].pinyin}</small>}{practicedCharacters.has(c)&&<Check size={13}/>}</button>)}</div><p>Tap any character to explore its parts.</p></section>
       <section className="sidebar-card unit-goal"><GraduationCap size={25}/><p className="eyebrow">BY THE END OF THIS UNIT</p><h3 lang="zh-Hant-TW">{unit.goal.text}</h3>{prefs.pinyin&&<p className="pinyin">{unit.goal.pinyin}</p>}<p>{unit.goal.meaning}</p><button className="text-button" onClick={()=>setTab('notes')}><Lightbulb size={16}/>Words & patterns</button></section>
       <section className="practice-method"><span><PenLine size={19}/>Trace</span><ChevronRight size={16}/><span><Shapes size={19}/>Complete</span><ChevronRight size={16}/><span><BookOpen size={19}/>Recall</span></section>
      </aside></div>
     </TabsContent>
     <TabsContent value="characters"><div className="character-page-heading"><p className="eyebrow">UNIT {String(unit.displayNumber??unit.number).padStart(2,'0')} · CHARACTER LIBRARY</p><h1>A closer look at each character.</h1><p>New characters from this unit’s words. Explore their parts or choose writing practice. Characters taught earlier stay in their original unit.</p></div><div className="character-library">{unitCharacters.map(c=><button key={c} className="library-card" onClick={()=>setDetail(c)}><div className="library-top"><span>{characters[c].strokes} {characters[c].strokes===1?'stroke':'strokes'}</span>{practicedCharacters.has(c)&&<span className="learned-badge"><Check size={14}/>Practiced</span>}</div><CharacterArt char={c}/><Phonetics character={characters[c]} prefs={prefs}/><h2>{characters[c].meaning}</h2>{characterMeanings(c).length>0&&<span className="library-meaning-count">+{characterMeanings(c).length} other common {characterMeanings(c).length===1?'use':'uses'}</span>}<span className="library-action">Explore character<ArrowRight size={17}/></span></button>)}</div></TabsContent>
     <TabsContent value="notes"><UnitNotes unit={unit} prefs={prefs} completed={completed}/></TabsContent>
     </> : <section className="book-placeholder"><BookOpen size={38}/><p className="eyebrow">BOOK {book.number}</p><h1>We’ll get here.</h1><p>Book {book.number} units are coming later. For now, keep building your Mandarin in Book 1.</p><button className="primary-button" onClick={()=>setBookId('book-1')}>Back to Book 1<ArrowRight size={18}/></button></section>}
    </div>
   </div>
  </Tabs>
  {!needsSignIn&&!offlineMode&&(loadError||saveError)&&<div className="storage-notice" role="status"><p>{loadError||saveError}</p><button className="text-button" onClick={()=>void retrySave()}>Try again</button></div>}
  <div className="home-footer"><span>One unit at a time. As many tries as you need.</span><OfflineBadge readiness={offlineReady} online={online&&!progressOffline}/><button className={`sync-state ${syncClass}`} onClick={()=>saveState==='error'?void retrySave():undefined} disabled={saveState!=='error'}>{saveState==='saved'?<CloudCheck size={16}/>:<CloudUpload size={16}/>}{saveLabel}</button></div>
 </main> : active.complete&&current ? <main className="completion-main">
  <Confetti key={active.id} run={feedbackPrefs.animations&&!reducedMotion} big={current.review||Boolean(snapshot.current?.streak&&!snapshot.current.streak.practicedToday)}/>
  <div className="completion-medal">{current.review?<Trophy size={54}/>:<Check size={58}/>}</div><p className="eyebrow">{currentExtraPractice?'CHARACTER PRACTICE COMPLETE':currentExtra?(current.review?'EXTRA REVIEW COMPLETE':'EXTRA LESSON COMPLETE'):current.review?`UNIT ${String(currentUnit.number).padStart(2,'0')} COMPLETE`:current.id.startsWith('practice-')?'PRACTICE COMPLETE':'LESSON COMPLETE'}</p><h1>{currentExtraPractice?'Another shape to remember.':currentExtra?'Your collection is growing.':current.review?(currentUnit.number===1?'Your first conversation starts here.':'More words. More ways to connect.'):completionHeadline(active.id,active.assisted===0&&active.independent>0)}</h1><p>{currentExtraPractice?'You traced the character, completed its strokes, and wrote it from memory.':currentExtra?`You practiced ${currentUnit.label.toLowerCase()} through pictures, characters, listening, and counting.`:<>You practiced {current.chars.length===1?'one character':`${current.chars.length} characters`} through shapes, strokes, and meaning.</>}</p>
  {current.review&&!currentExtra?<UnitFinish unitNumber={currentUnit.displayNumber??currentUnit.number} bookNumber={currentBook?.number??null} chars={unitLibraryCharacters(currentUnit).filter(c=>characterOrder.includes(c))} unitsDone={units.filter(u=>currentBook?.unitIds.includes(u.id)&&completed.has(u.lessonIds[u.lessonIds.length-1])).length} unitsTotal={units.filter(u=>currentBook?.unitIds.includes(u.id)).length} animate={feedbackPrefs.animations&&!reducedMotion} onChar={c=>setDetail(c)}/>:<div className="completion-characters" lang="zh-Hant-TW">{!currentExtra&&current.chars.map(c=><button key={c} onClick={()=>setDetail(c)}>{c}</button>)}</div>}<CompletionCelebration snapshot={snapshot.current?.sessionId===active.id?snapshot.current:null} independent={active.independent} assisted={active.assisted} bestRun={bestRun} newCharacters={currentExtra||current.review?[]:current.chars.filter(c=>characterOrder.includes(c)&&snapshot.current?.sessionId===active.id&&!snapshot.current.learned.has(c))} learnedTotal={learned.length} totalCharacters={characterOrder.length} animate={feedbackPrefs.animations&&!reducedMotion}/><p className="completion-support-note">{active.independent} on your own · {active.assisted} with learning support</p><p className="completion-note">{currentExtraPractice?'Your completed character practice counts toward your streak.':currentExtra?`${currentUnit.lessonIds.filter(id=>completed.has(id)).length} / ${currentUnit.lessonIds.length} extra lessons complete. Each completed lesson counts toward your streak.`:'Guided tracing is practice. Writing from memory is a separate step.'}</p>{currentExtra&&<div className="extra-completion-words" lang="zh-Hant-TW">{wordsForExtraUnit(currentUnit.id).map(word=><span key={word.id}>{word.text}</span>)}</div>}{!needsSignIn&&!offlineMode&&saveState==='error'&&<p className="storage-notice" role="status">{saveError||loadError}</p>}
  {current.review&&<div className="final-phrase"><p lang="zh-Hant-TW">{currentUnit.goal.text}</p><span>{currentUnit.goal.meaning}</span><AudioButton text={currentUnit.goal.text}/></div>}
  {current.review&&!currentExtra&&<UnitChallengePair completion unitNumber={currentUnit.displayNumber??currentUnit.number} onMega={()=>openUnitChallenge('handwriting',currentUnit)} onPinyin={()=>openUnitChallenge('pinyin',currentUnit)}/>}
  {current.review&&cumulativeEncounterForUnit(currentUnit,units)&&<CumulativeEncounter unit={currentUnit} onOpen={openReading}/>}
  {current.review&&readingsForUnit(currentUnit.id).map(item=><ReadingStage key={userKey+item.id} reading={item} available={!loading&&readingAvailable(item,completed)} userKey={userKey} onStart={()=>openReading(item)}/>)}
  <button className="primary-button" onClick={()=>{if(currentExtra)chooseUnit(currentUnit.id);else if(current.review&&followingUnit)chooseUnit(followingUnit.id);home()}}>{!currentExtra&&current.review&&followingUnit?`Continue to Unit ${followingUnit.displayNumber??followingUnit.number}`:'Back to the unit'}<ArrowRight size={19}/></button><button className={`sync-state ${syncClass}`} disabled={saveState!=='error'} onClick={()=>void retrySave()}>{saveState==='saved'?<CloudCheck size={16}/>:<CloudUpload size={16}/>}{saveLabel}</button>
 </main> : current ? <main className="lesson-main">
  <div className="lesson-topline"><button className="icon-button" aria-label="Pause this lesson" onClick={()=>setExitOpen(true)}><X size={23}/></button><div><div className="lesson-progress-label"><span>{current.title}</span><span className="lesson-progress-right"><ComboChip combo={combo}/><span>{active.index+1} / {current.steps.length}</span></span></div><Progress className={`lesson-progress ${combo>=5?'on-fire':''}`} value={active.index/current.steps.length*100} aria-label="Lesson progress"/></div><button className={`sync-indicator ${syncClass}`} disabled={saveState!=='error'} onClick={()=>void retrySave()} aria-label={saveLabel}>{saveState==='saved'?<CloudCheck size={19}/>:<CloudUpload size={19}/>}</button></div>{!needsSignIn&&!offlineMode&&saveState==='error'&&<div className="save-inline" role="status">{saveError||loadError||'Your progress has not synced yet.'} <button onClick={()=>void retrySave()}>Try again</button></div>}{current.steps[active.index].type==='extra'?<ExtraExercise key={`${active.id}-${active.index}`} step={current.steps[active.index]} sessionSeed={active.id} pinyin={prefs.pinyin} onAdvance={advance}/>:current.steps[active.index].type==='produce'?<ProductionExercise userKey={userKey} key={`${active.id}-${active.index}`} step={current.steps[active.index]} sessionSeed={active.id} onAdvance={advance} onAttempt={recordLessonAttempt}/>: <Exercise completed={completed} key={`${active.id}-${active.index}`} step={current.steps[active.index]} lesson={current} prefs={prefs} sessionSeed={active.id} onAdvance={advance} onAttempt={recordLessonAttempt}/>}
 </main> : null}
 <SmartPractice key={userKey} open={practiceOpen} onOpenChange={setPracticeOpen} completed={completed} theme={currentTheme} mastery={practiceMastery} megaMastery={megaMastery} startMode={practiceStart} onOpenMegaChallenge={()=>setMegaOpen(true)} onOpenReverseMegaChallenge={()=>setReverseMegaOpen(true)} onOpenExamStudy={()=>setExamStudyOpen(true)} onOpenReadingPath={()=>setReadingPathOpen(true)} onOpenListeningPath={()=>setListeningPathOpen(true)}/>
 <ReadingPath key={userKey+'-readings'} open={readingPathOpen} onOpenChange={setReadingPathOpen} completed={completed} userKey={userKey} theme={currentTheme} currentUnitId={unit.id} onRead={openReading}/>
 <ListeningPath key={userKey+'-listening'} open={listeningPathOpen} onOpenChange={setListeningPathOpen} completed={completed} userKey={userKey} theme={currentTheme} mastery={practiceMastery}/>
 <MegaChallenge key={'legacy-mega-'+userKey} open={megaOpen} onOpenChange={setMegaOpen} completed={completed} theme={currentTheme} mastery={megaMastery} practiceHistory={practiceMastery}/>
 <MegaChallenge key={'reverse-mega-'+userKey} open={reverseMegaOpen} onOpenChange={setReverseMegaOpen} completed={completed} theme={currentTheme} mastery={megaMastery} practiceHistory={practiceMastery} mode="pinyin"/>
 <MegaChallenge key={'unit-mega-'+userKey+'-'+(unitMegaTarget?.unitId??'closed')} open={Boolean(unitMegaTarget)} onOpenChange={open=>{if(!open)setUnitMegaTarget(null)}} completed={completed} theme={currentTheme} mastery={megaMastery} practiceHistory={practiceMastery} scopeUnitId={unitMegaTarget?.unitId} scopeUnitLabel={unitMegaTarget?.label}/>
 <MegaChallenge key={'unit-pinyin-'+userKey+'-'+(unitPinyinTarget?.unitId??'closed')} open={Boolean(unitPinyinTarget)} onOpenChange={open=>{if(!open)setUnitPinyinTarget(null)}} completed={completed} theme={currentTheme} mastery={megaMastery} practiceHistory={practiceMastery} mode="pinyin" scopeUnitId={unitPinyinTarget?.unitId} scopeUnitLabel={unitPinyinTarget?.label}/>
 <CharacterWall open={wallOpen} onOpenChange={setWallOpen} practiced={learnedSet} practiceStates={practiceMastery.states} mastered={megaMastery.mastered} theme={currentTheme} showPinyin={prefs.pinyin} onSelect={char=>{setWallOpen(false);setDetail(char)}}/>
 <ExamStudy open={examStudyOpen} onOpenChange={setExamStudyOpen} theme={currentTheme}/>
 <PinyinSearch completed={completed} open={searchOpen} onOpenChange={setSearchOpen} theme={currentTheme} onPracticeCharacter={practiceFromSearch}/>
  <StatisticsScreen open={statsOpen} onOpenChange={setStatsOpen} completed={completed} learnedCharacters={learned.length} completedUnits={completedUnitsTotal} studyDays={studyDays} sessions={sessions} needsSignIn={needsSignIn} practiceStates={practiceMastery.states} mastered={megaMastery.mastered} reverseMastered={megaMastery.reverseMastered} theme={currentTheme} loading={loading||practiceMastery.loading||megaMastery.loading} onOpenWall={()=>{setStatsOpen(false);setWallOpen(true)}}/>
 <Dialog open={settings} onOpenChange={setSettings}><DialogContent data-unit-theme={currentTheme} className="settings-dialog"><DialogTitle>Make it your practice</DialogTitle><DialogDescription>Choose your pronunciation guide and how your practice feels.</DialogDescription>{needsSignIn?signInPanel:accountPanel}<div className="preference-row"><label htmlFor="pinyin-switch"><strong>Pinyin</strong><span>nǐ hǎo</span></label><SettingsToggle id="pinyin-switch" checked={prefs.pinyin} onCheckedChange={v=>updatePrefs({...prefs,pinyin:v})}/></div><p className="settings-note">Writing from memory hides the character. Sound exercises keep pronunciation hidden until you ask for a hint.</p><StylePicker value={visualStyle} onChange={setVisualStyle}/><AppearancePicker value={appearance} onChange={setAppearance}/>{notificationSettings}<div className="feedback-settings"><h3>Little moments of feedback</h3><div className="preference-row"><label htmlFor="animation-switch"><strong>Animations</strong><span>{reducedMotion?'Your device’s Reduce Motion setting is on.':'Small pops, bounces, and celebrations.'}</span></label><SettingsToggle id="animation-switch" checked={feedbackPrefs.animations} onCheckedChange={v=>updateFeedbackPrefs({...feedbackPrefs,animations:v})}/></div><div className="preference-row"><label htmlFor="sound-switch"><strong>Sound effects</strong><span>{soundAvailable?'Soft blips for choices and answers.':'Sound effects aren’t available in this browser.'}</span></label><SettingsToggle id="sound-switch" checked={soundAvailable&&feedbackPrefs.sounds} disabled={!soundAvailable} onCheckedChange={v=>{updateFeedbackPrefs({...feedbackPrefs,sounds:v});if(v)feel('tap')}}/></div>{soundAvailable&&<button className="text-button" disabled={!feedbackPrefs.sounds} onClick={()=>feel('success')}>Try the sounds</button>}</div><div className="settings-app-actions"><div><h3>App</h3><p>Reload Hanzi Steps if the installed PWA feels stale or does not pick up a recent update.</p></div><button className="secondary-button settings-reload-button" onClick={()=>window.location.reload()}><RotateCcw size={18}/>Reload app</button></div><div className="source-notes"><h3>About these lessons</h3><p>Original beginner lessons. Audio uses an available Taiwanese Mandarin voice on your device; pinyin is available when audio cannot play.</p><p>Handwriting: <a href="https://hanziwriter.org" target="_blank" rel="noreferrer">Hanzi Writer</a>. Taiwan stroke forms: <a href="https://github.com/parsimonhi/animCJK" target="_blank" rel="noreferrer">AnimCJK</a>. <a href="./credits.txt" target="_blank">Sources and licenses</a>.</p></div></DialogContent></Dialog>
 <Dialog open={exitOpen} onOpenChange={setExitOpen}><DialogContent data-unit-theme={currentTheme} className="pause-dialog"><Pause size={30}/><DialogTitle>Take a break?</DialogTitle><DialogDescription>{needsSignIn?'Your completed exercises are kept on this device when browser storage is available. Sign in to sync them to your account.':offlineSaved?'You’re offline. Completed exercises are saved on this phone and sync when you’re back online.':saveState==='saved'?'Completed exercises are saved. You can resume at this exercise when you return.':'Your latest exercises are waiting to sync. Keep this tab open until you see Progress saved.'}</DialogDescription>{!needsSignIn&&!offlineMode&&saveState==='error'&&<p className="storage-notice">Your latest progress is waiting to sync. Keep this tab available or return on this device to retry.</p>}<button className="primary-button" onClick={()=>setExitOpen(false)}>Keep learning</button><button className="secondary-button" onClick={home}>Back to the unit</button></DialogContent></Dialog>
 <Dialog open={!!detail} onOpenChange={v=>!v&&setDetail(null)}><DialogContent data-unit-theme={currentTheme} className="character-dialog">{detail&&<><DialogTitle><span lang="zh-Hant-TW">{detail}</span> · {characters[detail].meaning}</DialogTitle><DialogDescription>{characters[detail].pinyin} · {characters[detail].strokes} strokes</DialogDescription><CharacterParts key={detail} character={characters[detail]}/><CharacterMeanings key={`meanings-${detail}`} hanzi={detail} completed={completed} showPinyin={prefs.pinyin}/><KnowledgeNotes word={detail} completed={completed} showPinyin={prefs.pinyin}/><AudioButton text={characters[detail].audioText||detail}/><div className="character-practice-split"><button className="primary-button character-tracked-practice" disabled={!characterPracticeAvailable(detail,completed)} aria-disabled={!characterPracticeAvailable(detail,completed)} onClick={()=>{const lesson=findLesson(`practice-${detail}`);if(lesson)start(lesson)}}>{characterPracticeAvailable(detail,completed)?'Practice this character':'Practice unlocks after its lesson'}<PenLine size={18}/></button><button className="character-free-practice" aria-label={`Start infinite unguided practice for ${detail}`} title="Infinite unguided practice" onClick={()=>{setFreePractice(detail);setDetail(null)}}><span aria-hidden="true">∞</span></button></div></>}</DialogContent></Dialog>
 <UnguidedWritingPractice char={freePractice} open={!!freePractice} onOpenChange={open=>!open&&setFreePractice(null)} theme={currentTheme} completedRounds={freePractice?unguidedPracticeCount(practiceMastery.states,freePractice):0} onPracticeComplete={assisted=>{if(!freePractice)return;void practiceMastery.record({itemId:unguidedPracticeItemId(freePractice),mode:'handwriting',correct:true,assisted,sessionKind:'lesson'})}}/>
 </div>
}


