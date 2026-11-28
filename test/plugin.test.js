import {test} from 'node:test';
import {strict as assert} from 'node:assert';
import {readFile} from 'node:fs/promises';
import vm from 'node:vm';

test('client bundle registers the native DSH tab and renders the first passage', async()=>{
 const code=await readFile(new URL('../lib/client.js',import.meta.url),'utf8');
 let factory; const saved={}; const react={createElement:(type,props,...children)=>({type,props,children}),useState:(v)=>[typeof v==='function'?v():v,()=>{}],useEffect:()=>{},useRef:v=>({current:v})};
 const context={window:{__ModuleLoader__:{load:x=>{factory=x.factory}}},localStorage:{getItem:()=>null,setItem:()=>{}},document:{createElement:()=>({remove(){}}),head:{appendChild(){}}},console};
 vm.runInNewContext(code,context);const client=factory(name=>{assert.equal(name,'react');return react});
 const ctx={inject:()=>{},effect:fn=>fn(),sidebarRightTabs:{register:d=>{saved.definition=d}},slots:{inject:(_,fn)=>fn(),register:(d,component)=>{saved[d.name]={slot:d,component}}}};
 client.apply(ctx);
 assert.equal(saved.definition.kind,'qihuang');assert.equal(saved.definition.guide[0].title(),'岐黄研习台');assert.equal(saved['sidebar.panellist'].slot.id,saved.main.slot.key);
 const tree=saved.main.component({speech:{current:null},companion:{current:null}});assert.doesNotMatch(JSON.stringify(tree),/太阳之为病，脉浮/);assert.equal(typeof tree.children[0].type,'function');
});

