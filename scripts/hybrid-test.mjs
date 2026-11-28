import assert from 'node:assert/strict';
import {chunksFromMarkdown,normalizeVector,cosine,hybridRank,indexVectors,createOllamaEmbedder} from './hybrid.mjs';
const chunks=[...chunksFromMarkdown('a/','Arrays','Array mapping and indexing'),...chunksFromMarkdown('b/','Network','HTTP request and response')];
assert.equal(chunks.length,2);assert.equal(hybridRank(chunks,{},'array',null)[0].path,'a/');assert.equal(cosine(normalizeVector([1,0]),normalizeVector([1,0])),1);assert.throws(()=>normalizeVector([0,0]));
let count=0;const provider={id:'test',async embed(xs){count+=xs.length;return xs.map(x=>x.includes('Array')?[1,0]:[0,1])}};const result=await indexVectors(chunks,provider);assert.equal(count,2);await indexVectors(chunks,provider,result);assert.equal(count,2);assert.equal(hybridRank(chunks,result.vectors,'unmatched',[0,1])[0].path,'b/');
const fake=createOllamaEmbedder('test',async (url,req)=>{assert.equal(url,'http://127.0.0.1:11434/api/embed');assert.equal(JSON.parse(req.body).model,'test');return {ok:true,json:async()=>({embeddings:[[1,0]]})}});assert.deepEqual(await fake.embed(['hello']),[[1,0]]);assert.throws(()=>createOllamaEmbedder('model:cloud'));
console.log('Content chunking, vector adapter, incremental cache and hybrid ranking tests passed.');
