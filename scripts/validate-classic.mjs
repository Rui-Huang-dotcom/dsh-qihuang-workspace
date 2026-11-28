import {readFile} from 'node:fs/promises';
import {validateClassic} from '../public/classic-data.js';
import {passages,chapter,source} from '../public/passages.js';
const path=process.argv[2];
if(!path){console.error('用法：node scripts/validate-classic.mjs <内容文件.json>');process.exitCode=1}
else try{const data=validateClassic(path==='--builtin'?{bookId:'shanghanlun',title:'伤寒论',chapters:[{id:'taiyang-shang',title:chapter,verses:passages.map(p=>({id:p.id,verseNumber:String(p.number),text:p.text,keywords:p.keywords,source:source.url,edition:source.title}))}]}:JSON.parse(await readFile(path,'utf8')));console.log(`通过：${data.title}，${data.chapters.length} 个章节，${data.chapters.reduce((n,c)=>n+c.verses.length,0)} 条。校验不代表正文或授权已核实。`)}catch(error){console.error(`未通过：${error.message}`);process.exitCode=1}
