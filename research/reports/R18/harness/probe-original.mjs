// Isolated research probe: never push or mutate external repository remotely.
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync, mkdirSync, rmSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { resolve, join } from 'node:path';
import { createHash } from 'node:crypto';
import { pathToFileURL } from 'node:url';
const pin='f5a8dfec0dfbfd345ad94dac980251783d90ac61';
const root=resolve(process.argv[2]||'');
const out=resolve(process.argv[3]||'r18-results');
const head=execFileSync('git',['rev-parse','HEAD'],{cwd:root,encoding:'utf8'}).trim();
if(head!==pin)throw Error('unexpected checkout '+head);
if(execFileSync('git',['status','--porcelain'],{cwd:root,encoding:'utf8'}).trim())throw Error('dirty checkout');
mkdirSync(out,{recursive:true});
const results=[];
function run(name,args,env={}){
  const r=spawnSync(process.execPath,args,{cwd:root,encoding:'utf8',timeout:180000,maxBuffer:8*1024*1024,env:{...process.env,...env}});
  writeFileSync(join(out,name+'.stdout.txt'),r.stdout||'');
  writeFileSync(join(out,name+'.stderr.txt'),r.stderr||'');
  const x={name,exit:r.status,signal:r.signal,error:r.error?.message??null};results.push(x);return x;
}
function digest(buf){return createHash('sha256').update(buf).digest('hex')}
const cat='crates/extensions/src/builtin_plugins/catalog.rs';
const path=join(root,cat);
const original=readFileSync(path);
let tmp;
try{
  for(const cmd of ['status','verify','propose'])run(cmd,['tools/mod-port/run.mjs',cmd,...(cmd==='propose'?['--json','10']:[])]);
  run('selftest',['tools/mod-port/selftest.mjs']);
  // Generate a fixture from original catalog (not historical upstream JSON).
  const {parseCatalog}=await import(pathToFileURL(join(root,'tools/mod-port/lib/catalog.mjs')).href);
  const rows=parseCatalog(root).map(p=>({id:p.id,vencordName:p.name,description:p.description}));
  if(rows.length!==166||new Set(rows.map(x=>x.id)).size!==166)throw Error('unexpected fixture shape');
  tmp=mkdtempSync(join(tmpdir(),'r18-gen-'));
  const input=join(tmp,'input.json'),a=join(tmp,'a.rs'),b=join(tmp,'b.rs');
  writeFileSync(input,JSON.stringify(rows));
  for(const [n,output] of [['generator-a',a],['generator-b',b]])run(n,['tools/mod-port/catalog/gen-catalog.mjs'],{VENCORD_PLUGINS:input,CATALOG_OUT:output});
  results.push({name:'generator-comparison',fixture:'reconstructed catalog, not original Vencord extraction',inputSha256:digest(readFileSync(input)),originalSha256:digest(original),a:existsSync(a)?digest(readFileSync(a)):null,b:existsSync(b)?digest(readFileSync(b)):null,equal:existsSync(a)&&existsSync(b)&&readFileSync(a).equals(readFileSync(b)),matchesOriginal:existsSync(a)&&original.equals(readFileSync(a))});
  // Mutations are limited to disposable checkout, restored even on failure.
  function mutate(name,rel,edit){
    const file=join(root,rel),before=readFileSync(file),after=edit(before.toString('utf8'));
    if(after===before.toString('utf8'))throw Error('mutation did not change '+rel);
    try{writeFileSync(file,after);const x=run(name,['tools/mod-port/run.mjs','verify']);x.falsePass=x.exit===0;}finally{writeFileSync(file,before);}
  }
  mutate('missing-pref','crates/local-store/src/lib.rs',s=>s.replace(/^\s*pub copy_emoji_markdown: bool,\r?\n/m,'\n'));
  mutate('missing-ui','crates/ui/src/lib.rs',s=>s.replace(/^\s*pub copy_emoji_markdown: bool,\r?\n/m,'\n'));
  mutate('unearned-native',cat,s=>s.replace(/(id: "translate",[\s\S]*?port: )Port::Planned/, '$1Port::Native'));
  mutate('consumer-removed','apps/desktop/src/main.rs',s=>s.replace('ui::emoji_details::set_markdown_copy(self.messaging.copy_emoji_markdown);','/* research mutation: consumer disconnected */'));
}finally{
  if(tmp)rmSync(tmp,{recursive:true,force:true});
  const clean=!execFileSync('git',['status','--porcelain'],{cwd:root,encoding:'utf8'}).trim();
  writeFileSync(join(out,'summary.json'),JSON.stringify({head,node:process.version,clean,results},null,2)+'\n');
  console.log(JSON.stringify({head,clean,results},null,2));
  if(!clean)process.exitCode=1;
}
// This is a measurement job, not a claim that original verify is sound.
if(results.filter(x=>['status','verify','propose','selftest','generator-a','generator-b'].includes(x.name)).some(x=>x.exit!==0))process.exitCode=1;
if(!results.find(x=>x.name==='generator-comparison')?.equal)process.exitCode=1;
