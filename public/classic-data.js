// Validates imported source data without inventing or altering classical text.
export function validateClassic(data) {
 if(!data||typeof data!=='object'||!Array.isArray(data.chapters)||!data.chapters.length)throw Error('缺少章节');
 if(typeof data.bookId!=='string'||!data.bookId.trim()||typeof data.title!=='string'||!data.title.trim())throw Error('缺少经典标识或名称');
 const chapters=new Set(),verses=new Set();
 for(const chapter of data.chapters){
  if(!chapter||typeof chapter.id!=='string'||!chapter.id.trim()||chapters.has(chapter.id)||typeof chapter.title!=='string'||!chapter.title.trim()||!Array.isArray(chapter.verses)||!chapter.verses.length)throw Error('章节格式错误或标识重复');
  chapters.add(chapter.id);const numbers=new Set();
  for(const verse of chapter.verses){
   if(!verse||typeof verse.id!=='string'||!verse.id.trim()||verses.has(verse.id)||typeof verse.verseNumber!=='string'||!verse.verseNumber.trim()||typeof verse.text!=='string'||!verse.text.trim()||typeof verse.source!=='string'||!verse.source.trim()||typeof verse.edition!=='string'||!verse.edition.trim())throw Error('条文格式错误、缺少来源版本或标识重复');
   if(numbers.has(verse.verseNumber))throw Error('章节内条文编号重复');numbers.add(verse.verseNumber);
   if(verse.keywords!==undefined&&(!Array.isArray(verse.keywords)||!verse.keywords.every(x=>typeof x==='string'&&x.length>0&&verse.text.includes(x))))throw Error('关键词不在条文中');
   verses.add(verse.id);
  }
 }
 return data;
}
