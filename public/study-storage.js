import {migrateStudy} from './study-state.js';
import {validPlan} from './plan.js';
const newKey='qihuang-study-v3',oldKey='qihuang-v1';
export function browserStorage(){try{return window.localStorage}catch{return null}}
export function validStudy(state,passages){
 if(!state||state.schemaVersion!==3||state.settingsCustomized!==undefined&&typeof state.settingsCustomized!=='boolean'||!state.settings||!['blank','first','keyword'].includes(state.settings.hint)||!validPlan({...state.settings,reviews:state.reviews},passages)||!Array.isArray(state.dictations))return false;
 const ids=new Set(passages.map(p=>p.id));if(state.assessmentHistory!==undefined&&(!Array.isArray(state.assessmentHistory)||state.assessmentHistory.length>10000||!state.assessmentHistory.every(e=>e&&typeof e.id==='string'&&e.id.length<=200&&validPlan({...state.settings,reviews:[e]},passages))||new Set(state.assessmentHistory.map(e=>e.id)).size!==state.assessmentHistory.length))return false;if(state.dictations.length>10000||!state.dictations.every(d=>d&&typeof d.date==='string'&&d.date.length<=100&&typeof d.answer==='string'&&d.answer.length<=5000&&Number.isInteger(d.distance)&&d.distance>=0&&Number.isInteger(d.total)&&d.total>=0&&(!d.passageId||ids.has(d.passageId))&&(!d.passageNumber||Number.isInteger(d.passageNumber))))return false;if(state.lastPassage!==null&&!ids.has(state.lastPassage))return false;
 if(state.practiceHistory!==undefined&&(!Array.isArray(state.practiceHistory)||state.practiceHistory.length>10000||!state.practiceHistory.every(e=>e&&typeof e.id==='string'&&e.id.length<=200&&['manual','random'].includes(e.mode)&&validPlan({...state.settings,reviews:[e]},passages))||new Set(state.practiceHistory.map(e=>e.id)).size!==state.practiceHistory.length))return false;
 for(const session of [state.session,state.parkedSession]){
  if(session==null)continue;
  const validQueue=q=>Array.isArray(q)&&q.length<=10000&&q.every(x=>x&&ids.has(x.id)&&['new','review','retry'].includes(x.kind));
  if(!session||typeof session!=='object'||!/^\d{4}-\d{2}-\d{2}$/.test(session.day)||!validQueue(session.queue)||!Number.isInteger(session.index)||session.index<0||session.index>session.queue.length||typeof session.completed!=='boolean'||session.completed!==(session.index===session.queue.length)||!(session.mode===undefined||['daily','manual','random'].includes(session.mode)))return false;
  const u=session.undo;
  if(u!=null&&(!u||typeof u!=='object'||!ids.has(u.passageId)||!/^\d{4}-\d{2}-\d{2}$/.test(u.day)||!validQueue(u.priorQueue)||!Number.isInteger(u.priorIndex)||u.priorIndex<0||u.priorIndex>=u.priorQueue.length||u.eventId!==undefined&&typeof u.eventId!=='string'||u.previous!=null&&!validPlan({...state.settings,reviews:[u.previous]},passages)))return false;
 }
 return true;
}
export function loadStudy(storage,passages,key=newKey){
 try{
  const saved=storage.getItem(key);if(saved!==null){const value=JSON.parse(saved);if(!validStudy(value,passages))throw Error();return {state:migrateStudy(value),readOnly:false}}
  const raw=key===newKey?storage.getItem(oldKey):null,old=raw===null?{}:JSON.parse(raw);if(!old||typeof old!=='object'||Array.isArray(old)||old.plan&&!validPlan(old.plan,passages)||old.history&&!Array.isArray(old.history))throw Error();
  const state=migrateStudy(old);if(!validStudy(state,passages))throw Error();return {state,readOnly:false};
 }catch{return {state:migrateStudy({}),readOnly:true}}
}
export function saveStudy(storage,state,passages,key=newKey){try{if(!validStudy(state,passages))return false;storage.setItem(key,JSON.stringify(state));return true}catch{return false}}
