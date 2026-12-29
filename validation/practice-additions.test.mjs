import test from 'node:test';
import assert from 'node:assert/strict';
import {orderFollowUps} from '../lib/order-follow-ups.ts';
import {lineExercises} from '../lib/line-exercises.ts';
import lineMessages from '../course/practice/line-messages.json' with {type:'json'};
import {checkFollowUp,checkLine,echoStepIds} from './practice-additions.mjs';
import {buildPinyin,stepById} from './sentence-knowledge.mjs';
import {isOrderAnswerAccepted} from '../lib/order-answer.ts';

test('every sentence the learner was just shown is followed by one brand-new sentence',()=>{
 const echo=echoStepIds();
 const ids=orderFollowUps.map(f=>f.stepId);
 assert.equal(new Set(ids).size,ids.length,'one follow-up per step');
 // 你好！ in the very first lesson is the only exception: nothing else can be built from 你 / 好 / 我 yet.
 const missing=[...echo].filter(id=>!ids.includes(id));
 assert.deepEqual(missing,['hello-2']);
 for(const id of ids)assert.ok(echo.has(id)||stepById.get(id)?.step.type==='order',`${id} is a sentence-building step`);
});

test('follow-up sentences only use words already learned, mix new and old, and carry the course’s own pinyin',()=>{
 for(const entry of orderFollowUps){
  const result=checkFollowUp(entry);
  assert.deepEqual(result.errors,[],`${entry.stepId}: ${entry.text}`);
  assert.equal(entry.pinyin,buildPinyin(entry.text,entry.tokens,entry.pinyinChoices||{}).pinyin,`${entry.stepId} pinyin`);
  assert.ok(isOrderAnswerAccepted(entry.tokens,entry.tokens),entry.stepId);
  for(const alt of entry.acceptedTokenOrders||[])assert.ok(isOrderAnswerAccepted(alt,entry.tokens,{alternatives:entry.acceptedTokenOrders}),entry.stepId);
 }
});

test('LINE chats turn up in most units and every incoming message uses learned words',()=>{
 assert.ok(lineExercises.length>=300,'LINE practice is frequent');
 assert.equal(new Set(lineExercises.map(e=>e.stepId)).size,lineExercises.length,'one chat per step');
 const units=new Set(lineExercises.map(e=>e.unitId));
 assert.ok(units.size>=100,`chats in ${units.size} units`);
 for(const entry of lineMessages){
  const result=checkLine(entry);
  assert.deepEqual(result.errors,[],`${entry.stepId}: ${entry.incoming.text}`);
  assert.equal(entry.unitId,stepById.get(entry.stepId).lesson.unitId);
  assert.equal(entry.incoming.pinyin,buildPinyin(entry.incoming.text,entry.incoming.tokens,entry.incoming.pinyinChoices||{}).pinyin,`${entry.stepId} pinyin`);
 }
});
