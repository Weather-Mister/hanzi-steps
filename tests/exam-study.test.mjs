import assert from 'node:assert/strict';
import test from 'node:test';
import {advanceMegaQueue,makeMegaQueue,restoreMegaWord} from '../lib/mega-challenge.ts';
import {examStudyItems,examStudySets} from '../lib/exam-study.ts';

test('Week 1 exam list is complete and isolated',()=>{
 const set=examStudySets.find(candidate=>candidate.id===1);
 assert.ok(set);
 assert.equal(set.title,'Week 1');
 assert.equal(set.words.length,19);

 const items=examStudyItems(set);
 assert.equal(items.length,19);
 assert.equal(new Set(items.map(item=>item.id)).size,19);
 assert.ok(items.every(item=>item.lessonId==='exam-study-1'));
 assert.ok(items.every(item=>item.characters.length>0));
});

test('Week 2 exam list exactly matches supplied textbook vocabulary and is isolated',()=>{
 const set=examStudySets.find(candidate=>candidate.id===2);
 assert.ok(set);
 assert.equal(set.title,'Week 2');
 assert.deepEqual(set.words,[
  {traditional:'名字',pinyin:'míngzi',meaning:'full name; first name; given name'},
  {traditional:'哪',pinyin:'nǎ / něi',meaning:'which'},
  {traditional:'呢',pinyin:'ne',meaning:'question particle'},
  {traditional:'臺灣',pinyin:'Táiwān',meaning:'Taiwan'},
  {traditional:'他',pinyin:'tā',meaning:'he; him; she; her'},
  {traditional:'中國',pinyin:'Zhōngguó',meaning:'China; Chinese'},
  {traditional:'她',pinyin:'tā',meaning:'she; her'},
  {traditional:'誰',pinyin:'shéi',meaning:'who; whom'},
  {traditional:'華人',pinyin:'Huárén',meaning:'Ethnic Chinese; overseas Chinese; citizen of Chinese origin'},
 ]);

 const items=examStudyItems(set);
 assert.equal(items.length,9);
 assert.equal(new Set(items.map(item=>item.id)).size,9);
 assert.ok(items.every(item=>item.lessonId==='exam-study-2'));
 assert.ok(items.every(item=>item.characters.length>0));
});

test('Week 3 exam list exactly matches supplied textbook vocabulary and is isolated',()=>{
 const set=examStudySets.find(candidate=>candidate.id===3);
 assert.ok(set);
 assert.equal(set.title,'Week 3');
 assert.deepEqual(set.words,[
  {traditional:'早',pinyin:'zǎo',meaning:'Good morning / to be early'},
  {traditional:'趙',pinyin:'Zhào',meaning:'a common Chinese surname'},
  {traditional:'小姐',pinyin:'xiǎojiě',meaning:'Miss'},
  {traditional:'張',pinyin:'Zhāng',meaning:'a common Chinese surname'},
  {traditional:'好久不見',pinyin:'hǎojiǔbújiàn',meaning:'Long time no see.'},
  {traditional:'好',pinyin:'hǎo',meaning:'very, quite, so'},
  {traditional:'久',pinyin:'jiǔ',meaning:'to be a long time'},
  {traditional:'見',pinyin:'jiàn',meaning:'to see, to meet'},
  {traditional:'啊',pinyin:'a',meaning:'a phrase final particle, indicating affirmation, exclamation, etc; an interrogative final particle, used when the answer is assumed.'},
  {traditional:'很',pinyin:'hěn',meaning:'very'},
  {traditional:'謝謝',pinyin:'xièxie',meaning:'to thank, to thank you'},
  {traditional:'也',pinyin:'yě',meaning:'also'},
  {traditional:'這',pinyin:'zhè / zhèi',meaning:'this'},
  {traditional:'太太',pinyin:'tàitai',meaning:'Mrs., wife'},
  {traditional:'你們',pinyin:'nǐmen',meaning:'you (plural)'},
  {traditional:'們',pinyin:'men',meaning:'used after pronouns 我, 你, 他 or certain nouns denoting a group of persons'},
  {traditional:'我們',pinyin:'wǒmen',meaning:'we, us'},
  {traditional:'他們',pinyin:'tāmen',meaning:'they, them'},
 ]);

 const items=examStudyItems(set);
 assert.equal(items.length,18);
 assert.equal(new Set(items.map(item=>item.id)).size,18);
 assert.ok(items.every(item=>item.lessonId==='exam-study-3'));
 assert.ok(items.every(item=>item.characters.length>0));
});


