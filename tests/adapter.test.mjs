import {test} from 'node:test';
import assert from 'node:assert/strict';
import {ConversationSession} from '../examples/chat/adapter.ts';
const customers=[{id:'pela',name:'Pela',domain:'pelacase.com'},{id:'miik',name:'Miik',domain:'miik.ca'}];
const run={id:'r',customerId:'pela',site:'pelacase.com',startedAt:0,elapsedMs:0,status:'running'};
test('Adapter validates customer identity and resets confirmation on switch/reset',()=>{
 assert.throws(()=>new ConversationSession('missing',customers));assert.throws(()=>new ConversationSession('pela',[customers[0],customers[0]]));
 const s=new ConversationSession('pela',customers);s.submit('My traffic is down');s.switchCustomer('miik');assert.equal(s.submit('yes').result.action,'reply');s.submit('My traffic is down');s.reset();assert.equal(s.submit('yes').result.action,'reply');
});
test('Single audit switches customer; explicit URL preserves path/query',()=>{
 const s=new ConversationSession('pela',customers);const r=s.submit('Audit Miik');assert.equal(s.selectedId,'miik');assert.equal(r.effect.requests[0].ownerId,'miik');
 const external=s.submit('Audit https://example.com/CaseSensitive?q=X');assert.equal(external.effect.requests[0].url,'https://example.com/CaseSensitive?q=X');
});
test('Multiple audit targets remain owned by the selected conversation',()=>{
 const s=new ConversationSession('pela',customers);const r=s.submit('Audit Pela and Miik');assert.equal(r.effect.kind,'audit');assert.equal(r.effect.requests.length,2);assert.ok(r.effect.requests.every(t=>t.ownerId==='pela'));assert.equal(s.selectedId,'pela');assert.equal(s.submit('yes').result.action,'reply');
});
test('Stop targets only current-customer running jobs and clears pending consent',()=>{
 const s=new ConversationSession('pela',customers);s.submit('My traffic is down');const r=s.submit('stop',[run,{...run,id:'other',customerId:'miik'}]);assert.deepEqual(r.effect.runIds,['r']);assert.equal(s.submit('yes').result.action,'reply');
});
test('Reports resolve real run IDs and URLs without executing effects',()=>{
 const s=new ConversationSession('pela',customers);const r=s.submit('Open the report',[{...run,status:'complete',reportUrl:'https://example.com/report.pdf'}]);assert.equal(r.effect.kind,'report');assert.equal(r.effect.runId,'r');assert.equal(r.effect.reportUrl,'https://example.com/report.pdf');
});
