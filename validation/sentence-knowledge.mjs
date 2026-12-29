// Shared knowledge model for authored follow-up sentences and LINE messages.
// Works out, for any lesson step, which words the learner has already met, and
// how the course itself spells each word in pinyin. Used by the checks in
// validation/practice-additions.test.mjs and by authoring tools.
import {lessons,phrases,vocabulary} from '../course/runtime.ts';

export const PUNCT=/[，。！？、：；「」『』（）…\s,.!?:;"'“”‘’—–\-]/g;
export const han=text=>Array.from(text).filter(ch=>/[\u3400-\u9fff\uf900-\ufaff]/.test(ch));
export const strip=text=>text.replace(PUNCT,'');

// ---- pinyin syllables ---------------------------------------------------
const TONED={ā:'a1',á:'a2',ǎ:'a3',à:'a4',ē:'e1',é:'e2',ě:'e3',è:'e4',ī:'i1',í:'i2',ǐ:'i3',ì:'i4',ō:'o1',ó:'o2',ǒ:'o3',ò:'o4',ū:'u1',ú:'u2',ǔ:'u3',ù:'u4',ǖ:'v1',ǘ:'v2',ǚ:'v3',ǜ:'v4',ü:'v0'};
const INITIALS=['zh','ch','sh','b','p','m','f','d','t','n','l','g','k','h','j','q','x','r','z','c','s','y','w',''];
const FINALS=['iang','iong','uang','ueng','ang','eng','ing','ong','ian','iao','uai','uan','van','ai','ei','ao','ou','an','en','er','in','un','vn','ia','ie','iu','ua','uo','ui','ve','ue','a','o','e','i','u','v','n','ng','m'];
const SYL=new Set();for(const i of INITIALS)for(const f of FINALS){
 // A syllable with no initial must start with a, o or e (i, u, ü are written y, w); er stands alone.
 if(!i&&!/^[aoe]/.test(f))continue;if(i&&f==='er')continue;if((i==='y'||i==='w')&&/^[iuv]/.test(f)&&!['i','in','ing','u','un','uan','ue','ve'].includes(f))continue;
 SYL.add(i+f)}
['ng','m','n','hm','hng','yo','lo'].forEach(x=>SYL.add(x));
export function baseOf(syl){let tone=0,out='';for(const ch of syl.toLowerCase()){const t=TONED[ch];if(t){out+=t[0];if(t[1]!=='0')tone=Number(t[1])}else out+=ch}return {base:out,tone}}
/** Splits one pinyin word (letters only) into syllables. Returns null if it cannot. */
export function splitWord(word){
 const orig=Array.from(word);const chars=orig.map(ch=>ch.toLowerCase());const plain=chars.map(ch=>TONED[ch]?TONED[ch][0]:ch).join('');
 const memo=new Map();
 function go(i){if(i===plain.length)return [];if(memo.has(i))return memo.get(i);let best=null;
  // Pinyin writes an apostrophe before a syllable that starts with a, e or o,
  // so without one the next syllable starts with a consonant (dàngāo, not dàng'āo).
  let fallback=null;
  for(let len=Math.min(6,plain.length-i);len>=1;len--){const piece=plain.slice(i,i+len);if(!SYL.has(piece))continue;
   const rest=go(i+len);if(!rest)continue;const cand=[orig.slice(i,i+len).join(''),...rest];
   if(!rest.length||!/^[aeoāáǎàēéěèōóǒò]/i.test(rest[0])){best=cand;break}if(!fallback)fallback=cand}
  if(!best)best=fallback;
  memo.set(i,best);return best}
 return go(0);
}
export function syllables(pinyin){const out=[];for(const word of pinyin.replace(/[^\p{L}\s'’-]/gu,' ').split(/[\s'’-]+/).filter(Boolean)){const s=splitWord(word);if(!s)return null;out.push(...s)}return out.map(s=>s.toLowerCase())}
/** Syllables with the index of the pinyin word each one came from. */
export function syllableWords(pinyin,keepCase=false){const out=[];let w=0;let sentenceStart=true;
 for(const m of pinyin.matchAll(/[\p{L}'’]+|[.?!。？！]/gu)){const word=m[0];if(/^[.?!。？！]$/.test(word)){sentenceStart=true;continue}
  let first=true;for(const part of word.split(/['’]/).filter(Boolean)){const s=splitWord(part);if(!s)return null;for(const x of s){const lower=!keepCase;out.push({syl:lower?x.toLowerCase():x,word:w});first=false}}
  sentenceStart=false;w++}
 return out}
const joinSyl=(a,b)=>a+(/^[aeoāáǎàēéěèōóǒò]/i.test(b)?"'":'')+b;
const formOf=list=>list.reduce((acc,x,i)=>i===0?x.syl:(x.word!==list[i-1].word?acc+' '+x.syl:joinSyl(acc,x.syl)),'');
/** A stored form ("kàn diànyǐng") as plain syllables. */
export const formSyllables=form=>syllables(form)||[];

// ---- step order and known words -----------------------------------------
export const orderedSteps=[];
for(const lesson of lessons)lesson.steps.forEach((step,index)=>orderedSteps.push({lesson,step,index,position:orderedSteps.length}));
export const stepById=new Map(orderedSteps.map(entry=>[entry.step.id,entry]));
const lessonIndex=new Map(lessons.map((lesson,index)=>[lesson.id,index]));
export const unitOfLesson=new Map(lessons.map(lesson=>[lesson.id,lesson.unitId]));

const firstSeen=new Map();// token -> position of first step that teaches/uses it
function note(token,position){if(token&&!(firstSeen.has(token)&&firstSeen.get(token)<=position))firstSeen.set(token,position)}
const lessonStart=new Map();for(const entry of orderedSteps)if(!lessonStart.has(entry.lesson.id))lessonStart.set(entry.lesson.id,entry.position);
for(const word of vocabulary)note(word.text,lessonStart.get(word.lessonId)??Infinity);
for(const entry of orderedSteps){const s=entry.step;
 if(s.phrase&&phrases[s.phrase])for(const t of phrases[s.phrase].tokens)note(strip(t),entry.position);
 if(s.tokens)for(const t of s.tokens)note(strip(t),entry.position);
 if(s.char)note(s.char,entry.position);
}
export function firstSeenPosition(token){return firstSeen.get(token)}
export function knownAt(stepId,token){const entry=stepById.get(stepId);const at=firstSeen.get(token);return !!entry&&at!==undefined&&at<=entry.position}
export function knownTokens(stepId){const entry=stepById.get(stepId);const out=[];for(const [token,at] of firstSeen)if(at<=entry.position)out.push(token);return out}
export function tokenOrigin(token){const at=firstSeen.get(token);return at===undefined?undefined:orderedSteps[at]}
export function newInLesson(stepId,token){const entry=stepById.get(stepId);const origin=tokenOrigin(token);return !!origin&&origin.lesson.id===entry.lesson.id}
export function fromEarlierUnit(stepId,token){const entry=stepById.get(stepId);const origin=tokenOrigin(token);return !!origin&&origin.lesson.unitId!==entry.lesson.unitId&&origin.position<entry.position}

// ---- how the course spells words ----------------------------------------
export const tokenForms=new Map();// token -> Map(form -> count), form = syllables joined by space
export const charForms=new Map();
function addForm(map,key,form){if(!map.has(key))map.set(key,new Map());const m=map.get(key);m.set(form,(m.get(form)||0)+1)}
// Words the course capitalises mid-sentence (Táiwān, Zhōngwén) stay capitalised.
const capSeen=new Set(),lowSeen=new Set();export const capitalTokens=new Set();
const CAP=/^[A-ZĀÁǍÀĒÉĚÈŌÓǑÒÜǕǗǙǛ]/;
function learn(text,pinyin,tokens,word=false){
 const raw=syllableWords(pinyin,true);if(!raw)return;
 const sentenceStarts=new Set();{let i=0,start=true;for(const m of pinyin.matchAll(/[\p{L}'’]+|[.?!。？！:：/／;“"]/gu)){if(/^[.?!。？！:：/／;“"]$/.test(m[0])){start=true;continue}const n=m[0].split(/['’]/).filter(Boolean).reduce((a,part)=>a+(splitWord(part)||[]).length,0);if(start)sentenceStarts.add(i);i+=n;start=false}}
 const sw=raw.map(x=>({...x,syl:x.syl.toLowerCase(),cap:CAP.test(x.syl)}));
 const chars=han(text);if(chars.length!==sw.length)return;
 chars.forEach((ch,i)=>addForm(charForms,ch,sw[i].syl.toLowerCase()));
 if(tokens){let i=0;for(const tok of tokens){const n=han(tok).length;if(!n)continue;addForm(tokenForms,strip(tok),formOf(sw.slice(i,i+n)));if(!sentenceStarts.has(i)||word)(sw[i].cap?capSeen:lowSeen).add(strip(tok));i+=n}}
}
for(const word of vocabulary)learn(word.text,word.pinyin,[word.text],true);
for(const phrase of Object.values(phrases))learn(phrase.text,phrase.pinyin,phrase.tokens);
for(const t of capSeen)if(!lowSeen.has(t))capitalTokens.add(t);

const PUNCT_PINYIN={'，':',','。':'.','？':'?','！':'!','、':',','：':':','；':';'};
function toneOfChar(ch){const forms=charForms.get(ch);if(!forms)return 0;let best=0,count=-1;for(const [form,n] of forms){const t=baseOf(form).tone;if(t&&n>count){best=t;count=n}}return best}
const NEUTRAL_UNDERLYING={'個':4};
function underlyingTone(ch,written){const t=baseOf(written).tone;if(t)return t;return NEUTRAL_UNDERLYING[ch]||toneOfChar(ch)}
function sandhi(ch,next,nextWritten){const tone=next?underlyingTone(next,nextWritten||''):0;if(ch==='不')return tone===4?'bú':'bù';if(ch==='一')return !tone?'yī':tone===4?'yí':'yì';return null}

/**
 * Builds pinyin in the course's own style (word-joined syllables, punctuation
 * kept, first letter capitalised). `choices` can pick between spellings the
 * course uses for the same token, e.g. {"還":"huán"}. Returns {pinyin, problems}.
 */
export function buildPinyin(text,tokensIn,choices={}){
 let tokens=[...tokensIn];const capitalNow=new Set();
 const problems=[];const picked=[];
 for(const tok of tokens){const key=strip(tok);if(!han(key).length){picked.push(null);continue}
  const chosen=choices[key];const forms=tokenForms.get(key);
  if(chosen){const sy=syllables(chosen);const norm=chosen.trim();if(CAP.test(norm))capitalNow.add(key);if(!sy||han(key).length!==sy.length)problems.push(`bad choice for ${key}: ${chosen}`);else if(!(forms&&[...forms.keys()].some(f=>formSyllables(f).join(' ')===sy.join(' ')))&&!han(key).every((ch,i)=>charForms.get(ch)?.has(sy[i])))problems.push(`warn: choice ${chosen} for ${key} is not a spelling the course uses (check it)`);picked.push(norm);continue}
  if(forms&&forms.size){const merged=new Map();for(const [f,n] of forms){const k=formSyllables(f).join(' ');const cur=merged.get(k);if(!cur)merged.set(k,{f,n,best:n});else{cur.n+=n;if(n>cur.best){cur.f=f;cur.best=n}}}
   const sorted=[...merged.values()].sort((a,b)=>b.n-a.n);picked.push(sorted[0].f);
   if(sorted.length>1&&!/[一不]/.test(key)){problems.push(`warn: ${key} also spelled ${sorted.slice(1).map(x=>x.f+'×'+x.n).join(', ')} (using ${sorted[0].f}×${sorted[0].n})`)}continue}
  // fall back to character readings
  const parts=[];const PARTICLE={'了':'le','著':'zhe','的':'de','嗎':'ma','呢':'ne','吧':'ba'};const chars0=han(key);for(const [ci,ch] of chars0.entries()){if(ci>0&&ci===chars0.length-1&&PARTICLE[ch]){parts.push(' '+PARTICLE[ch]);continue}const f=charForms.get(ch);if(!f){problems.push(`no reading known for ${ch}`);parts.push('?');continue}const s=[...f].sort((a,b)=>b[1]-a[1]);parts.push(s[0][0]);if(s.length>1&&ch!=='一'&&ch!=='不')problems.push(`warn: ${ch} in ${key} has several readings ${s.map(([x,n])=>x+'×'+n).join(', ')}`)}
  picked.push(parts.reduce((a,b,i)=>i?(b.startsWith(' ')?a+b:joinSyl(a,b)):b,''));
 }
 // tone sandhi for 一 / 不 when they stand alone as tokens or start a token
 const flat=[];tokens.forEach((tok,i)=>{const key=strip(tok);const p=picked[i];if(!p)return;const sw=syllableWords(p,true)||[];han(key).forEach((ch,j)=>flat.push({ch,syl:sw[j]?.syl||'?',word:sw[j]?.word??j,tok:i,j}))});
 flat.forEach((item,k)=>{if((item.ch==='不'||item.ch==='一')){const next=flat[k+1];const prev=flat[k-1];
   const key0=strip(tokens[item.tok]);if(choices[key0])return;
   // A-not-A questions (好不好, 要不要, 可不可以): neutral bu, but not 現在不在 or 得不得了
   if(item.ch==='不'&&prev&&next&&prev.ch===next.ch){const sameToken=prev.tok===item.tok&&next.tok===item.tok;const alone=key0==='不'&&strip(tokens[prev.tok])===prev.ch&&strip(tokens[next.tok]).startsWith(next.ch)&&next.j===0;if(sameToken||alone){item.syl='bu';return}}
   if(item.ch==='一'&&prev&&next&&prev.ch===next.ch&&!/[〇零一二三四五六七八九十百千萬兩]/.test(prev.ch)){item.syl='yi';return}
   if(item.ch==='一'&&prev&&(prev.ch==='第'||/[十百千萬零]/.test(prev.ch))){item.syl='yī';return}
   if(item.ch==='一'&&next&&/[樓]/.test(next.ch)){item.syl='yī';return}
   const fixed=sandhi(item.ch,next?.ch,next?.syl);
   // keep the course's own spelling for fixed words like 第一, 一月, 星期一, 不錯 when it exists
   const key=strip(tokens[item.tok]);if(key.length>1&&!choices[key]&&tokenForms.get(key)?.size===1&&!(item.j===0&&(item.ch==='一'||item.ch==='不')))return;
   if(item.ch==='一'&&(/^第/.test(key)||/[月號日]$/.test(key)||key==='一'&&next&&/[〇零一二三四五六七八九十百千萬]/.test(next.ch)))return;
   if(fixed&&!(choices[key]))item.syl=fixed}});
 // rebuild words
 const words=[];let cursor=0;const chars=Array.from(text);let out='';let tokenIndex=0;
 const tokenSyl=tokens.map((tok,i)=>{const parts=flat.filter(f=>f.tok===i);const w=parts.reduce((acc,f,j)=>j===0?f.syl:(f.word!==parts[j-1].word?acc+' '+f.syl:joinSyl(acc,f.syl)),'');const key=strip(tok);return capitalTokens.has(key)||capitalNow.has(key)?w.charAt(0).toUpperCase()+w.slice(1):w});
 // numbers split over several tiles (十 / 二) are still one pinyin word (shí'èr)
 const numeric=t=>/^[〇零一二三四五六七八九十百千萬兩]+$/.test(strip(t));
 for(let i=tokens.length-1;i>0;i--)if(((numeric(tokens[i])&&numeric(tokens[i-1]))||(strip(tokens[i]).length===1&&strip(tokens[i])===strip(tokens[i-1]))||strip(tokens[i])==='們'||(strip(tokens[i])==='部'&&/^[東南西北中]$/.test(strip(tokens[i-1]))))&&text.includes(strip(tokens[i-1])+strip(tokens[i]))){tokenSyl[i-1]=joinSyl(tokenSyl[i-1],tokenSyl[i]);tokenSyl[i]='';tokens=[...tokens.slice(0,i-1),strip(tokens[i-1])+strip(tokens[i]),...tokens.slice(i+1)];tokenSyl.splice(i,1)}
 // walk text, emitting token pinyin and punctuation in order
 let rest=text;for(let i=0;i<tokens.length;i++){const key=strip(tokens[i]);
  // emit punctuation before this token
  while(rest.length&&!rest.startsWith(key)){const ch=rest[0];rest=rest.slice(1);if(PUNCT_PINYIN[ch])out=out.trimEnd()+PUNCT_PINYIN[ch]+' ';else if(/\s/.test(ch))continue;else{problems.push(`token ${key} not found in order in text`);break}}
  rest=rest.slice(key.length);
  if(tokenSyl[i])out+=tokenSyl[i]+' ';else out+=key+' ';
 }
 for(const ch of rest)if(PUNCT_PINYIN[ch])out=out.trimEnd()+PUNCT_PINYIN[ch]+' ';
 out=out.replace(/\s+([,.?!:;])/g,'$1').trim();out=out.charAt(0).toUpperCase()+out.slice(1);out=out.replace(/([.?!] )(\p{L})/gu,(m,a,b)=>a+b.toUpperCase());
 return {pinyin:out,problems};
}
