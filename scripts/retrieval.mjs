import {readFileSync} from 'node:fs';
import {rankDocs} from './platform.mjs';
const read=name=>JSON.parse(readFileSync(new URL('../docs/api/v1/'+name,import.meta.url),'utf8'));
export function createRetrieval(){
const catalog=read('index.json'),library=read('library.json'),roadmaps=read('roadmaps.json'),index=read('search-index.json').items,metadata=read('metadata.json');
const articleMap=new Map(catalog.articles.map(a=>[a.id,a]));
return {
search(query,category='',limit=10){if(typeof query!=='string'||query.length>300||typeof category!=='string'||category.length>80)throw Error('Invalid query or category');const n=Math.min(30,Math.max(1,Number.isInteger(limit)?limit:10));return rankDocs(index,query,category).slice(0,n).map(({keywords,...item})=>({...item,url:new URL(item.path,catalog.site).href,id:catalog.articles.find(a=>a.url===new URL(item.path,catalog.site).href)?.id||null}))},
get(id){if(typeof id!=='string'||!articleMap.has(id))throw Error('Unknown article identifier');const a=articleMap.get(id),slug=id.split(':')[1],record=(a.type==='guide'?library.articles:library.references).find(x=>x.id===slug);if(!record)throw Error('Article unavailable');const file=new URL('../docs/raw/'+(a.type==='guide'?'guides/':'reference/')+slug+'.md',import.meta.url);return {id,url:a.url,source:a.source,snapshot:catalog.snapshot,scope:metadata.articles.find(x=>x.id===id)?.scope,markdown:readFileSync(file,'utf8')}},
roadmaps(){return roadmaps.roadmaps.map(({id,title,category,description,url})=>({id,title,category,description,url}))},
roadmap(id){const x=roadmaps.roadmaps.find(v=>v.id===id);if(!x)throw Error('Unknown roadmap');return x},
versions(){return read('versions.json')}
}}
