import {migrateStudy} from './study-state.js';
import {validPlan} from './plan.js';
import {parsePdfCorpus} from './pdf-corpus.js';
const newKey='qihuang-study-v3',oldKey='qihuang-v1';
export function browserStorage(){try{return window.localStorage}catch{return null}}
export function validStudy(state,passages){
 if(!state||state.schemaVersion!==3||state.settingsCustomized!==undefined&&typeof state.settingsCustomized!=='boolean'||!state.settings||!['blank','first','keyword'].includes(state.settings.hint)||!validPlan({...state.settings,reviews:state.reviews},passages)||!Array.isArray(state.dictations))return false;
 const ids=new Set(passages.map(p=>p.id));if(state.assessmentHistory!==undefined&&(!Array.isArray(state.assessmentHistory)||state.assessmentHistory.length>10000||!state.assessmentHistory.every(e=>e&&typeof e.id==='string'&&e.id.length<=200&&validPlan({...state.settings,reviews:[e]},passages))||new Set(state.assessmentHistory.map(e=>e.id)).size!==state.assessmentHistory.length))return false;if(state.dictations.length>10000||!state.dictations.every(d=>d&&typeof d.date==='string'&&d.date.length<=100&&typeof d.answer==='string'&&d.answer.length<=5000&&Number.isInteger(d.distance)&&d.distance>=0&&Number.isInteger(d.total)&&d.total>=0&&(!d.passageId||ids.has(d.passageId))&&(!d.passageNumber||Number.isInteger(d.passageNumber))))return false;if(state.lastPassage!=null&&!ids.has(state.lastPassage))return false;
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
  const legacy=key===newKey?storage.getItem(oldKey):null;let message='';
  if(legacy!==null){try{const prior=JSON.parse(legacy);if(prior?.notes?.length||prior?.reviews?.length)message='发现旧版笔记或旧格式复习记录：原始数据仍保留并会包含在完整备份中，但尚未转换到当前学习记录。'}catch{message='旧版数据无法读取，原始数据未修改，请先备份并核对。'}}
  const saved=storage.getItem(key);if(saved!==null){const value=JSON.parse(saved);if(!validStudy(value,passages))throw Error();return {state:migrateStudy(value),readOnly:false,message}}
  const raw=key===newKey?storage.getItem(oldKey):null,old=raw===null?{}:JSON.parse(raw);if(!old||typeof old!=='object'||Array.isArray(old)||old.plan&&!validPlan(old.plan,passages)||old.history&&!Array.isArray(old.history))throw Error();
  const state=migrateStudy(old);if(!validStudy(state,passages))throw Error();return {state,readOnly:false,message};
 }catch{return {state:migrateStudy({}),readOnly:true}}
}
export function saveStudy(storage,state,passages,key=newKey){try{if(!validStudy(state,passages))return false;storage.setItem(key,JSON.stringify(state));return true}catch{return false}}

