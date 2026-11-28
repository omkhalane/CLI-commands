import {readFileSync} from 'node:fs';
import {makePage,escape} from './library-engine.mjs';
export function addFoundation(files,site){
for(const name of ['storage','doc-components','learning-goals'])files['docs/assets/'+name+'.js']=readFileSync(new URL('../src/'+name+'.js',import.meta.url),'utf8');
for(const [p,h] of Object.entries(files)){if(!p.endsWith('.html')||p==='docs/404.html')continue;const rel='../'.repeat(p.split('/').length-2)||'./';let v=h;if(p==='docs/dashboard/index.html')v=v.replace('</head>','<script defer src="'+rel+'assets/storage.js"></script><script defer src="'+rel+'assets/learning-goals.js"></script></head>');if(v.includes('class="article"'))v=v.replace('</head>','<script defer src="'+rel+'assets/doc-components.js"></script></head>');files[p]=v}
return files}
