import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';
import {strokeGeometryLooksAligned} from '../lib/stroke-data-validation.ts';
import {examStudyItems,examStudySets} from '../lib/exam-study.ts';

const strokeData=JSON.parse(fs.readFileSync(new URL('../lib/stroke-data.json',import.meta.url),'utf8'));
const examStrokeData=JSON.parse(fs.readFileSync(new URL('../lib/exam-stroke-data.json',import.meta.url),'utf8'));

test('every Exam Study set has valid handwriting coverage or safe fallback',()=>{
 for(const set of examStudySets){
  const chars=[...new Set(examStudyItems(set).flatMap(item=>item.characters))];
  assert.ok(chars.length>0,`Exam Study ${set.id} must contain handwriting characters`);
  for(const char of chars){
   const local=strokeData[char]??examStrokeData[char];
   if(!local)continue; // Hanzi Writer fallback is intentional for exam-only chars without bundled guides.
   assert.equal(strokeGeometryLooksAligned(local),true,`${char} must have aligned local guides`);
  }
 }
});

test('Week 2 handwriting targets include the supplied Traditional forms',()=>{
 const set=examStudySets.find(candidate=>candidate.id===2);
 assert.ok(set);
 const chars=new Set(examStudyItems(set).flatMap(item=>item.characters));
 for(const char of ['名','字','哪','呢','臺','灣','他','中','國','她','誰','華','人']){
  assert.ok(chars.has(char),`Week 2 must include ${char}`);
 }
});

test('Week 3 handwriting targets include every supplied Traditional form',()=>{
 const set=examStudySets.find(candidate=>candidate.id===3);
 assert.ok(set);
 const chars=new Set(examStudyItems(set).flatMap(item=>item.characters));
 for(const char of ['早','趙','小','姐','張','好','久','不','見','啊','很','謝','也','這','太','你','們','我','他']){
  assert.ok(chars.has(char),`Week 3 must include ${char}`);
 }
});


test('Week 4 handwriting targets include every supplied Traditional form',()=>{
 const set=examStudySets.find(candidate=>candidate.id===4);
 assert.ok(set);
 const chars=new Set(examStudyItems(set).flatMap(item=>item.characters));
 for(const char of ['天','氣','熱','忙','太','去','上','課','再','見','冷']){
  assert.ok(chars.has(char),`Week 4 must include ${char}`);
 }
});

test('Week 5 handwriting targets contain all the photographed Traditional characters, including supplementary 車',()=>{
 const set=examStudySets.find(candidate=>candidate.id===5);
 assert.ok(set);
 const chars=new Set(examStudyItems(set).flatMap(item=>item.characters));
 for(const char of ['喜','歡','看','電','影','視','都','有','沒','要','汽','車','買','好','可','是']){
  assert.ok(chars.has(char),`Week 5 must include ${char}`);
 }
});

test('Week 6 handwriting practice includes every Traditional character from both photographed pages',()=>{
 const set=examStudySets.find(candidate=>candidate.id===6);
 assert.ok(set);
 const chars=new Set(examStudyItems(set).flatMap(item=>item.characters));
 for(const char of ['貴','書','日','本','筆','德','國','報','法','文','英','中','華','東','西','懂']){
  assert.ok(chars.has(char),`Week 6 must include ${char}`);
 }
 assert.equal(chars.size,16);
});

test('Weeks 9 and 10 have local stroke guides for every handwriting target',()=>{
 for(const week of [9,10]){
  const set=examStudySets.find(candidate=>candidate.id===week);
  assert.ok(set);
  const chars=new Set(examStudyItems(set).flatMap(item=>item.characters));
  for(const char of chars){
   assert.ok(strokeData[char]??examStrokeData[char],`Week ${week} is missing local guides for ${char}`);
  }
 }
 for(const [char,count] of [['兒',8],['孩',9],['姊',8],['伯',7],['輛',15],['隻',10],['狗',8]]){
  assert.equal(examStrokeData[char].strokes.length,count);
 }
});

test('stroke geometry validator accepts repaired data and rejects inverted 國 guides',()=>{
 assert.equal(strokeGeometryLooksAligned(strokeData['人']),true);
 const guo=strokeData['國'];
 assert.equal(strokeGeometryLooksAligned(guo),true);
 const inverted={...guo,medians:guo.medians.map(stroke=>stroke.map(([x,y])=>[x,1024-y]))};
 assert.equal(strokeGeometryLooksAligned(inverted),false);
});

test('every bundled character has guides aligned with its visible strokes',()=>{
 for(const [char,data] of Object.entries(strokeData)){
  assert.equal(strokeGeometryLooksAligned(data),true,`${char}: misaligned handwriting guide`);
 }
});
