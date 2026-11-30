import {loadStudy,loadStablePdfStudy,corpusManifest,stablePdfStudyKey,validStudy,customEditionKey} from './study-storage.js';
import {previewStudyImport,maxStudyBackupBytes} from './study-backup.js';
import {parsePdfCorpus} from './pdf-corpus.js';

const workspaceSnapshotKey='qihuang-pre-restore-snapshot-v1';
const workspaceCorpusKey='qihuang-local-pdf-corpus-v1',workspaceSelectionKey='qihuang-selected-corpus-v1';
const isWorkspaceKey=key=>['qihuang-v1','qihuang-study-v3',stablePdfStudyKey,workspaceCorpusKey,workspaceSelectionKey].includes(key)||/^qihuang-study-pdf-[a-f0-9]{64}$/.test(key)||/^qihuang-study-edition-[a-f0-9]{16}$/.test(key);
function workspaceMemory(entries){const data=new Map(Object.entries(entries));return {get length(){return data.size},key:i=>[...data.keys()][i]??null,getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v),removeItem:k=>data.delete(k)}}
function workspaceEntries(storage){const entries=Object.create(null);for(let i=0;i<storage.length;i++){const key=storage.key(i);if(key&&isWorkspaceKey(key))entries[key]=storage.getItem(key)}return entries}
function validateWorkspaceEntries(entries,sample,reference){
 if(!entries||typeof entries!=='object'||Array.isArray(entries))throw Error('备份内容无效');
 for(const [key,value] of Object.entries(entries))if(!isWorkspaceKey(key)||typeof value!=='string')throw Error('备份包含不支持的数据');
 const selected=entries[workspaceSelectionKey];if(selected!==undefined&&!['pdf','sample'].includes(selected))throw Error('经典版本选择无效');
 const local=entries[workspaceCorpusKey]!==undefined?parsePdfCorpus(entries[workspaceCorpusKey]):reference;
 const isReference=local.filename===reference.filename&&corpusManifest(local)===corpusManifest(reference);
 if(!isReference&&local.id===reference.id)throw Error('备份中的经典内容与已知版本不一致，无法安全恢复');
 const sampleStore=workspaceMemory(entries),sampleLoaded=loadStudy(sampleStore,sample);if(sampleLoaded.readOnly)throw Error('备份中的旧版学习记录无效');
 if(entries['qihuang-v1']!==undefined){const old=loadStudy(workspaceMemory({'qihuang-v1':entries['qihuang-v1']}),sample);if(old.readOnly)throw Error('备份中的旧版记录无效')}
 const customs=[];for(const [key,value] of Object.entries(entries))if(key.startsWith('qihuang-study-edition-')){const e=JSON.parse(value),c=parsePdfCorpus(e.corpus);if(e.format!=='qihuang-custom-study'||e.version!==1||e.filename!==c.filename||e.manifest!==corpusManifest(c)||customEditionKey(c)!==key||!validStudy(e.state,c.passages))throw Error('其他经典版本的学习记录无效');customs.push({key,corpus:c,raw:e.corpus,state:e.state})}
 const unverified=[];const pdfIds=new Map([[reference.id,reference],[local.id,local],...customs.map(x=>[x.corpus.id,x.corpus])]);for(const [key,value] of Object.entries(entries)){
  if(key.startsWith('qihuang-study-pdf-')){const id=key.slice('qihuang-study-pdf-'.length),c=pdfIds.get(id);if(!c){unverified.push(key);continue}let state;try{state=JSON.parse(value)}catch{throw Error('备份中的学习记录无法读取')}if(!validStudy(state,c.passages))throw Error('备份中的学习记录无效')}
 }
 const referenceEntries={...entries};for(const key of Object.keys(referenceEntries))if(key.startsWith('qihuang-study-edition-')||key.startsWith('qihuang-study-pdf-')&&key!==`qihuang-study-pdf-${reference.id}`&&!(isReference&&key===`qihuang-study-pdf-${local.id}`))delete referenceEntries[key];
 const pdfLoaded=loadStablePdfStudy(workspaceMemory(referenceEntries),reference,reference);if(pdfLoaded.readOnly)throw Error(pdfLoaded.message);
 const customKey=`qihuang-study-pdf-${local.id}`,customLoaded=!isReference?loadStudy(sampleStore,local.passages,customKey):null;if(customLoaded?.readOnly)throw Error('其他经典版本的学习记录无效');
 if(!isReference&&entries[customKey]!==undefined&&!customs.some(x=>x.key===customEditionKey(local)))customs.push({key:customEditionKey(local),corpus:local,raw:entries[workspaceCorpusKey],state:customLoaded.state});
 return {sample:sampleLoaded.state,pdf:pdfLoaded.state,local,customs,unverified,hasSample:entries['qihuang-v1']!==undefined||entries['qihuang-study-v3']!==undefined,hasPdf:entries[stablePdfStudyKey]!==undefined||entries[`qihuang-study-pdf-${reference.id}`]!==undefined||isReference&&entries[customKey]!==undefined};
}
export function exportWorkspaceBackup(storage,sample,reference){
 const entries=workspaceEntries(storage);validateWorkspaceEntries(entries,sample,reference);
 if(entries[workspaceSelectionKey]===undefined)entries[workspaceSelectionKey]=entries['qihuang-study-v3']!==undefined||entries['qihuang-v1']!==undefined?'sample':'pdf';
 const manifests={sample:corpusManifest({passages:sample}),pdf:corpusManifest(reference)};
 const raw=JSON.stringify({format:'qihuang-workspace',version:1,manifests,entries},null,2);if(new TextEncoder().encode(raw).length>maxStudyBackupBytes)throw Error('完整备份过大，无法安全导出');return raw;
}
export function previewWorkspaceImport(raw,storage,sample,reference,mode='merge'){
 if(new TextEncoder().encode(raw).length>maxStudyBackupBytes)throw Error('备份文件过大');
 const value=JSON.parse(raw);if(value?.format!=='qihuang-workspace'||value.version!==1||!['merge','restore'].includes(mode))throw Error('不支持的完整备份格式');
 if(value.manifests?.sample!==corpusManifest({passages:sample})||value.manifests?.pdf!==corpusManifest(reference))throw Error('备份中的经典来源、条文内容或顺序不匹配，无法安全恢复');
 const incoming=validateWorkspaceEntries(value.entries,sample,reference),currentEntries=workspaceEntries(storage),current=validateWorkspaceEntries(currentEntries,sample,reference),writes=Object.create(null);
 if(value.entries['qihuang-v1']!==undefined&&currentEntries['qihuang-v1']!==undefined&&value.entries['qihuang-v1']!==currentEntries['qihuang-v1'])throw Error('两份旧版原始记录不同，无法安全合并旧版笔记；原数据未修改，请保留备份并核对。');
 for(const key of incoming.unverified)if(currentEntries[key]!==undefined&&currentEntries[key]!==value.entries[key])throw Error('存在无法核对来源且内容不同的旧记录，已停止导入；原数据未修改。');
 for(const item of incoming.customs){
  const existing=current.customs.find(x=>x.key===item.key);
  if(existing&&(existing.corpus.filename!==item.corpus.filename||corpusManifest(existing.corpus)!==corpusManifest(item.corpus)))throw Error('经典版本标识冲突，无法安全恢复');
  const oldState=existing?.state||loadStudy(workspaceMemory({}),item.corpus.passages,`qihuang-study-pdf-${item.corpus.id}`).state;
  const merged=mode==='merge'?previewStudyImport(JSON.stringify({...item.state,format:'qihuang-study',version:3,corpusId:'custom'}),oldState,item.corpus.passages,'custom').next:null;
  const next=mode==='restore'?item.state:{...merged,settings:oldState.settings,settingsCustomized:oldState.settingsCustomized,session:oldState.session??null,parkedSession:oldState.parkedSession??null};
  if(!validStudy(next,item.corpus.passages))throw Error('其他经典版本的学习记录无效');
  writes[item.key]=JSON.stringify({format:'qihuang-custom-study',version:1,filename:item.corpus.filename,manifest:corpusManifest(item.corpus),corpus:item.raw,state:next});
 }

 for(const [name,has,list,oldState,newState,key] of [['sample',incoming.hasSample,sample,current.sample,incoming.sample,'qihuang-study-v3'],['pdf',incoming.hasPdf,reference.passages,current.pdf,incoming.pdf,stablePdfStudyKey]]){
  if(!has)continue;
  const merged=mode==='merge'?previewStudyImport(JSON.stringify({...newState,format:'qihuang-study',version:3,corpusId:name}),oldState,list,name).next:null;
  const next=mode==='restore'?newState:{...merged,settings:oldState.settings,settingsCustomized:oldState.settingsCustomized,session:oldState.session??null,parkedSession:oldState.parkedSession??null};
  if(!validStudy(next,list))throw Error('合并后的学习记录无效');
  writes[key]=name==='pdf'?JSON.stringify({format:'qihuang-edition-study',version:1,manifest:corpusManifest(reference),state:next}):JSON.stringify(next);
 }
 for(const key of ['qihuang-v1',...Object.keys(value.entries).filter(k=>k.startsWith('qihuang-study-pdf-'))])if(value.entries[key]!==undefined&&currentEntries[key]===undefined&&writes[key]===undefined)writes[key]=value.entries[key];
 if(mode==='restore'&&value.entries[workspaceCorpusKey]!==undefined&&currentEntries[workspaceCorpusKey]!==undefined&&(current.local.filename!==incoming.local.filename||corpusManifest(current.local)!==corpusManifest(incoming.local))&&current.customs.length)throw Error('当前已有不同来源的本地经典，请先导出备份并核对版本。');
 if(mode==='restore')for(const key of [workspaceCorpusKey,workspaceSelectionKey])if(value.entries[key]!==undefined)writes[key]=value.entries[key];
 return {mode,writes,unverified:incoming.unverified.length,versions:[...(incoming.hasSample?['旧版示例']:[]),...(incoming.hasPdf?['398 条版本']:[]),...incoming.customs.map(x=>`本地经典：${x.corpus.filename}`)],assessments:(incoming.hasSample?incoming.sample.assessmentHistory.length:0)+(incoming.hasPdf?incoming.pdf.assessmentHistory.length:0)+incoming.customs.reduce((n,x)=>n+(x.state.assessmentHistory||[]).length,0),dictations:(incoming.hasSample?incoming.sample.dictations.length:0)+(incoming.hasPdf?incoming.pdf.dictations.length:0)+incoming.customs.reduce((n,x)=>n+x.state.dictations.length,0),practice:(incoming.hasSample?incoming.sample.practiceHistory.length:0)+(incoming.hasPdf?incoming.pdf.practiceHistory.length:0)+incoming.customs.reduce((n,x)=>n+(x.state.practiceHistory||[]).length,0)};
}
export function applyWorkspaceImport(storage,preview){
 const before=Object.create(null);for(const key of Object.keys(preview.writes))before[key]=storage.getItem(key);
 if(Object.keys(preview.writes).length){
  const snapshot=JSON.stringify({format:'qihuang-restore-snapshot',version:1,entries:before});
  if(new TextEncoder().encode(snapshot).length>maxStudyBackupBytes)throw Error('本地快照过大，无法安全恢复，请先导出备份');
  try{storage.setItem(workspaceSnapshotKey,snapshot);if(storage.getItem(workspaceSnapshotKey)!==snapshot)throw Error()}catch{throw Error('无法创建恢复前快照，请检查存储空间并先导出备份')}
 }
 try{for(const [key,value] of Object.entries(preview.writes))if(value===null)storage.removeItem(key);else storage.setItem(key,value)}catch{
  let rollback=true;for(const [key,value] of Object.entries(before))try{if(value===null)storage.removeItem(key);else storage.setItem(key,value)}catch{rollback=false}
  throw Error(rollback?'导入失败，原数据已恢复；请检查存储空间':'导入失败且无法自动回滚，请保留数据并从恢复前快照或导出备份恢复');
 }
}
export function previewWorkspaceSnapshot(storage,sample,reference){
 const raw=storage.getItem(workspaceSnapshotKey);if(!raw)throw Error('没有可恢复的本地快照');
 const value=JSON.parse(raw);if(value?.format!=='qihuang-restore-snapshot'||value.version!==1||!value.entries||typeof value.entries!=='object'||Array.isArray(value.entries))throw Error('本地快照无效');
 const combined=workspaceEntries(storage),writes=Object.create(null);
 for(const [key,entry] of Object.entries(value.entries)){if(!isWorkspaceKey(key)||entry!==null&&typeof entry!=='string')throw Error('本地快照无效');writes[key]=entry;if(entry===null)delete combined[key];else combined[key]=entry}
 validateWorkspaceEntries(combined,sample,reference);
 return {mode:'restore',writes};
}
