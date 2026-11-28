import {readFile} from 'node:fs/promises';
import {expect,it} from 'vitest';
it('does not include speech input in the plugin bundle',async()=>{const code=await readFile('lib/client.js','utf8');expect(code).not.toContain('remote.speech');expect(code).not.toContain('语音输入');});
