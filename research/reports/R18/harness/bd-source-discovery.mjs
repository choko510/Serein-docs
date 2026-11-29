// Public catalog discovery only; no addon execution, installation, credentials or mutable source fetch.
import { readFileSync,writeFileSync,mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';
const fixture=JSON.parse(readFileSync(new URL('./bd-r04-names.json',import.meta.url),'utf8'));
const out=process.argv[2];assert.ok(out);mkdirSync(out,{recursive:true});
const endpoint='https://api.betterdiscord.app/v3/store/addons';
const hash=(b,algorithm='sha256')=>createHash(algorithm).update(b).digest('hex');
async function bytes(url,max=5*1024*1024){
 const r=await fetch(url,{redirect:'error',signal:AbortSignal.timeout(20000),headers:{'User-Agent':'Serein-docs research inventory','Accept':'*/*'}});
 if(!r.ok){await r.body?.cancel();throw Error('HTTP '+r.status);}
 if(Number(r.headers.get('content-length'))>max){await r.body?.cancel();throw Error('size limit');}
 const chunks=[];let n=0;
 const reader=r.body.getReader();
 try{while(true){const {done,value}=await reader.read();if(done)break;n+=value.byteLength;if(n>max)throw Error('size limit');chunks.push(Buffer.from(value));}}
 finally{await reader.cancel().catch(()=>{});}
 return Buffer.concat(chunks);
}
const sourceURL=s=>{
 if(typeof s!=='string')return null;
 const m=s.match(/^https:\/\/raw\.githubusercontent\.com\/([A-Za-z0-9_.-]+)\/([A-Za-z0-9_.-]+)\/([0-9a-f]{40})\/([A-Za-z0-9_./%+-]+)$/);
 if(!m||[m[1],m[2],...m[4].split('/')].some(p=>!p||p==='.'||p==='..'||/%2e|%2f|%5c/i.test(p)))return null;
 return {owner:m[1],repo:m[2],commit:m[3],path:m[4],url:s};
};
const raw=(p,path)=>'https://raw.githubusercontent.com/'+p.owner+'/'+p.repo+'/'+p.commit+'/'+path;
const licenseCache=new Map();
async function license(p){
 const key=[p.owner,p.repo,p.commit].join('/');
 if(!licenseCache.has(key))licenseCache.set(key,(async()=>{
  const found=[],errors=[];
  for(const path of ['LICENSE','LICENSE.md','LICENSE.txt','COPYING']){
   try{const b=await bytes(raw(p,path),512*1024);const s=b.toString('utf8');
    const observed=/GNU (?:AFFERO |LESSER )?GENERAL PUBLIC LICENSE/i.test(s)?'GNU license text; version and applicability review':/Permission is hereby granted, free of charge/i.test(s)?'MIT-like text; applicability review':/Apache License/i.test(s)?'Apache-like text; applicability review':'unclassified text';
    found.push({url:raw(p,path),sha256:hash(b),observed});
   }catch(e){if(String(e.message)!=='HTTP 404')errors.push({path,error:String(e.message)});}
  }
  return {found,errors};
 })());
 return licenseCache.get(key);
}
const norm=s=>s.toLowerCase().replace(/[^a-z0-9]/g,'');
try{
 const input=process.argv[3]?readFileSync(process.argv[3]):await bytes(endpoint,20*1024*1024);
 const data=JSON.parse(input.toString('utf8'));
 const list=Array.isArray(data)?data:data.addons;
 assert.ok(Array.isArray(list)&&list.length>0,'unexpected store response');
 const snapshot=list.filter(x=>x.type==='plugin').map(x=>({id:String(x.id),name:x.name,type:'plugin',latest_source_url:x.latest_source_url??null})).filter(x=>typeof x.name==='string');
 assert.ok(snapshot.length>0&&snapshot.length<5000,'unexpected plugin inventory');
 snapshot.sort((a,b)=>a.id<b.id?-1:a.id>b.id?1:0);
 assert.equal(new Set(snapshot.map(x=>x.id)).size,snapshot.length,'duplicate store IDs');
 writeFileSync(join(out,'store-snapshot.json'),JSON.stringify(snapshot,null,2)+'\n');
 const aliases={"Updated ImageFolder":["ImageFolder","1070"],"Updated GifCaptioner":["GifCaptioner","1074"],"Updated BetterTTS":["BetterTTS","1188"],"Updated BypassBlockedOrIgnored":["BypassBlockedOrIgnored","1262"],"Updated NoSpotifyPause":["NoSpotifyPause","1269"],"Updated VideoCompressor":["VideoCompressor","1410"],"Updated AutoSwitchStatus":["AutoSwitchStatus","1459"]};
 const queue=fixture.names.map(name=>{
   const alias=aliases[name];
   if(alias){const candidates=snapshot.filter(x=>x.name===alias[0]&&x.id===alias[1]);return {name,match:'reviewed-store-display-prefix',candidates};}
   const exact=snapshot.filter(x=>x.name===name), normalized=snapshot.filter(x=>norm(x.name)===norm(name));
   const candidates=exact.length?exact:normalized;
   return {name,match:exact.length?'exact':'normalized',candidates};
 });
 assert.equal(queue.length,221);
 const results=new Array(queue.length);let cursor=0;
 async function worker(){for(;;){
  const i=cursor++;if(i>=queue.length)return;
  const q=queue[i];
  if(q.candidates.length!==1){results[i]={name:q.name,state:q.candidates.length?'AMBIGUOUS':'NOT_IN_CURRENT_STORE',candidateIds:q.candidates.map(x=>x.id)};continue;}
  const item=q.candidates[0],p=sourceURL(item.latest_source_url);
  const row={name:q.name,storeId:item.id,match:q.match,storeName:item.name,source:item.latest_source_url,state:'UNPINNED_OR_UNSUPPORTED_SOURCE'};
  results[i]=row;
  if(!p)continue;
  try{
   const b=await bytes(p.url);const s=b.toString('utf8');
   row.state='PINNED_SOURCE_FETCHED';row.bytes=b.length;row.sha256=hash(b);
   row.gitBlob=hash(Buffer.concat([Buffer.from('blob '+b.length+'\0'),b]),'sha1');
   row.headerLicense=s.slice(0,5000).match(/(?:SPDX-License-Identifier:|@license)\s*([^\r\n*]+)/i)?.[1]?.trim().slice(0,160)??null;
   row.bdfdbLexical=/BDFDB/.test(s);row.bdApiLexical=/BdApi/.test(s);
   row.license=await license(p);row.licenseStatus='NOT_CLEARED';row.semantic='REVIEW_REQUIRED';row.runtime='NOT_RUN';
  }catch(e){row.state='FETCH_FAILED';row.error=String(e.message);}
 }}
 await Promise.all(Array.from({length:6},worker));
 const counts={};for(const r of results)counts[r.state]=(counts[r.state]??0)+1;
 const groups={};for(const r of results)if(r.gitBlob)(groups[r.gitBlob]??=[]).push(r.name);
 const summary={schema:1,endpoint,inputMode:process.argv[3]?'frozen snapshot':'live discovery',inputSha256:hash(input),r04Head:fixture.r04Head,storePlugins:snapshot.length,counts,duplicateBlobGroups:Object.values(groups).filter(g=>g.length>1),closure:'NOT_CLEARED'};
 writeFileSync(join(out,'source-evidence.json'),JSON.stringify(results,null,2)+'\n');
 writeFileSync(join(out,'summary.json'),JSON.stringify(summary,null,2)+'\n');
 console.log(JSON.stringify(summary,null,2));
 // A completed inventory is not adoption. Unresolved rows are explicitly visible.
 if(counts.FETCH_FAILED)process.exitCode=1;
}catch(e){writeFileSync(join(out,'failure.json'),JSON.stringify({endpoint,error:String(e.message)},null,2)+'\n');throw e;}