test('Week 4 exam list exactly matches supplied textbook vocabulary and is isolated',()=>{
 const set=examStudySets.find(candidate=>candidate.id===4);
 assert.ok(set);
 assert.equal(set.title,'Week 4');
 assert.deepEqual(set.words,[
  {traditional:'天氣',pinyin:'tiānqì / tiānci',meaning:'weather'},
  {traditional:'熱',pinyin:'rè',meaning:'to be hot'},
  {traditional:'忙',pinyin:'máng',meaning:'to be busy'},
  {traditional:'太',pinyin:'tài',meaning:'too'},
  {traditional:'去',pinyin:'qù / cyù',meaning:'to go'},
  {traditional:'上課',pinyin:'shàngkè',meaning:'to go to class; to attend class'},
  {traditional:'再見',pinyin:'zàijiàn',meaning:'Good-bye. (lit. See you again.)'},
  {traditional:'冷',pinyin:'lěng',meaning:'to be cold'},
 ]);

 const items=examStudyItems(set);
 assert.equal(items.length,8);
 assert.equal(new Set(items.map(item=>item.id)).size,8);
 assert.ok(items.every(item=>item.lessonId==='exam-study-4'));
 assert.ok(items.every(item=>item.characters.length>0));
});

test('Week 5 exam list exactly matches photographed Practical Audio-Visual Chinese vocabulary and is isolated',()=>{
 const set=examStudySets.find(candidate=>candidate.id===5);
 assert.ok(set);
 assert.equal(set.title,'Week 5');
 assert.deepEqual(set.words,[
  {traditional:'喜歡',pinyin:'xǐhuān / sǐhuān',meaning:'to like'},
  {traditional:'看',pinyin:'kàn',meaning:'to watch, to read, to look at'},
  {traditional:'電影',pinyin:'diànyǐng',meaning:'movie'},
  {traditional:'電視',pinyin:'diànshì / diànshih',meaning:'television, TV, TV set'},
  {traditional:'都',pinyin:'dōu',meaning:'all, both'},
  {traditional:'有',pinyin:'yǒu',meaning:'to have; there is, there are'},
  {traditional:'沒',pinyin:'méi',meaning:'not (have)'},
  {traditional:'要',pinyin:'yào',meaning:'to want'},
  {traditional:'汽車',pinyin:'qìchē / cìchē',meaning:'automobile, car'},
  {traditional:'車',pinyin:'chē',meaning:'vehicle, car'},
  {traditional:'買',pinyin:'mǎi',meaning:'to buy'},
  {traditional:'好看',pinyin:'hǎokàn',meaning:'to be good-looking'},
  {traditional:'可是',pinyin:'kěshì / kěshih',meaning:'but'},
 ]);

 const items=examStudyItems(set);
 assert.equal(items.length,13); // 12 numbered entries and supplementary 車.
 assert.equal(new Set(items.map(item=>item.id)).size,13);
 assert.ok(items.every(item=>item.lessonId==='exam-study-5'));
 assert.ok(items.every(item=>item.characters.length>0));
 assert.ok(items.every(item=>item.unitId===undefined&&item.bookId===undefined));
});

test('Week 6 exam list faithfully includes numbered and supplementary vocabulary from pages 87–88',()=>{
 const set=examStudySets.find(candidate=>candidate.id===6);
 assert.ok(set);
 assert.equal(set.title,'Week 6');
 assert.deepEqual(set.words,[
  {traditional:'貴',pinyin:'guì / guèi',meaning:'to be expensive'},
  {traditional:'書',pinyin:'shū',meaning:'book'},
  {traditional:'日本',pinyin:'Rìběn / Rìhben',meaning:'Japan; Japanese'},
  {traditional:'筆',pinyin:'bǐ',meaning:'pen'},
  {traditional:'德國',pinyin:'Déguó',meaning:'Germany; German'},
  {traditional:'報',pinyin:'bào',meaning:'newspaper(s)'},
  {traditional:'法文',pinyin:'Fǎwén / Fǎwún',meaning:'the French language'},
  {traditional:'法',pinyin:'Fǎ',meaning:'transliteration of the F in France'},
  {traditional:'法國',pinyin:'Fǎguó',meaning:'France; French'},
  {traditional:'文',pinyin:'wén / wún',meaning:'written language'},
  {traditional:'英文',pinyin:'Yīngwén / Yīngwún',meaning:'the English language'},
  {traditional:'中文',pinyin:'Zhōngwén / Jhōngwún',meaning:'the Chinese language'},
  {traditional:'華文',pinyin:'Huáwén / Huáwún',meaning:'the Chinese language'},
  {traditional:'德文',pinyin:'Déwén / Déwún',meaning:'the German language'},
  {traditional:'日文',pinyin:'Rìwén / Rìhwún',meaning:'the Japanese language'},
  {traditional:'東西',pinyin:'dōngxī, dōngxi / dōngsī, dōngsi',meaning:'thing'},
  {traditional:'懂',pinyin:'dǒng',meaning:'to know; to understand'},
 ]);
 const items=examStudyItems(set);
 assert.equal(items.length,17); // 9 numbered entries plus 8 supplementary language entries.
 assert.equal(new Set(items.map(item=>item.id)).size,17);
 assert.ok(items.every(item=>item.lessonId==='exam-study-6'));
 assert.ok(items.every(item=>item.characters.length>0));
 assert.ok(items.every(item=>item.unitId===undefined&&item.bookId===undefined));
});

