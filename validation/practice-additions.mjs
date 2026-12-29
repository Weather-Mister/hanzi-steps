// Rules every authored follow-up sentence and LINE message must meet.
import {lessons,phrases} from '../course/runtime.ts';
import {buildPinyin,han,strip,knownAt,stepById,tokenOrigin,orderedSteps,fromEarlierUnit} from './sentence-knowledge.mjs';

const MIN_GRAMMAR_ONLY=new Set(['的','了','嗎','呢','吧','啊','也','都','很','不','一','個']);
const allPhraseTexts=new Map();for(const [id,p] of Object.entries(phrases))allPhraseTexts.set(strip(p.text),id);

/** Order steps whose sentence was already shown earlier in the same lesson. */
export function echoStepIds(){
 const out=new Set();
 for(const lesson of lessons){const shown=new Set();for(const step of lesson.steps){if(step.type==='order'&&shown.has(step.phrase))out.add(step.id);if(step.phrase&&(step.type==='phrase'||step.type==='order'))shown.add(step.phrase)}}
 return out;
}
function shownBefore(stepId){const entry=stepById.get(stepId);const out=new Set();for(const e of orderedSteps){if(e.position>entry.position)break;const p=e.step.phrase&&phrases[e.step.phrase];if(p)out.add(strip(p.text))}return out}

function checkTokens(stepId,text,tokens,errors){
 if(!Array.isArray(tokens)||!tokens.length){errors.push('missing tokens');return}
 if(tokens.join('')!==strip(text))errors.push(`tokens ${tokens.join('/')} do not spell ${strip(text)}`);
 const unknown=tokens.filter(t=>!knownAt(stepId,t));
 if(unknown.length)errors.push(`not yet learned at this step: ${unknown.join(' ')}`);
 if(/[a-zA-Z0-9]/.test(text))errors.push('use Chinese characters only');
 if(!/[。？！]$/.test(text))errors.push('end with 。 ？ or ！');
}

export function checkFollowUp(entry){
 const errors=[],warnings=[];const step=stepById.get(entry.stepId);
 if(!step){return {errors:['no such step'],warnings,pinyin:'',original:''}}
 const original=phrases[step.step.phrase];
 if(step.step.type!=='order')errors.push('step is not a sentence-building step');
 checkTokens(entry.stepId,entry.text||'',entry.tokens,errors);
 const key=strip(entry.text||'');
 if(shownBefore(entry.stepId).has(key))errors.push('learner has already seen this exact sentence');
 else if(allPhraseTexts.has(key))warnings.push(`warn: same as course phrase ${allPhraseTexts.get(key)} from a later lesson`);
 if(key===strip(original?.text||''))errors.push('same as the sentence just practised');
 const tokens=entry.tokens||[];
 const lessonNew=tokens.filter(t=>tokenOrigin(t)?.lesson.id===step.lesson.id);
 const unitNew=tokens.filter(t=>tokenOrigin(t)?.lesson.unitId===step.lesson.unitId);
 const unitHasWords=orderedSteps.some(e=>e.lesson.unitId===step.lesson.unitId&&e.position<=step.position&&e.step.phrase&&phrases[e.step.phrase]?.tokens.some(t=>tokenOrigin(t)?.lesson.unitId===step.lesson.unitId));
 if(!unitNew.length&&unitHasWords)errors.push('use at least one word from this unit');
 else if(!lessonNew.length)warnings.push('warn: no word from this exact lesson (unit words only)');
 const older=tokens.filter(t=>fromEarlierUnit(entry.stepId,t)&&!MIN_GRAMMAR_ONLY.has(t));
 const firstUnit=step.lesson.unitId==='unit-1';
 if(!older.length&&!firstUnit)errors.push('use at least one content word from an earlier unit');
 if(tokens.length<3)errors.push('too short (3+ words)');
 if(original&&Math.abs(tokens.length-original.tokens.length)>4)warnings.push(`warn: length ${tokens.length} vs original ${original.tokens.length}`);
 if(!entry.meaning||!/^[A-Z“"]/.test(entry.meaning))errors.push('meaning must be an English sentence starting with a capital');
 for(const alt of entry.acceptedTokenOrders||[])if([...alt].sort().join('|')!==[...tokens].sort().join('|'))errors.push('acceptedTokenOrders must use the same tiles');
 const built=buildPinyin(entry.text||'',tokens,entry.pinyinChoices||{});
 for(const p of built.problems)(p.startsWith('warn')?warnings:errors).push(p);
 return {errors,warnings,pinyin:built.pinyin,original:original?`${original.text} “${original.meaning}”`:''};
}

export function checkLine(entry){
 const errors=[],warnings=[];const step=stepById.get(entry.stepId);
 if(!step)return {errors:['no such step'],warnings,pinyin:'',reply:''};
 const reply=phrases[step.step.phrase];
 if(step.step.type!=='order')errors.push('LINE replies must be sentence-building steps');
 if(!entry.incoming)errors.push('missing incoming message');
 else checkTokens(entry.stepId,entry.incoming.text||'',entry.incoming.tokens,errors);
 for(const field of ['sender','setup','task'])if(!entry[field]||typeof entry[field]!=='string')errors.push('missing '+field);
 if(entry.task&&reply&&entry.task.includes(reply.text))errors.push('task must not quote the Chinese answer');
 if(entry.incoming&&!/^[A-Z“"]/.test(entry.incoming.meaning||''))errors.push('incoming.meaning must be English');
 if(entry.incoming&&strip(entry.incoming.text||'')===strip(reply?.text||''))errors.push('incoming message is the same as the reply');
 const built=entry.incoming?buildPinyin(entry.incoming.text||'',entry.incoming.tokens||[],entry.incoming.pinyinChoices||{}):{pinyin:'',problems:[]};
 for(const p of built.problems)(p.startsWith('warn')?warnings:errors).push(p);
 return {errors,warnings,pinyin:built.pinyin,reply:reply?`${reply.text} “${reply.meaning}”`:''};
}
