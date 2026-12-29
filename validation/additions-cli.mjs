// Authoring helper for follow-up sentences and LINE messages.
//   node --experimental-strip-types validation/additions-cli.mjs context <unitId>
//   node --experimental-strip-types validation/additions-cli.mjs known <stepId>
//   node --experimental-strip-types validation/additions-cli.mjs check <file.json>
import fs from 'node:fs';
import {lessons,phrases} from '../course/runtime.ts';
import {lineExercises} from '../lib/line-exercises.ts';
import {checkFollowUp,checkLine,echoStepIds} from './practice-additions.mjs';
import {knownTokens,stepById,tokenOrigin,orderedSteps} from './sentence-knowledge.mjs';

const [cmd,arg]=process.argv.slice(2);
const lineSteps=new Set(lineExercises.map(e=>e.stepId));
const echo=echoStepIds();
if(cmd==='context'){
 for(const lesson of lessons.filter(l=>l.unitId===arg)){
  console.log(`\n## ${lesson.id} — ${lesson.title}`);
  const newTokens=new Set();
  for(const step of lesson.steps){
   const p=step.phrase?phrases[step.phrase]:undefined;
   if(p)for(const t of p.tokens){const o=tokenOrigin(t);if(o&&o.lesson.id===lesson.id)newTokens.add(t)}
   if(step.type==='order')console.log(`ORDER ${step.id}${echo.has(step.id)?' [ECHO → needs follow-up]':''}${lineSteps.has(step.id)?' [LINE already]':''}\n   ${p.text}  ${p.tokens.join(' / ')}  “${p.meaning}”`);
   else if(step.type==='phrase')console.log(`shown ${step.id}: ${p.text}  “${p.meaning}”`);
   else if(step.type==='grammar')console.log(`pattern ${step.id}: ${step.grammar}`);
   else if(step.type==='select'&&/[\u3400-\u9fff]/.test((step.options||[]).join('')))console.log(`select ${step.id}: ${step.prompt||''} → ${step.answer}`);
  }
  const vocab=[...knownTokens(lesson.steps.at(-1).id)].filter(t=>tokenOrigin(t)?.lesson.id===lesson.id);
  console.log(`new words in this lesson: ${vocab.join(' ')}`);
 }
}else if(cmd==='known'){
 const entry=stepById.get(arg);if(!entry)throw new Error('unknown step '+arg);
 const groups=new Map();
 for(const t of knownTokens(arg)){const o=tokenOrigin(t);const key=o.lesson.unitId===entry.lesson.unitId?(o.lesson.id===entry.lesson.id?'THIS LESSON':'THIS UNIT, earlier lessons'):o.lesson.unitId;if(!groups.has(key))groups.set(key,[]);groups.get(key).push(t)}
 for(const [k,v] of groups)console.log(`${k}: ${v.join(' ')}`);
}else if(cmd==='check'){
 const data=JSON.parse(fs.readFileSync(arg,'utf8'));let errors=0;
 for(const f of data.followUps||[]){const r=checkFollowUp(f);errors+=r.errors.length;console.log(`${r.errors.length?'✗':'✓'} FOLLOW ${f.stepId}: ${f.text}\n    ${r.pinyin}\n    “${f.meaning}”  (after: ${r.original})`);for(const e of r.errors)console.log('    ERROR '+e);for(const w of r.warnings)console.log('    '+w)}
 for(const l of data.line||[]){const r=checkLine(l);errors+=r.errors.length;console.log(`${r.errors.length?'✗':'✓'} LINE ${l.stepId}: [${l.sender}] ${l.incoming?.text} → ${r.reply}\n    ${r.pinyin}\n    “${l.incoming?.meaning}” | setup: ${l.setup} | task: ${l.task}`);for(const e of r.errors)console.log('    ERROR '+e);for(const w of r.warnings)console.log('    '+w)}
 console.log(`\n${errors} error(s)`);process.exitCode=errors?1:0;
}else console.log('commands: context <unitId> | known <stepId> | check <file.json>');
