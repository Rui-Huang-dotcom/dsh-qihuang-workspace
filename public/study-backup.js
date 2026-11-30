import {validStudy} from './study-storage.js';
import {mergeReviews} from './plan.js';
import {parseBackup} from './backup.js';
import {migrateStudy} from './study-state.js';

export const maxStudyBackupBytes=16_000_000;
export function exportStudy(state,corpusId='builtin'){
 const raw=JSON.stringify({format:'qihuang-study',version:3,corpusId,settings:state.settings,settingsCustomized:state.settingsCustomized,reviews:state.reviews.map(({passageId,day,rating,updatedAt,kind,due,interval})=>({passageId,day,rating,updatedAt,...(kind?{kind}:{}),...(due?{due}:{}),...(interval!==undefined?{interval}:{})})),assessmentHistory:(state.assessmentHistory||[]).map(({id,passageId,day,rating,updatedAt,kind,due,interval})=>({id,passageId,day,rating,updatedAt,...(kind?{kind}:{}),...(due?{due}:{}),...(interval!==undefined?{interval}:{})})),practiceHistory:(state.practiceHistory||[]).map(({id,passageId,day,rating,updatedAt,mode})=>({id,passageId,day,rating,updatedAt,mode})),dictations:state.dictations.map(({date,answer,distance,total,passageId,passageNumber})=>({date,answer,distance,total,...(passageId?{passageId}:{}),...(passageNumber?{passageNumber}:{})})),lastPassage:state.lastPassage,session:state.session||null,parkedSession:state.parkedSession||null},null,2);
 if(new TextEncoder().encode(raw).length>maxStudyBackupBytes)throw Error('备份文件过大，无法安全导出');
 return raw;
}
export function previewStudyImport(raw,current,passages,corpusId='builtin',compatibleIds=[]){
 if(new TextEncoder().encode(raw).length>maxStudyBackupBytes)throw Error('备份文件过大');
 const value=JSON.parse(raw);if(value?.format==='qihuang-study'&&value.corpusId&&value.corpusId!==corpusId&&!compatibleIds.includes(value.corpusId))throw Error('备份属于其他经典版本，请先切换到对应版本');let incoming;
 if(value?.format==='qihuang-backup')incoming=migrateStudy(parseBackup(raw,passages));
 else if(value?.format==='qihuang-study'&&value.version===3)incoming={schemaVersion:3,settings:value.settings,settingsCustomized:value.settingsCustomized,reviews:value.reviews,assessmentHistory:value.assessmentHistory,practiceHistory:value.practiceHistory,dictations:value.dictations,lastPassage:value.lastPassage,session:value.session??null,parkedSession:value.parkedSession??null};
 else throw Error('不支持的备份格式');
 if(!validStudy(incoming,passages))throw Error('备份格式不正确');incoming=migrateStudy(incoming);
 const reviews=mergeReviews(current.reviews,incoming.reviews);const key=x=>JSON.stringify([x.date,x.answer,x.distance,x.total,x.passageId||'',x.passageNumber||0]);const known=new Set(current.dictations.map(key));const dictations=current.dictations.slice();for(const d of incoming.dictations){const k=key(d);if(!known.has(k)){known.add(k);dictations.push(d)}}
 const eventIds=new Set((current.assessmentHistory||[]).map(x=>x.id));const assessmentHistory=[...(current.assessmentHistory||[])];for(const item of incoming.assessmentHistory)if(!eventIds.has(item.id)){eventIds.add(item.id);assessmentHistory.push(item)}
 const practiceIds=new Set((current.practiceHistory||[]).map(x=>x.id));const practiceHistory=[...(current.practiceHistory||[])];for(const item of incoming.practiceHistory||[])if(!practiceIds.has(item.id)){practiceIds.add(item.id);practiceHistory.push(item)}
 const hasSettings=value.format==='qihuang-study'||value.version===2;const restoreSettings=hasSettings&&!current.settingsCustomized&&!current.reviews.length&&!(current.assessmentHistory||[]).length&&!current.dictations.length&&!current.lastPassage&&!current.session&&!current.parkedSession;
 return {incoming,next:{...current,...(restoreSettings?{settings:incoming.settings,settingsCustomized:true}:{}),...(!current.lastPassage&&incoming.lastPassage?{lastPassage:incoming.lastPassage}:{}),...(restoreSettings?{session:incoming.session||null,parkedSession:incoming.parkedSession||null}:{}),reviews,assessmentHistory,practiceHistory,dictations},restoreSettings,restoreSession:Boolean(restoreSettings&&(incoming.session||incoming.parkedSession)),newReviews:reviews.length-current.reviews.length,newAssessments:assessmentHistory.length-(current.assessmentHistory||[]).length,newPractice:practiceHistory.length-(current.practiceHistory||[]).length,newDictations:dictations.length-current.dictations.length};
}
