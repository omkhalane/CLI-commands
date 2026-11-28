export function parseStoredZip(buffer){
const v=new DataView(buffer),decode=new TextDecoder('utf-8',{fatal:true}),files=Object.create(null);let pos=0,total=0,count=0;const nameOK=n=>/^[a-zA-Z0-9][a-zA-Z0-9_-]{0,55}\.(html|css|js|json|txt|md)$/.test(n);
if(v.byteLength>300000)throw Error('Archive exceeds 300 KB');
while(pos+4<=v.byteLength&&v.getUint32(pos,true)===0x04034b50){
if(pos+30>v.byteLength)throw Error('Truncated ZIP header');const flags=v.getUint16(pos+6,true),method=v.getUint16(pos+8,true),packed=v.getUint32(pos+18,true),size=v.getUint32(pos+22,true),nl=v.getUint16(pos+26,true),extra=v.getUint16(pos+28,true),start=pos+30+nl+extra;
if((flags&~0x800)!==0||method!==0||packed!==size||size>40000||start+size>v.byteLength||++count>30)throw Error('Use an uncompressed AutoDocs ZIP with no encryption or streaming records');
const name=decode.decode(new Uint8Array(buffer,pos+30,nl));if(!nameOK(name)||Object.hasOwn(files,name))throw Error('Invalid or duplicate filename');total+=size;if(total>180000)throw Error('Project exceeds 180 KB');files[name]=decode.decode(new Uint8Array(buffer,start,size));pos=start+size;
}
if(!Object.hasOwn(files,'index.html')||pos+4>v.byteLength||v.getUint32(pos,true)!==0x02014b50)throw Error('Expected a stored ZIP with index.html and central directory');return {name:'Imported web project',files};
}
