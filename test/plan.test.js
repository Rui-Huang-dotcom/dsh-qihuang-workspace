import {test} from 'node:test';
import {strict as assert} from 'node:assert';
import {planForDay,mergeReviews,validPlan} from '../public/plan.js';
import {passages} from '../public/passages.js';
import {makeBackup,parseBackup} from '../public/backup.js';
const entry=(passageId,day,rating)=>({passageId,day,rating,updatedAt:`${day}T10:00:00.000Z`});
test('daily limits stay stable after completion and reviews appear when due',()=>{
 const plan={newCount:2,reviewCount:1,reviews:[]};let day=planForDay(passages,plan,'2026-11-25');assert.deepEqual(day.newIds,['ty-001','ty-002']);
 plan.reviews.push(entry('ty-001','2026-11-25','remembered'),entry('ty-002','2026-11-25','forgot'));
 day=planForDay(passages,plan,'2026-11-25');assert.deepEqual(day.newIds,['ty-001','ty-002']);assert.equal(day.done.size,2);
 day=planForDay(passages,plan,'2026-11-26');assert.deepEqual(day.reviewIds,['ty-002']);assert.deepEqual(day.newIds,['ty-003','ty-004']);
 plan.reviews.push(entry('ty-002','2026-11-26','uncertain'));day=planForDay(passages,plan,'2026-11-28');assert.deepEqual(day.reviewIds,['ty-002']);
});
test('invalid legacy due values fall back without breaking the review queue',()=>{
 const plan={newCount:0,reviewCount:2,reviews:[{...entry('ty-001','2026-11-25','remembered'),due:42},{...entry('ty-002','2026-11-25','uncertain'),due:'2026-02-30'}]};
 assert.deepEqual(planForDay(passages,plan,'2026-11-28').reviewIds,['ty-002','ty-001']);
});
test('plan backups roundtrip, merge by date and import old backups',()=>{
 const older=entry('ty-001','2026-11-25','forgot');const newer={...older,rating:'remembered',updatedAt:'2026-11-25T11:00:00.000Z'};
 const plan={newCount:1,reviewCount:2,reviews:[newer],secret:'do not export'};const raw=makeBackup({history:[],plan});assert.ok(!raw.includes('do not export'));assert.deepEqual(parseBackup(raw,passages).plan,{newCount:1,reviewCount:2,reviews:[newer]});assert.deepEqual(mergeReviews([older],[newer]),[newer]);assert.equal(parseBackup('{"format":"qihuang-backup","version":1,"history":[]}',passages).plan,undefined);assert.equal(validPlan({...plan,reviews:[{...older,day:'2026-02-30'}]},passages),false);
});
test('local calendar days and review intervals survive DST and year boundaries',async()=>{
 const {spawnSync}=await import('node:child_process');const script="import {localDay,addDays} from './public/plan.js';console.log(localDay(new Date('2026-03-08T04:30:00Z')),localDay(new Date('2026-03-08T07:30:00Z')),addDays('2026-03-08',1),addDays('2026-12-31',3))";const r=spawnSync(process.execPath,['--input-type=module','-e',script],{cwd:process.cwd(),env:{...process.env,TZ:'America/New_York'},encoding:'utf8'});assert.equal(r.status,0,r.stderr);assert.equal(r.stdout.trim(),'2026-03-07 2026-03-08 2026-03-09 2027-01-03');
});
