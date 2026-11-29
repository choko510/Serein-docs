import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import vm from 'node:vm';
import crypto from 'node:crypto';
const dir=process.argv[2], out=process.argv[3];
const read=n=>fs.readFileSync(path.join(dir,n),'utf8');
const p=JSON.parse(read('canonical-plan.json')), s=JSON.parse(read('bootstrap-state-machine.json'));
const {model}=await import(path.resolve(dir,'validate_r11.mjs'));
const a=model(), tmp=fs.mkdtempSync(path.join(os.tmpdir(),'r12f-')), now=1000;
const clone=x=>JSON.parse(JSON.stringify(x));
const canonical=x=>x===null||typeof x!=='object'?JSON.stringify(x):Array.isArray(x)?'['+x.map(canonical).join(',')+']':'{'+Object.keys(x).sort().map(k=>JSON.stringify(k)+':'+canonical(x[k])).join(',')+'}';
const sha=x=>crypto.createHash('sha256').update(x).digest('hex');
const keys=p.selection.receipt_context_keys;
const ctx={repo_id:'org/serein',operation:'VERIFY',epoch:0,upstream_sha:'1'.repeat(40),previous_main_sha:'2'.repeat(40),patch_stack_digest:'3'.repeat(64),manifest_digest:'4'.repeat(64),selection_digest:'5'.repeat(64),candidate_commit_sha:'6'.repeat(40),candidate_tree_oid:'7'.repeat(40),final_integration_commit_sha:'8'.repeat(40),final_integration_tree_oid:'7'.repeat(40),approval_target_sha:'8'.repeat(40),policy_version:p.policy_version,target:'all-supported',profile:'S1',toolchain:'rustc-fixture',fixture_digest:'9'.repeat(64),advisory_db_sha:'a'.repeat(40),artifact_set_digest:'b'.repeat(64),external_evidence_manifest_digest:'c'.repeat(64)};
const signer={'isolated-runner-1':['kid-runner-1','r11c-fixture-runner-secret'],'human-approver-1':['kid-human-1','r11c-fixture-human-secret'],'ci-status-app-1':['kid-ci-1','r11c-fixture-ci-secret']};
function sign(r){const x={...r};delete x.signature;return {...x,signature:crypto.createHmac('sha256',signer[x.issuer_id][1]).update(canonical(x)).digest('hex')}}
function evidence(subject,c,mods={}){const r={kind:'EVIDENCE',subject,gate_id:subject,status:'PASS',issuer_id:'isolated-runner-1',key_id:'kid-runner-1',issued_at:900,expires_at:2000,command_results:[{argv:['cargo','test','--locked'],exit:0,status:'PASS'}],artifact_digests:[{name:'bundle.bin',sha256:'d'.repeat(64),size:10}],context:{...c,operation:'VERIFY'},...mods};r.external_evidence_manifest_digest=sha(canonical({subject:r.subject,command_results:r.command_results,artifact_digests:r.artifact_digests}));return sign(r)}
function approval(subject,c,nonce){const gate=p.gates.find(g=>g.id===subject);return sign({kind:'APPROVAL',subject,gate_id:subject,status:'PASS',issuer_id:'human-approver-1',key_id:'kid-human-1',nonce,issued_at:900,expires_at:2000,context:{...c,operation:gate.operation}})}
const opt={requiredKeys:keys,policyVersion:p.policy_version,expectedKind:'EVIDENCE',expectedSubject:'EV-ISOLATION'};
const tests=[];function test(id,expected,fn){let observed='ACCEPT',detail;try{const v=fn();if(v===false)throw Error('false result');}catch(e){observed='REJECT';detail=e.message}tests.push({id,expected,observed,matched:expected===observed,detail})}
function require(x,msg){if(!x)throw Error(msg)}
const receipt=(c,r,o=opt)=>a.receipt(c,r,now,new Set(),o);
test('valid-independent-signed-evidence','ACCEPT',()=>{const ev=evidence('EV-ISOLATION',ctx);const c={...ctx,external_evidence_manifest_digest:ev.external_evidence_manifest_digest};return receipt(c,evidence('EV-ISOLATION',c))});
test('empty-context','REJECT',()=>receipt({},evidence('EV-ISOLATION',{})));
for(const k of keys){const c={...ctx};delete c[k];test('missing:'+k,'REJECT',()=>receipt(c,evidence('EV-ISOLATION',c)))}
test('unknown-context-key','REJECT',()=>receipt({...ctx,extra:'v'},evidence('EV-ISOLATION',{...ctx,extra:'v'})));
for(const [k,v] of [['upstream_sha',null],['manifest_digest',undefined],['patch_stack_digest',''],['target',23],['policy_version','obsolete'],['target','bad'],['profile','INVALID']]){const c={...ctx,[k]:v};test('invalid:'+k+':'+String(v),'REJECT',()=>receipt(c,evidence('EV-ISOLATION',c)))}
test('bad-issuer','REJECT',()=>receipt(ctx,{...evidence('EV-ISOLATION',ctx),issuer_id:'untrusted'}));
test('wrong-signature','REJECT',()=>receipt(ctx,{...evidence('EV-ISOLATION',ctx),signature:'0'.repeat(64)}));
test('wrong-gate','REJECT',()=>receipt(ctx,evidence('EV-ISOLATION',ctx,{gate_id:'other'})));
test('signed-exit-nonzero','REJECT',()=>receipt(ctx,evidence('EV-ISOLATION',ctx,{command_results:[{argv:['false'],exit:1,status:'PASS'}]})));
test('signed-malformed-command','REJECT',()=>receipt(ctx,evidence('EV-ISOLATION',ctx,{command_results:'bad'})));
test('expired','REJECT',()=>receipt(ctx,evidence('EV-ISOLATION',ctx,{expires_at:999})));
test('different-approval-commit','REJECT',()=>receipt({...ctx,approval_target_sha:'f'.repeat(40)},evidence('EV-ISOLATION',{...ctx,approval_target_sha:'f'.repeat(40)})));
test('wrong-scope-against-trusted','REJECT',()=>receipt(ctx,evidence('EV-ISOLATION',{...ctx,repo_id:'other'})));
test('wrong-target-against-trusted','REJECT',()=>receipt(ctx,evidence('EV-ISOLATION',{...ctx,target:'x86_64-pc-windows-msvc'})));
test('wrong-profile-against-trusted','REJECT',()=>receipt(ctx,evidence('EV-ISOLATION',{...ctx,profile:'E'})));
test('malformed-sha-digest-signed','REJECT',()=>{const c={...ctx,upstream_sha:'no-sha',patch_stack_digest:'no-digest'};return receipt(c,evidence('EV-ISOLATION',c))});
test('standalone-18-key-context','REJECT',()=>{const c={...ctx};delete c.repo_id;delete c.toolchain;delete c.advisory_db_sha;return a.receipt(c,evidence('EV-ISOLATION',c),now,new Set())});
test('signed-unknown-envelope-field','REJECT',()=>receipt(ctx,evidence('EV-ISOLATION',ctx,{extra:'unknown'})));
test('signed-invalid-argv-type','REJECT',()=>receipt(ctx,evidence('EV-ISOLATION',ctx,{command_results:[{argv:[42],exit:0,status:'PASS'}]})));
test('signed-artifact-unknown-name','REJECT',()=>receipt(ctx,evidence('EV-ISOLATION',ctx,{artifact_digests:[{name:'unexpected.bin',sha256:'e'.repeat(64),size:10}]}),{...opt,expectedArtifactDigests:{'bundle.bin':'d'.repeat(64)}}));
test('signed-artifact-manifest-disconnected','REJECT',()=>receipt(ctx,evidence('EV-ISOLATION',ctx,{artifact_digests:[{name:'bundle.bin',sha256:'e'.repeat(64),size:10}]})));
test('signed-manifest-context-unbound','REJECT',()=>{const ev=evidence('EV-ISOLATION',ctx);require(ev.external_evidence_manifest_digest!==ctx.external_evidence_manifest_digest,'fixture digest equal');return receipt(ctx,ev)});
test('signed-artifact-duplicates-negative-size','REJECT',()=>receipt(ctx,evidence('EV-ISOLATION',ctx,{artifact_digests:[{name:'bundle.bin',sha256:'d'.repeat(64),size:-1},{name:'bundle.bin',sha256:'e'.repeat(64),size:10}]})));
test('signed-unrelated-command','REJECT',()=>receipt(ctx,evidence('EV-ISOLATION',ctx,{command_results:[{argv:['true'],exit:0,status:'PASS'}]})));
test('issuer-role-mismatch-signed','REJECT',()=>receipt(ctx,evidence('EV-ISOLATION',ctx,{issuer_id:'ci-status-app-1',key_id:'kid-ci-1'}),{...opt,expectedIssuerRole:'isolated_runner'}));
const subjects=[...p.prs.map(x=>x.id),...p.gates.filter(x=>x.kind!=='APPROVAL').map(x=>x.id)];
let counter=0;
const trustedGateManifests=Object.fromEntries(subjects.map(subject=>{const ev=evidence(subject,ctx);return [subject,{manifest_digest:ev.external_evidence_manifest_digest,expected_commands:[['cargo','test','--locked']],expected_artifacts:{'bundle.bin':'d'.repeat(64)}}]}));
function store(profile='S1',request=[],conditional=[],manifests=trustedGateManifests){return a.createStore(path.join(tmp,'s'+counter+++'.json'),p,ctx,profile,request,conditional,{trustedGateManifests:manifests})}
function bag(c,tag){const b=Object.fromEntries(subjects.map(x=>[x,evidence(x,c)]));for(const g of p.gates.filter(x=>x.kind==='APPROVAL'))b[g.id]=approval(g.id,c,g.id+':'+tag);return b}
function step(st,i,opts={},b=null){const t=s.transitions[i];return a.authorizeTransition(p,s,st,t.from,t.to,b||bag(st.load().trusted_context,'step'+i),now,opts)}
function advance(st,n){for(let i=0;i<n;i++)step(st,i);return st}
for(const profile of ['S0','S1','X','E','M','U']){const st=store(profile);test('full-chain:'+profile,profile==='S0'||profile==='U'?'REJECT':'ACCEPT',()=>{advance(st,7);require(st.load().current_state==='RELEASE_APPROVED','not released')})}
const s0=a.selection(p,[],[],[],'S0'),u=a.selection(p,[],[],[],'U');
test('S0-no-phase9-or11','ACCEPT',()=>require(!s0.prs.some(id=>p.prs.find(q=>q.id===id).phase>3),'S0 includes '+s0.prs.filter(id=>p.prs.find(q=>q.id===id).phase>3).join(',')));
test('U-no-product-prs','ACCEPT',()=>require(u.prs.length===0,'U selects '+u.prs.join(',')));
const x=a.selection(p,['F16.1'],[],[],'X');
test('X-has-mod-boundary','ACCEPT',()=>require(x.prs.includes('PR-401'),'missing boundary'));
test('E-explicit-selection-not-silently-ignored','REJECT',()=>a.selection(p,['F16.1'],[],[],'E'));
test('S1-no-optional-request','REJECT',()=>a.selection(p,['F16.1'],[],[],'S1'));
test('E-release-pr-withdrawal','REJECT',()=>a.withdraw(p,a.selection(p,[],[],[],'E'),'PR-1102'));
test('same-execution-evidence-reuse-across-transition','ACCEPT',()=>{const st=advance(store(),2);const b=bag(st.load().trusted_context,'shared');step(st,2,{},b);const newer=bag(st.load().trusted_context,'next');for(const g of s.transitions[2].requires)newer[g]=b[g];step(st,3,{},newer)});
test('reopen-does-not-reset','ACCEPT',()=>{const st=advance(store(),1);const reopened=a.createStore(st.filePath,p,ctx,'S1');require(reopened.load().epoch===1&&reopened.load().spent_approval_nonces.length===1,'reopen erased epoch/nonce')});
test('concurrent-interleaving-only-one-winner','ACCEPT',()=>{const st=store();const b1=bag(st.load().trusted_context,'A'),b2=bag(st.load().trusted_context,'B');let second=false;const wrapper={load(){const snap=st.load();step(st,0,{expectedEpoch:0},b2);second=true;return snap},save:st.save};let first=false;try{step(wrapper,0,{expectedEpoch:0},b1);first=true}catch{}require(!(first&&second),'both transitions committed from epoch 0')});
test('missing-m03-constituents','REJECT',()=>{const st=advance(store(),3),b=bag(st.load().trusted_context,'bad');delete b['SEC-UPDATER-OFF'];step(st,3,{},b)});
test('stale-epoch','REJECT',()=>{const st=advance(store(),1);step(st,1,{expectedEpoch:0})});
test('pending-M10-reconcile-retains-lock','ACCEPT',()=>{const st=advance(store(),5);try{step(st,5,{simulatePendingCrash:true})}catch{}require(st.load().pending_tx,'no pending');a.reconcilePending(st,ctx.final_integration_commit_sha);require(st.load().m10_artifact_set_digest===ctx.artifact_set_digest&&st.load().m10_commit_sha===ctx.final_integration_commit_sha,'M10 lock lost on reconcile');step(st,6)});
test('pending-unexpected-remote-ref-stays-blocked','ACCEPT',()=>{const st=store();try{step(st,0,{simulatePendingCrash:true})}catch{}a.reconcilePending(st,'f'.repeat(40));require(st.load().pending_tx,'unexpected remote ref cleared pending')});
test('U-baseline-promotion','REJECT',()=>{const st=advance(store('U'),4);require(st.load().current_state==='APPROVED_PRODUCT_BASELINE','not promoted')});
test('S0-baseline-only-chain','ACCEPT',()=>{const st=advance(store('S0'),4);require(st.load().current_state==='APPROVED_PRODUCT_BASELINE','not promoted')});
test('withdrawal-invalidates-m10-and-release-state','ACCEPT',()=>{const st=advance(store('X',['F12.1']),6);a.withdraw(p,a.selection(p,['F12.1'],[],[],'X'),'PR-702',st);const v=st.load();require(v.current_state!=='RELEASE_CANDIDATE'||v.m10_commit_sha===null,'stale M10 retained');});
test('lease-same-owner-ABA-fence','ACCEPT',()=>{const st=store();const t1=a.acquireLease(st,'LOCK','same',ctx.previous_main_sha,p.policy_version,ctx.manifest_digest,0,10);const t2=a.acquireLease(st,'LOCK','same',ctx.previous_main_sha,p.policy_version,ctx.manifest_digest,10,20);require(!a.checkLease(st,'LOCK','same',11,t1)&&a.checkLease(st,'LOCK','same',11,t2),'ABA fencing failed')});
test('lease-unknown-resource','REJECT',()=>{const st=store();a.acquireLease(st,'UNKNOWN','worker',ctx.previous_main_sha,p.policy_version,ctx.manifest_digest,0,10)});
test('lease-expiry-invalid','REJECT',()=>{const st=store();a.acquireLease(st,'LOCK','worker',ctx.previous_main_sha,p.policy_version,ctx.manifest_digest,10,0)});
test('resource-prefix-false-match','ACCEPT',()=>require(!a.deriveResources(p,['apps/desktop-malicious/file.rs'],[]).includes('DESKTOP'),'prefix collision'));
// Inspect actual validator with valid committed projections and adversarial transition changes.
function parseCSV(t){const rows=[];let row=[],field='',quoted=false;for(let i=0;i<t.length;i++){const c=t[i];if(quoted){if(c==='"'&&t[i+1]==='"'){field+='"';i++}else if(c==='"')quoted=false;else field+=c}else if(c==='"')quoted=true;else if(c===','){row.push(field);field=''}else if(c==='\n'){row.push(field.replace(/\r$/,''));rows.push(row);row=[];field=''}else field+=c}if(row.length||field)rows.push([...row,field]);const ks=rows.shift();return rows.map(x=>Object.fromEntries(ks.map((k,i)=>[k,x[i]])))}
const projections=[parseCSV(read('feature-adoption-matrix.csv')),parseCSV(read('pr-plan.csv')),JSON.parse(read('dependency-graph.json')),parseCSV(read('remediation-ledger.csv')),JSON.parse(read('source-coverage-summary.json'))];
test('validator-original-projections','ACCEPT',()=>a.validate(p,s,...projections));
test('validator-transition-security-gate-omission','REJECT',()=>{const ss=clone(s);ss.transitions[2].requires=[];a.validate(p,ss,...projections)});
test('validator-transition-publish-approval-omission','REJECT',()=>{const ss=clone(s);ss.transitions[6].requires=[];a.validate(p,ss,...projections)});
test('validator-transition-skip','REJECT',()=>{const ss=clone(s);ss.transitions[0].to='RELEASE_APPROVED';a.validate(p,ss,...projections)});
test('validator-phase-dependency-unknown','REJECT',()=>{const pp=clone(p);pp.phases[1].depends_on=['PH-NOT-FOUND'];a.validate(pp,s,...projections)});
test('validator-projection-feature-dependency-drift','REJECT',()=>{const v=clone(projections);v[0][0].depends_on='F99';a.validate(p,s,...v)});
test('validator-projection-pr-integration-drift','REJECT',()=>{const v=clone(projections);v[1][0].depends_on_prs='PR-999';a.validate(p,s,...v)});
test('validator-emergency-gate-unknown','REJECT',()=>{const pp=clone(p);pp.milestones.find(m=>m.id==='M-10').emergency_gates.push('UNKNOWN-GATE');a.validate(pp,s,...projections)});
test('model-sha256-non-bmp-interoperability','ACCEPT',()=>require(a.sha256Hex('日本語🍣')===sha('日本語🍣'),'custom UTF-8 disagrees with Node crypto'));
// Focused new tests through actual lifecycle entrypoints, not merely standalone receipt().
test('restore-from-U-before-work-denied','REJECT',()=>{const st=store('U');a.restoreNormalProfile(p,st,'S1');require(st.load().current_state==='APPROVED_PRODUCT_BASELINE','no baseline')});
test('restore-from-unstarted-E-denied','REJECT',()=>{const st=store('E');a.restoreNormalProfile(p,st,'S1');require(st.load().current_state==='APPROVED_PRODUCT_BASELINE','no baseline')});
test('restore-from-unstarted-S1-denied','REJECT',()=>{const st=store('S1');a.restoreNormalProfile(p,st,'X',['F12.1']);require(st.load().current_state==='APPROVED_PRODUCT_BASELINE','no baseline')});
test('legitimate-E-restore','ACCEPT',()=>{const st=advance(store('E'),7);a.restoreNormalProfile(p,st,'S1');require(st.load().current_state==='APPROVED_PRODUCT_BASELINE','normal restore failed')});
test('restored-U-skips-work-and-baseline-to-publication','REJECT',()=>{const st=store('U');a.restoreNormalProfile(p,st,'S1');for(let i=4;i<7;i++)step(st,i);require(st.load().current_state==='RELEASE_APPROVED'&&st.load().spent_approval_nonces.length===2,'not released with only two approvals')});
test('transition-signed-unbound-gate-manifest','REJECT',()=>{const st=store('S1',[],[],null);const b=bag(st.load().trusted_context,'manifest');require(b['EV-ISOLATION'].external_evidence_manifest_digest!==st.load().trusted_context.external_evidence_manifest_digest,'fixture equal');step(st,0,{},b)});
test('transition-signed-unrelated-allowed-binary','REJECT',()=>{const st=store();const c=st.load().trusted_context,b=bag(c,'unrelated');b['EV-ISOLATION']=evidence('EV-ISOLATION',c,{command_results:[{argv:['git','--version'],exit:0,status:'PASS'}]});step(st,0,{},b)});
test('transition-signed-wrong-artifact','REJECT',()=>{const st=store();const c=st.load().trusted_context,b=bag(c,'artifact');b['EV-ISOLATION']=evidence('EV-ISOLATION',c,{artifact_digests:[{name:'unrelated.bin',sha256:'f'.repeat(64),size:1}]});step(st,0,{},b)});
test('transition-distinct-approved-baseline-and-final-SHA','ACCEPT',()=>{const st=advance(store(),4);const v=st.load();const old=v.trusted_context.final_integration_commit_sha;require(old!==v.trusted_context.previous_main_sha,'fixture same');require(v.trusted_context.previous_main_sha===old,'baseline promotion did not advance trusted previous_main_sha');});
test('pending-withdrawal-denied','REJECT',()=>{const st=advance(store('X',['F12.1']),5);try{step(st,5,{simulatePendingCrash:true})}catch{}require(st.load().pending_tx,'missing pending');a.withdraw(p,a.selection(p,['F12.1'],[],[],'X'),'PR-702',st)});
test('pending-reconcile-does-not-resurrect-withdrawn-scope','ACCEPT',()=>{const st=advance(store('X',['F12.1']),5);try{step(st,5,{simulatePendingCrash:true})}catch{}try{a.withdraw(p,a.selection(p,['F12.1'],[],[],'X'),'PR-702',st)}catch{return}a.reconcilePending(st,ctx.final_integration_commit_sha);require(!st.load().request.includes('F12.1'),'pending snapshot resurrected withdrawn feature')});
test('reopen-wrong-repo-denied','REJECT',()=>{const st=advance(store(),1);a.createStore(st.filePath,p,{...ctx,repo_id:'other/repo'},'S1')});
test('validator-publish-gate-kind-downgrade','REJECT',()=>{const pp=clone(p);const g=pp.gates.find(x=>x.id==='EV-HUMAN-PUBLISH');g.kind='EVIDENCE';g.issuer_role='isolated_runner';g.operation='VERIFY';a.validate(pp,s,...projections)});
test('validator-emergency-dependency-self-loop','REJECT',()=>{const pp=clone(p);pp.milestones.find(x=>x.id==='M-10').emergency_requires.push('M-10');a.validate(pp,s,...projections)});
test('validator-state-role-operation-mutation','REJECT',()=>{const ss=clone(s);ss.states[0].operations.push('publish_exact_approved_artifact');a.validate(p,ss,...projections)});
test('lease-change-invalidates-after-generation','ACCEPT',()=>{const st=advance(store('E'),7);const token=a.acquireLease(st,'LOCK','worker',st.load().trusted_context.previous_main_sha,p.policy_version,ctx.manifest_digest,0,100);a.restoreNormalProfile(p,st,'S1');require(!a.checkLease(st,'LOCK','worker',1,token),'lease survived scope/generation change')});
test('full-chain-reuses-identical-evidence','ACCEPT',()=>{const st=store();const immutable=bag(st.load().trusted_context,'once');for(let i=0;i<7;i++){const b=bag(st.load().trusted_context,'fixed'+i);for(const k of subjects)b[k]=immutable[k];step(st,i,{},b)}require(st.load().current_state==='RELEASE_APPROVED','not released')});
test('epoch-after-pending-record-is-advanced','ACCEPT',()=>{const st=store();try{step(st,0,{simulatePendingCrash:true})}catch{}require(st.load().pending_tx&&st.load().epoch>0,'pending write does not advance revision')});
// Bounded recheck of the five residual findings: no new feature or product-runtime scope.
test('positive-distinct-baseline-final-chain','ACCEPT',()=>{const st=advance(store(),4),base=st.load().approved_baseline_sha;const final='f'.repeat(40);a.prepareNextCandidate(p,st,{candidate_commit_sha:'9'.repeat(40),final_integration_commit_sha:final,candidate_tree_oid:'a'.repeat(40),artifact_set_digest:'e'.repeat(64),trustedGateManifests});const immutable=bag(st.load().trusted_context,'newcandidate');for(let i=4;i<7;i++){const b=bag(st.load().trusted_context,'final'+i);for(const k of subjects)b[k]=immutable[k];step(st,i,{},b)}const v=st.load();require(v.approved_baseline_sha===base&&v.approved_release_sha===final&&v.m10_commit_sha===final&&v.m10_artifact_set_digest==='e'.repeat(64),'distinct candidate identity lost')});
test('signed-incorrect-manifest-with-trusted-map','REJECT',()=>{const st=store();const c=st.load().trusted_context,b=bag(c,'wrong-manifest');b['EV-ISOLATION']=evidence('EV-ISOLATION',c,{artifact_digests:[{name:'bundle.bin',sha256:'f'.repeat(64),size:10}]});step(st,0,{},b)});
test('pending-blocks-existing-lease-use','ACCEPT',()=>{const st=store();const token=a.acquireLease(st,'LOCK','worker',ctx.previous_main_sha,p.policy_version,ctx.manifest_digest,0,100);try{step(st,0,{simulatePendingCrash:true})}catch{}require(st.load().pending_tx,'no pending');require(!a.checkLease(st,'LOCK','worker',1,token),'existing integration lease usable while pending')});
test('lease-mutation-advances-revision','ACCEPT',()=>{const st=store(),before=st.load().epoch;a.acquireLease(st,'LOCK','worker',ctx.previous_main_sha,p.policy_version,ctx.manifest_digest,0,100);require(st.load().epoch>before,'lease acquisition leaves CAS revision unchanged')});
test('reentrant-lease-acquisition-single-winner','ACCEPT',()=>{const st=store();let nested=false;const w={load(){const snap=st.load();a.acquireLease(st,'LOCK','B',ctx.previous_main_sha,p.policy_version,ctx.manifest_digest,0,100);nested=true;return snap},save:st.save,casSave:st.casSave};let outer=false;try{a.acquireLease(w,'LOCK','A',ctx.previous_main_sha,p.policy_version,ctx.manifest_digest,0,100);outer=true}catch{}require(!(nested&&outer),'both lease acquisitions succeeded at same revision')});
test('generation-change-rejects-prior-generation-evidence','REJECT',()=>{const st=advance(store(),4);const old=bag(st.load().trusted_context,'old-generation');a.restoreNormalProfile(p,st,'S1');const v=st.load();require(v.candidate_generation===1&&v.epoch===5,'fixture generation change');const b=bag(v.trusted_context,'fresh-approval');for(const k of subjects)b[k]=old[k];step(st,4,{},b);const fresh=bag(st.load().trusted_context,'new-final-approval');for(const k of subjects)fresh[k]=old[k];step(st,5,{},fresh);require(st.load().current_state==='RELEASE_CANDIDATE','old evidence did not reach M10')});
test('candidate-generation-changes-upstream-and-patch-manifest','ACCEPT',()=>{const st=advance(store(),4);const newUpstream='a'.repeat(40),newPatch='e'.repeat(64),newManifest='f'.repeat(64);a.prepareNextCandidate(p,st,{candidate_commit_sha:'9'.repeat(40),final_integration_commit_sha:'f'.repeat(40),upstream_sha:newUpstream,patch_stack_digest:newPatch,manifest_digest:newManifest,trustedGateManifests});const c=st.load().trusted_context;require(c.upstream_sha===newUpstream&&c.patch_stack_digest===newPatch&&c.manifest_digest===newManifest,'new candidate ignores changed upstream/patch/manifest')});
const bundles=p.prs.filter(q=>['OPTIONAL','CONDITIONAL'].includes(q.mode)), approved=p.features.filter(f=>f.mode==='CONDITIONAL').map(f=>f.id);
let count=0,distinct=new Set(),duplicates=0,failed=[];for(let mask=0;mask<(1<<bundles.length);mask++){let wanted=bundles.filter((q,i)=>mask&(1<<i)).flatMap(q=>q.features);try{const sel=a.selection(p,wanted,approved,[],'X');count++;const key=sel.prs.join(',');if(distinct.has(key))duplicates++;distinct.add(key)}catch(e){failed.push({mask,error:e.message})}}
const result={target:'1f8ae428affed1199d8c250b32096c9489d11225',scope:'Actual pinned R11-D final correction model. Independent Node crypto signer, public fixture keys only; no product runtime or real GitHub enforcement. Reentrant race is deterministic interleaving, not an OS process test.',tests,total:tests.length,unexpected_accepts:tests.filter(t=>t.expected==='REJECT'&&t.observed==='ACCEPT').length,unexpected_rejects:tests.filter(t=>t.expected==='ACCEPT'&&t.observed==='REJECT').length,profiles:{S0:s0,U:u,E:a.selection(p,[],[],[],'E')},enumeration:{bundles:bundles.length,count,distinct:distinct.size,duplicates,failed}};
console.log(JSON.stringify(result,null,2));fs.writeFileSync(out,JSON.stringify(result,null,2)+'\n');fs.rmSync(tmp,{recursive:true,force:true});
// Audit harness exits zero if evidence produced, not if target passes.
