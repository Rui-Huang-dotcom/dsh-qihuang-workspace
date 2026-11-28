import {createHash} from 'node:crypto';
export function pdfMatches(data,pdfBytes){
 try{const metadata=JSON.parse(data);return typeof metadata.pdfSha256==='string'&&metadata.pdfSha256===createHash('sha256').update(pdfBytes).digest('hex')}catch{return false}
}
