import {test} from 'node:test';import {strict as assert} from 'node:assert';import {compare} from '../public/compare.js';
test('标点与空格忽略',()=>assert.equal(compare('甲，乙。','甲 乙').distance,0));
test('错漏多字',()=>{for(const [a,b,type] of [['甲乙','甲丙','错字'],['甲乙','甲','漏字'],['甲','甲乙','多字']])assert.ok(compare(a,b).items.some(x=>x.type===type))});
test('拒绝过长输入，避免分配过大的比对矩阵',()=>assert.throws(()=>compare('甲','乙'.repeat(1001)),/内容过长/));
