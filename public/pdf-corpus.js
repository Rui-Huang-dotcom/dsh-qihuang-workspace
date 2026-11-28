export function parsePdfCorpus(raw){
 if(new TextEncoder().encode(raw).length>2000000)throw Error('文件过大');
 const doc=JSON.parse(raw);
 if(!doc||doc.format!=='qihuang-local-pdf'||doc.version!==1||!/^[a-f0-9]{64}$/.test(doc.pdfSha256)||typeof doc.pdfFile!=='string'||doc.pdfFile.length>200||!Number.isInteger(doc.pages)||doc.pages<1||doc.pages>10000||!Array.isArray(doc.chapters)||!doc.chapters.length||!Array.isArray(doc.issues)||doc.issues.length)throw Error('数据格式不正确或存在待核对内容');
 const ids=new Set(),chapterIds=new Set(),numbers=new Set(),verses=[];
 for(const c of doc.chapters){
  if(!c||typeof c.id!=='string'||!/^pdf-chapter-\d+$/.test(c.id)||chapterIds.has(c.id)||typeof c.title!=='string'||!c.title||c.title.length>200||!Number.isInteger(c.start)||!Number.isInteger(c.end)||!Array.isArray(c.verses)||c.verses.length!==c.end-c.start+1)throw Error('章节格式错误');chapterIds.add(c.id);
  for(const v of c.verses){
   if(!v||!Number.isInteger(v.number)||v.number!==c.start+verses.filter(x=>x.chapterId===c.id).length||v.id!==`pdf-shanghan-${String(v.number).padStart(3,'0')}`||ids.has(v.id)||numbers.has(v.number)||v.chapterId!==c.id||typeof v.text!=='string'||!v.text.trim()||v.text.length>10000||!Array.isArray(v.pdfPages)||!v.pdfPages.length||!v.pdfPages.every(n=>Number.isInteger(n)&&n>=1&&n<=doc.pages))throw Error('条文编号、正文或页码无效');
   ids.add(v.id);numbers.add(v.number);verses.push({id:v.id,bookId:'shanghanlun',chapterId:c.id,chapterTitle:c.title,number:v.number,verseNumber:String(v.number),text:v.text,keywords:[],pdfPages:v.pdfPages,pdfFile:doc.pdfFile,source:doc.pdfFile,edition:`本地 PDF · ${doc.pdfSha256.slice(0,12)}`});
  }
 }
 return {id:doc.pdfSha256,filename:doc.pdfFile,passages:verses,chapters:doc.chapters.map(({id,title,start,end})=>({id,title,start,end}))};
}
