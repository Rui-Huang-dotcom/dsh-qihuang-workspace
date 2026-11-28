import {addDays} from './plan.js';

// A review day counts once even when a passage is retried several times.
export function scheduleReview(history,passageId,rating,day){
 if(!['forgot','uncertain','remembered'].includes(rating))throw Error('无效的自评');
 let streak=0;
 if(rating==='remembered'&&!history.some(entry=>entry.passageId===passageId&&entry.day===day&&entry.rating==='forgot')){
  const byDay=new Map(),resetDays=new Set();
  for(const entry of history){
   if(entry.passageId!==passageId||entry.day>=day)continue;
   if(entry.rating==='forgot')resetDays.add(entry.day);
   const previous=byDay.get(entry.day);
   if(!previous||entry.updatedAt>previous.updatedAt)byDay.set(entry.day,entry);
  }
  for(const entry of [...byDay.values()].sort((a,b)=>b.day.localeCompare(a.day))){
   if(entry.rating!=='remembered')break;
   streak++;
   if(resetDays.has(entry.day))break;
  }
 }
 const intervals=[1,3,7,14,30];
 const interval=rating==='remembered'?intervals[Math.min(streak,intervals.length-1)]:1;
 return {interval,due:addDays(day,interval)};
}

export function insertRetry(queue,index,task){
 const next=queue.slice();
 if(!next.slice(index+1).some(item=>item.id===task.id))next.splice(Math.min(index+4,next.length),0,{...task,kind:'retry'});
 return next;
}
