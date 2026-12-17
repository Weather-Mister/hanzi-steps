import {readFileSync,writeFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {denseSpecs} from '../course/readings/dense-source.mjs';
import {miniSpecs} from '../course/readings/mini-source.mjs';
import {book2Specs} from '../course/readings/book2-source.mjs';
import {grammarRules,phrases} from '../course/runtime.ts';
// Book 2 readings from Unit 5 onward are generated; the Unit 4 set predates the generator.
export const generatedBook2Reading=id=>/^reading-book-2-unit-(?:[5-9]|[1-9]\d)(?:-[bc])?$/.test(id);
const phraseNoteHint=' In this reading, use the full sentence as evidence and connect it to the surrounding lines rather than guessing from one familiar word.';
const phraseOrigin='Hanzi Steps supplementary reading assembled from canonical, already-taught course phrases; no new lexical ownership is created.';
export function generateReadings(checkOnly=false){
const root=new URL('../course/readings/',import.meta.url);
const readings=JSON.parse(readFileSync(new URL('checkpoints.json',root),'utf8')).filter(r=>!/-dense$|-mini$/.test(r.id)&&!generatedBook2Reading(r.id));
const contracts=JSON.parse(readFileSync(new URL('contracts.json',root),'utf8'));
const kinds={dialogue:'Extended dialogue',messages:'LINE-style messages',schedule:'Schedule and notes',notice:'Notice and conversation'};
const authored=[...denseSpecs,...miniSpecs,...book2Specs.filter(s=>s.format==='dense'),...book2Specs.filter(s=>s.format==='mini')];
for(const spec of authored){
 const unit=spec.book===2?`book-2-unit-${spec.unit}`:`unit-${spec.unit}`;
 const id=`reading-${unit}-${spec.short?'mini':'dense'}`;
 const segments=spec.lines.map(l=>l.text.split('|'));
 readings.push({id,unitId:unit,title:spec.title,kind:spec.short?'Mini reading · '+kinds[spec.presentation]:kinds[spec.presentation],presentation:spec.presentation,setup:spec.setup,version:1,lines:spec.lines.map((l,i)=>({...l,text:segments[i].join('')})),questions:spec.questions,tips:spec.tips,grammarFocus:spec.grammarIds.map(id=>grammarRules[id].title),glosses:spec.glosses});
 const source=spec.book===2?'book2-reading-plan.md and book2-source.mjs':spec.short?'dense-reading-review.md and mini-source.mjs':'dense-reading-plan.md and dense-source.mjs';
 contracts[id]={origin:{kind:'authored-supplement',note:`Original ${spec.short?'mini':'connected'} reading authored for this unit boundary; not a textbook quotation. See ${source}.`},segments,...(spec.contextualForms?{contextualForms:spec.contextualForms}:{}),grammarIds:spec.grammarIds};
}
// Book 2 reading sets: one authored main reading and two phrase-backed readings per milestone unit.
for(const spec of book2Specs.filter(s=>s.format==='set')){
 const unitId=`book-2-unit-${spec.unit}`,base=`reading-${unitId}`,main=spec.main;
 const segments=main.lines.map(l=>l.text.split('|'));
 readings.push({id:base,unitId,title:main.title,kind:main.kind,setup:main.setup,version:1,lines:main.lines.map((l,i)=>({...l,text:segments[i].join('')})),questions:main.questions,tips:main.tips,grammarFocus:main.grammarIds.map(id=>grammarRules[id].title),glosses:main.glosses});
 contracts[base]={origin:{kind:'authored-supplement',note:'Original Hanzi Steps supplementary reading; course-aligned, not a textbook quotation. See book2-reading-plan.md and book2-source.mjs.'},segments,...(main.contextualForms?{contextualForms:main.contextualForms}:{}),grammarIds:main.grammarIds};
 for(const [suffix,part] of [['b',spec.b],['c',spec.c]]){
  const id=`${base}-${suffix}`;
  const lines=part.phraseIds.map(phraseId=>{
   const p=phrases[phraseId];if(!p)throw Error(id+': missing phrase '+phraseId);
   return {text:p.text,pinyin:p.pinyin,translation:p.meaning,note:p.note.length<120?p.note+phraseNoteHint:p.note,sourcePhraseId:phraseId};
  });
  // The closing checks match Book 1's phrase-backed readings: line 4 against lines 1 and 5, line 5 against lines 2 and 3.
  const meaningCheck=(line,others,closing)=>({prompt:`Which English meaning matches line ${line+1}?`,options:[line,...others].map(i=>lines[i].translation),answer:0,evidence:[line],explanation:`Line ${line+1} says “${lines[line].translation}” ${closing}`});
  readings.push({id,unitId,title:part.title,kind:part.kind,setup:part.setup,version:1,lines,questions:[...part.questions,meaningCheck(3,[0,4],'Read the whole line and use its time, subject, and action together.'),meaningCheck(4,[1,2],'The surrounding context helps, but the decisive evidence is in that complete sentence.')],tips:['Read once without pinyin before revealing it.','Use the evidence links after answering to unpack the sentence structure.'],grammarFocus:part.grammarIds.map(id=>grammarRules[id].title),glosses:{}});
  contracts[id]={origin:{kind:'authored-supplement',note:phraseOrigin},segments:lines.map(()=>[]),grammarIds:part.grammarIds};
 }
}
for(const [name,data] of [['checkpoints.json',readings],['contracts.json',contracts]]){
 const path=new URL(name,root),output=JSON.stringify(data,null,2)+'\n';
 if(checkOnly){if(readFileSync(path,'utf8')!==output)throw Error(name+' is stale; run node scripts/generate-dense-readings.mjs');}
 else writeFileSync(path,output);
}
}
if(process.argv[1]&&pathToFileURL(resolve(process.argv[1])).href===import.meta.url)generateReadings(process.argv.includes('--check'));
