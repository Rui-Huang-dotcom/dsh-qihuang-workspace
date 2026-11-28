import {test} from 'node:test';
import {strict as assert} from 'node:assert';
import {scheduleReview,insertRetry} from '../public/scheduler.js';

test('successful review intervals increase by distinct successful days',()=>{
 const id='a',h=[];
 for(const [day,interval] of [['2026-12-30',1],['2026-12-31',3],['2027-01-03',7],['2027-01-10',14],['2027-01-24',30],['2027-02-23',30]]){
  const result=scheduleReview(h,id,'remembered',day);assert.equal(result.interval,interval);
  h.push({passageId:id,day,rating:'remembered',updatedAt:`${day}T12:00:00Z`});
 }
 assert.equal(scheduleReview(h,id,'remembered','2027-02-23').interval,30);
});
test('uncertain or forgotten schedules tomorrow, and breaks a success streak',()=>{
 const h=[{passageId:'a',day:'2026-11-27',rating:'remembered',updatedAt:'2026-11-27T12:00:00Z'},{passageId:'a',day:'2026-11-28',rating:'uncertain',updatedAt:'2026-11-28T12:00:00Z'}];
 assert.deepEqual(scheduleReview(h,'a','uncertain','2026-11-29'),{interval:1,due:'2026-11-30'});
 assert.deepEqual(scheduleReview(h,'a','forgot','2026-11-29'),{interval:1,due:'2026-11-30'});
 assert.equal(scheduleReview(h,'a','remembered','2026-11-29').interval,1);
});
test('a forgotten attempt resets the interval even when remembered in a same-day retry',()=>{
 const h=[{passageId:'a',day:'2026-11-25',rating:'remembered',updatedAt:'2026-11-25T10:00:00Z'},{passageId:'a',day:'2026-11-26',rating:'remembered',updatedAt:'2026-11-26T10:00:00Z'},{passageId:'a',day:'2026-11-27',rating:'forgot',updatedAt:'2026-11-27T10:00:00Z'}];
 assert.deepEqual(scheduleReview(h,'a','remembered','2026-11-27'),{interval:1,due:'2026-11-28'});
 h.push({passageId:'a',day:'2026-11-27',rating:'remembered',updatedAt:'2026-11-27T10:01:00Z'});
 assert.deepEqual(scheduleReview(h,'a','remembered','2026-11-28'),{interval:3,due:'2026-12-01'});
});
test('retries return after three other tasks or immediately when none remain',()=>{
 const q=['a','b','c','d','e'].map(id=>({id,kind:'new'}));
 assert.deepEqual(insertRetry(q,0,q[0]).map(x=>x.id),['a','b','c','d','a','e']);
 assert.deepEqual(insertRetry([q[0]],0,q[0]).map(x=>x.id),['a','a']);
 const retried=insertRetry(q,0,q[0]);assert.equal(insertRetry(retried,0,q[0]).filter(x=>x.id==='a').length,2);
});
