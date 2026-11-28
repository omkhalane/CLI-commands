import {readFileSync,writeFileSync,mkdtempSync,chmodSync,rmSync,statSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {randomUUID} from 'node:crypto';
import {spawn,spawnSync} from 'node:child_process';
const langs={
js:{image:'node:22-bookworm-slim',file:'main.js',cmd:['node','/src/main.js']},
python:{image:'python:3.13-slim',file:'main.py',cmd:['python','-B','/src/main.py']},
c:{image:'gcc:14',file:'main.c',cmd:['sh','-c','gcc -std=c17 -Wall -Wextra /src/main.c -o /work/main && /work/main']},
cpp:{image:'gcc:14',file:'main.cpp',cmd:['sh','-c','g++ -std=c++17 -Wall -Wextra /src/main.cpp -o /work/main && /work/main']},
java:{image:'eclipse-temurin:21-jdk',file:'Main.java',cmd:['sh','-c','javac -d /work /src/Main.java && java -Xmx256m -cp /work Main']},
rust:{image:'rust:1.85',file:'main.rs',cmd:['sh','-c','rustc /src/main.rs -o /work/main && /work/main']},
go:{image:'golang:1.24',file:'main.go',cmd:['go','run','/src/main.go']},
ruby:{image:'ruby:3.3',file:'main.rb',cmd:['ruby','/src/main.rb']},
php:{image:'php:8.3-cli',file:'main.php',cmd:['php','/src/main.php']},
bash:{image:'bash:5.2',file:'main.sh',cmd:['bash','/src/main.sh']},
dart:{image:'dart:3.7',file:'main.dart',cmd:['dart','/src/main.dart']},
r:{image:'r-base:4.4.2',file:'main.R',cmd:['Rscript','/src/main.R']},
perl:{image:'perl:5.40',file:'main.pl',cmd:['perl','/src/main.pl']}
};
const [lang,file,input]=process.argv.slice(2);
if(lang==='--list'){console.log(JSON.stringify(Object.fromEntries(Object.entries(langs).map(([k,v])=>[k,{image:v.image,filename:v.file}])),null,2));process.exit(0)}
if(!Object.hasOwn(langs,lang)||!file){console.error('Usage: node scripts/run-local.mjs LANGUAGE FILE [STDIN_FILE] | --list. Pull the listed image manually. Trusted local code only.');process.exit(2)}
function bounded(p,max){const st=statSync(p);if(!st.isFile()||st.size>max)throw Error('Expected a regular file of at most '+max+' bytes');return readFileSync(p)}
let dir,child,timer,name;let finished=false;
function remove(){if(name)spawnSync('docker',['rm','-f',name],{stdio:'ignore',timeout:5000});if(dir)rmSync(dir,{recursive:true,force:true})}
function finish(code){if(finished)return;finished=true;clearTimeout(timer);remove();process.exitCode=code}
try{const l=langs[lang],src=bounded(file,40000),stdin=input?bounded(input,32000):Buffer.alloc(0);dir=mkdtempSync(join(tmpdir(),'autodocs-run-'));if(dir.includes(','))throw Error('Temporary directory contains unsupported comma');chmodSync(dir,0o755);writeFileSync(join(dir,l.file),src,{mode:0o444});name='autodocs-'+randomUUID();const args=['run','--rm','--name',name,'--pull=never','-i','--network','none','--read-only','--cap-drop','ALL','--security-opt','no-new-privileges','--user','65534:65534','--pids-limit','64','--cpus','1','--memory','768m','--memory-swap','768m','--tmpfs','/work:rw,exec,nosuid,nodev,size=128m,mode=1777','--tmpfs','/tmp:rw,exec,nosuid,nodev,size=128m,mode=1777','--mount','type=bind,src='+dir+',dst=/src,readonly','--workdir','/work','-e','HOME=/work','-e','GOCACHE=/work/go-cache','-e','GOPATH=/work/go','-e','GOTOOLCHAIN=local','-e','GOPROXY=off','-e','PYTHONDONTWRITEBYTECODE=1','--entrypoint',l.cmd[0],l.image,...l.cmd.slice(1)];child=spawn('docker',args,{stdio:['pipe','pipe','pipe']});let count=0;
const handle=(stream,chunk)=>{if(finished)return;const remaining=32768-count;if(remaining>0)stream.write(chunk.subarray(0,remaining));count+=chunk.length;if(count>32768){console.error('\nOutput limit exceeded.');child.kill('SIGTERM');finish(124)}};
child.stdout.on('data',b=>handle(process.stdout,b));child.stderr.on('data',b=>handle(process.stderr,b));child.stdin.on('error',()=>{});child.stdin.end(stdin);child.on('error',e=>{console.error(e.message);finish(1)});child.on('close',code=>finish(code??1));timer=setTimeout(()=>{console.error('\n30-second execution limit exceeded.');child.kill('SIGTERM');finish(124)},30000);for(const s of ['SIGINT','SIGTERM'])process.once(s,()=>{child.kill('SIGTERM');finish(130)});
}catch(e){console.error(e.message);finish(1)}
