import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {loadCourse} from './course-io.mjs';
import {historicalLessonLengthsFor} from '../lib/lesson-revisions.ts';
const course=await loadCourse();
const book1=course.modules.filter(u=>u.bookId==='book-1');
const book2=course.modules.filter(u=>u.bookId==='book-2');
const baseline=JSON.parse(fs.readFileSync(new URL('./fixtures/book2-published-checkpoints.json',import.meta.url),'utf8'));
const ignored=new Set(['id','bookId','unitId','lessonId','reviewLessonId','bookReference','grammarIds','revisionStepIds','reviewGrammar','lessonIds','ref','kind','phrase','grammar']);
function strings(v){if(typeof v==='string')return [v];if(Array.isArray(v))return v.flatMap(strings);if(v&&typeof v==='object')return Object.entries(v).filter(([k])=>!ignored.has(k)).flatMap(([,x])=>strings(x));return [];}
const allSteps=book2.flatMap(u=>u.lessons.flatMap(l=>l.steps));
const find=id=>allSteps.find(s=>s.id===id);

test('Book 2 never asks a learner to retrieve an absent source, picture or story',()=>{
 const forbidden=/\b(?:in|from|according to|shown in|refer to|look at|see) (?:the|this|that) (?:dialogue|reading|story|picture|image|illustration|chart|textbook)\b|source[- ](?:aligned|situation|text)|Rebuild this complete/i;
 for(const u of book2)for(const text of strings(u))assert.ok(!forbidden.test(text),text);
 const s=find('b2u4-l7-book2-cumulative-3');
 assert.match(s.prompt,/郵局也可以提錢/);
 assert.equal(s.answer,'郵局');
 for(const [unit,lesson,id] of [[1,6,'b2u1-help-exchange'],[2,6,'b2u2-cash-context'],[3,6,'b2u3-walk-context'],[4,6,'b2u4-shopping-context']]){
  const u=book2[unit-1],steps=u.lessons[lesson-1].steps;
  const teaching=steps.findIndex(s=>s.phrase===id),check=steps.findIndex(s=>s.id===id+'-check');
  assert.ok(teaching>=0&&check>teaching,id);
  assert.ok(u.phrases[id].pinyin&&u.phrases[id].meaning&&u.phrases[id].note);
  assert.equal(u.phrases[id].practice,false,'multi-speaker/paragraph input must stay out of standalone sentence practice');
  assert.match(steps[check].prompt,/\p{Script=Han}/u,'question repeats its own evidence');
 }
});

test('All Book 2 Lesson 1 first-owned forms are grounded in the supplied Lesson 1 vocabulary lists',()=>{
 // Units 1-4 are Book 2 Lesson 1; later lessons are checked against their own vocabulary lists.
 const lesson1=book2.slice(0,4);
 // Printed pp. 4-5 (Vocabulary I / names / phrases), 7-8 (Vocabulary II / phrases).
 const source='走 路人 幫忙 迷路 下 路口 段 過 第 紅綠燈 告訴 提款機 超商 應該 郵局 提 那邊 師大 和平東路 往前 右轉 聽起來 看見 下載 地圖 好用 著 日用品 經過 巷子 餓 一邊 發現 離 背包 正好 最後 枝 筆 本 本子 左轉 師大路上 麵店'.split(' ');
 const canonical=new Map(course.modules.flatMap(u=>u.newVocabulary.map(w=>[w.text,u.bookId])));
 for(const w of source)assert.ok(canonical.has(w),`missing source form ${w}`);
 for(const u of lesson1)for(const w of u.newVocabulary)assert.ok(source.includes(w.text),`unsupported new target ${w.text}`);
 assert.equal(lesson1.flatMap(u=>u.newVocabulary).length,41);
 assert.equal(lesson1[3].newVocabulary.find(w=>w.text==='背包').pinyin,'bēibāo');
 assert.equal(lesson1[1].characters['段'].example.pinyin,'yī duàn');
 assert.equal(lesson1[3].newVocabulary.find(w=>w.text==='一邊').meaning,'while; marks simultaneous actions');
});

