import {compare} from './compare.js';
import {passages,source,chapter} from './passages.js';
import {hint} from './hints.js';
const key='qihuang-v1';
let data; try { data=JSON.parse(localStorage.getItem(key)) || {}; } catch { data={}; }
data.history=Array.isArray(data.history)?data.history:[];
data.reviews=Array.isArray(data.reviews)?data.reviews:[];
data.notes=Array.isArray(data.notes)?data.notes:[];
let index=Math.max(0,passages.findIndex(p=>p.id===data.lastPassage));
let page='study', mode='reading', revealed=false, answer='', result=null, message='';
const app=document.querySelector('#app');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function save(){try{localStorage.setItem(key,JSON.stringify(data));return true}catch{return false}}
function show(){
 document.querySelectorAll('[data-page]').forEach(b=>b.classList.toggle('active',b.dataset.page===page));
 if(page==='history') {app.innerHTML=`<div class="heading"><div><span class="eyebrow">学习记录</span><h2>每一次练习，都是积累</h2></div><button data-page="study">返回背诵</button></div><section class="panel"><h3>最近练习</h3>${data.history.length?data.history.slice().reverse().map(x=>`<div class="history-row"><span>${esc(x.passageNumber?'第 '+x.passageNumber+' 条':'旧版练习')}<small>${esc(x.date)}</small></span><span>差异 ${esc(x.distance)} 处</span></div>`).join(''):'<p class="muted">还没有练习记录，开始背诵后会显示在这里。</p>'}</section><section class="panel"><h3>备份学习记录</h3><p class="muted">学习记录保存在当前设备的本地存储中。更换设备、清除应用数据或重新安装时，记录可能无法自动迁移，建议定期导出备份。</p><button id="export">导出记录</button><label class="file-label">导入记录<input id="import" type="file" accept="application/json"></label><p id="importStatus" role="status"></p></section>`;return;}
 const p=passages[index];
 app.innerHTML=`<div class="heading"><div><span class="eyebrow">经典背诵 · 伤寒论</span><h2>今天，从一条开始</h2><p class="muted">循序渐进，把读过的文字变成记住的文字。</p></div><span class="progress">${String(index+1).padStart(2,'0')} <small>/ ${String(passages.length).padStart(2,'0')}</small></span></div><div class="workspace"><aside class="catalog"><h3>条文目录</h3><p class="muted">${chapter}</p>${passages.map((x,i)=>`<button class="catalog-item ${i===index?'selected':''}" data-index="${i}" ${i===index?'aria-current="true"':''}><span>${String(x.number).padStart(2,'0')}</span><span>${esc(x.text.slice(0,13))}…</span></button>`).join('')}</aside><section class="panel study"><div class="study-top"><div><span class="eyebrow">${chapter}</span><h3>第 ${p.number} 条${p.excerpt?' · 节选':''}</h3></div><span class="muted">${index+1} / ${passages.length}</span></div><div class="tabs" role="group" aria-label="提示程度">${[['reading','阅读原文'],['keyword','关键词提示'],['first','句首提示'],['blank','自由背诵']].map(([m,t])=>`<button data-mode="${m}" class="${mode===m?'active':''}" aria-pressed="${mode===m}">${t}</button>`).join('')}</div><div class="passage"><p>${esc(revealed?p.text:hint(p.text,mode,p.keywords))}</p></div><div class="row"><button id="reveal">${revealed?'隐藏答案':'查看原文'}</button><span class="muted">空线表示一段隐藏内容</span></div><div class="practice"><h3>试着背一遍</h3><label for="answer">背诵内容</label><textarea id="answer" placeholder="在这里输入背诵内容">${esc(answer)}</textarea><div class="row"><button id="check" class="primary">检查并记录</button><button id="reset">重新练习</button></div><p class="muted" role="status">${esc(message)}</p><div id="result">${result?`<p>可能存在 ${result.distance} 处差异，请结合原文核对。</p><p class="diff">${result.items.map(x=>`<span class="${x.type==='正确'?'ok':'bad'}">${x.type==='正确'?esc(x.actual):`【${x.type}：${esc(x.expected||'')}${x.actual?' → '+esc(x.actual):''}】`}</span>`).join('')}</p><p>原文：${esc(p.text)}</p>`:''}</div></div><div class="paging"><button id="prev" ${index===0?'disabled':''}>← 上一条</button><button id="next" class="primary" ${index===passages.length-1?'disabled':''}>下一条 →</button></div><p class="source">原文参考：<a href="${source.url}" target="_blank" rel="noreferrer">${source.title}</a>。简体及标点为现代整理；编号按通行顺序。</p></section></div>`;
}
function move(i){index=i;data.lastPassage=passages[index].id;save();revealed=false;answer='';result=null;message='';show()}
document.addEventListener('input',e=>{if(e.target.id==='answer')answer=e.target.value});
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
 if(b.dataset.page){page=b.dataset.page;show();return}
 if(b.dataset.index!==undefined){move(Number(b.dataset.index));return}
 if(b.dataset.mode){mode=b.dataset.mode;revealed=false;show();return}
 if(b.id==='prev'){move(index-1);return}if(b.id==='next'){move(index+1);return}
 if(b.id==='reveal'){revealed=!revealed;show();return}
 if(b.id==='reset'){answer='';result=null;message='';show();return}
 if(b.id==='check'){if(!answer.trim()){message='请先输入背诵内容。';show();return}result=compare(passages[index].text,answer);data.history.push({date:new Date().toLocaleString('zh-CN'),answer,distance:result.distance,total:result.total,passageNumber:passages[index].number,passageId:passages[index].id});data.lastPassage=passages[index].id;message=save()?'已保存练习记录。':'保存失败，请检查设备存储空间。';show();return}
 if(b.id==='export'){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));a.download='qihuang-backup.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
});
document.addEventListener('change',async e=>{if(e.target.id!=='import')return;try{const x=JSON.parse(await e.target.files[0].text());if(!Array.isArray(x.history)||!Array.isArray(x.reviews)||!Array.isArray(x.notes)||!x.history.every(v=>v&&typeof v.answer==='string'&&typeof v.date==='string'&&Number.isFinite(v.distance)&&Number.isFinite(v.total))||!x.reviews.every(v=>v&&['date','rating','due'].every(k=>typeof v[k]==='string'))||!x.notes.every(v=>typeof v==='string'))throw Error();data.history.push(...x.history);data.reviews.push(...x.reviews);data.notes.push(...x.notes);if(!save())throw Error();show();document.querySelector('#importStatus').textContent='导入成功；重复导入会产生重复记录。'}catch{document.querySelector('#importStatus').textContent='导入失败，请检查备份格式及设备存储空间。'}});show();
