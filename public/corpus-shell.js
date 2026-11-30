import {parsePdfCorpus} from './pdf-corpus.js';
import {createStudyView} from './study-view.js';
import {loadStudy,saveStudy,loadStablePdfStudy,saveStablePdfStudy,stablePdfStudyKey,corpusManifest,loadCustomStudy,saveCustomStudy} from './study-storage.js';
import {bundledPdfRaw} from './bundled-corpus.js';
import {sampleEditionManifest} from './sample-edition-reference.js';
import {exportWorkspaceBackup,previewWorkspaceImport,applyWorkspaceImport,previewWorkspaceSnapshot} from './workspace-backup.js';
const corpusKey='qihuang-local-pdf-corpus-v1',selectionKey='qihuang-selected-corpus-v1';
export function createCorpusShell(React,{storage,passages,chapter,source,CompanionPanel}){
 const h=React.createElement;
 return function CorpusShell(){
  const [raw]=React.useState(()=>{try{const stored=storage?.getItem(corpusKey);return stored!==null&&stored!==undefined?stored:storage?.getItem(selectionKey)==='pdf'?'':bundledPdfRaw}catch{return ''}});
  const [selected,setSelected]=React.useState(()=>{try{const saved=storage?.getItem(selectionKey);if(saved==='pdf'||saved==='sample')return saved;return storage?.getItem('qihuang-study-v3')!==null||storage?.getItem('qihuang-v1')!==null?'sample':'pdf'}catch{return 'sample'}});
  const [selectionError,setSelectionError]=React.useState('');
  let corpus;try{corpus=raw?parsePdfCorpus(raw):null}catch{corpus=null}
  const active=selected==='pdf'&&corpus?corpus:null;const list=active?active.passages:passages;
  const referencePdf=parsePdfCorpus(bundledPdfRaw);const knownPdf=active&&active.filename===referencePdf.filename&&corpusManifest(active)===corpusManifest(referencePdf);
  const loaded=React.useMemo(()=>{if(active){if(knownPdf)return loadStablePdfStudy(storage,active,referencePdf);return loadCustomStudy(storage,active,raw)}const sample=loadStudy(storage,list);return corpusManifest({passages})===sampleEditionManifest?sample:{...sample,readOnly:true,message:'旧版示例的条文内容或顺序发生变化，无法安全对应学习记录。原数据未修改，请核对版本。'}},[active?.id,raw,storage]);
  const save=React.useCallback(next=>!loaded.readOnly&&(active?(knownPdf?saveStablePdfStudy(storage,next,active):saveCustomStudy(storage,next,active,raw)):saveStudy(storage,next,list)),[loaded.readOnly,active?.id,raw,storage]);
  const View=React.useMemo(()=>{
   function EditionControl(){
    const [message,setMessage]=React.useState('');
    if(!corpus)return null;
    function change(){try{const next=active?'sample':'pdf';if(next==='pdf'&&storage.getItem(corpusKey)===null)storage.setItem(corpusKey,raw);storage.setItem(selectionKey,next);setSelected(next)}catch{setMessage('切换失败，请检查本地存储。')}}
    return h('section',null,h('h2',null,'经典版本'),h('p',null,active?'当前为 398 条版本。旧版示例和它的记录仍单独保留。':'当前为旧版示例。切换至 398 条版本后，两版记录分别保存，不自动对应。'),h('button',{type:'button',onClick:change},active?'查看旧版示例':'使用 398 条版本'),h('p',{role:'status'},message));
   }
   const reference=parsePdfCorpus(bundledPdfRaw);
   function verifySample(){if(corpusManifest({passages})!==sampleEditionManifest)throw Error('旧版示例的条文内容或顺序发生变化，无法安全处理备份')}
   const WorkspaceBackup={
    compatibleIds:knownPdf?[reference.id]:[],
    export:()=>{verifySample();return exportWorkspaceBackup(storage,passages,reference)},
    preview:(raw,mode)=>{verifySample();return previewWorkspaceImport(raw,storage,passages,reference,mode)},
    wrapLegacy:state=>JSON.stringify({format:'qihuang-workspace',version:1,manifests:{sample:corpusManifest({passages}),pdf:corpusManifest(reference)},entries:active?(knownPdf?{[stablePdfStudyKey]:JSON.stringify({format:'qihuang-edition-study',version:1,manifest:corpusManifest(reference),state})}:{[`qihuang-study-pdf-${active.id}`]:JSON.stringify(state),[corpusKey]:raw,[selectionKey]:'pdf'}):{'qihuang-study-v3':JSON.stringify(state)}}),
    snapshot:()=>{verifySample();return previewWorkspaceSnapshot(storage,passages,reference)},
    apply:(raw,mode)=>{verifySample();const preview=mode==='snapshot'?previewWorkspaceSnapshot(storage,passages,reference):previewWorkspaceImport(raw,storage,passages,reference,mode);applyWorkspaceImport(storage,preview);const result=active?(knownPdf?loadStablePdfStudy(storage,active,reference):loadCustomStudy(storage,active,raw)):loadStudy(storage,passages);if(result.readOnly)throw Error(result.message||'恢复后无法读取学习记录');return result.state}
   };
   return createStudyView(React,{passages:list,chapter:active?'伤寒论':chapter,source,save,CompanionPanel,EditionControl,WorkspaceBackup,corpusId:active?.id||'builtin'});
  },[active?.id,save]);
  if(selected==='pdf'&&!corpus)return h('div',{role:'alert'},h('p',null,'本地 PDF 数据缺失或无法读取，已暂停进入学习。原有数据和学习记录未被覆盖，请先备份本地学习数据。'),h('button',{type:'button',onClick:()=>{try{storage.setItem(selectionKey,'sample');setSelected('sample');setSelectionError('')}catch{setSelectionError('无法保存版本选择')}}},'使用内置示例'),selectionError&&h('p',null,selectionError));
  return h(React.Fragment,null,raw&&!corpus&&h('p',{role:'alert'},'本地 PDF 数据无法读取，原数据未被覆盖；请先备份本地学习数据。'),(loaded.readOnly||loaded.message)&&h('p',{role:'alert'},loaded.message||'已有数据无法读取，已暂停保存，请先备份本地学习数据。'),h(View,{key:active?.id||'sample',initialState:loaded.state,readOnly:loaded.readOnly}));
 };
}
