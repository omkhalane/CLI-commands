import {createHash} from 'node:crypto';
import {escape} from './library-engine.mjs';
const unescape=s=>String(s||'').replace(/&(?:amp|quot|lt|gt|#39);/g,x=>({'&amp;':'&','&quot;':'"','&lt;':'<','&gt;':'>','&#39;':"'"}[x]));
const meta=(html,key)=>unescape(html.match(new RegExp('<meta (?:name|property)="'+key+'" content="([^"]*)"'))?.[1]||'');
export function addSEO(files,site){
 const articles=[];for(const [p,html] of Object.entries(files)){if(!p.endsWith('/index.html')&&p!=='docs/index.html')continue;const path=p.slice(5).replace(/index\.html$/,''),url=site+path,title=unescape(html.match(/<title>([^<]*)<\/title>/)?.[1]||'AutoDocs'),description=meta(html,'description');if(/noindex/i.test(meta(html,'robots')))continue;let h=html;
 if(!h.includes('application/ld+json')){const schema=JSON.stringify({'@context':'https://schema.org','@type':'WebPage',name:title,description,url,inLanguage:h.match(/<html lang="([^"]+)"/)?.[1]||'en'}).replace(/</g,'\\u003c');h=h.replace('</head>','<script type="application/ld+json">'+schema+'</script></head>')}
 if(!h.includes('name="twitter:card"'))h=h.replace('</head>','<meta name="twitter:card" content="summary_large_image"></head>');
 files[p]=h;if(path.startsWith('guides/')||path.startsWith('reference/')||path.startsWith('library/')){const updated=path.startsWith('library/')?h.match(/<p>Updated (\d{4}-\d{2}-\d{2})<\/p>/)?.[1]:null;articles.push({title,url,description,updated:updated||null})}
 }
 const root=site;files['docs/feed.xml']='<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>AutoDocs documentation</title><link>'+escape(root)+'</link><description>AutoDocs documentation catalog. Dates are included only where provided by the source.</description><atom:link href="'+escape(root+'feed.xml')+'" rel="self" type="application/rss+xml"/>'+articles.sort((a,b)=>(b.updated||'').localeCompare(a.updated||'')||a.title.localeCompare(b.title)).slice(0,500).map(x=>'<item><title>'+escape(x.title)+'</title><link>'+escape(x.url)+'</link><guid isPermaLink="true">'+escape(x.url)+'</guid><description>'+escape(x.description)+'</description>'+(x.updated?'<pubDate>'+new Date(x.updated+'T00:00:00Z').toUTCString()+'</pubDate>':'')+'</item>').join('')+'</channel></rss>\n';
 for(const [p,h] of Object.entries(files))if(p.endsWith('.html')&&!h.includes('application/rss+xml'))files[p]=h.replace('</head>','<link rel="alternate" type="application/rss+xml" title="AutoDocs documentation feed" href="'+site+'feed.xml"></head>');
 const catalog=JSON.parse(files['docs/api/v1/index.json']);catalog.feed=site+'feed.xml';files['docs/api/v1/index.json']=JSON.stringify(catalog,null,2)+'\n';return files
}
