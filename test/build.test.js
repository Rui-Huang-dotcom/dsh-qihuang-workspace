import {test} from 'node:test';
import {strict as assert} from 'node:assert';
import {mkdtemp,mkdir,copyFile,readFile,writeFile,link,rm,symlink} from 'node:fs/promises';
import {tmpdir} from 'node:os';import {join,resolve} from 'node:path';import {spawnSync} from 'node:child_process';
test('building replaces the artifact without altering an installed hard link',async()=>{
 const root=await mkdtemp(join(tmpdir(),'qihuang-build-test-'));
 try{
  await Promise.all(['scripts','lib','public'].map(d=>mkdir(join(root,d))));
  for(const file of ['scripts/build.mjs','scripts/client-template.js','public/passages.js','public/compare.js','public/hints.js','public/plan.js','public/scheduler.js','public/backup.js','public/study-state.js','public/study-storage.js','public/study-backup.js','public/markdown.js','public/study-companion.js','public/study-view.js','public/pdf-corpus.js','public/bundled-corpus.js','public/sample-edition-reference.js','public/workspace-backup.js','public/corpus-shell.js','public/mvp.css']) await copyFile(resolve(file),join(root,file));
  await symlink(resolve('node_modules'),join(root,'node_modules'));
  await writeFile(join(root,'lib/client.js'),'previous build');await link(join(root,'lib/client.js'),join(root,'installed.js'));
  const result=spawnSync(process.execPath,['scripts/build.mjs'],{cwd:root,encoding:'utf8'});assert.equal(result.status,0,result.stderr);
  assert.equal(await readFile(join(root,'installed.js'),'utf8'),'previous build');assert.match(await readFile(join(root,'lib/client.js'),'utf8'),/若燥烦/);
 }finally{await rm(root,{recursive:true,force:true})}
});
