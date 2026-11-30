import {test} from 'node:test';
import {strict as assert} from 'node:assert';
import {buildStudyPrompt,askHarness,deepSeekUrl} from '../public/study-companion.js';
const passages=[{id:'a',number:1,text:'第一条原文',chapterTitle:'上篇'},{id:'b',number:2,text:'第二条原文',chapterTitle:'上篇'}];
test('presets carry the current passage and have distinct instructions',()=>{
 const prompts=['explain','memory','quiz','guide','scenario'].map(kind=>buildStudyPrompt({passages,verse:passages[0],kind}));
 assert.equal(new Set(prompts).size,5);for(const prompt of prompts){assert.match(prompt,/第一条原文/);assert.match(prompt,/上篇/);assert.doesNotMatch(prompt,/第二条原文/);const url=new URL(deepSeekUrl(prompt));assert.equal(url.origin,'https://chat.deepseek.com');assert.equal(url.searchParams.get('q'),prompt);assert.equal(url.searchParams.get('autosend'),'1')}
});
test('Harness adapter subscribes before prompting and waits for the matching turn',async()=>{
 const calls=[];let wake;const queue=[];const remote={session:{create:async()=>({ok:true,value:{sessionId:'s1'}}),prompt:async request=>{calls.push('prompt');queue.push({type:'event',event:{type:'user/message',data:{source:{rpcId:request.requestId}}}},{type:'event',event:{type:'assistant/message',data:{message:{content:[{type:'text',text:'实际事件内容'}]}}}},{type:'event',event:{type:'turn/end',data:{reason:{kind:'completed'}}}});wake?.();return {ok:true,value:{accepted:true}}},follow:()=>({[Symbol.asyncIterator](){let first=true;return {async next(){if(first){first=false;calls.push('follow');return {value:{type:'snapshot',records:[]}}}if(!queue.length)await new Promise(r=>wake=r);return {value:queue.shift()}},async return(){return {done:true}}}}})}};
 let session;const result=await askHarness(remote,null,'提问','r1',new AbortController().signal,id=>session=id);assert.equal(session,'s1');assert.equal(result,'实际事件内容');assert.deepEqual(calls,['follow','prompt']);
});
test('missing Harness service is reported without inventing an answer',async()=>{
 await assert.rejects(()=>askHarness(null,null,'提问','r1',new AbortController().signal,()=>{}),/没有可用的 Harness 会话服务/);
});
test('retry with the same request identity recovers a completed answer from the snapshot',async()=>{
 const events=[{type:'user/message',data:{source:{rpcId:'other'}}},{type:'assistant/message',data:{message:{content:[{type:'text',text:'不相关'}]}}},{type:'turn/end',data:{reason:{kind:'completed'}}},{type:'user/message',data:{source:{rpcId:'r1'}}},{type:'assistant/message',data:{message:{content:[{type:'text',text:'已完成的回答'}]}}},{type:'turn/end',data:{reason:{kind:'completed'}}}];let seen;
 const remote={session:{create:async()=>{throw Error('已有会话不应创建')},prompt:async r=>{seen=r.requestId;return {ok:true}},follow:()=>({[Symbol.asyncIterator](){return {async next(){return {value:{type:'snapshot',records:events.map(event=>({type:'event',event}))}}},async return(){return {done:true}}}}})}};
 const result=await askHarness(remote,'s1','提问','r1',new AbortController().signal,()=>{});assert.equal(result,'已完成的回答');assert.equal(seen,'r1');
});
test('terminal model failure is distinguishable from an uncertain transport interruption',async()=>{
 const events=[{type:'event',event:{type:'user/message',data:{source:{rpcId:'r1'}}}},{type:'event',event:{type:'turn/end',data:{reason:{kind:'error',error:{code:'QUOTA'}}}}}];
 const remote={session:{create:async()=>({ok:true,value:{sessionId:'s1'}}),prompt:async()=>({ok:true}),follow:()=>({[Symbol.asyncIterator](){let first=true;return {async next(){if(first){first=false;return {value:{type:'snapshot',records:[]}}}return {value:events.shift()}},async return(){return {done:true}}}}})}};
 await assert.rejects(()=>askHarness(remote,null,'提问','r1',new AbortController().signal,()=>{}),error=>error.terminal===true&&/额度/.test(error.message));
});
test('closing while session creation is pending cannot submit a later prompt',async()=>{
 let resolveCreate,calls=0;const remote={session:{create:()=>new Promise(resolve=>{resolveCreate=resolve}),prompt:async()=>{calls++;return {ok:true}},follow:()=>{throw Error('aborted request must not subscribe')}}};const controller=new AbortController();const pending=askHarness(remote,null,'提问','r1',controller.signal,()=>{});controller.abort();resolveCreate({ok:true,value:{sessionId:'s1'}});await assert.rejects(pending,error=>error.name==='AbortError');assert.equal(calls,0);
});
test('adjacent questions use the selected edition and explicitly report missing passages',()=>{
 const current=buildStudyPrompt({passages,verse:passages[0],kind:'free',question:'和下一条有什么区别？'});assert.match(current,/第二条原文/);
 const missing=buildStudyPrompt({passages,verse:passages[0],kind:'free',question:'上一条是什么？'});assert.match(missing,/没有对应条文/);
 assert.throws(()=>buildStudyPrompt({passages,verse:{id:'other'},kind:'explain'}));
});
test('cancelled waiting cannot deliver an event that arrives after cancellation',async()=>{
 let deliver,waiting;const ready=new Promise(resolve=>waiting=resolve);const signal=new AbortController();const remote={session:{create:async()=>({ok:true,value:{sessionId:'s'}}),prompt:async()=>({ok:true}),follow:()=>({[Symbol.asyncIterator](){let first=true;return {next:async()=>{if(first){first=false;return {value:{type:'snapshot',records:[]}}}waiting();return new Promise(resolve=>deliver=resolve)},return:async()=>({done:true})}}})}};
 const result=askHarness(remote,null,'问题','r',signal.signal,()=>{});await ready;signal.abort();deliver({value:{type:'event',event:{type:'turn/end',data:{reason:{kind:'completed'}}}}});await assert.rejects(result,error=>error.name==='AbortError');
});
