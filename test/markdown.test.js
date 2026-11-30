import {test} from 'node:test';import {strict as assert} from 'node:assert';import React from 'react';import {renderToStaticMarkup} from 'react-dom/server';import {renderMarkdown} from '../public/markdown.js';
test('renders Markdown as safe React elements',()=>{
 const source='## 标题\n\n**重点** 与 `术语`\n换行\n\n- 甲\n- 乙\n\n1. 一\n2. 二\n\n> 引用\n\n[安全](https://example.com) [危险](javascript:alert(1))\n\n<script>alert(1)</script> <img src=x onerror=alert(1)>';
 const html=renderToStaticMarkup(React.createElement('div',null,...renderMarkdown(React,source)));
 for(const tag of ['<h4>','<strong>','<code>','<br/>','<ul>','<ol ','<blockquote>'])assert.ok(html.includes(tag),tag);
 assert.match(html,/href="https:\/\/example.com"/);assert.doesNotMatch(html,/<script|<img|href="javascript:/);assert.match(html,/&lt;script&gt;/);
 assert.doesNotThrow(()=>renderToStaticMarkup(React.createElement('div',null,...renderMarkdown(React,'## 尚未完成 **'))));
});
test('renders GFM tables, nested lists, code and incomplete output safely',()=>{
 const show=s=>renderToStaticMarkup(React.createElement('div',null,...renderMarkdown(React,s)));
 const html=show('## 记忆\n\n| 片段 | 要点 |\n|:---|---:|\n| **太阳病** | 恶风 |\n\n1. 条件\n   - 表现\n\n---\n\n```js\nalert(1)\n```');
 for(const part of ['<table>','<thead>','<tbody>','<th','<td','<strong>','<ol','<ul>','<hr/>','language-js','<pre>'])assert.ok(html.includes(part),part);
 assert.doesNotMatch(html,/<script/);assert.match(html,/qh-ai-table-scroll/);
 for(const partial of ['| 甲 | 乙 |\n| ---','```js\nabc','**未完成','长'.repeat(500),'a'.repeat(500)])assert.doesNotThrow(()=>show(partial));
 assert.doesNotMatch(show('[危险](javascript:alert(1))'),/href="javascript:/);
});
