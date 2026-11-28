import './release-metadata-test.mjs';
import './cloud-auth-flow-test.mjs';
import './assistant-data-test.mjs';
import './advanced-engines-test.mjs';
import './module-project-test.mjs';
import './platform-next-test.mjs';
import './learning-contracts-test.mjs';
import './source-adapter-test.mjs';
import './hybrid-test.mjs';
import './zip-test.mjs';
import './foundation-test.mjs';
import './platform-test.mjs';
import assert from 'node:assert/strict';
import {readFileSync,readdirSync,statSync} from 'node:fs';
import {join} from 'node:path';
import vm from 'node:vm';
import {spawnSync} from 'node:child_process';
import {rankDocs} from './platform.mjs';
import {exercises} from './learning.mjs';
import {createRetrieval} from './retrieval.mjs';
const walk=p=>readdirSync(p).flatMap(n=>{const f=join(p,n);return statSync(f).isDirectory()?walk(f):[f]});
let html=0,scripts=0,json=0;
for(const p of walk('docs')){if(p.endsWith('.json')||p.endsWith('.webmanifest')){JSON.parse(readFileSync(p,'utf8'));json++}if(p.endsWith('.js')){new vm.Script(readFileSync(p,'utf8'),{filename:p});scripts++}if(!p.endsWith('.html'))continue;html++;const h=readFileSync(p,'utf8');for(const m of h.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)){if(!m[2].trim())continue;if(/type="application\/(?:ld\+)?json"/.test(m[1]))JSON.parse(m[2]);else new vm.Script(m[2],{filename:p});scripts++}}
const catalog=JSON.parse(readFileSync('docs/api/v1/index.json','utf8')),index=JSON.parse(readFileSync('docs/api/v1/search-index.json','utf8')).items;
assert.ok(catalog.articles.length>=117);assert.ok(rankDocs(index,'javscript').some(x=>x.title.toLowerCase().includes('javascript')));assert.ok(rankDocs(index,'js').some(x=>x.category==='JavaScript'));assert.ok(rankDocs(index,'array','JavaScript').every(x=>x.category==='JavaScript'));assert.equal(rankDocs(index,'zzzzzzzzzzzzzzzzzzzz').length,0);
const compat=JSON.parse(readFileSync('docs/api/v1/compatibility.json','utf8'));if(process.env.CI){assert.ok(compat.available,'CI must install pinned BCD');assert.ok(compat.articles.length>=20,'Expected compatibility coverage')}const courses=JSON.parse(readFileSync('docs/api/v1/courses.json','utf8'));assert.equal(courses.courses.length,12);for(const c of courses.courses)for(const lesson of c.lessons)assert.ok(catalog.articles.some(a=>a.id==='guide:'+lesson.id));
const db=createRetrieval();assert.equal(db.versions().available.length,3);assert.equal(db.get('guide:javascript-arrays','autodocs-49').snapshot,'autodocs-49');assert.throws(()=>db.get('guide:javascript-arrays','unknown'));assert.ok(db.search('how do JavaScript promises handle errors','',10,'','concept').length);assert.ok(db.evidence('how do JavaScript promises handle errors').length);assert.ok(db.search('git').length);assert.ok(db.get('guide:javascript-arrays').markdown.includes('JavaScript'));assert.throws(()=>db.get('../../README.md'));assert.equal(db.roadmaps().length,20);assert.ok(db.roadmap('frontend').steps[0].subtopics.length);assert.ok(db.versions().current.startsWith('snapshot-'));
const canonical=x=>x&&typeof x==='object'?(Array.isArray(x)?x.map(canonical):Object.fromEntries(Object.keys(x).sort().map(k=>[k,canonical(x[k])]))):x;
let cases=0;for(const x of exercises){for(const [args,expected] of x[8]){const result=vm.runInNewContext(x[7]+'\nsolve(...args)',{args:structuredClone(args)},{timeout:500});assert.equal(JSON.stringify(canonical(result)),JSON.stringify(canonical(expected)),x[0]);cases++}}
const lib=JSON.parse(readFileSync('content/library.json','utf8'));let exampleChecks=0;for(const [slug,want] of [['javascript-arrays','[2,4,6]'],['dsa-arrays','2']]){const a=lib.articles.find(x=>x[0]===slug);assert.ok(a);const logs=[];const snippet=slug==='javascript-arrays'?a[6][0][0]:a[6][1][0];vm.runInNewContext(snippet,{console:{log:(...v)=>logs.push(JSON.stringify(v[0]))}},{timeout:500});assert.ok(logs.includes(want),slug);exampleChecks++}
const messages=[{jsonrpc:'2.0',id:1,method:'initialize',params:{protocolVersion:'2025-06-18'}},{jsonrpc:'2.0',id:2,method:'tools/list'},{jsonrpc:'2.0',id:3,method:'tools/call',params:{name:'get_article',arguments:{id:'guide:javascript-arrays'}}},{jsonrpc:'2.0',id:4,method:'tools/call',params:{name:'get_article',arguments:{id:'../secret'}}}];
const out=spawnSync(process.execPath,['scripts/mcp.mjs'],{input:messages.map(x=>JSON.stringify(x)).join('\n')+'\n',encoding:'utf8',timeout:10000});assert.equal(out.status,0,out.stderr);const responses=out.stdout.trim().split('\n').map(JSON.parse);assert.equal(responses.length,4);assert.equal(responses[0].result.serverInfo.name,'autodocs-local');assert.equal(responses[1].result.tools.length,5);assert.equal(responses[2].result.isError,false);assert.equal(responses[3].result.isError,true);
const moreMcp=spawnSync(process.execPath,['scripts/mcp.mjs'],{input:[{jsonrpc:'2.0',id:1,method:'resources/list'},{jsonrpc:'2.0',id:2,method:'resources/read',params:{uri:'autodocs://article/guide/javascript-arrays'}},{jsonrpc:'2.0',id:3,method:'prompts/list'},{jsonrpc:'2.0',id:4,method:'prompts/get',params:{name:'explain_documentation',arguments:{question:'arrays'}}}].map(x=>JSON.stringify(x)).join('\n')+'\n',encoding:'utf8',timeout:10000});assert.equal(moreMcp.status,0,moreMcp.stderr);const mr=moreMcp.stdout.trim().split('\n').map(JSON.parse);assert.equal(mr[0].result.resources.length,2);assert.match(mr[1].result.contents[0].text,/JavaScript/);assert.equal(mr[2].result.prompts.length,1);assert.equal(mr[3].result.messages[0].role,'user');
console.log('Validated '+html+' HTML files, '+scripts+' scripts, '+json+' JSON files, '+cases+' coding-exercise cases, '+exampleChecks+' guide examples, search and MCP protocol smoke tests.');
