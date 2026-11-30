import {localDay,addDays,planForDay,defaultGoals} from './plan.js';
import {scheduleReview,insertRetry} from './scheduler.js';

// Keep old self-assessments and dictation records when moving to session-based study.
export function migrateStudy(old={}) {
 if(old.schemaVersion===3)return {...old,settingsCustomized:old.settingsCustomized??true,assessmentHistory:old.assessmentHistory||old.reviews.map(r=>({...r,id:`legacy:${r.day}:${r.passageId}`})),practiceHistory:old.practiceHistory||[],lastPassage:old.lastPassage??null,session:old.session??null};
 const plan=old.plan||{...defaultGoals,reviews:[]};
 return {schemaVersion:3,settingsCustomized:Boolean(old.plan),settings:{newCount:plan.newCount,reviewCount:plan.reviewCount,hint:'blank'},reviews:(plan.reviews||[]).map(r=>({...r,kind:'legacy'})),assessmentHistory:(plan.reviews||[]).map(r=>({...r,id:`legacy:${r.day}:${r.passageId}`,kind:'legacy'})),practiceHistory:[],dictations:old.history||[],lastPassage:old.lastPassage||null,session:null};
}
export function dailyTasks(state,passages,day=localDay()){
 const plan={...state.settings,reviews:state.reviews};
 const tasks=planForDay(passages,plan,day),retryIds=new Set(),needsWork=new Set();
 for(const r of state.reviews.filter(r=>r.day===day&&r.rating==='forgot')){
  const attempts=Math.max(1,(state.assessmentHistory||[]).filter(e=>e.day===day&&e.passageId===r.passageId).length);
  if(attempts<3)retryIds.add(r.passageId);else needsWork.add(r.passageId);
 }
 return {...tasks,assessed:tasks.done,done:new Set([...tasks.done].filter(id=>!retryIds.has(id))),retryIds,needsWork};
}
export function startSession(state,passages,day=localDay()){
 const tasks=dailyTasks(state,passages,day);
 const active=state.session&&(state.session.mode==='daily'||state.session.mode===undefined)&&state.session.day===day&&!state.session.completed?state.session:null;
 const old=active||(state.parkedSession?.day===day?state.parkedSession:null);
 if(old){
  const seen=new Set(),remaining=old.queue.slice(old.index).filter(x=>{const valid=x.kind==='retry'?tasks.retryIds.has(x.id):!tasks.assessed.has(x.id);if(!valid||seen.has(x.id))return false;seen.add(x.id);return true});
  for(const id of tasks.retryIds)if(!seen.has(id))remaining.push({id,kind:'retry'});
  const prefix=active?old.queue.slice(0,old.index):[],queue=[...prefix,...remaining],index=prefix.length;
  return {...state,parkedSession:null,session:{...old,mode:'daily',queue,index,completed:index===queue.length,undo:active?old.undo:null}};
 }
 const queue=[...tasks.reviewIds.filter(id=>!tasks.assessed.has(id)).map(id=>({id,kind:'review'})),...tasks.newIds.filter(id=>!tasks.assessed.has(id)).map(id=>({id,kind:'new'})),...[...tasks.retryIds].map(id=>({id,kind:'retry'}))];
 return {...state,parkedSession:null,session:{day,mode:'daily',queue,index:0,completed:queue.length===0,undo:null}};
}
export function recordAssessment(state,rating,now=new Date()){
 if(!['remembered','uncertain','forgot'].includes(rating))throw Error('无效的自评');
 const session=state.session,task=session?.queue[session.index];if(!task||session.completed)throw Error('没有可评价的条文');
 const day=localDay(now);if(day!==session.day)throw Error('日期已变化，请重新开始今日学习');
 if(session.mode==='manual'||session.mode==='random'){
  const queue=rating==='forgot'?insertRetry(session.queue,session.index,task):session.queue.slice(),index=session.index+1;
  const event={id:`${now.toISOString()}:${task.id}:${Math.random().toString(36).slice(2)}`,passageId:task.id,day,rating,updatedAt:now.toISOString(),mode:session.mode};
  return {...state,practiceHistory:[...(state.practiceHistory||[]),event],lastPassage:task.id,session:{...session,queue,index,completed:index>=queue.length,undo:{practice:true,eventId:event.id,previousLastPassage:state.lastPassage,priorQueue:session.queue,priorIndex:session.index,passageId:task.id,day}}};
 }
 const previous=state.reviews.find(r=>r.day===day&&r.passageId===task.id)||null;
 const history=state.assessmentHistory||[];
 const historyForPassage=history.filter(e=>e.day===day&&e.passageId===task.id);
 const priorHistory=previous&&historyForPassage.length===0?[...history,{...previous,id:`legacy:${day}:${task.id}`}]:history;
 const entry={passageId:task.id,day,rating,kind:task.kind==='retry'?(previous?.kind||'review'):task.kind,updatedAt:now.toISOString(),...scheduleReview([...state.reviews,...(state.assessmentHistory||[])],task.id,rating,day)};
 const event={...entry,id:`${entry.updatedAt}:${task.id}:${Math.random().toString(36).slice(2)}`};
 const reviews=[...state.reviews.filter(r=>r.day!==day||r.passageId!==task.id),entry];
 const attempts=Math.max(previous?1:0,historyForPassage.length)+1;
 const queue=rating==='forgot'&&attempts<3?insertRetry(session.queue,session.index,task):session.queue.slice();
 const index=session.index+1;
 return {...state,reviews,assessmentHistory:[...priorHistory,event],lastPassage:task.id,session:{...session,queue,index,completed:index>=queue.length,undo:{eventId:event.id,previous,previousLastPassage:state.lastPassage,priorQueue:session.queue,priorIndex:session.index,passageId:task.id,day}}};
}
export function undoAssessment(state){
 const u=state.session?.undo;if(!u)return state;
 if(u.practice)return {...state,practiceHistory:(state.practiceHistory||[]).filter(event=>event.id!==u.eventId),lastPassage:u.previousLastPassage??null,session:{...state.session,queue:u.priorQueue,index:u.priorIndex,completed:false,undo:null}};
 const reviews=state.reviews.filter(r=>r.day!==u.day||r.passageId!==u.passageId);if(u.previous)reviews.push(u.previous);
 return {...state,reviews,assessmentHistory:(state.assessmentHistory||[]).filter(x=>x.id!==u.eventId),lastPassage:u.previousLastPassage===undefined?state.lastPassage:u.previousLastPassage,session:{...state.session,queue:u.priorQueue,index:u.priorIndex,completed:false,undo:null}};
}
export function updateGoals(state,settings,passages,day=localDay()){
 const updated={...state,settingsCustomized:true,settings:{...state.settings,...settings}};
 const tasks=dailyTasks(updated,passages,day);
 function replan(session){
  if(!session||session.mode!=='daily'||session.day!==day||session.completed)return session;
  const queue=[...tasks.reviewIds.filter(id=>!tasks.assessed.has(id)).map(id=>({id,kind:'review'})),...tasks.newIds.filter(id=>!tasks.assessed.has(id)).map(id=>({id,kind:'new'})),...[...tasks.retryIds].map(id=>({id,kind:'retry'}))];
  return {...session,queue,index:0,completed:queue.length===0,undo:null};
 }
 return {...updated,session:replan(state.session),parkedSession:replan(state.parkedSession)};
}
