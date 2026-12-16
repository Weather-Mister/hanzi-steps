'use client';
import {useMemo,useState} from 'react';
import {Lock,Sparkles,Star} from 'lucide-react';
import {Dialog,DialogContent,DialogDescription,DialogTitle} from '@/components/ui/dialog';
import {books,characterOrder,characters,units,unitLibraryCharacters} from '@/lib/curriculum';
import type {PracticeStateMap} from '@/lib/practice-engine';
import {vocabularyLookup} from '@/lib/vocabulary-lookup';
const courseCharacters=new Set(characterOrder);

export type CharacterStars=0|1|2|3;

/**
 * 1 star: learned in a lesson (or practised on its own).
 * 2 stars: answered cleanly in later practice until it is fairly strong.
 * 3 stars: written from memory in Mega Mastery, or very strong in handwriting practice.
 */
export function characterStars(char:string,practiced:Set<string>,states:PracticeStateMap,masteredChars:Set<string>):CharacterStars{
 if(!practiced.has(char))return 0;
 if(masteredChars.has(char)||(states[`char:${char}::handwriting`]?.strength??0)>=.82)return 3;
 let best=0;
 for(const mode of ['recognition','recall','pinyin','input','handwriting','context','sentence']){
  const state=states[`char:${char}::${mode}`];
  if(state&&(state.cleanCorrect??state.correct)>=2)best=Math.max(best,state.strength);
 }
 return best>=.5?2:1;
}

/** Characters that appear in any word the learner has marked as written from memory. */
export function masteredCharacterSet(mastered:Set<string>):Set<string>{
 const out=new Set<string>();
 for(const item of vocabularyLookup)if(mastered.has(item.id))for(const char of item.characters)out.add(char);
 return out;
}

type Filter='all'|'learned'|'growing';
type Props={
 open:boolean;
 onOpenChange:(open:boolean)=>void;
 practiced:Set<string>;
 practiceStates:PracticeStateMap;
 mastered:Set<string>;
 theme:string;
 showPinyin:boolean;
 onSelect:(char:string)=>void;
};

export function CharacterWall({open,onOpenChange,practiced,practiceStates,mastered,theme,showPinyin,onSelect}:Props){
 const [filter,setFilter]=useState<Filter>('all');
 const masteredChars=useMemo(()=>masteredCharacterSet(mastered),[mastered]);
 const sections=useMemo(()=>{const seen=new Set<string>();return books.filter(book=>book.available).flatMap(book=>book.unitIds.flatMap(unitId=>{
  const unit=units.find(candidate=>candidate.id===unitId);
  if(!unit)return [];
  // Same set and count as the header: each course character once, in the unit that first teaches it.
  const chars=unitLibraryCharacters(unit).filter(char=>characters[char]&&courseCharacters.has(char)&&!seen.has(char));
  for(const char of chars)seen.add(char);
  if(!chars.length)return [];
  return [{id:unit.id,label:`${book.number>1?`Book ${book.number} · `:''}Unit ${unit.displayNumber??unit.number}`,title:unit.label,chars:chars.map(char=>({char,stars:characterStars(char,practiced,practiceStates,masteredChars)}))}];
 }))},[practiced,practiceStates,masteredChars]);
 const all=sections.flatMap(section=>section.chars);
 const learned=all.filter(item=>item.stars>0).length;
 const starTotal=all.reduce((sum,item)=>sum+item.stars,0);
 const threeStar=all.filter(item=>item.stars===3).length;
 const visible=(stars:CharacterStars)=>filter==='all'||(filter==='learned'?stars>0:stars===1||stars===2);
 return <Dialog open={open} onOpenChange={onOpenChange}>
  <DialogContent data-unit-theme={theme} className="character-wall-dialog">
   <div className="wall-header">
    <div><DialogTitle>Your character wall</DialogTitle>
    <DialogDescription>Every character in the course. Each one lights up when you learn it and earns stars as it sticks.</DialogDescription></div>
    <div className="wall-totals">
     <div><strong>{learned}</strong><span>of {all.length} lit</span></div>
     <div><strong>{starTotal}</strong><span>of {all.length*3} stars</span></div>
     <div className="gold"><strong>{threeStar}</strong><span>three-star</span></div>
    </div>
   </div>
   <div className="wall-bar" aria-hidden="true"><span style={{width:`${all.length?learned/all.length*100:0}%`}}/><span className="gold" style={{width:`${all.length?threeStar/all.length*100:0}%`}}/></div>
   <div className="wall-legend">
    <span><span className="wall-legend-stars"><Star size={12}/></span>Learned</span>
    <span><span className="wall-legend-stars"><Star size={12}/><Star size={12}/></span>Remembered in practice</span>
    <span><span className="wall-legend-stars gold"><Star size={12}/><Star size={12}/><Star size={12}/></span>Written from memory</span>
   </div>
   <div className="wall-filters" role="radiogroup" aria-label="Show">
    {([['all','All'],['learned','Lit up'],['growing','Can earn more stars']] as const).map(([value,label])=><button key={value} role="radio" aria-checked={filter===value} className={filter===value?'selected':''} onClick={()=>setFilter(value)}>{label}</button>)}
   </div>
   {sections.map(section=>{
    const items=section.chars.filter(item=>visible(item.stars));
    if(!items.length)return null;
    const lit=section.chars.filter(item=>item.stars>0).length;
    const complete=lit===section.chars.length;
    return <section key={section.id} className={`wall-section ${complete?'complete':''}`}>
     <h3><span>{section.label}</span><small>{section.title}</small><em>{complete?<><Sparkles size={13}/>All lit</>:`${lit}/${section.chars.length}`}</em></h3>
     <div className="wall-grid">
      {items.map(({char,stars})=><button key={char} className={`wall-tile stars-${stars}`} onClick={()=>onSelect(char)} aria-label={`${char}, ${characters[char].meaning}. ${stars?`${stars} ${stars===1?'star':'stars'}`:'Not learned yet'}`}>
       <span className="wall-char" lang="zh-Hant-TW">{char}</span>
       {showPinyin&&stars>0&&<small>{characters[char].pinyin}</small>}
       <span className="wall-stars" aria-hidden="true">{stars===0?<Lock size={10}/>:Array.from({length:3},(_,i)=><Star key={i} size={10} className={i<stars?'on':''}/>)}</span>
      </button>)}
     </div>
    </section>;
   })}
  </DialogContent>
 </Dialog>;
}
