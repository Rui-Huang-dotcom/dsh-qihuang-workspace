import {test} from 'node:test';import {strict as assert} from 'node:assert';import React from 'react';import {renderToStaticMarkup} from 'react-dom/server';import {renderMarkdown} from '../public/markdown.js';
test('renders Markdown as safe React elements',()=>{
 const source='## 标题\n\n**重点** 与 `术语`\n换行\n\n- 甲\n- 乙\n\n1. 一\n2. 二\n\n> 引用\n\n[安全](https://example.com) [危险](javascript:alert(1))\n\n<script>alert(1)</script> <img src=x onerror=alert(1)>';
 const html=renderToStaticMarkup(React.createElement('div',null,...renderMarkdown(React,source)));
 for(const tag of ['<h4>','<strong>','<code>','<br/>','<ul>','<ol ','<blockquote>'])assert.ok(html.includes(tag),tag);
 assert.match(html,/href="https:\/\/example.com"/);assert.doesNotMatch(html,/<script|<img|href="javascript:/);assert.match(html,/&lt;script&gt;/);
 assert.doesNotThrow(()=>renderToStaticMarkup(React.createElement('div',null,...renderMarkdown(React,'## 尚未完成 **'))));
});
