import {readFileSync} from 'node:fs';
import {rankDocs} from './platform.mjs';
const read=name=>JSON.parse(readFileSync(new URL('../docs/api/v1/'+name,import.meta.url),'utf8'));
const STOP=new Set(['a','an','the','is','are','to','of','for','in','on','at','and','or','how','what','why','when','can','i','do','does','my','with','from','use','using']);
const tokens=x=>String(x).toLowerCase().match(/[a-z0-9+#]+/g)||[];
const SYN={js:['javascript'],ts:['typescript'],py:['python'],cli:['terminal','shell'],k8s:['kubernetes'],auth:['authentication','authorization'],async:['promise','asynchronous'],db:['database','sql'],cache:['caching','redis'],array:['arrays','list'],arrays:['array','list'],testing:['test','tests'],error:['errors','exception'],errors:['error','exception'],http:['fetch','api'],rag:['retrieval','generation']};
export function rankConcepts(index,query,category=''){
const q=tokens(query).filter(t=>!STOP.has(t)).slice(0,16);if(!q.length)return [];
const expanded=new Set(q.flatMap(t=>[t,...(SYN[t]||[])])),docs=index.filter(x=>!category||x.category===category);
return docs.map(x=>{const title=tokens(x.title),desc=tokens(x.description),body=tokens(x.keywords||'').slice(0,4000),all=new Set([...title,...desc,...body]);let score=0,covered=0;for(const t of expanded){if(all.has(t)){covered++;score+=(title.includes(t)?14:0)+(desc.includes(t)?5:0)+Math.min(3,body.filter(w=>w===t).length)}}if(!covered)return null;return {x,score:score*(.6+.4*covered/expanded.size)}}).filter(Boolean).sort((a,b)=>b.score-a.score||a.x.title.localeCompare(b.x.title)).map(v=>v.x)
}
export function createRetrieval(){
const catalog=read('index.json'),library=read('library.json'),roadmaps=read('roadmaps.json'),index=read('search-index.json').items,metadata=read('metadata.json'),versions=read('versions.json');
const articleMap=new Map(catalog.articles.map(a=>[a.id,a])),histories=new Map();
function archive(snapshot){if(!snapshot||snapshot===catalog.snapshot)return null;const meta=versions.available.find(x=>x.id===snapshot&&x.commit);if(!meta||!['autodocs-49','autodocs-79'].includes(snapshot))throw Error('Unknown snapshot');if(!histories.has(snapshot))histories.set(snapshot,read('history/'+snapshot+'.json'));return histories.get(snapshot)}
function historicIndex(h){return [...h.articles.map(a=>({id:'guide:'+a[0],title:a[1],category:a[2],kind:'Guide',description:a[4],keywords:[a[5],...a[6].flat(),a[8]].join(' '),path:'guides/'+a[0]+'/'})),...h.refdata.map(a=>({id:'reference:'+a[0],title:a[1],category:a[2],kind:'Reference',description:a[3],keywords:[a[4],...a[6].flat(),...a[7].flat(),a[8]].join(' '),path:'reference/'+a[0]+'/'}))]}
function locate(item,h){return h?'https://github.com/omkhalane/CLI-commands/blob/'+h.commit+'/content/library.json':new URL(item.path,catalog.site).href}
const db={
search(query,category='',limit=10,snapshot='',mode='keyword'){if(typeof query!=='string'||query.length>300||typeof category!=='string'||category.length>80||!['keyword','concept'].includes(mode))throw Error('Invalid query, category or mode');const h=archive(snapshot),items=h?historicIndex(h):index,n=Math.min(30,Math.max(1,Number.isInteger(limit)?limit:10));const found=mode==='concept'?rankConcepts(items,query,category):rankDocs(items,query,category);return found.slice(0,n).map(({keywords,...item})=>({...item,url:locate(item,h),snapshot:h?.id||catalog.snapshot,id:item.id||catalog.articles.find(a=>a.url===new URL(item.path,catalog.site).href)?.id||null}))},
get(id,snapshot=''){if(typeof id!=='string'||!/^(guide|reference):[a-z0-9-]+$/.test(id))throw Error('Unknown article identifier');const h=archive(snapshot),[kind,slug]=id.split(':');if(h){const x=(kind==='guide'?h.articles:h.refdata).find(a=>a[0]===slug);if(!x)throw Error('Article unavailable in snapshot');const guide=kind==='guide',examples=guide?x[6]:x[7],desc=guide?x[4]:x[3],source=x[guide?9:10];const markdown='# '+x[1]+'\n\n'+desc+'\n\n'+(guide?x[5]:'Syntax: '+x[4])+'\n\n## Examples\n\n'+examples.map(([c,d])=>'~~~text\n'+c+'\n~~~\n\n'+d).join('\n\n')+'\n\n## Caveats\n\n'+(guide?x[8]:x[8])+'\n\nOfficial reference: '+source+'\n';return {id,url:locate({},h),source,snapshot:h.id,scope:'Archived AutoDocs source, not an upstream version certification',markdown}}
if(!articleMap.has(id))throw Error('Unknown article identifier');const a=articleMap.get(id),record=(a.type==='guide'?library.articles:library.references).find(x=>x.id===slug);if(!record)throw Error('Article unavailable');const file=new URL('../docs/raw/'+(a.type==='guide'?'guides/':'reference/')+slug+'.md',import.meta.url);return {id,url:a.url,source:a.source,snapshot:catalog.snapshot,scope:metadata.articles.find(x=>x.id===id)?.scope,markdown:readFileSync(file,'utf8')}},
roadmaps(){return roadmaps.roadmaps.map(({id,title,category,description,url})=>({id,title,category,description,url}))},
roadmap(id){const x=roadmaps.roadmaps.find(v=>v.id===id);if(!x)throw Error('Unknown roadmap');return x},
versions(){return versions},
evidence(question){if(typeof question!=='string'||question.length>300)throw Error('Question exceeds 300 characters');return db.search(question,'',8,'','concept').filter(x=>x.id).slice(0,4).map(x=>{const a=db.get(x.id);return {id:a.id,title:x.title,url:a.url,source:a.source,excerpt:a.markdown.slice(0,2400)}})}
};return db
}
