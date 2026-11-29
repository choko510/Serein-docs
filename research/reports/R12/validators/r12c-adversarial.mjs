import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
const dir=process.argv[2], read=n=>fs.readFileSync(path.join(dir,n),'utf8');
const p=JSON.parse(read('canonical-plan.json')), s=JSON.parse(read('bootstrap-state-machine.json'));
const source=read('validate_r11.mjs');
const sandbox={}; vm.createContext(sandbox);
const start=source.indexOf('function model()'),end=source.indexOf('function runFixtures(');
if(start<0||end<0)throw Error('pinned model boundary missing');
vm.runInContext(source.slice(start,end)+';globalThis.api=model();',sandbox);
const a=sandbox.api, now=1000, used=new Set(), ctx=Object.fromEntries(p.selection.receipt_context_keys.map(k=>[k,k==='candidate_tree_oid'||k==='final_integration_tree_oid'?'tree':k==='approval_target_sha'||k==='final_integration_commit_sha'?'C':'v-'+k]));
const good={subject:'EV-HUMAN',status:'PASS',authenticated:true,nonce:'fixture',issued_at:900,expires_at:1100,context:ctx};
const tests=[];
function run(id,expected,f){let observed,detail;try{f();observed='ACCEPT'}catch(e){observed='REJECT';detail=e.message}tests.push({id,expected,observed,matched:expected===observed,detail})}
const both=(k,v)=>{const c={...ctx,[k]:v};return [c,{...good,context:c}]};
run('valid-fixture','ACCEPT',()=>a.receipt(ctx,good,now,new Set()));
run('empty-context','REJECT',()=>a.receipt({}, {...good,context:{}},now,new Set()));
for(const k of p.selection.receipt_context_keys){const c={...ctx};delete c[k];run('missing:'+k,'REJECT',()=>a.receipt(c,{...good,context:c},now,new Set()))}
for(const [k,v,label] of [['upstream_sha',null,'null'],['manifest_digest',undefined,'undefined'],['patch_stack_digest','','empty'],['target',23,'type'],['policy_version','obsolete','policy'],['target','wrong-target','target'],['profile','U','profile'],['selection_digest','other-product','scope'],['extra','extra','unknown-field']])run(label,'REJECT',()=>a.receipt(...both(k,v),now,new Set()));
for(const [id,patch] of [['issuer',{issuer_id:'attacker'}],['unauthorized-signer',{signature:'fake'}],['gate-scope',{gate_id:'other'}],['nonzero-command',{command_results:[{argv:['false'],exit:1,status:'PASS'}]}],['malformed-command',{command_results:'invalid'}],['artifact-digest',{artifact_digests:[{name:'bad',sha256:'wrong'}]}]])run(id,'REJECT',()=>a.receipt(ctx,{...good,...patch},now,new Set()));
run('expired','REJECT',()=>a.receipt(ctx,{...good,expires_at:999},now,new Set()));
run('replayed','REJECT',()=>a.receipt(ctx,good,now,new Set(['fixture'])));
run('context-null','REJECT',()=>a.receipt(null,{...good,context:null},now,new Set()));
run('different-approval','REJECT',()=>a.receipt({...ctx,approval_target_sha:'D'},{...good,context:{...ctx,approval_target_sha:'D'}},now,new Set()));
run('same-tree-different-commit','REJECT',()=>a.receipt({...ctx,final_integration_commit_sha:'D',approval_target_sha:'D'},good,now,new Set()));
const selected=a.selection(p);
const allIds=new Set([...s.transitions.flatMap(t=>t.requires),...selected.final_gates,...selected.final_prs,'PR-1102']);
const receipts=Object.fromEntries([...allIds].map(id=>[id,{...good,subject:id,nonce:id}]));
const chain=[];let ledger=new Set();for(const t of s.transitions){try{a.authorizeTransition(p,s,t.from,t.to,ctx,receipts,now,ledger,selected);chain.push({from:t.from,to:t.to,result:'ACCEPT'})}catch(e){chain.push({from:t.from,to:t.to,result:'REJECT',detail:e.message});break}}
let reissued=[];ledger=new Set();for(const [i,t] of s.transitions.entries()){const batch=Object.fromEntries([...allIds].map(id=>[id,{...receipts[id],nonce:i+':'+id}]));try{a.authorizeTransition(p,s,t.from,t.to,ctx,batch,now,ledger,selected);reissued.push('ACCEPT')}catch(e){reissued.push(e.message);break}}
const fake={final_gates:[],final_prs:[]};
const last=s.transitions[5], short=Object.fromEntries(last.requires.map(id=>[id,receipts[id]]));
run('caller-supplied-empty-selection','REJECT',()=>a.authorizeTransition(p,s,last.from,last.to,ctx,short,now,new Set(),fake));
run('stateless-transition-from-claimed-state','REJECT',()=>a.authorizeTransition(p,s,last.from,last.to,ctx,receipts,now,new Set(),selected));
run('missing-milestone-gates-at-M03','REJECT',()=>{const t=s.transitions[3];a.authorizeTransition(p,s,t.from,t.to,ctx,Object.fromEntries(t.requires.map(id=>[id,receipts[id]])),now,new Set(),selected)});
run('required-withdrawal','REJECT',()=>a.withdraw(p,selected,'PR-107'));
const bundles=p.prs.filter(q=>['OPTIONAL','CONDITIONAL'].includes(q.mode)), conditional=p.features.filter(f=>f.mode==='CONDITIONAL').map(f=>f.id);
let combinations=0, distinct=new Set(), failures=[];for(let mask=0;mask<(1<<bundles.length);mask++){const req=bundles.filter((q,i)=>mask&(1<<i)).flatMap(q=>q.features);try{const out=a.selection(p,req,conditional);distinct.add(out.prs.join(','));combinations++}catch(e){failures.push({mask,error:e.message})}}
const result={scope:'Actual pinned R11 model executed in Node vm; synthetic inputs only; ACCEPT for expected REJECT is a counterexample, not product exploit',tests,unexpected_accepts:tests.filter(t=>t.expected==='REJECT'&&t.observed==='ACCEPT').length,chain,reissued_chain:reissued,combination_count:combinations,distinct_selections:distinct.size,combination_failures:failures};
console.log(JSON.stringify(result,null,2));fs.writeFileSync(process.argv[3],JSON.stringify(result,null,2)+'\n');
if(!tests.some(t=>t.id==='empty-context'&&t.observed==='ACCEPT'))process.exitCode=1;
