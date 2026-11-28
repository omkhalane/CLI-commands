import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
const map={
"guide:html-basics":["html.elements.main","html.elements.button","html.elements.input"],
"guide:web-accessibility":["html.elements.label","html.elements.button"],
"guide:css-basics":["css.properties.color","css.properties.display","css.properties.custom-property"],
"guide:css-layout":["css.properties.display.flex","css.properties.display.grid","css.at-rules.media"],
"guide:dom":["api.Document.querySelector","api.EventTarget.addEventListener"],
"guide:web-fetch":["api.fetch","api.AbortController"],
"guide:web-storage":["api.Window.localStorage"],
"guide:web-workers":["api.Worker"],
"guide:svg-basics":["svg.elements.svg","svg.elements.circle"],
"guide:canvas-basics":["api.CanvasRenderingContext2D","api.HTMLCanvasElement.getContext"],
"guide:javascript-async":["javascript.builtins.Promise","javascript.statements.async_function"],
"guide:javascript-objects":["javascript.builtins.Object.keys","javascript.builtins.Map"],
"guide:javascript-arrays":["javascript.builtins.Array.map","javascript.builtins.Array.filter"]
};
const escape=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function display(s){if(!s)return 'Unknown';return (Array.isArray(s)?s:[s]).map(x=>{let v=x.version_added===true?'Supported (version unspecified)':x.version_added===false?'Not supported':x.version_added===null||x.version_added===undefined?'Unknown':String(x.version_added)+'+';if(x.version_removed)v+='; removed '+x.version_removed;if(x.partial_implementation)v+='; partial';if(x.flags?.length)v+='; flags required';if(x.prefix)v+='; prefix '+x.prefix;if(x.alternative_name)v+='; alternative '+x.alternative_name;return v}).join(' / ')}
export function addCompatibility(files,site){
let bcd;try{bcd=require('@mdn/browser-compat-data')}catch{}
const catalog=JSON.parse(files["docs/api/v1/index.json"]);
const browsers=[["chrome","Chrome"],["edge","Edge"],["firefox","Firefox"],["safari","Safari"],["chrome_android","Chrome Android"],["safari_ios","Safari iOS"],["nodejs","Node.js"]];
let entries=[];
for(const a of catalog.articles){let paths=map[a.id]||[];if(a.type==="reference"){const m=a.title.match(/^(Array|Object|Promise|JSON|Map|Set|String|Number)(?:\.prototype)?\.([A-Za-z]+)\(\)$/);if(m)paths=["javascript.builtins."+m[1]+"."+m[2]]}
const features=paths.flatMap(path=>{const v=path.split('.').reduce((x,k)=>x?.[k],bcd)?.__compat;return v?[{path,status:v.status,support:v.support,mdn_url:v.mdn_url,spec_url:v.spec_url}]:[]});
if(!features.length)continue;entries.push({id:a.id,features});
const file="docs/"+a.url.slice(site.length)+"index.html",h=files[file];if(!h)continue;
const section='<section id="compatibility"><h2>Browser and runtime compatibility</h2><p>Data from <a href="https://github.com/mdn/browser-compat-data">MDN Browser Compatibility Data</a> (CC0-1.0), release '+escape(bcd.__meta.version)+'. Version labels are reported support starts, not a guarantee of complete support or independent AutoDocs testing.</p><div class="compat-scroll" tabindex="0" role="region" aria-label="Browser compatibility table"><table><thead><tr><th scope="col">Feature</th>'+browsers.map(([,label])=>'<th scope="col">'+label+'</th>').join('')+'</tr></thead><tbody>'+features.map(f=>'<tr><th scope="row">'+escape(f.path)+(f.status?.deprecated?' (Deprecated)':'')+(f.status?.experimental?' (Experimental)':'')+'</th>'+browsers.map(([id])=>'<td>'+escape(display(f.support[id]))+'</td>').join('')+'</tr>').join('')+'</tbody></table></div><p>Review upstream notes, flags, exceptions and implementation details before relying on a feature.</p><p><a href="../../api/v1/compatibility.json">Structured compatibility data</a></p></section>';
files[file]=h.replace('<div class="article-end">',()=>section+'<div class="article-end">').replace("</head>",'<style>.compat-scroll{overflow:auto;max-width:100%}.compat-scroll table{min-width:660px;display:table!important}.compat-scroll th,.compat-scroll td{font-size:.78rem;padding:7px;white-space:normal}</style></head>').replace(/(<nav aria-label="On this page">)/,'$1<a href="#compatibility">Compatibility</a>');
const raw="docs/raw/"+(a.type==="guide"?"guides/":"reference/")+a.id.split(':')[1]+".md";const md="\n## Compatibility\n\nData: MDN Browser Compatibility Data "+bcd.__meta.version+" (CC0-1.0).\n\n"+features.map(f=>"- "+f.path+": "+browsers.map(([id,label])=>label+" "+display(f.support[id])).join("; ")).join("\n")+"\n";files[raw]+=md;const root=raw.slice("docs/raw/".length);if(files[root])files[root]+=md;
}
files["docs/api/v1/compatibility.json"]=JSON.stringify({schemaVersion:1,source:"https://github.com/mdn/browser-compat-data",license:"CC0-1.0",version:bcd?.__meta?.version||null,timestamp:bcd?.__meta?.timestamp||null,available:!!bcd,articles:entries},null,2)+"\n";
catalog.compatibility=site+"api/v1/compatibility.json";files["docs/api/v1/index.json"]=JSON.stringify(catalog,null,2)+"\n";files["docs/llms.txt"]+="\n- [Browser compatibility data]("+site+"api/v1/compatibility.json)\n";if(entries.length)files["docs/llms-full.txt"]+="\n\n# Browser compatibility summary\n\n"+entries.map(e=>e.id+"\n"+e.features.map(f=>"- "+f.path+": "+browsers.map(([id,label])=>label+" "+display(f.support[id])).join("; ")).join("\n")).join("\n\n")+"\n";
files["README.md"]=files["README.md"].replace("## Contributing","## Browser compatibility\n\nOptional local dependency: npm install --no-save --package-lock=false @mdn/browser-compat-data@8.1.10. CI installs this pinned release. The selected feature tables are attributed to the CC0-1.0 MDN BCD project. No compatibility numbers are fabricated when the package is unavailable.\n\n## Contributing");return files
}
