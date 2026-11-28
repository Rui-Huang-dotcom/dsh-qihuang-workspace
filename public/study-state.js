import {localDay,addDays,planForDay,defaultGoals} from './plan.js';
import {scheduleReview,insertRetry} from './scheduler.js';

// Keep old self-assessments and dictation records when moving to session-based study.
export function migrateStudy(old={}) {
 if(old.schemaVersion===3)return {...old,settingsCustomized:old.settingsCustomized??true,assessmentHistory:old.assessmentHistory||old.reviews.map(r=>({...r,id:`legacy:${r.day}:${r.passageId}`})),practiceHistory:old.practiceHistory||[]};
 const plan=old.plan||{...defaultGoals,reviews:[]};
 return {schemaVersion:3,settingsCustomized:Boolean(old.plan),settings:{newCount:plan.newCount,reviewCount:plan.reviewCount,hint:'blank'},reviews:(plan.reviews||[]).map(r=>({...r,kind:'legacy'})),assessmentHistory:(plan.reviews||[]).map(r=>({...r,id:`legacy:${r.day}:${r.passageId}`,kind:'legacy'})),practiceHistory:[],dictations:old.history||[],lastPassage:old.lastPassage||null,session:null};
}
export function dailyTasks(state,passages,day=localDay()){
 const plan={...state.settings,reviews:state.reviews};
 return planForDay(passages,plan,day);
}
export function startSession(state,passages,day=localDay()){
 if(state.session&&(state.session.mode==='daily'||state.session.mode===undefined)&&state.session.day===day&&!state.session.completed)return state;
 if(state.parkedSession&&state.parkedSession.day===day){const completed=dailyTasks(state,passages,day).done;const old=state.parkedSession;const remaining=old.queue.slice(old.index).filter(x=>x.kind==='retry'?state.reviews.some(r=>r.day===day&&r.passageId===x.id&&r.rating==='forgot'):!completed.has(x.id));return {...state,parkedSession:null,session:{...old,queue:remaining,index:0,completed:remaining.length===0,undo:null}};}
 const tasks=dailyTasks(state,passages,day);
 const queue=[...tasks.reviewIds.filter(id=>!tasks.done.has(id)).map(id=>({id,kind:'review'})),...tasks.newIds.filter(id=>!tasks.done.has(id)).map(id=>({id,kind:'new'}))];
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
 const entry={passageId:task.id,day,rating,kind:task.kind==='retry'?(previous?.kind||'review'):task.kind,updatedAt:now.toISOString(),...scheduleReview([...state.reviews,...(state.assessmentHistory||[])],task.id,rating,day)};
 const event={...entry,id:`${entry.updatedAt}:${task.id}:${Math.random().toString(36).slice(2)}`};
 const reviews=[...state.reviews.filter(r=>r.day!==day||r.passageId!==task.id),entry];
 const queue=rating==='forgot'?insertRetry(session.queue,session.index,task):session.queue.slice();
 const index=session.index+1;
 return {...state,reviews,assessmentHistory:[...(state.assessmentHistory||[]),event],lastPassage:task.id,session:{...session,queue,index,completed:index>=queue.length,undo:{eventId:event.id,previous,previousLastPassage:state.lastPassage,priorQueue:session.queue,priorIndex:session.index,passageId:task.id,day}}};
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
  const retries=session.queue.slice(session.index).filter(x=>x.kind==='retry'&&state.reviews.some(r=>r.day===day&&r.passageId===x.id&&r.rating==='forgot'));
  const retryIds=new Set(retries.map(x=>x.id));
  const queue=[...tasks.reviewIds.filter(id=>!tasks.done.has(id)&&!retryIds.has(id)).map(id=>({id,kind:'review'})),...tasks.newIds.filter(id=>!tasks.done.has(id)&&!retryIds.has(id)).map(id=>({id,kind:'new'})),...retries];
  return {...session,queue,index:0,completed:queue.length===0,undo:null};
 }
 return {...updated,session:replan(state.session),parkedSession:replan(state.parkedSession)};
}
