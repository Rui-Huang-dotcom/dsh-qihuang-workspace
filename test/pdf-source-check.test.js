import {test} from 'node:test';import {strict as assert} from 'node:assert';import {createHash} from 'node:crypto';import {pdfMatches} from '../scripts/pdf-source-check.mjs';
test('a changed PDF cannot silently use an older extracted corpus',()=>{
 const a=Buffer.from('original document'),b=Buffer.from('different document');const metadata=JSON.stringify({pdfSha256:createHash('sha256').update(a).digest('hex')});assert.equal(pdfMatches(metadata,a),true);assert.equal(pdfMatches(metadata,b),false);assert.equal(pdfMatches('{broken',a),false);
});
