import {test} from 'node:test';
import {strict as assert} from 'node:assert';
import {validateClassic} from '../public/classic-data.js';
const verse={id:'v1',verseNumber:'1',text:'太阳之为病，脉浮，头项强痛而恶寒。',source:'维基文库',edition:'四库全书本'};
const book={bookId:'shanghanlun',title:'伤寒论',chapters:[{id:'c1',title:'辨太阳病',verses:[verse]}]};
test('classic import requires source, edition and unique stable identifiers',()=>{
 assert.equal(validateClassic(book),book);
 assert.throws(()=>validateClassic({...book,chapters:[{...book.chapters[0],verses:[verse,verse]}]}));
 assert.throws(()=>validateClassic({...book,chapters:[{...book.chapters[0],verses:[{...verse,source:''}]}]}));
});
test('reject duplicate numbers and keywords absent from the text',()=>{
 assert.throws(()=>validateClassic({...book,chapters:[{...book.chapters[0],verses:[verse,{...verse,id:'v2'}]}]}));
 assert.throws(()=>validateClassic({...book,chapters:[{...book.chapters[0],verses:[{...verse,keywords:['不存在的词']}]}]}));
});