test('Words are introduced before assessment across unit boundaries, including distractors and order banks',()=>{
 const vocab=course.modules.flatMap(u=>u.newVocabulary.map(w=>w.text)).sort((a,b)=>b.length-a.length);
 const known=new Set(book1.flatMap(u=>u.newVocabulary.map(w=>w.text)));
 // AABB reduplication (輕輕鬆鬆, 乾乾淨淨) reads as its known AB base word, not as a new word A.
 const vocabSet=new Set(vocab);
 const unreduplicate=text=>text.replace(/(\p{Script=Han})\1(\p{Script=Han})\2/gu,(m,a,b)=>vocabSet.has(a+b)?a+b:m);
 // Read as the generator reads them: 說 + 法文, 有 + 機會, 吃 + 素食, 就 + 要檢查, 一 + 起床, not the later words 說法, 有機, 吃素 and 就要 'about to', or 一起 (together).
 // 好了 'OK, all right' (unit 58) opens a clause; inside a run it is verb + 好 (done) + 了 (搬好了, 準備好了, 太好了).
 // 起 after 得 or 不 (買得起, 買不起) is the afford complement from unit 36, not the unit 47 word 起 (bring up).
 const splits=[['說法文','說'],['有機會','有'],['吃素食','吃'],['就要檢查','就'],['一起床','一']];
 function missing(text){const result=new Set();for(const run of unreduplicate(text).match(/[\p{Script=Han}]+/gu)||[]){let i=0;while(i<run.length){const split=splits.find(([k])=>run.startsWith(k,i));const word=i>0&&run.startsWith('好了',i)?'好':split?split[1]:vocab.find(w=>run.startsWith(w,i));if(word==='起'&&i>0&&'得不'.includes(run[i-1])){i++;continue;}if(word){if(!known.has(word))result.add(word);i+=word.length;}else i++;}}return [...result];}
 for(const u of book2)for(const l of u.lessons)for(const s of l.steps){
  if(s.type==='phrase'){
   const p=u.phrases[s.phrase];if(u.newVocabulary.some(w=>w.text===p.text))known.add(p.text);
   const missingTeaching=missing(p.text+' '+p.note);
   // 提款 is explicitly glossed as the internal compound of ATM, not tested as a new standalone verb.
   if(p.text==='提款機'){
    assert.match(p.note,/提款 \(tíkuǎn\) means withdraw money/);
    assert.deepEqual(missingTeaching,['提']);
   }else if(p.text==='師大路上'){
    // The note glosses 上 as locating something along the road; 上 (on) gets its own card in unit 43.
    assert.match(p.note,/上 locates something along it/);
    assert.deepEqual(missingTeaching,['上']);
   }else if(p.text==='日用品'){
    // 日用 is glossed inside the note as everyday use; the standalone verb 用 (use) is a Book 2 Lesson 6 word (unit 24).
    assert.match(p.note,/日用 describes everyday use/);
    assert.deepEqual(missingTeaching,['用']);
   }else if(p.text==='聽起來'){
    // The note names the 起來 half of 聽起來 as part of the frozen unit 2 wording; the standalone verb 起來 (get up) is a Book 2 Lesson 8 word (unit 30).
    assert.match(p.note,/Put the judgment after 起來; this is not a movement upward/);
    assert.deepEqual(missingTeaching,['起來']);
   }else assert.deepEqual(missingTeaching,[],`${s.id}: unglossed future vocabulary in teaching`);
  }
  // Unit 2's V起來 rule glosses 看起來 (kàn qǐlái) as one of its own examples; the book lists 看起來 as a word in Lesson 5 (unit 18).
  // The same frozen rule names the 起來 ending on its own; 起來 (get up) is a Lesson 8 word (unit 30).
  if(s.type==='grammar')assert.deepEqual(missing(strings(u.grammarRules[s.grammar]).join(' ')),s.id==='b2u2-l4-g-evaluative-explain'?['起來','看起來']:[],`${s.id}: future vocabulary in grammar examples`);
  if(['select','listen','order'].includes(s.type)){
   // An order tile 好了 cut from inside a run (搬好了 → 搬 / 好了) is the complement 好 + 了, not the clause-opening word 好了 (OK).
   const orderText=s.type==='order'?u.phrases[s.phrase].text:'';
   const complementHaole=/\p{Script=Han}好了/u.test(orderText)&&!/(^|[^\p{Script=Han}])好了/u.test(orderText);
   const tiles=(s.tokens||[]).map(t=>t==='好了'&&complementHaole?'好':t);
   const payload=[s.prompt,...(s.options||[]),s.audioText,...tiles,orderText].filter(Boolean).join(' ');
   // Verb + 起來 (吃起來 tastes) is unit 2's taught evaluative pattern, not the Lesson 8 verb 起來 (get up, unit 30).
   const evaluative=/[吃聽看]起來/u.test(payload)&&!/(?<![吃聽看])起來/u.test(payload);
   assert.deepEqual(missing(payload),evaluative&&missing(payload).includes('起來')?['起來']:[],`${s.id}: word assessed before introduction`);
  }
 }
});