export const stablePdfStudyKey='qihuang-study-shanghan-chaiqin-v1';
export function corpusManifest(corpus){
 return JSON.stringify(corpus.passages.map(v=>[v.id,v.number,v.chapterId,v.chapterTitle,v.text]));
}
export function customEditionKey(corpus){
 const text=JSON.stringify([corpus.filename,corpusManifest(corpus)]);let hash=14695981039346656037n;
 for(let i=0;i<text.length;i++)hash=BigInt.asUintN(64,(hash^BigInt(text.charCodeAt(i)))*1099511628211n);
 return `qihuang-study-edition-${hash.toString(16).padStart(16,'0')}`;
}
export function loadCustomStudy(storage,corpus,raw){
 const key=customEditionKey(corpus),manifest=corpusManifest(corpus),failed=message=>({state:migrateStudy({}),readOnly:true,message});
 try{
  const saved=storage.getItem(key);
  if(saved!==null){const e=JSON.parse(saved),source=parsePdfCorpus(e.corpus);if(e?.format!=='qihuang-custom-study'||e.version!==1||e.filename!==corpus.filename||e.manifest!==manifest||source.filename!==corpus.filename||corpusManifest(source)!==manifest||!validStudy(e.state,corpus.passages))return failed('经典版本无法安全核对，已暂停保存。原数据未修改。');return {state:migrateStudy(e.state),readOnly:false};}
  const legacyKey=`qihuang-study-pdf-${corpus.id}`,legacy=storage.getItem(legacyKey);
  if(legacy===null){for(let i=0;i<storage.length;i++){const k=storage.key(i);if(k?.startsWith('qihuang-study-pdf-')||k?.startsWith('qihuang-study-edition-'))return failed('存在无法核对来源的旧记录，已暂停保存；请先备份并核对版本。')}return {state:migrateStudy({}),readOnly:false}}
  const parsed=JSON.parse(legacy);if(!validStudy(parsed,corpus.passages))return failed('旧版学习记录无法验证，原数据未修改。');
  const state=migrateStudy(parsed),value=JSON.stringify({format:'qihuang-custom-study',version:1,filename:corpus.filename,manifest,corpus:raw,state});
  storage.setItem(key,value);if(storage.getItem(key)!==value)throw Error();return {state,readOnly:false};
 }catch{return failed('经典记录读取或迁移失败，原数据未修改。请检查空间并备份。')}
}
export function saveCustomStudy(storage,state,corpus,raw){
 try{if(!validStudy(state,corpus.passages))return false;const key=customEditionKey(corpus),manifest=corpusManifest(corpus),old=storage.getItem(key);let source=raw;if(old!==null){const e=JSON.parse(old),prior=parsePdfCorpus(e.corpus);if(e?.format!=='qihuang-custom-study'||e.version!==1||e.filename!==corpus.filename||e.manifest!==manifest||prior.filename!==corpus.filename||corpusManifest(prior)!==manifest||!validStudy(e.state,corpus.passages))return false;source=e.corpus}storage.setItem(key,JSON.stringify({format:'qihuang-custom-study',version:1,filename:corpus.filename,manifest,corpus:source,state}));return true}catch{return false}
}
export function loadStablePdfStudy(storage,corpus,reference){
 const manifest=corpusManifest(corpus),expected=corpusManifest(reference);
 const failed=message=>({state:migrateStudy({}),readOnly:true,message});
 try{
  if(corpus.filename!==reference.filename||manifest!==expected)return failed('经典内容或条文顺序与已知版本不同，无法安全对应学习记录。原数据未修改，请先备份并核对版本。');
  const existing=storage.getItem(stablePdfStudyKey);
  if(existing!==null){
   const envelope=JSON.parse(existing);
   if(envelope?.format!=='qihuang-edition-study'||envelope.version!==1||envelope.manifest!==manifest||!validStudy(envelope.state,corpus.passages))return failed('经典版本或学习数据无法安全验证，已暂停保存。原数据未修改，请导出备份。');
   return {state:migrateStudy(envelope.state),readOnly:false};
  }
  const candidates=[...new Set([`qihuang-study-pdf-${corpus.id}`,`qihuang-study-pdf-${reference.id}`])].filter(key=>storage.getItem(key)!==null);
  if(typeof storage.length==='number'&&typeof storage.key==='function'){
   const verified=new Set();for(let i=0;i<storage.length;i++){const key=storage.key(i);if(key?.startsWith('qihuang-study-edition-')){const e=JSON.parse(storage.getItem(key)),c=parsePdfCorpus(e.corpus);if(e.format!=='qihuang-custom-study'||e.version!==1||e.filename!==c.filename||e.manifest!==corpusManifest(c)||customEditionKey(c)!==key||!validStudy(e.state,c.passages))throw Error();verified.add(`qihuang-study-pdf-${c.id}`)}}
   for(let i=0;i<storage.length;i++){const key=storage.key(i);if(key?.startsWith('qihuang-study-pdf-')&&!candidates.includes(key)&&!verified.has(key))return failed('发现无法核对来源的旧版学习记录，已暂停迁移。原记录未修改，请先导出备份并核对经典版本。')}
  }
  if(candidates.length>1&&storage.getItem(candidates[0])!==storage.getItem(candidates[1]))return failed('发现多份不同的旧版学习记录，已暂停自动迁移。原记录未修改，请先备份并核对。');
  if(!candidates.length)return {state:migrateStudy({}),readOnly:false};
  const original=storage.getItem(candidates[0]),parsed=JSON.parse(original);
  if(!validStudy(parsed,corpus.passages))return failed('旧版学习记录无法验证，已暂停迁移。原记录未修改，请先备份。');
  const state=migrateStudy(parsed);
  if(!validStudy(state,corpus.passages))return failed('旧版学习记录迁移验证失败，原记录未修改。');
  const migrated=JSON.stringify({format:'qihuang-edition-study',version:1,manifest,state});
  storage.setItem(stablePdfStudyKey,migrated);
  if(storage.getItem(stablePdfStudyKey)!==migrated)throw Error('写入验证失败');
  return {state,readOnly:false};
 }catch{return failed('学习记录读取或迁移失败，原数据未修改。请检查本地存储空间并导出备份。')}
}
export function saveStablePdfStudy(storage,state,corpus){
 try{
  if(!validStudy(state,corpus.passages))return false;
  const manifest=corpusManifest(corpus),raw=storage.getItem(stablePdfStudyKey);
  if(raw!==null){const current=JSON.parse(raw);if(current?.format!=='qihuang-edition-study'||current.version!==1||current.manifest!==manifest||!validStudy(current.state,corpus.passages))return false}
  storage.setItem(stablePdfStudyKey,JSON.stringify({format:'qihuang-edition-study',version:1,manifest,state}));return true;
 }catch{return false}
}
