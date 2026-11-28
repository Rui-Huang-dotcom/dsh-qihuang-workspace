import {readFile} from 'node:fs/promises';
import {passages} from '../public/passages.js';
import {parsePdfCorpus} from '../public/pdf-corpus.js';
import {normalize} from '../public/compare.js';

const file=process.argv[2]||'local-data/shanghan-pdf.json';
const pdf=parsePdfCorpus(await readFile(file,'utf8'));
const byText=new Map();
for(const verse of pdf.passages){
 const text=normalize(verse.text).join('');
 const found=byText.get(text)||[];found.push(verse.id);byText.set(text,found);
}
const candidates=passages.map(verse=>({oldId:verse.id,candidates:byText.get(normalize(verse.text).join(''))||[]}));
const unique=candidates.filter(item=>item.candidates.length===1);
const ambiguous=candidates.filter(item=>item.candidates.length>1);
const unmatched=candidates.filter(item=>item.candidates.length===0);
console.log(JSON.stringify({pdfEdition:pdf.id,oldCount:passages.length,pdfCount:pdf.passages.length,unique,ambiguous,unmatched},null,2));
