export function normalize(s) { return Array.from(s.normalize('NFKC').replace(/[\p{P}\p{Z}\s]/gu,'')); }
export function compare(expected, actual) {
 const a=normalize(expected), b=normalize(actual);
 if(a.length>1000 || b.length>1000) throw new RangeError('内容过长，请分段练习（最多 1000 字）');
 const d=Array.from({length:a.length+1},()=>Array(b.length+1).fill(0));
 for(let i=0;i<=a.length;i++) d[i][0]=i; for(let j=0;j<=b.length;j++) d[0][j]=j;
 for(let i=1;i<=a.length;i++) for(let j=1;j<=b.length;j++) d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));
 let i=a.length,j=b.length,out=[]; while(i||j){if(i&&j&&d[i][j]===d[i-1][j-1]+(a[i-1]===b[j-1]?0:1)){out.push({type:a[i-1]===b[j-1]?'正确':'错字',expected:a[--i],actual:b[--j]});}else if(i&&d[i][j]===d[i-1][j]+1){out.push({type:'漏字',expected:a[--i]});}else{out.push({type:'多字',actual:b[--j]});}} return {items:out.reverse(),distance:d[a.length][b.length],total:a.length};
}
