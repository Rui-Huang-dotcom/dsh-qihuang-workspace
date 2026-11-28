const isText = c => /[\p{L}\p{N}]/u.test(c);
export function hint(text, mode, keywords=[]) {
 if(mode==='reading')return text;
 if(mode==='first'){let start=true,hiding=false,out='';for(const c of text){if(isText(c)){if(start&&/\p{Script=Han}/u.test(c)){out+=c;start=false;hiding=false}else if(!hiding){out+='…';hiding=true}}else{out+=c;hiding=false;if(/[,，。；;：:！？!?、（()）【】「」『』《》“”‘’]/u.test(c))start=true}}return out;}
 const chars=Array.from(text),hidden=Array(chars.length).fill(false);
 if(mode==='keyword'&&keywords.length){
  for(const word of keywords){const target=Array.from(word);if(!target.length)continue;for(let i=0;i<=chars.length-target.length;i++)if(target.every((c,j)=>chars[i+j]===c))for(let j=0;j<target.length;j++)hidden[i+j]=true}
 }else{
  let start=true,position=0;
  chars.forEach((c,i)=>{if(!isText(c)){if(/[,，。；;！？!?]/u.test(c))start=true;return}hidden[i]=!(mode==='first'?start:mode==='keyword'?position%3!==2:false);start=false;position++});
 }
 let out='',hiding=false;
 chars.forEach((c,i)=>{if(hidden[i]){if(!hiding)out+='____';hiding=true}else{out+=c;hiding=false}});
 return out;
}
