import {test} from 'node:test';import {strict as assert} from 'node:assert';
import {parseBackup,makeBackup,mergeHistory} from '../public/backup.js';import {passages} from '../public/passages.js';
const item={date:'2026-11-25',answer:'太阳',distance:1,total:14,passageId:'ty-001',passageNumber:1};
test('backup roundtrip keeps records and does not export extra properties',()=>{const data={history:[{...item,apiKey:'secret'}],lastPassage:'ty-001',token:'secret'};const text=makeBackup(data);assert.ok(!text.includes('secret'));assert.deepEqual(parseBackup(text,passages).history,[item]);});
test('reject invalid backup and merge without duplicates',()=>{assert.throws(()=>parseBackup('{"format":"qihuang-backup","version":1,"history":[{}]}',passages));assert.throws(()=>parseBackup('{"format":"qihuang-backup","version":1,"history":[],"lastPassage":"unknown"}',passages));assert.equal(mergeHistory([item],[item]).length,1)});
