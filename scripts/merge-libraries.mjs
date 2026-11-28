import {validateBundle} from './schemas.mjs';
import {createHash} from 'node:crypto';
import {readFileSync,writeFileSync,renameSync} from 'node:fs';
import {resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
const digest=x=>createHash('sha256').update(JSON.stringify(x)).digest('hex');
export function mergeLibraries(base,incoming,{replace=false}={}){
const result=validateBundle(base),add=validateBundle(incoming),report={added:0,updated:0,unchanged:0,conflicts:[],duplicateBodies:[]};
for(const l of add.libraries){let dest=result.libraries.find(x=>x.id===l.id);if(!dest){dest={...l,versions:[]};result.libraries.push(dest)}
for(const v of l.versions){let ver=dest.versions.find(x=>x.id===v.id);if(!ver){ver={...v,locales:[]};dest.versions.push(ver)}
for(const t of v.locales){let loc=ver.locales.find(x=>x.id===t.id);if(!loc){loc={...t,documents:[]};ver.locales.push(loc)}
for(const d of t.documents){const path=d.path.join('/'),i=loc.documents.findIndex(x=>x.path.join('/')===path);if(i<0){loc.documents.push(d);report.added++}else if(digest(loc.documents[i])===digest(d))report.unchanged++;else if(replace){loc.documents[i]=d;report.updated++}else report.conflicts.push([l.id,v.id,t.id,path].join('/'))}}}}
const hashes=new Map();for(const l of result.libraries)for(const v of l.versions)for(const t of v.locales)for(const d of t.documents){const k=digest(d.markdown),path=[l.id,v.id,t.id,...d.path].join('/');if(hashes.has(k))report.duplicateBodies.push([hashes.get(k),path]);else hashes.set(k,path)}
return {bundle:validateBundle(result),report};
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){try{const [input,target='content/libraries.json',...flags]=process.argv.slice(2);if(!input)throw Error('Usage: merge-libraries.mjs PREVIEW [REGISTRY] [--apply] [--replace]');const before=readFileSync(target,'utf8'),x=mergeLibraries(JSON.parse(before),JSON.parse(readFileSync(input,'utf8')),{replace:flags.includes('--replace')});console.log(JSON.stringify(x.report,null,2));if(x.report.conflicts.length)throw Error('Conflicting routes; review before using --replace');if(flags.includes('--apply')){const backup=target+'.backup-'+digest(before).slice(0,12);writeFileSync(backup,before,{flag:'wx'});writeFileSync(target+'.tmp',JSON.stringify(x.bundle,null,2)+'\n',{flag:'wx'});renameSync(target+'.tmp',target);console.log('Registry updated. Rollback file: '+backup)}else console.log('Dry run only. Pass --apply to write.')}catch(e){console.error(e.message);process.exitCode=1}}
