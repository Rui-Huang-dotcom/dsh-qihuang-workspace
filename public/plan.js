export const defaultGoals={newCount:2,reviewCount:3};
export function localDay(now=new Date()) {return `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')}`}
export function addDays(day,days){const d=new Date(`${day}T12:00:00Z`);d.setUTCDate(d.getUTCDate()+days);return d.toISOString().slice(0,10)}
export function reviewDue(review){
 const due=review.due;
 if(typeof due==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(due)){const time=Date.parse(`${due}T12:00:00Z`);if(!Number.isNaN(time)&&new Date(time).toISOString().slice(0,10)===due)return due}
 return addDays(review.day,review.rating==='remembered'?3:1);
}
export function validPlan(plan,passages){
 if(!plan || !Number.isInteger(plan.newCount)||plan.newCount<0||plan.newCount>20||!Number.isInteger(plan.reviewCount)||plan.reviewCount<0||plan.reviewCount>20||!Array.isArray(plan.reviews)||plan.reviews.length>10000)return false;
 const ids=new Set(passages.map(p=>p.id));const keys=new Set();
 return plan.reviews.every(r=>{const valid=r&&ids.has(r.passageId)&&/^\d{4}-\d{2}-\d{2}$/.test(r.day)&&!Number.isNaN(Date.parse(`${r.day}T12:00:00Z`))&&new Date(`${r.day}T12:00:00Z`).toISOString().slice(0,10)===r.day&&['remembered','uncertain','forgot'].includes(r.rating)&&typeof r.updatedAt==='string'&&!Number.isNaN(Date.parse(r.updatedAt))&&!keys.has(`${r.day}/${r.passageId}`);if(valid)keys.add(`${r.day}/${r.passageId}`);return valid});
}
export function planForDay(passages,plan,day){
 const entries=plan.reviews.filter(r=>r.day<=day);const today=entries.filter(r=>r.day===day);const before=entries.filter(r=>r.day<day);const previous=new Map();for(const r of before)if(!previous.has(r.passageId)||previous.get(r.passageId).day<r.day)previous.set(r.passageId,r);
 const firstToday=today.filter(r=>!previous.has(r.passageId)).map(r=>r.passageId);const reviewToday=today.filter(r=>previous.has(r.passageId)).map(r=>r.passageId);const used=new Set(entries.map(r=>r.passageId));
 const fresh=passages.filter(p=>!used.has(p.id)).map(p=>p.id).slice(0,Math.max(0,plan.newCount-firstToday.length));
 const due=passages.filter(p=>{const r=previous.get(p.id);return r&&!reviewToday.includes(p.id)&&reviewDue(r)<=day}).sort((a,b)=>reviewDue(previous.get(a.id)).localeCompare(reviewDue(previous.get(b.id)))||a.number-b.number).map(p=>p.id).slice(0,Math.max(0,plan.reviewCount-reviewToday.length));
 return {newIds:[...firstToday,...fresh],reviewIds:[...reviewToday,...due],done:new Set(today.map(r=>r.passageId))};
}
export function mergeReviews(existing,incoming){const map=new Map(existing.map(r=>[`${r.day}/${r.passageId}`,r]));for(const r of incoming){const key=`${r.day}/${r.passageId}`,old=map.get(key);if(!old||Date.parse(r.updatedAt)>Date.parse(old.updatedAt))map.set(key,r)}return [...map.values()]}
