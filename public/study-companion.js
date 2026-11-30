import {renderMarkdown} from './markdown.js';
const labels={explain:'理解原文',memory:'帮我记忆',quiz:'考考我',guide:'AI 引导式研习',scenario:'经典情境推演'};
const interactive=['quiz','guide','scenario'];
const common='仅供经典学习与学术研习，不提供针对个人的诊断、治疗、用药或处方建议。区分原文、解释和推测；不编造出处、医家观点或历史资料，信息不足或存在争议时明确说明。回答简洁，避免复杂表格。';
const templates={
 explain:'请用短段落和必要的小标题简洁解释原文大意、重要中医术语及条文内部逻辑，区分原文与解释，避免无意义的长表格。区分经典语境和现代医学中的不同含义，存在争议或不确定时明确说明，不编造出处或医家观点，不提供个人诊疗建议。',
 memory:'请帮助我更容易地记住这条原文。\n要求：\n1. 按照原文的结构，把内容拆分成容易记忆的几个部分。\n2. 找出关键的逻辑关系或文字顺序。\n3. 提取关键字、记忆顺序和容易遗漏或背错的字词，提供自然的记忆线索，避免牵强的谐音。\n4. 如果强行编口诀会改变原意，就不要编造，改用结构化记忆提示。\n5. 明确区分原文和你生成的记忆辅助内容。\n6. 不要擅自改变原文中的否定、条件、可能性及关键术语。\n7. 目标是帮助我准确背出原文，而不是用口诀代替原文。\n优先使用编号、关键词和分段提示，不强行使用表格，不做机械字数统计或复杂符号，尽量简洁。',
 quiz:'请根据原文提出一道能够检验我是否真正理解文字含义的问题。\n要求：\n1. 优先考查原文的条件、逻辑关系或容易误读的措辞。\n2. 一次只提出一道题。\n3. 先不要告诉我答案或解析；问题简洁清楚，反馈用简短段落或列表。\n4. 等我作答后，再根据原文给予反馈。\n5. 指出能够支持判断的原文证据。\n6. 明确区分原文支持、原文反驳和证据不足。\n7. 不要编造原文不存在的依据。\n8. 等用户作答后，依据原文反馈正确、遗漏和偏差，简短补充并询问是否继续；只有用户同意才出下一道不同的问题。用户转问其他话题时正常回答，意图不明时先询问。只进行经典文本理解练习，不涉及个人诊疗建议。'
};
templates.memory+='最后给出一个适合立即口头回忆的小练习。';
templates.guide='请作为耐心严谨的中医经典导学老师，引导初学者逐步理解当前条文。不要一开始输出完整答案，先提出一个简短的问题并等待回答；根据回答给予提示、解释和下一步引导，一次只推进一个学习步骤。逐步覆盖关键术语、原文结构、条件和逻辑关系、容易误解的表述与整体理解。不要机械连续考试、自问自答或过度夸赞；基本理解后简要总结，并允许结束或继续追问。用户转问其他问题时正常回答。';
templates.scenario='请围绕当前条文设计一个简短、生动、明确标记为虚构的古代经典学习情境，用于文本理解练习，不是真实诊疗或真实历史医案。先展示情境并提出一个思考问题，等待用户回答后再反馈和继续推演，不要立即给出完整分析。引导识别相关信息、经典术语和条件，判断原文依据、证据不足与过度推断。不要编造经典引文、作者、医家观点或出处，不提供真实患者的诊断、治疗、处方或用药建议。用户转问其他问题时正常回答。';
export function buildStudyPrompt({passages,verse,chapter,kind,question=''}){
 if(!verse||!passages.some(p=>p.id===verse.id))throw Error('当前条文不可用');
 if(kind!=='free'&&!templates[kind])throw Error('未知提问类型');
 if(kind==='free'&&!question.trim())throw Error('请输入问题');
 let adjacent='';const index=passages.findIndex(p=>p.id===verse.id);
 if(kind==='free')for(const [pattern,offset,label] of [[/上一条|前一条/u,-1,'上一条'],[/下一条|后一条/u,1,'下一条']])if(pattern.test(question)){
  const p=passages[index+offset];adjacent+=p?`\n${label}（第 ${p.number} 条）：${p.text}`:`\n${label}：当前版本没有对应条文，请明确说明资料缺失。`;
 }
 return `我正在学习《伤寒论》。\n篇章：${verse.chapterTitle||chapter}\n条文编号：${verse.number}\n原文：${verse.text}${adjacent}\n\n${kind==='free'?question.trim():templates[kind]}\n\n${common}`;
}
export function deepSeekUrl(prompt){const url=new URL('https://chat.deepseek.com/');url.search=new URLSearchParams({q:prompt,autosend:'1',thinking:'0',search:'0'}).toString();return url.toString()}
function harnessFailure(code){
 if(['session/model-unavailable','session/provider-models-unavailable','MISSING_CREDENTIAL','INVALID_CREDENTIAL','AUTHENTICATION','HTTP_401'].includes(code))return '模型或凭证不可用，请在 Harness 中检查模型配置，或切换到 DeepSeek 网页版。';
 if(['QUOTA','ACCOUNT_QUOTA','RATE_LIMIT','HTTP_429'].includes(code))return '模型额度不足或请求过于频繁，请检查服务商额度后重试。';
 if(['NETWORK','TRANSPORT','HTTP_502','HTTP_503'].includes(code))return '无法连接模型服务，请检查网络后重试。';
 return 'Harness 未能完成请求，请检查模型配置或网络后重试。';
}
export async function askHarness(remote,sessionId,prompt,requestId,signal,onSession){
 if(!remote?.session?.create||!remote.session.prompt||!remote.session.follow)throw Error('当前环境没有可用的 Harness 会话服务。');
 signal.throwIfAborted();
 if(!sessionId){const created=await remote.session.create({});if(!created.ok)throw Error(harnessFailure(created.error?.code));sessionId=created.value.sessionId;onSession(sessionId)}
 signal.throwIfAborted();
 const stream=remote.session.follow({address:{kind:'session',sessionId},activate:true},signal)[Symbol.asyncIterator]();
 try{
  const opening=await stream.next();signal.throwIfAborted();if(opening.done||opening.value.type!=='snapshot')throw Error('无法订阅 Harness 会话');
  signal.throwIfAborted();
  const accepted=await remote.session.prompt({sessionId,requestId,mode:'queue',content:[{type:'text',text:prompt}]},signal);
  signal.throwIfAborted();if(!accepted.ok)throw Error(harnessFailure(accepted.error?.code));
  let answer='',matched=false;const initial=opening.value.records||[];
  function consume(event){if(event.type==='user/message'&&event.data?.source?.rpcId===requestId){matched=true;answer='';return null}if(!matched)return null;
   if(event.type==='assistant/message')answer=(event.data?.message?.content||[]).filter(x=>x.type==='text').map(x=>x.text).join('');
   if(event.type==='turn/end'){if(event.data?.reason?.kind!=='completed'||!answer){const e=Error(harnessFailure(event.data?.reason?.error?.code));e.terminal=true;throw e}return answer}return null}
  for(const item of initial){const result=consume(item.event);if(result!==null)return result}
  for(;;){const item=await stream.next();signal.throwIfAborted();if(item.done)throw Error('会话连接已中断');if(item.value.type!=='event')continue;const result=consume(item.value.event);if(result!==null)return result}
 }finally{await stream.return?.()}
}