test('Real grammar use has an earlier introduction and meaningful negative/question practice',()=>{
 const taught=new Set(book1.flatMap(u=>Object.keys(u.grammarRules)));
 const patterns=[[/從.*往/s,'b2u1-l4-from-toward'],[/(?:聽|看|吃)起來.+(?:遠|辣|怎麼樣)/s,'b2u2-l4-evaluative'],[/[看拿]著/s,'b2u3-l3-ongoing'],[/一邊.+一邊/s,'b2u4-l2-simultaneous'],[/離.+(?:遠|近)/s,'b2u4-l3-distance']];
 for(const u of book2)for(const l of u.lessons)for(const s of l.steps){
  if(s.type==='grammar')taught.add(s.grammar);
  if(!['select','listen','order'].includes(s.type))continue;
  const text=[s.prompt,s.audioText,...(s.options||[]),s.type==='order'?u.phrases[s.phrase].text:''].filter(Boolean).join(' ');
  for(const [pattern,id] of patterns)if(pattern.test(text))assert.ok(taught.has(id),`${s.id} uses ${id} before explanation`);
  for(const id of s.grammarIds||[])assert.ok(taught.has(id));
 }
 for(const prefix of ['b2u1-route','b2u2-evaluation','b2u3-ongoing','b2u4-simultaneous','b2u4-distance'])for(const suffix of ['negative','question'])assert.ok(find(`${prefix}-${suffix}`));
 for(const u of book2)for(const g of Object.values(u.grammarRules)){
  // The book gives V著V著，就…了 (Lesson 5, Grammar V) no negative or question form.
  if(g.id==='b2u20-l3-zhezhe-jiu'){assert.ok(!g.examples.some(e=>/[不沒]/u.test(e.text)||e.text.endsWith('？')));assert.match(g.explanation,/no negative or question form/);continue;}
  // The book gives the place + 站/坐 + 了/著 + people pattern (Lesson 7, Grammar) no negative form; its question uses 是不是.
  if(g.id==='b2u27-l4-posture-exist'){assert.ok(!g.examples.some(e=>/[不沒]/u.test(e.text.replace('是不是',''))));assert.match(g.explanation,/no negative form/);assert.ok(g.examples.some(e=>e.text.endsWith('？')));continue;}
  // The book gives the degree forms 極了 / 得不得了 / 得很 (Lesson 9, Grammar V) questions but no negative form; 不得了 is part of the form.
  if(['b2u35-l1-jile','b2u35-l2-debuliao-dehen'].includes(g.id)){assert.ok(!g.examples.some(e=>/[不沒]/u.test(e.text.replaceAll('得不得了',''))));assert.match(g.explanation,/no negative form/);assert.ok(g.examples.some(e=>e.text.endsWith('？')));continue;}
  // The book gives V了V (Lesson 11, Grammar VI) no negative form, and only a 是不是 question, which the plan leaves out.
  if(g.id==='b2u44-l2-v-le-v'){assert.ok(!g.examples.some(e=>/[不沒]/u.test(e.text)||e.text.endsWith('？')));assert.match(g.explanation,/no negative form/);continue;}
  // The book gives 別再…了 (Lesson 13, Grammar IV) no negative or question form; 不小心 (careless) is part of an example.
  if(g.id==='b2u50-l3-bie-zai'){assert.ok(!g.examples.some(e=>/[不沒]/u.test(e.text.replaceAll('不小心',''))||e.text.endsWith('？')));assert.match(g.explanation,/no separate negative or question form/);continue;}
  // The book gives 才…就… (Lesson 13, Grammar VII) and 只有…才… (Grammar IX) questions with 是不是 but no negative form.
  if(['b2u51-l6-cai-jiu','b2u52-l4-zhiyou-cai'].includes(g.id)){assert.ok(!g.examples.some(e=>/[不沒]/u.test(e.text.replace('是不是',''))));assert.ok(g.examples.some(e=>e.text.endsWith('？')));continue;}
  // The book gives 會…的 (Lesson 13, Grammar V) only the negative 不會…的 and no question form.
  if(g.id==='b2u52-l6-hui-de'){assert.ok(g.examples.some(e=>e.text.includes('不會')));assert.ok(!g.examples.some(e=>e.text.endsWith('？')));assert.match(g.explanation,/negative uses only 不會…的/);continue;}
  // The book gives 就要…了 (Lesson 14, Grammar I) questions with 是不是 but no negative form.
  if(g.id==='b2u53-l1-jiuyao-le'){assert.ok(!g.examples.some(e=>/[不沒]/u.test(e.text.replace('是不是',''))));assert.match(g.explanation,/no negative form/);assert.ok(g.examples.some(e=>e.text.endsWith('？')));continue;}
  assert.ok(g.examples.some(e=>/[不沒]/u.test(e.text)),`${g.id}: no negative model`);
  assert.ok(g.examples.some(e=>e.text.endsWith('？')),`${g.id}: no question model`);
 }
});

test('Published checkpoints keep their original positions and completion bounds',()=>{
 for(const u of book2)for(const l of u.lessons){
  const old=baseline.lessons[l.id];assert.ok(old,`unexpected renamed lesson ${l.id}`);
  const digest=createHash('sha256').update(JSON.stringify(l.steps.slice(0,old.length).map(s=>s.id))).digest('hex');
  assert.equal(digest,old.stepIdsSha256,`${l.id}: a saved position changed`);
  if(l.steps.length>old.length)assert.ok(historicalLessonLengthsFor(l.id).includes(old.length),`${l.id}: old completion lost`);
 }
});
