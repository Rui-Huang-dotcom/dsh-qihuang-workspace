import {readFile,writeFile,rename,rm} from 'node:fs/promises';
import {randomUUID} from 'node:crypto';
import {build} from 'esbuild';
const files=['public/passages.js','public/compare.js','public/hints.js','public/plan.js','public/scheduler.js','public/backup.js','public/study-state.js','public/study-storage.js','public/study-backup.js','public/study-companion.js','public/study-view.js','public/pdf-corpus.js','public/bundled-corpus.js','public/sample-edition-reference.js','public/workspace-backup.js','public/corpus-shell.js'];
const body=(await Promise.all(files.map(f=>readFile(f,'utf8')))).map(s=>s.replace(/^import .*;\n/gm,'').replaceAll('export ','')).join('\n');
const markdown=(await build({entryPoints:['public/markdown.js'],bundle:true,write:false,format:'iife',globalName:'QhMarkdown',platform:'browser',target:'es2020'})).outputFiles[0].text;
const template=await readFile('scripts/client-template.js','utf8');
const visual=await readFile('public/mvp.css','utf8');
const scoped=visual.replace(/^:root\{[^}]*\}\*\{[^}]*\}body\{[^}]*\}/,'').replace(/(?<![\w.-])a\{/g,'.qh-study a{');
const temporary=`lib/.client-${randomUUID()}.tmp`;
try {
 await writeFile(temporary,template.replace('/* SHARED_MODULES */',()=>markdown+'\nconst {renderMarkdown}=QhMarkdown;\n'+body).replace('/* STUDY_CSS */',()=>JSON.stringify(scoped)),{flag:'wx'});
 await rename(temporary,'lib/client.js');
} finally {
 await rm(temporary,{force:true});
}
