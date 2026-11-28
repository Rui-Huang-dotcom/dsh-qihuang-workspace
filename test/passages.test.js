import {test} from 'node:test';import {strict as assert} from 'node:assert';import {passages} from '../public/passages.js';
test('classic examples have stable IDs, valid selected keywords and source variant',()=>{
 assert.equal(new Set(passages.map(p=>p.id)).size,passages.length);
 for (const p of passages) for (const keyword of p.keywords) assert.ok(p.text.includes(keyword),`${p.id}: ${keyword}`);
 assert.match(passages.find(p=>p.id==='ty-004').text,/若燥烦/);
 assert.match(passages.find(p=>p.id==='ty-006').text,/再逆促命期/);
});
test('the initial chapter has ordered stable numbers without gaps',()=>{
 assert.deepEqual(passages.map(p=>p.number),Array.from({length:30},(_,i)=>i+1));
 assert.deepEqual(passages.map(p=>p.id),Array.from({length:30},(_,i)=>`ty-${String(i+1).padStart(3,'0')}`));
});
test('edition-sensitive passages retain documented source variants',()=>{
 for(const [n,words] of [[3,['名曰伤寒']],[4,['燥烦']],[7,['发于阳者','发于阴者']],[13,['恶风者']],[15,['不可与之']],[18,['杏子仁']],[22,['微恶寒','去芍药方中']],[25,['若形如疟','日再发']],[30,['至夜半','浮则为风','病证象桂枝']]])for(const word of words)assert.ok(passages.find(p=>p.number===n).text.includes(word),`第 ${n} 条缺少 ${word}`);
});
test('each verse exposes stable context for future host adapters',()=>{
 for(const p of passages){assert.equal(p.bookId,'shanghanlun');assert.equal(p.chapterId,'taiyang-shang');assert.equal(p.verseNumber,String(p.number));assert.match(p.source,/wikisource\.org/);assert.ok(p.edition)}
});