test('Week 9 covers all numbered and supplementary entries on pages 129–131',()=>{
 const set=examStudySets.find(candidate=>candidate.id===9);
 assert.ok(set);
 assert.equal(set.title,'Week 9');
 const items=examStudyItems(set);
 assert.deepEqual(items.map(({traditional,pinyin})=>[traditional,pinyin.split(' / ')[0]]),[
  ['家','jiā'],['爸爸','bàba'],['媽媽','māma'],['的','de'],['相片','xiàngpiàn'],
  ['像片','xiàngpiàn'],['兒','-r'],['老師','lǎoshī'],['對','duì'],['張','zhāng'],
  ['哥哥','gēge'],['還是','háishì'],['弟弟','dìdi'],['女孩子','nǚháizi'],['女','nǚ'],
  ['女人','nǚrén'],['女朋友','nǚpéngyǒu'],['孩子','háizi'],['子','zi'],['姐姐','jiějie'],
  ['姊姊','jiějie'],['朋友','péngyǒu'],['這些','zhèixiē'],
 ]);
 assert.equal(new Set(items.map(item=>item.id)).size,items.length);
 for(const item of items){
  assert.deepEqual(item.characters,[...item.traditional]);
  assert.equal(item.lessonId,'exam-study-9');
  assert.equal(item.unitId,undefined);
  assert.equal(item.bookId,undefined);
 }
});

test('Week 10 covers all numbered and supplementary entries on pages 132–134',()=>{
 const set=examStudySets.find(candidate=>candidate.id===10);
 assert.ok(set);
 assert.equal(set.title,'Week 10');
 const items=examStudyItems(set);
 assert.deepEqual(items.map(({traditional,pinyin})=>[traditional,pinyin.split(' / ')[0]]),[
  ['一些','yìxiē'],['那些','nèixiē'],['有的','yǒude'],['伯伯','bóbo'],['輛','liàng'],
  ['隻','zhī'],['貓','māo'],['女兒',"nǚ'ér"],['兒','ér'],['兒子','érzi'],
  ['男朋友','nánpéngyǒu'],['男','nán'],['男人','nánrén'],['男孩子','nánháizi'],
  ['狗','gǒu'],['學生','xuéshēng'],['學','xué'],['妹妹','mèimei'],['杯子','bēizi'],
 ]);
 assert.equal(new Set(items.map(item=>item.id)).size,items.length);
 for(const item of items){
  assert.deepEqual(item.characters,[...item.traditional]);
  assert.equal(item.lessonId,'exam-study-10');
  assert.equal(item.unitId,undefined);
  assert.equal(item.bookId,undefined);
 }
});

test('Exam Study sets use Mega Challenge queue semantics without progress state',()=>{
 for(const set of examStudySets){
  const items=examStudyItems(set);
  const queue=makeMegaQueue(items,`week-${set.id}-test`);
  assert.equal(queue.length,items.length);

  const failed=advanceMegaQueue(queue,false);
  assert.equal(failed.length,queue.length);
  assert.equal(failed.at(-1),queue[0]);

  const passed=advanceMegaQueue(queue,true);
  assert.equal(passed.length,queue.length-1);
  assert.ok(!passed.includes(queue[0]));
 }
});

test('restoring an Exam Study mastered word cannot duplicate queue entries',()=>{
 for(const set of examStudySets){
  const items=examStudyItems(set);
  const ids=new Set(items.map(item=>item.id));
  const first=items[0].id;
  const second=items[1].id;

  assert.deepEqual(restoreMegaWord([first],second,ids),[first,second]);
  assert.deepEqual(restoreMegaWord([first],first,ids),[first]);
 }
});
