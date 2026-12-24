import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';

const root=fileURLToPath(new URL('../',import.meta.url));

test('strict statistics backend stores and backfills exact clean outcomes',async()=>{
 const migration=await readFile(root+'supabase/migrations/20261002053500_strict_statistics.sql','utf8');
 for(const marker of [
  'clean_correct integer not null default 0',
  'clean_tracked integer not null default 0',
  'from hanzi_private.practice_attempt_events',
  "'cleanCorrect', clean_correct",
  "'cleanTracked', clean_tracked",
  'clean_correct = clean_correct + case when p_correct and not p_assisted then 1 else 0 end',
  'clean_tracked = clean_tracked + 1',
 ])assert.ok(migration.includes(marker),marker+' missing from strict statistics migration');
});

test('live statistics merge local completed sessions before remote study-day sync finishes',async()=>{
 const source=await readFile(root+'components/statistics-screen.tsx','utf8');
 assert.ok(source.includes('const localDays=sessions.filter(session=>session.complete)'));
 assert.ok(source.includes('[...new Set([...studyDays,...localDays])]'));
 assert.ok(source.includes('statistics-live'));
});

test('mastery changes update local state first, wait offline, and roll back only when the server refuses',async()=>{
 const source=await readFile(root+'lib/use-mega-mastery.ts','utf8');
 const save=source.slice(source.indexOf('const setMasteredValue='));
 const apply=save.indexOf('applyLocal(id,value);');
 const queue=save.indexOf('pending.current.set(id,value);');
 const send=save.indexOf('await flush()');
 const rollback=save.indexOf('applyLocal(id,!value);');
 assert.ok(apply>=0&&queue>apply&&send>queue,'mastery should update locally, then queue, then save');
 assert.ok(rollback>send&&save.includes('refusedIds.includes(id)'),'refused mastery saves should roll back the optimistic state');
 assert.ok(source.includes("backend.rpc('hanzi_set_mastered'"),'mastery changes are sent to the server');
 assert.ok(source.includes('writePending(userKey,pending.current)')&&source.includes("addEventListener('online'"),'offline changes are kept on the device and sent when back online');
});

test('Mega Challenge and Pinyin Gauntlet feed scored results into live practice statistics',async()=>{
 const [mega,app]=await Promise.all([
  readFile(root+'components/mega-challenge.tsx','utf8'),
  readFile(root+'components/learning-app.tsx','utf8'),
 ]);
 assert.ok(mega.includes("mode:'handwriting',correct:true,assisted:!perfect,sessionKind:'mega'"));
 assert.ok(mega.includes("mode:'pinyin',correct:perfect,assisted:false,sessionKind:'mega'"));
 assert.ok(mega.includes("mode:'pinyin',correct:false,assisted:true,sessionKind:'mega'"));
 assert.ok(mega.includes('recordedResult.current'));
 assert.ok(app.includes('mastery={megaMastery} practiceHistory={practiceMastery}'));
});
