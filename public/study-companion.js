import {renderMarkdown} from './markdown.js';
const templates={
 explain:'请简洁解释原文大意、重要中医术语及条文内部逻辑。区分经典语境和现代医学中的不同含义，存在争议或不确定时明确说明，不编造出处或医家观点，不提供个人诊疗建议。',
 memory:'请帮助我更容易地记住这条原文。\n要求：\n1. 按照原文的结构，把内容拆分成容易记忆的几个部分。\n2. 找出关键的逻辑关系或文字顺序。\n3. 提取关键字、记忆顺序和容易遗漏或背错的字词，提供自然的记忆线索，避免牵强的谐音。\n4. 如果强行编口诀会改变原意，就不要编造，改用结构化记忆提示。\n5. 明确区分原文和你生成的记忆辅助内容。\n6. 不要擅自改变原文中的否定、条件、可能性及关键术语。\n7. 目标是帮助我准确背出原文，而不是用口诀代替原文。\n尽量简洁，不要生成很长的解释。',
 quiz:'请根据原文提出一道能够检验我是否真正理解文字含义的问题。\n要求：\n1. 优先考查原文的条件、逻辑关系或容易误读的措辞。\n2. 一次只提出一道题。\n3. 先不要告诉我答案。\n4. 等我作答后，再根据原文给予反馈。\n5. 指出能够支持判断的原文证据。\n6. 明确区分原文支持、原文反驳和证据不足。\n7. 不要编造原文不存在的依据。\n8. 等用户作答后，依据原文反馈正确、遗漏和偏差，简短补充并询问是否继续；只有用户同意才出下一道不同的问题。用户转问其他话题时正常回答，意图不明时先询问。只进行经典文本理解练习，不涉及个人诊疗建议。'
};
export function buildStudyPrompt({passages,verse,chapter,kind,question=''}){
 if(!verse||!passages.some(p=>p.id===verse.id))throw Error('当前条文不可用');
 if(kind!=='free'&&!templates[kind])throw Error('未知提问类型');
 if(kind==='free'&&!question.trim())throw Error('请输入问题');
 let adjacent='';const index=passages.findIndex(p=>p.id===verse.id);
 if(kind==='free')for(const [pattern,offset,label] of [[/上一条|前一条/u,-1,'上一条'],[/下一条|后一条/u,1,'下一条']])if(pattern.test(question)){
  const p=passages[index+offset];adjacent+=p?`\n${label}（第 ${p.number} 条）：${p.text}`:`\n${label}：当前版本没有对应条文，请明确说明资料缺失。`;
 }
 return `我正在学习《伤寒论》。\n篇章：${verse.chapterTitle||chapter}\n条文编号：${verse.number}\n原文：${verse.text}${adjacent}\n\n${kind==='free'?question.trim():templates[kind]}`;
}
function harnessFailure(code){
 if(['session/model-unavailable','session/provider-models-unavailable','MISSING_CREDENTIAL','INVALID_CREDENTIAL','AUTHENTICATION','HTTP_401'].includes(code))return '模型或凭证不可用，请在 Harness 中检查模型配置。';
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
  const opening=await stream.next();if(opening.done||opening.value.type!=='snapshot')throw Error('无法订阅 Harness 会话');
  signal.throwIfAborted();
  const accepted=await remote.session.prompt({sessionId,requestId,mode:'queue',content:[{type:'text',text:prompt}]},signal);
  if(!accepted.ok)throw Error(harnessFailure(accepted.error?.code));
  let answer='',matched=false;const initial=opening.value.records||[];
  function consume(event){if(event.type==='user/message'&&event.data?.source?.rpcId===requestId){matched=true;answer='';return null}if(!matched)return null;
   if(event.type==='assistant/message')answer=(event.data?.message?.content||[]).filter(x=>x.type==='text').map(x=>x.text).join('');
   if(event.type==='turn/end'){if(event.data?.reason?.kind!=='completed'||!answer){const e=Error(harnessFailure(event.data?.reason?.error?.code));e.terminal=true;throw e}return answer}return null}
  for(const item of initial){const result=consume(item.event);if(result!==null)return result}
  for(;;){const item=await stream.next();if(item.done)throw Error('会话连接已中断');if(item.value.type!=='event')continue;const result=consume(item.value.event);if(result!==null)return result}
 }finally{await stream.return?.()}
}

