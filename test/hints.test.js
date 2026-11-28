import {test} from 'node:test';
import {strict as assert} from 'node:assert';
import {hint} from '../public/hints.js';
test('提示保留句首和标点，且结果稳定',()=>{assert.equal(hint('太阳病，发热。','first'),'太…，发…。');assert.equal(hint('太阳病，发热。','keyword'),hint('太阳病，发热。','keyword'));assert.equal(hint('太阳病。','reading'),'太阳病。');});

test('关键词提示遮挡选定词语',()=>assert.equal(hint('太阳之为病，脉浮，头项强痛而恶寒。','keyword',['脉浮','恶寒']),'太阳之为病，____，头项强痛而____。'));
test('overlapping keywords are hidden without changing punctuation or exposing part of the longer term',()=>{
 assert.equal(hint('脉浮，脉浮而紧。','keyword',['脉','脉浮']),'____，____而紧。');
 assert.equal(hint('甲乙丙丁戊己庚辛壬癸，甲乙。','first'),'甲…，甲…。');
});
test('first-character hints preserve quotation marks, brackets, and punctuation',()=>{
 assert.equal(hint('“太阳病（发热）”，汗出；恶风。','first'),'“太…（发…）”，汗…；恶…。');
 assert.equal(hint('123太阳病，ABC发热。','first'),'…太…，…发…。');
});
