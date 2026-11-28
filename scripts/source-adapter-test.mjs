import assert from 'node:assert/strict';
import {githubSource,importSource} from './source-adapters.mjs';
const manifest={type:'github',owner:'example',repo:'docs',commit:'a'.repeat(40),paths:['docs/start.md'],id:'fixture',version:'1',locale:'en',license:'MIT'};
const mock=async(url,opts)=>{assert.equal(url,'https://raw.githubusercontent.com/example/docs/'+manifest.commit+'/docs/start.md');assert.equal(opts.redirect,'error');return new Response('# Example\n\nHello')};
const adapter=githubSource(manifest,mock);const b=await importSource(adapter,manifest);assert.equal(b.libraries[0].versions[0].locales[0].documents[0].title,'Example');assert.throws(()=>githubSource({...manifest,paths:['../escape.md']}));assert.throws(()=>githubSource({...manifest,commit:'main'}));await assert.rejects(()=>adapter.read('not-listed.md'));console.log('Pinned public repository adapter and import boundary checks passed.');
