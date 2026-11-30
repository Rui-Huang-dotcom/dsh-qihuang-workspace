import {validPlan} from './plan.js';
const MAX_IMPORT_BYTES = 16_000_000;
export function parseBackup(raw, passages) {
 if (new TextEncoder().encode(raw).length > MAX_IMPORT_BYTES) throw Error('备份文件过大');
 const value=JSON.parse(raw);
 if (!value || value.format!=='qihuang-backup' || ![1,2].includes(value.version) || !Array.isArray(value.history) || value.history.length>10000) throw Error('备份格式不正确');
 const ids=new Set(passages.map(p=>p.id));
 const history=value.history.map(x=>{
  if(!x || typeof x.date!=='string' || x.date.length>100 || typeof x.answer!=='string' || x.answer.length>5000 || !Number.isInteger(x.distance) || x.distance<0 || !Number.isInteger(x.total) || x.total<0 || (x.passageId!==undefined && !ids.has(x.passageId)) || (x.passageNumber!==undefined && !Number.isInteger(x.passageNumber))) throw Error('备份包含无效记录');
  return {date:x.date,answer:x.answer,distance:x.distance,total:x.total,...(x.passageId?{passageId:x.passageId}:{}),...(x.passageNumber?{passageNumber:x.passageNumber}:{})};
 });
 if(value.lastPassage!==undefined && !ids.has(value.lastPassage))throw Error('备份中的条文不存在');
 if(value.version===2 && !validPlan(value.plan,passages))throw Error('备份中的学习计划无效');
 return {history,lastPassage:value.lastPassage,...(value.version===2?{plan:value.plan}:{})};
}
export function makeBackup(data){
 return JSON.stringify({format:'qihuang-backup',version:2,plan:{newCount:data.plan?.newCount??2,reviewCount:data.plan?.reviewCount??3,reviews:(data.plan?.reviews||[]).map(({passageId,day,rating,updatedAt})=>({passageId,day,rating,updatedAt}))},history:(Array.isArray(data.history)?data.history:[]).map(({date,answer,distance,total,passageId,passageNumber})=>({date,answer,distance,total,...(passageId?{passageId}:{}),...(passageNumber?{passageNumber}:{})})),...(data.lastPassage?{lastPassage:data.lastPassage}:{})},null,2);
}
export function mergeHistory(existing, incoming){
 const key=x=>JSON.stringify([x.date,x.answer,x.distance,x.total,x.passageId||'',x.passageNumber||0]);
 const seen=new Set(existing.map(key));const added=[];for(const item of incoming){const id=key(item);if(!seen.has(id)){seen.add(id);added.push(item)}}
 return [...existing,...added];
}