export function createCompanionPanel(React,remote){
 const h=React.createElement;
 return function CompanionPanel({passages,verse,chapter,onClose,sessionRegistry,sessionKey}){
  const conversation=React.useRef(sessionRegistry.current.get(sessionKey)||{id:null,messages:[],draft:'',error:'',last:null});
  const [question,setQuestion]=React.useState(conversation.current.draft||''),[messages,setMessages]=React.useState(conversation.current.messages),[busy,setBusy]=React.useState(false),[error,setError]=React.useState(conversation.current.error||'');
  const quizActive=React.useRef(false);
  const pending=React.useRef(false),alive=React.useRef(true),controller=React.useRef(null),scroll=React.useRef(null),nearBottom=React.useRef(true);
  React.useEffect(()=>{alive.current=true;return()=>{alive.current=false;if(pending.current){conversation.current.error='请求已中断，可以重试。';sessionRegistry.current.set(sessionKey,conversation.current)}controller.current?.abort()}},[]);
  React.useEffect(()=>{if(nearBottom.current&&scroll.current)scroll.current.scrollTop=scroll.current.scrollHeight},[messages,busy,error]);
  function updateDraft(value){conversation.current.draft=value;sessionRegistry.current.set(sessionKey,conversation.current);setQuestion(value)}
  function addMessage(message){if(conversation.current.messages.some(m=>m.id===message.id))return;conversation.current.messages=[...conversation.current.messages,message];sessionRegistry.current.set(sessionKey,conversation.current);setMessages(conversation.current.messages)}
  async function send(kind,text='',retry=false){if(pending.current)return;const previous=conversation.current.last;let prompt;try{prompt=retry?previous.prompt:buildStudyPrompt({passages,verse,chapter,kind,question:text})}catch(e){setError(e.message);return}
   if(!retry&&kind!=='free')quizActive.current=kind==='quiz';if(!retry&&kind==='free')prompt+='\n\n'+(quizActive.current?'若用户是在回答刚才的题目，请依据原文反馈；若是另一个问题，请正常回答。意图不明确时先询问。':'请正常回答当前问题，不要自动继续此前的测试。');
   const requestId=retry&&!previous.terminal?previous.requestId:crypto.randomUUID();const messageId=retry?previous.messageId:requestId;const operation={prompt,requestId,messageId,kind,text};conversation.current.last=operation;sessionRegistry.current.set(sessionKey,conversation.current);
   if(!retry)addMessage({id:messageId,role:'user',text:kind==='free'?text:{explain:'理解原文',memory:'帮我记忆',quiz:'考考我'}[kind]});
   pending.current=true;setBusy(true);setError('');conversation.current.error='';const abort=new AbortController();controller.current=abort;const timer=setTimeout(()=>abort.abort(),120000);
   try{const answer=await askHarness(remote.current,conversation.current.id,prompt,requestId,abort.signal,id=>{conversation.current.id=id;sessionRegistry.current.set(sessionKey,conversation.current)});if(alive.current){addMessage({id:messageId+':answer',role:'assistant',text:answer});if(kind==='free'&&conversation.current.draft===text)updateDraft('')}}catch(e){if(e.terminal)operation.terminal=true;if(alive.current){const message=e.name==='AbortError'?'等待模型回答超时，请检查 Harness 会话后重试。':e.message;conversation.current.error=message;setError(message)}}finally{clearTimeout(timer);pending.current=false;if(alive.current)setBusy(false)}
  }
  return h('section',{className:'qh-ai','aria-label':'AI 伴学'},
   h('header',{className:'qh-ai-header'},h('div',null,h('h2',null,'AI 伴学'),h('p',{className:'qh-ai-subtitle'},`通用 AI 伴学 · 伤寒论 · 第 ${verse.number} 条`)),h('button',{type:'button',onClick:onClose,'aria-label':'关闭 AI 伴学'},'关闭')),
   h('p',{className:'qh-ai-notice'},'AI 回答可能涉及原文；使用 Harness 已配置的模型，可能产生调用费用。'),
   h('div',{className:'qh-ai-presets','aria-label':'快捷提问'},...Object.entries({explain:'理解原文',memory:'帮我记忆',quiz:'考考我'}).map(([kind,label])=>h('button',{key:kind,type:'button',disabled:busy,onClick:()=>send(kind)},label))),
   h('div',{className:'qh-ai-chat',ref:scroll,onScroll:e=>{const el=e.currentTarget;nearBottom.current=el.scrollHeight-el.clientHeight-el.scrollTop<48},'aria-label':'对话记录'},
    !messages.length&&h('p',{className:'qh-ai-empty'},'选择一个问题，或说说你想了解什么。'),
    ...messages.map((m,i)=>h('article',{key:m.id||i,className:m.role==='assistant'?'qh-ai-answer':'qh-ai-question'},h('strong',{className:'qh-ai-speaker'},m.role==='assistant'?'AI 回答':'你'),m.role==='assistant'?h('div',{className:'qh-ai-markdown'},...renderMarkdown(React,m.text)):h('p',null,m.text),m.role==='assistant'&&h('button',{type:'button',className:'qh-ai-copy',onClick:()=>navigator.clipboard?.writeText(m.text)},'复制回答'))),
    busy&&h('p',{role:'status',className:'qh-ai-status'},'正在生成回答…'),error&&h('div',{role:'alert',className:'qh-ai-error'},h('p',null,error),conversation.current.last&&h('button',{type:'button',disabled:busy,onClick:()=>{const last=conversation.current.last;send(last.kind,last.text,true)}},'重试'))),
   h('div',{className:'qh-ai-compose'},h('label',{htmlFor:'qh-ai-question'},'自由提问'),h('textarea',{id:'qh-ai-question',value:question,placeholder:'对这一条还有什么疑问？直接问 AI……',onChange:e=>updateDraft(e.target.value)}),h('button',{type:'button',className:'primary',disabled:busy||!question.trim(),onClick:()=>send('free',question)},'发送')));
 };
}
