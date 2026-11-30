import {test} from 'node:test';import {strict as assert} from 'node:assert';
import {migrateStudy,startSession,recordAssessment,undoAssessment,dailyTasks} from '../public/study-state.js';
import {passages} from '../public/passages.js';
test('two new passages, retry, next-day review and undo keep consistent progress',()=>{
 let s=startSession(migrateStudy({}),passages,'2026-11-25');
 s=recordAssessment(s,'forgot',new Date(2026,10,25,10));
 assert.deepEqual(s.session.queue.map(x=>x.kind),['new','new','retry']);
 s=recordAssessment(s,'remembered',new Date(2026,10,25,10,1));
 const beforeRetry=s;s=recordAssessment(s,'remembered',new Date(2026,10,25,10,2));
 assert.equal(s.session.completed,true);assert.equal(dailyTasks(s,passages,'2026-11-25').done.size,2);
 s=undoAssessment(s);assert.deepEqual([...s.reviews].sort((a,b)=>a.passageId.localeCompare(b.passageId)),[...beforeRetry.reviews].sort((a,b)=>a.passageId.localeCompare(b.passageId)));assert.deepEqual(s.session.queue,beforeRetry.session.queue);assert.equal(s.session.index,beforeRetry.session.index);assert.equal(s.lastPassage,beforeRetry.lastPassage);
 s=recordAssessment(s,'remembered',new Date(2026,10,25,10,3));
 assert.deepEqual(dailyTasks(s,passages,'2026-11-26').reviewIds,['ty-001','ty-002']);
 s=startSession(s,passages,'2026-11-26');s=recordAssessment(s,'remembered',new Date(2026,10,26,10));
 assert.equal(s.reviews.find(r=>r.day==='2026-11-26').due,'2026-11-29');
 s=recordAssessment(s,'uncertain',new Date(2026,10,26,10,1));assert.equal(s.reviews.find(r=>r.day==='2026-11-26'&&r.passageId==='ty-002').due,'2026-11-27');
});
test('forgotten passage stops after two retries even after reload and remains due tomorrow',async()=>{
 const {loadStudy,saveStudy}=await import('../public/study-storage.js');const data=new Map(),store={getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v)};
 let s=migrateStudy({});s.settings.newCount=1;s=startSession(s,passages,'2026-11-25');
 for(let i=0;i<3;i++){s=recordAssessment(s,'forgot',new Date(2026,10,25,10,i));assert.equal(saveStudy(store,s,passages),true);s=loadStudy(store,passages).state;if(i<2){assert.equal(s.session.queue[s.session.index].kind,'retry');assert.equal(dailyTasks(s,passages,'2026-11-25').done.size,0)}else assert.equal(s.session.completed,true)}
 const tasks=dailyTasks(s,passages,'2026-11-25');assert.equal(tasks.done.size,1);assert.equal(tasks.retryIds.size,0);assert.equal(tasks.needsWork.size,1);assert.equal(s.reviews[0].due,'2026-11-26');assert.equal(startSession(s,passages,'2026-11-25').session.completed,true);
 s=undoAssessment(s);assert.equal(dailyTasks(s,passages,'2026-11-25').retryIds.size,1);assert.equal(s.session.completed,false);
});
test('old repeated retry queue is deduplicated and capped based on history',()=>{
 let s=migrateStudy({});s.settings.newCount=1;s=startSession(s,passages,'2026-11-25');s=recordAssessment(s,'forgot',new Date(2026,10,25,10));s.session.queue.push({...s.session.queue.at(-1)});s=startSession(s,passages,'2026-11-25');assert.equal(s.session.queue.slice(s.session.index).length,1);
 s=recordAssessment(s,'uncertain',new Date(2026,10,25,10,1));assert.equal(s.session.completed,true);assert.equal(dailyTasks(s,passages,'2026-11-25').done.size,1);assert.equal(s.reviews[0].due,'2026-11-26');
});
test('overdue reviews respect the daily cap and prioritize the oldest due date',()=>{
 let s=migrateStudy({});s.settings.newCount=0;s.settings.reviewCount=2;s.reviews=[
  {passageId:'ty-001',day:'2026-10-01',rating:'remembered',updatedAt:'2026-10-01T10:00:00Z',due:'2026-11-20'},
  {passageId:'ty-002',day:'2026-11-01',rating:'remembered',updatedAt:'2026-11-01T10:00:00Z',due:'2026-11-03'},
  {passageId:'ty-003',day:'2026-11-02',rating:'uncertain',updatedAt:'2026-11-02T10:00:00Z',due:'2026-11-04'}
 ];assert.deepEqual(dailyTasks(s,passages,'2026-11-27').reviewIds,['ty-002','ty-003']);
});
test('daily session records, retries forgotten verses, and undo restores state',()=>{
 const now=new Date(2026,10,25,12);let s=migrateStudy({});s=startSession(s,passages,'2026-11-25');assert.equal(s.session.queue.length,2);
 s=recordAssessment(s,'forgot',now);assert.equal(s.reviews[0].kind,'new');assert.equal(s.reviews[0].due,'2026-11-26');assert.equal(s.session.queue.at(-1).id,'ty-001');
 s=undoAssessment(s);assert.equal(s.reviews.length,0);assert.equal(s.session.index,0);assert.equal(s.session.queue.length,2);
 s=recordAssessment(s,'remembered',now);assert.equal(s.reviews[0].due,'2026-11-26');assert.equal(startSession(s,passages,'2026-11-25').session.index,1);
 assert.deepEqual(dailyTasks(s,passages,'2026-11-28').reviewIds,['ty-001']);
});
test('legacy learning and dictation records survive migration',()=>{
 const legacy={history:[{answer:'x'}],lastPassage:'ty-002',plan:{newCount:1,reviewCount:2,reviews:[{passageId:'ty-001',day:'2026-11-25',rating:'forgot',updatedAt:'2026-11-25T00:00:00Z'}]}};
 const s=migrateStudy(legacy);assert.equal(s.dictations.length,1);assert.equal(s.reviews[0].rating,'forgot');assert.equal(s.settings.newCount,1);assert.equal(s.lastPassage,'ty-002');
});
test('resume daily session after studying an item from the directory',()=>{
 const now=new Date(2026,10,25,12);let s=startSession(migrateStudy({}),passages,'2026-11-25');const parked=s.session;
 s={...s,parkedSession:parked,session:{day:'2026-11-25',mode:'manual',queue:[{id:'ty-002',kind:'new'}],index:0,completed:false,undo:null}};
 s=recordAssessment(s,'remembered',now);s=startSession(s,passages,'2026-11-25');assert.equal(s.session.mode,'daily');assert.deepEqual(s.session.queue.map(x=>x.id),['ty-001','ty-002']);
});
test('same-day reassessments preserve history and undo removes only last event',()=>{
 const now=new Date(2026,10,25,12);let s=startSession(migrateStudy({}),passages,'2026-11-25');s=recordAssessment(s,'forgot',now);s=recordAssessment(s,'remembered',now);s=recordAssessment(s,'uncertain',now);assert.equal(s.assessmentHistory.length,3);assert.equal(s.reviews.find(x=>x.passageId==='ty-001').rating,'uncertain');s=undoAssessment(s);assert.equal(s.assessmentHistory.length,2);assert.equal(s.reviews.find(x=>x.passageId==='ty-001').rating,'forgot');
});
test('changing goals rebuilds unfinished tasks without losing history or forgotten retries',async()=>{
 const {updateGoals}=await import('../public/study-state.js');const day='2026-11-25';const now=new Date(2026,10,25,12);let s=startSession(migrateStudy({}),passages,day);s=recordAssessment(s,'forgot',now);const previous=s.assessmentHistory.length;s=updateGoals(s,{newCount:3},passages,day);assert.equal(s.assessmentHistory.length,previous);assert.deepEqual(s.session.queue.map(x=>x.id),['ty-002','ty-003','ty-001']);assert.equal(s.session.queue[2].kind,'retry');s=updateGoals(s,{newCount:1},passages,day);assert.deepEqual(s.session.queue.map(x=>x.id),['ty-001']);
});
test('raising a completed daily goal adds only new work and preserves prior results',async()=>{
 const {updateGoals}=await import('../public/study-state.js');const day='2026-11-25';let s=startSession(migrateStudy({}),passages,day);
 s=recordAssessment(s,'remembered',new Date(2026,10,25,12));s=recordAssessment(s,'remembered',new Date(2026,10,25,12,1));assert.equal(s.session.completed,true);
 const history=s.assessmentHistory.slice();s=updateGoals(s,{newCount:3},passages,day);s=startSession(s,passages,day);
 assert.deepEqual(s.session.queue.map(item=>item.id),['ty-003']);assert.deepEqual(s.assessmentHistory,history);assert.equal(dailyTasks(s,passages,day).done.size,2);
});
test('a parked session from yesterday is not resumed after midnight',()=>{
 let s=startSession(migrateStudy({}),passages,'2026-11-25');s={...s,parkedSession:s.session,session:{day:'2026-11-25',mode:'manual',queue:[{id:'ty-003',kind:'new'}],index:0,completed:false,undo:null}};
 s=startSession(s,passages,'2026-11-26');assert.equal(s.parkedSession,null);assert.equal(s.session.day,'2026-11-26');assert.equal(s.session.mode,'daily');
});
test('a retry remains when the same verse was practiced in a separate manual session',()=>{
 const day='2026-11-25',now=new Date(2026,10,25,12);let s=startSession(migrateStudy({}),passages,day);s=recordAssessment(s,'forgot',now);assert.equal(s.session.queue.at(-1).kind,'retry');const parked=s.session;s={...s,parkedSession:parked,session:{day,mode:'manual',queue:[{id:'ty-001',kind:'review'}],index:0,completed:false,undo:null}};s=recordAssessment(s,'remembered',new Date(2026,10,25,12,1));s=startSession(s,passages,day);assert.deepEqual(s.session.queue.map(x=>x.id),['ty-002','ty-001']);
});
test('practice evaluations are saved separately, included in backups, and undoable',async()=>{
 const {exportStudy,previewStudyImport}=await import('../public/study-backup.js');const {validStudy}=await import('../public/study-storage.js');const day='2026-11-25';let s=migrateStudy({});s.session={day,mode:'random',queue:[{id:'ty-001',kind:'review'}],index:0,completed:false,undo:null};s=recordAssessment(s,'remembered',new Date(2026,10,25,12));assert.equal(s.reviews.length,0);assert.equal(s.practiceHistory.length,1);assert.equal(validStudy(s,passages),true);const backup=exportStudy(s);const restored=previewStudyImport(backup,migrateStudy({}),passages).next;assert.equal(restored.practiceHistory.length,1);assert.equal(restored.reviews.length,0);s=undoAssessment(s);assert.equal(s.practiceHistory.length,0);assert.equal(s.session.index,0);
});
test('random assessment and undo preserve existing formal review history and due dates',()=>{
 const day='2026-11-25';let s=migrateStudy({});s.reviews=[{passageId:'ty-001',day:'2026-11-20',rating:'remembered',updatedAt:'2026-11-20T12:00:00Z',due:'2026-11-27'}];s.session={day,mode:'random',queue:[{id:'ty-001',kind:'review'}],index:0,completed:false,undo:null};const before=JSON.stringify(s.reviews);s=recordAssessment(s,'forgot',new Date(2026,10,25,12));assert.equal(JSON.stringify(s.reviews),before);assert.equal(s.practiceHistory.length,1);s=undoAssessment(s);assert.equal(JSON.stringify(s.reviews),before);assert.equal(s.practiceHistory.length,0);
});
test('backup restores retry history and cannot reset the retry cap',async()=>{
 const {exportStudy,previewStudyImport}=await import('../public/study-backup.js');let s=migrateStudy({});s.settings.newCount=1;s=startSession(s,passages,'2026-11-25');s=recordAssessment(s,'forgot',new Date(2026,10,25,10));s=recordAssessment(s,'forgot',new Date(2026,10,25,10,1));
 let restored=previewStudyImport(exportStudy(s),migrateStudy({}),passages).next;assert.equal(restored.assessmentHistory.length,2);assert.equal(dailyTasks(restored,passages,'2026-11-25').retryIds.size,1);restored=startSession(restored,passages,'2026-11-25');restored=recordAssessment(restored,'forgot',new Date(2026,10,25,10,2));assert.equal(restored.session.completed,true);assert.equal(dailyTasks(restored,passages,'2026-11-25').needsWork.size,1);
});
test('old review without event history is counted when retried',()=>{
 let s=migrateStudy({});s.settings.newCount=1;s.reviews=[{passageId:'ty-001',day:'2026-11-25',rating:'forgot',updatedAt:'2026-11-25T01:00:00Z',due:'2026-11-26',kind:'new'}];s=startSession(s,passages,'2026-11-25');s=recordAssessment(s,'forgot',new Date(2026,10,25,10));assert.equal(s.assessmentHistory.length,2);s=recordAssessment(s,'forgot',new Date(2026,10,25,10,1));assert.equal(s.session.completed,true);assert.equal(dailyTasks(s,passages,'2026-11-25').needsWork.size,1);
});
