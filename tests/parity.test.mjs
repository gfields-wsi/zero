import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {converse as source} from './fixtures/baseline/conversation.ts';
import {converse as extracted} from '../src/conversation.ts';
import {converse as built} from '../dist/index.js';
import {promptCards as originalCards} from './fixtures/baseline/promptLibrary.ts';
import {promptCards} from '../src/promptLibrary.ts';
import {assistantResponses as originalResponses} from './fixtures/baseline/assistantResponses.ts';
import {assistantResponses} from '../src/assistantResponses.ts';
import {customers} from './fixtures/customers.mjs';
const run={id:'run',customerId:'pela',site:'pelacase.com',startedAt:0,elapsedMs:0,stage:2,status:'running',reportUrl:'https://example.com/report'};
test('Frozen baseline hashes match provenance',()=>{
 const provenance=JSON.parse(readFileSync('docs/provenance.json','utf8'));
 for(const f of provenance.files)assert.equal(createHash('sha256').update(readFileSync('tests/fixtures/baseline/'+f.path.split('/').at(-1))).digest('hex'),f.selectedSha256,f.path);
});
test('All response strings, catalog ordering, metadata and patterns remain exact',()=>{
 assert.deepEqual(assistantResponses,originalResponses);assert.deepEqual(promptCards,originalCards);
});
test('Source and built package exactly match the frozen source across catalog and task states',()=>{
 const utterances=['Hi','Who are you?','I like turtles','yes','no thanks','stop','Audit Miik','Audit https://example.com/CaseSensitive?q=X','Audit Pela and Miik','Audit Acme','What is SEO?','Open the report','Download the report','Share the report',...originalCards.flatMap(c=>c.examples)];
 for(const status of [undefined,'running','complete','partial','failed','stopped'])for(const text of utterances){
  const runs=status?[{...run,status}]:[];
  for(const memory of [{},{pending:'offer',targetId:'miik',site:'miik.ca'},{topic:'audit-scope',topicFamily:'audit',site:'example.com'}]){
   const args=[text,'pela',customers,runs,memory];const expected=source(...structuredClone(args));
   assert.deepEqual(extracted(...structuredClone(args)),expected,text);assert.deepEqual(built(...structuredClone(args)),expected,text);
  }
 }
});
test('Multi-turn traces preserve exact memory and action transitions',()=>{
 const traces=[['My traffic is down for Miik','How long will it take?','yes','stop'],['Audit Acme','example.com','Open the report'],['What is an SEO audit?','Why do I need one?','How do I do that?','Can you run one?'],['My traffic is down','no thanks','yes'],['Hi','I am not sure','What is CTR?','why?']];
 for(const trace of traces){let a={},b={},c={};for(const text of trace){const expected=source(text,'pela',customers,[],a);const actual=extracted(text,'pela',customers,[],b);const compiled=built(text,'pela',customers,[],c);assert.deepEqual(actual,expected,text);assert.deepEqual(compiled,expected,text);a=expected.memory;b=actual.memory;c=compiled.memory;}}
});
