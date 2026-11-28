import {readFileSync,writeFileSync,mkdtempSync,rmSync,statSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join,resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';
import {validateExercise,gradeExercise} from './learning-contracts.mjs';
try{const [spec,source]=process.argv.slice(2);if(!spec||!source)throw Error('Usage: grade-local.mjs EXERCISE.json SOURCE_FILE');if(statSync(spec).size>1500000)throw Error('Exercise file too large');const exercise=validateExercise(JSON.parse(readFileSync(spec,'utf8'))),dir=mkdtempSync(join(tmpdir(),'ad-grade-'));try{const runner=fileURLToPath(new URL('./run-local.mjs',import.meta.url));const result=await gradeExercise(exercise,({language,stdin})=>{const input=join(dir,'input.txt');writeFileSync(input,stdin,{mode:0o600});const p=spawnSync(process.execPath,[runner,language,resolve(source),input],{encoding:'utf8',timeout:45000,maxBuffer:70000});return {exitCode:p.status??124,stdout:p.stdout||'',stderr:p.stderr||p.error?.message||''}});console.log(JSON.stringify(result,null,2));if(result.score!==result.max)process.exitCode=1}finally{rmSync(dir,{recursive:true,force:true})}}catch(e){console.error(e.message);process.exitCode=1}