export function createCompanionPanel(React,remote){
 const h=React.createElement;
 return function CompanionPanel({passages,verse,chapter,onClose,sessionRegistry,sessionKey}){
  const conversation=React.useRef(sessionRegistry.current.get(sessionKey)||{id:null,messages:[],draft:'',error:'',last:null});
  const [question,setQuestion]=React.useState(conversation.current.draft||''),[messages,setMessages]=React.useState(conversation.current.messages),[busy,setBusy]=React.useState(false),[error,setError]=React.useState(conversation.current.error||'');
  const [mode,setMode]=React.useState(()=>{try{return localStorage.getItem('qihuang-ai-mode')==='harness'?'harness':'web'}catch{return 'web'}});
  const [webPrompt,setWebPrompt]=React.useState(''),[webNotice,setWebNotice]=React.useState('');
  const activeKind=React.useRef(conversation.current.activeKind||null);
  const pending=React.useRef(false),alive=React.useRef(true),controller=React.useRef(null),scroll=React.useRef(null),nearBottom=React.useRef(true);
  React.useEffect(()=>{alive.current=true;return()=>{alive.current=false;if(pending.current){conversation.current.error='请求已中断，可以重试。';sessionRegistry.current.set(sessionKey,conversation.current)}controller.current?.abort()}},[]);
  React.useEffect(()=>{if(nearBottom.current&&scroll.current)scroll.current.scrollTop=scroll.current.scrollHeight},[messages,busy,error]);
  function updateDraft(value){conversation.current.draft=value;sessionRegistry.current.set(sessionKey,conversation.current);setQuestion(value)}
  function addMessage(message){if(conversation.current.messages.some(m=>m.id===message.id))return;conversation.current.messages=[...conversation.current.messages,message];sessionRegistry.current.set(sessionKey,conversation.current);setMessages(conversation.current.messages)}
  async function send(kind,text='',retry=false){if(pending.current)return;const previous=conversation.current.last;let prompt;try{prompt=retry?previous.prompt:buildStudyPrompt({passages,verse,chapter,kind,question:text})}catch(e){setError(e.message);return}
   if(!retry&&kind!=='free'){if(activeKind.current!==kind){conversation.current.id=null;conversation.current.messages=[];setMessages([])}activeKind.current=kind;conversation.current.activeKind=kind}if(!retry&&kind==='free')prompt+='\n\n'+(interactive.includes(activeKind.current)?'若用户是在回答当前互动问题，请依据原文反馈并继续引导；若是另一个问题，请正常回答。意图不明确时先询问。用户要求结束时结束互动。':'请正常回答当前问题。');
   const requestId=retry&&!previous.terminal?previous.requestId:crypto.randomUUID();const messageId=retry?previous.messageId:requestId;const operation={prompt,requestId,messageId,kind,text};conversation.current.last=operation;sessionRegistry.current.set(sessionKey,conversation.current);
   if(!retry)addMessage({id:messageId,role:'user',text:kind==='free'?text:labels[kind]});
   pending.current=true;setBusy(true);setError('');conversation.current.error='';const abort=new AbortController();controller.current=abort;let timedOut=false;const timer=setTimeout(()=>{timedOut=true;abort.abort()},120000);
   try{const answer=await askHarness(remote.current,conversation.current.id,prompt,requestId,abort.signal,id=>{conversation.current.id=id;sessionRegistry.current.set(sessionKey,conversation.current)});if(alive.current){addMessage({id:messageId+':answer',role:'assistant',text:answer});if(kind==='free'&&conversation.current.draft===text)updateDraft('')}}catch(e){if(e.terminal)operation.terminal=true;if(alive.current){const message=e.name==='AbortError'?(timedOut?'等待模型回答超时，请检查 Harness 会话后重试。':'已取消等待；模型可能仍在处理，可重试查看结果。'):e.message;conversation.current.error=message;setError(message)}}finally{clearTimeout(timer);pending.current=false;if(alive.current)setBusy(false)}
  }
  function changeMode(next){setMode(next);try{localStorage.setItem('qihuang-ai-mode',next)}catch{}setWebNotice('')}
  function webRequest(kind,text=''){try{return buildStudyPrompt({passages,verse,chapter,kind,question:text})}catch{return ''}}
  function webLink(kind,text=''){const prompt=webRequest(kind,text);return prompt?deepSeekUrl(prompt):'#'}
  function openWeb(e,kind,text=''){const prompt=webRequest(kind,text);setWebPrompt(prompt);setWebNotice('');if(!prompt){e.preventDefault();return}if(deepSeekUrl(prompt).length>8000){e.preventDefault();setWebNotice('提问内容较长，无法可靠打开网页，请复制完整提问后粘贴到 DeepSeek。')}}
  function shortcut(kind){return mode==='web'?h('a',{key:kind,className:'qh-ai-web-button',href:webLink(kind),target:'_blank',rel:'noopener noreferrer',onClick:e=>openWeb(e,kind)},labels[kind]):h('button',{key:kind,type:'button',disabled:busy,onClick:()=>send(kind)},labels[kind])}
  return h('section',{className:'qh-ai','aria-label':'AI 伴学'},
   h('header',{className:'qh-ai-header'},h('div',null,h('h2',null,'AI 伴学'),h('p',{className:'qh-ai-subtitle'},`通用 AI 伴学 · 伤寒论 · 第 ${verse.number} 条`)),h('button',{type:'button',onClick:onClose,'aria-label':'关闭 AI 伴学'},'关闭')),
   h('div',{className:'qh-ai-modes',role:'group','aria-label':'AI 使用方式'},h('span',null,'AI 使用方式'),...[['web','DeepSeek 网页版'],['harness','Harness 内置 AI']].map(([value,label])=>h('button',{key:value,type:'button',disabled:busy,'aria-pressed':mode===value,onClick:()=>changeMode(value)},label))),
   h('p',{className:'qh-ai-notice'},mode==='web'?'在浏览器中与 DeepSeek 对话，不消耗 Harness API 额度，实际使用受网页版服务规则限制。网页对话不会同步到工作台。':'使用 Harness 已配置的模型，在工作台内直接互动，可能产生 Token 费用。'),
   h('div',{className:'qh-ai-group'},h('strong',null,'基础伴学'),h('div',{className:'qh-ai-presets'},...['explain','memory','quiz'].map(shortcut))),
   h('div',{className:'qh-ai-group'},h('strong',null,'深度研习'),h('div',{className:'qh-ai-presets'},...['guide','scenario'].map(shortcut))),
   mode==='web'?h(React.Fragment,null,
    h('div',{className:'qh-ai-compose'},h('label',{htmlFor:'qh-ai-question'},'自由提问'),h('textarea',{id:'qh-ai-question',value:question,placeholder:'对这一条还有什么疑问？直接问 AI……',onChange:e=>updateDraft(e.target.value)}),question.trim()&&h('a',{className:'qh-ai-web-button',href:webLink('free',question),target:'_blank',rel:'noopener noreferrer',onClick:e=>openWeb(e,'free',question)},'在 DeepSeek 提问')),
    h('p',{className:'qh-ai-notice'},'网页未自动发送时，可复制提问内容并手动粘贴。'),webPrompt&&h('button',{type:'button',onClick:async()=>{try{await navigator.clipboard.writeText(webPrompt);setWebNotice('提问内容已复制。')}catch{setWebNotice('无法自动复制，请手动选择下方完整提问内容。')}}},'复制提问内容'),webNotice&&h('p',{role:'status'},webNotice),webPrompt&&h('details',null,h('summary',null,'查看完整提问内容'),h('textarea',{readOnly:true,value:webPrompt,'aria-label':'完整提问内容'}))):h(React.Fragment,null,
   interactive.includes(activeKind.current)&&h('button',{type:'button',disabled:busy,onClick:()=>{activeKind.current=null;conversation.current.activeKind=null;conversation.current.id=null;conversation.current.last=null;conversation.current.error='';setError('');sessionRegistry.current.set(sessionKey,conversation.current);setMessages([...conversation.current.messages])}},'结束互动'),
   h('div',{className:'qh-ai-chat',ref:scroll,onScroll:e=>{const el=e.currentTarget;nearBottom.current=el.scrollHeight-el.clientHeight-el.scrollTop<48},'aria-label':'对话记录'},
    !messages.length&&h('p',{className:'qh-ai-empty'},'选择一个问题，或说说你想了解什么。'),
    ...messages.map((m,i)=>h('article',{key:m.id||i,className:m.role==='assistant'?'qh-ai-answer':'qh-ai-question'},h('strong',{className:'qh-ai-speaker'},m.role==='assistant'?'AI 回答':'你'),m.role==='assistant'?h('div',{className:'qh-ai-markdown'},...renderMarkdown(React,m.text)):h('p',null,m.text),m.role==='assistant'&&h('button',{type:'button',className:'qh-ai-copy',onClick:()=>navigator.clipboard?.writeText(m.text)},'复制回答'))),
    busy&&h('div',null,h('p',{role:'status',className:'qh-ai-status'},'正在生成回答…'),h('button',{type:'button',onClick:()=>controller.current?.abort()},'取消等待')),error&&h('div',{role:'alert',className:'qh-ai-error'},h('p',null,error),conversation.current.last&&h('button',{type:'button',disabled:busy,onClick:()=>{const last=conversation.current.last;send(last.kind,last.text,true)}},'重试'))),
   h('div',{className:'qh-ai-compose'},h('label',{htmlFor:'qh-ai-question'},'自由提问'),h('textarea',{id:'qh-ai-question',value:question,placeholder:'对这一条还有什么疑问？直接问 AI……',onChange:e=>updateDraft(e.target.value)}),h('button',{type:'button',className:'primary',disabled:busy||!question.trim(),onClick:()=>send('free',question)},'发送'))));
 };
}
