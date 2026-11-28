// @vitest-environment jsdom
import {readFile} from 'node:fs/promises';
import {expect,it,vi} from 'vitest';
import React from 'react';
import {Context} from '@deepseek-ai/cordis';
import {SlotRegistry} from '@deepseek-ai/dsh-client-ui-renderer/src/client/registry.ts';
import {SidebarRightTabRegistry} from '@deepseek-ai/dsh-client-ui-sidebar-right/src/client/tab-registry.ts';
it('registers and removes its page using real DSH 0.2.2 slot and Cordis services',async()=>{
 const ctx=new Context();const slots=ctx.plugin(SlotRegistry);await slots.await();
 ctx.provide('sidebarRightTabs',new SidebarRightTabRegistry(ctx));const remote={};ctx.provide('remote',remote);
 const frame=ctx.slots.register({name:'root',children:{'sidebar.right.pane.tab':{kind:'keyed',scope:'session'},main:{kind:'keyed',scope:'root'},'sidebar.panellist':{kind:'list',scope:'root'}}},()=>null);
 let factory;window.__ModuleLoader__={load:o=>{factory=o.factory}};
 new Function(await readFile('lib/client.js','utf8'))();
 const plugin=factory(name=>{if(name==='react')return React;throw Error(name)});
 const fiber=ctx.plugin(plugin);await fiber.await();
 expect(ctx.sidebarRightTabs.get('qihuang')?.id).toBe('dsh-qihuang-workspace');
 expect(ctx.slots.entries('sidebar.right.pane.tab')).toHaveLength(1);
 const panel=ctx.slots.entries('main');const navigation=ctx.slots.entries('sidebar.panellist');expect(panel).toHaveLength(1);expect(navigation).toHaveLength(1);expect(panel[0].options.key).toBe('dsh-qihuang-workspace');expect(navigation[0].options.id).toBe(panel[0].options.key);expect(navigation[0].options.label()).toBe('岐黄研习台');
 const injected=ctx.slots.entries('sidebar.right.pane.tab')[0].inject();
 expect(injected.companion.current).toBeNull();const session={create:()=>{}};remote.session=session;const removeSession=ctx.provide('remote.session',session);
 await vi.waitFor(()=>expect(injected.companion.current?.session).toBe(session));removeSession();await vi.waitFor(()=>expect(injected.companion.current).toBeNull());
 await fiber.dispose();expect(ctx.sidebarRightTabs.get('qihuang')).toBeUndefined();expect(ctx.slots.entries('sidebar.right.pane.tab')).toHaveLength(0);expect(ctx.slots.entries('main')).toHaveLength(0);expect(ctx.slots.entries('sidebar.panellist')).toHaveLength(0);
 frame();await slots.dispose();
});
