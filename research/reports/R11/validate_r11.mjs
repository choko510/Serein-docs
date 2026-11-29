import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import os from 'node:os';
import {fileURLToPath} from 'node:url';

function csv(t){let rows=[],r=[],s="",q=false;for(let i=0;i<t.length;i++){let c=t[i];if(c==='"'){if(q&&t[i+1]==='"'){s+='"';i++}else q=!q}else if(c===','&&!q){r.push(s);s=""}else if(c==='\n'&&!q){r.push(s.replace(/\r$/,""));rows.push(r);r=[];s=""}else s+=c}if(s||r.length){r.push(s);rows.push(r)}const h=rows.shift();if(q||rows.some(x=>x.length!==h.length))throw Error("CSV shape");return rows.map(x=>Object.fromEntries(h.map((k,i)=>[k,x[i]])))}

function model(){
  function assert(ok,msg){if(!ok)throw Error(msg)}
  const set=x=>new Set(x);
  const eq=(a,b)=>a.length===b.length&&a.every(x=>b.includes(x));
  const unique=(a,label)=>assert(set(a).size===a.length,"duplicate "+label);
  const refs=(a,m,label)=>{unique(a,label);a.forEach(x=>assert(m.has(x),"unknown "+label+" "+x))};
  function index(xs,label){unique(xs.map(x=>x.id),label);return new Map(xs.map(x=>[x.id,x]))}
  function dag(nodes,edges){const done=new Set(),stack=new Set();function visit(id){assert(!stack.has(id),"cycle/self-loop "+id);if(done.has(id))return;stack.add(id);for(const d of edges(id))visit(d);stack.delete(id);done.add(id)}for(const id of nodes)visit(id)}
  function split(x){return (x||"").split(";").filter(Boolean)}

  // Reference fixture key registry ONLY (NOT production PKI/HSM; production signing is PR-102/PR-201 acceptance)
  const TRUSTED_ISSUERS = {
    "human-approver-1": { role: "human_approver", key_id: "kid-human-1", secret: "r11c-fixture-human-secret", revoked: false },
    "isolated-runner-1": { role: "isolated_runner", key_id: "kid-runner-1", secret: "r11c-fixture-runner-secret", revoked: false },
    "ci-status-app-1": { role: "ci_app", key_id: "kid-ci-1", secret: "r11c-fixture-ci-secret", revoked: false }
  };
  const VALID_PROFILES = new Set(["U","S0","S1","X","M","E"]);
  const VALID_TARGETS = new Set(["x86_64-pc-windows-msvc","aarch64-pc-windows-msvc","x86_64-unknown-linux-gnu","aarch64-apple-darwin","x86_64-apple-darwin","all-supported"]);
  const VALID_OPERATIONS = new Set(["VERIFY","WORK_AUTH","SCHEMA_ADVANCE","SECURITY_CANDIDATE","BASELINE_PROMOTE","EXTEND_APPROVE","RELEASE_CANDIDATE_LOCK","RELEASE_PUBLISH"]);
  const VALID_MODES = ["REQUIRED","OPTIONAL","CONDITIONAL","EXPERIMENT_ONLY","OUT_OF_SCOPE"];
  const STATES = ["UPSTREAM_PINNED","ISOLATED_BOOTSTRAP","SECURITY_REMEDIATION","SECURE_CANDIDATE","APPROVED_PRODUCT_BASELINE","EXTENDED_CANDIDATE","RELEASE_CANDIDATE","RELEASE_APPROVED"];

  // Small independent security floor invariants (R12C-09: no brittle hardcoded total counts)
  const INVARIANT_S0_SECURITY_PRS = ["PR-103","PR-106","PR-107","PR-108","PR-402"];
  const INVARIANT_S0_SECURITY_GATES = ["SEC-CRYPTO","SEC-CREDENTIAL","SEC-CACHE","SEC-REDACTION","SEC-UPDATER-OFF","SEC-WASM-OFF","SEC-DLL","LIC-ASSETS","LIC-PROVENANCE","EV-AUDIT","EV-ISOLATION","EV-SYNC","EV-PROFILES","EV-HUMAN-BASELINE"];
  const INVARIANT_M11_GATES = ["EV-RELEASE","EV-HUMAN-PUBLISH"];

  function canonicalJson(obj){
    if(obj===null||typeof obj!=="object")return JSON.stringify(obj);
    if(Array.isArray(obj))return "["+obj.map(canonicalJson).join(",")+"]";
    const keys=Object.keys(obj).sort();
    return "{"+keys.map(k=>JSON.stringify(k)+":"+canonicalJson(obj[k])).join(",")+"}";
  }


  // Pure-JS SHA-256 & HMAC-SHA256 (self-contained so model() runs identically inside isolated Node vm sandboxes)
  const K256=[0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2];
  function toBytes(s){const a=[];for(let i=0;i<s.length;i++){let c=s.charCodeAt(i);if(c<0x80)a.push(c);else if(c<0x800)a.push(0xc0|(c>>6),0x80|(c&0x3f));else a.push(0xe0|(c>>12),0x80|((c>>6)&0x3f),0x80|(c&0x3f))}return a}
  function sha256Bytes(bytes){
    const b=bytes.slice(), bitLen=b.length*8;
    b.push(0x80); while((b.length%64)!==56)b.push(0);
    for(let i=7;i>=0;i--)b.push(Math.floor(bitLen/Math.pow(2,i*8))&0xff);
    let H=[0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
    const r=(x,n)=>(x>>>n)|(x<<(32-n));
    for(let off=0;off<b.length;off+=64){
      const W=new Array(64);
      for(let i=0;i<16;i++)W[i]=(b[off+i*4]<<24)|(b[off+i*4+1]<<16)|(b[off+i*4+2]<<8)|b[off+i*4+3];
      for(let i=16;i<64;i++)W[i]=(((r(W[i-2],17)^r(W[i-2],19)^(W[i-2]>>>10))+W[i-7]+(r(W[i-15],7)^r(W[i-15],18)^(W[i-15]>>>3))+W[i-16])|0);
      let [a,bb,c,d,e,f,g,h]=H;
      for(let i=0;i<64;i++){
        const t1=(h+(r(e,6)^r(e,11)^r(e,25))+((e&f)^((~e)&g))+K256[i]+W[i])|0;
        const t2=((r(a,2)^r(a,13)^r(a,22))+((a&bb)^(a&c)^(bb&c)))|0;
        h=g;g=f;f=e;e=(d+t1)|0;d=c;c=bb;bb=a;a=(t1+t2)|0;
      }
      H=[H[0]+a,H[1]+bb,H[2]+c,H[3]+d,H[4]+e,H[5]+f,H[6]+g,H[7]+h].map(x=>x>>>0);
    }
    const out=[]; for(const v of H)out.push((v>>>24)&0xff,(v>>>16)&0xff,(v>>>8)&0xff,v&0xff); return out;
  }
  function hexOf(bytes){return bytes.map(x=>x.toString(16).padStart(2,"0")).join("")}
  function sha256Hex(str){return hexOf(sha256Bytes(toBytes(str)))}
  function hmacSha256Hex(secret, msg){
    let k=toBytes(secret); if(k.length>64)k=sha256Bytes(k); while(k.length<64)k.push(0);
    const ipad=k.map(x=>x^0x36), opad=k.map(x=>x^0x5c);
    return hexOf(sha256Bytes(opad.concat(sha256Bytes(ipad.concat(toBytes(msg))))));
  }
  function constEq(a,b){if(a.length!==b.length)return false;let d=0;for(let i=0;i<a.length;i++)d|=a.charCodeAt(i)^b.charCodeAt(i);return d===0}

  function signEnvelope(unsignedReceipt, issuerId){
    const iss = TRUSTED_ISSUERS[issuerId];
    assert(iss && !iss.revoked, "unknown or revoked issuer "+issuerId);
    const clean = {...unsignedReceipt};
    delete clean.signature;
    return hmacSha256Hex(iss.secret, canonicalJson(clean));
  }


  function validateContext(expectedCtx, candidateCtx, requiredKeys, policyVersion){
    assert(expectedCtx && typeof expectedCtx==="object" && !Array.isArray(expectedCtx), "trusted expected context missing");
    assert(candidateCtx && typeof candidateCtx==="object" && !Array.isArray(candidateCtx), "receipt context missing");
    const reqSet = new Set(requiredKeys);
    const expKeys = Object.keys(expectedCtx);
    const candKeys = Object.keys(candidateCtx);
    assert(expKeys.length===reqSet.size && expKeys.every(k=>reqSet.has(k)), "trusted expected context schema mismatch");
    assert(candKeys.length===reqSet.size && candKeys.every(k=>reqSet.has(k)), "receipt context missing or unknown field");
    for(const k of requiredKeys){
      const ev = expectedCtx[k], cv = candidateCtx[k];
      if(k==="epoch"){
        assert(Number.isInteger(ev) && ev>=0 && cv===ev, "invalid or mismatched epoch");
      } else {
        assert(typeof ev==="string" && ev.length>0, "invalid expected context field "+k);
        assert(typeof cv==="string" && cv.length>0, "invalid receipt context field "+k);
        assert(cv===ev, "receipt context mismatch on "+k);
      }
    }
    assert(candidateCtx.policy_version===policyVersion, "obsolete or wrong policy_version");
    assert(VALID_PROFILES.has(candidateCtx.profile), "invalid profile "+candidateCtx.profile);
    assert(VALID_TARGETS.has(candidateCtx.target), "invalid target "+candidateCtx.target);
    assert(VALID_OPERATIONS.has(candidateCtx.operation), "invalid operation "+candidateCtx.operation);
    assert(candidateCtx.final_integration_commit_sha===candidateCtx.approval_target_sha, "approval target differs");
    assert(candidateCtx.candidate_tree_oid===candidateCtx.final_integration_tree_oid, "tree mismatch");
  }

  function receipt(expectedCtx, r, now, usedApprovals, opts={}){
    const reqKeys = opts.requiredKeys || (expectedCtx && typeof expectedCtx==="object" ? Object.keys(expectedCtx) : []);
    const policyVersion = opts.policyVersion || "R11-C/1";
    const expectedKind = opts.expectedKind || null;
    const expectedSubject = opts.expectedSubject || null;
    const expectedArtifactDigests = opts.expectedArtifactDigests || null;

    assert(r && typeof r==="object" && !Array.isArray(r), "malformed receipt");
    assert(r.status==="PASS", "receipt status not PASS");
    assert(r.kind==="EVIDENCE" || r.kind==="APPROVAL", "invalid receipt kind");
    if(expectedKind) assert(r.kind===expectedKind, "receipt kind mismatch");
    assert(typeof r.subject==="string" && r.subject.length>0, "missing subject");
    if(expectedSubject) assert(r.subject===expectedSubject, "receipt subject mismatch");
    assert(r.gate_id===r.subject, "gate_id must match subject");
    assert(typeof r.issuer_id==="string" && Object.prototype.hasOwnProperty.call(TRUSTED_ISSUERS, r.issuer_id), "untrusted issuer");
    const iss = TRUSTED_ISSUERS[r.issuer_id];
    assert(!iss.revoked && r.key_id===iss.key_id, "revoked or mismatched key_id");
    if(r.kind==="APPROVAL"){
      assert(iss.role==="human_approver", "approval requires human_approver role");
      assert(typeof r.nonce==="string" && r.nonce.length>0, "missing approval nonce");
      assert(usedApprovals && !usedApprovals.has(r.nonce), "approval nonce replay");
    } else {
      assert(iss.role==="isolated_runner" || iss.role==="ci_app", "evidence requires runner/ci_app role");
      assert(Array.isArray(r.command_results) && r.command_results.length>0, "missing command_results");
      for(const c of r.command_results){
        assert(c && typeof c==="object" && Array.isArray(c.argv) && c.argv.length>0 && c.exit===0 && c.status==="PASS", "failed or malformed command_result");
      }
      assert(Array.isArray(r.artifact_digests) && r.artifact_digests.length>0, "missing artifact_digests");
      for(const ad of r.artifact_digests){
        assert(ad && typeof ad.name==="string" && /^[0-9a-f]{64}$/.test(ad.sha256), "invalid artifact digest format");
        if(expectedArtifactDigests && expectedArtifactDigests[ad.name]){
          assert(ad.sha256===expectedArtifactDigests[ad.name], "artifact digest mismatch "+ad.name);
        }
      }
      // External manifest digest excludes the receipt envelope & signature (no self-reference)
      const extManifestHash = sha256Hex(canonicalJson({subject:r.subject, command_results:r.command_results, artifact_digests:r.artifact_digests}));
      assert(r.external_evidence_manifest_digest===extManifestHash, "external evidence manifest digest mismatch");
    }
    assert(Number.isFinite(r.issued_at) && Number.isFinite(r.expires_at) && r.issued_at<=now && now<r.expires_at, "stale or expired receipt");
    assert(reqKeys.length>=18, "incomplete required context schema");
    validateContext(expectedCtx, r.context, reqKeys, policyVersion);
    assert(typeof r.signature==="string" && /^[0-9a-f]{64}$/.test(r.signature), "missing or malformed signature");
    const expectedSig = signEnvelope(r, r.issuer_id);
    assert(constEq(r.signature, expectedSig), "invalid signature");
    return true;
  }

  function selection(p, request=[], conditional=[], excluded=[], profile="S1"){
    assert(VALID_PROFILES.has(profile), "invalid profile "+profile);
    const F=index(p.features,"feature"), P=index(p.prs,"pr"), M=index(p.milestones,"milestone"), G=index(p.gates,"gate");
    refs(request,F,"selected feature"); refs(conditional,F,"conditional approval"); refs(excluded,P,"excluded PR");
    const fs=new Set(), ps=new Set(), ms=new Set(), gs=new Set();

    function addF(id){
      const f=F.get(id);
      assert(f && VALID_MODES.slice(0,3).includes(f.mode), "feature not selectable "+id);
      if(fs.has(id))return;
      if(f.mode==="CONDITIONAL") assert(conditional.includes(id), "conditional approval missing "+id);
      fs.add(id);
      assert(f.providers.length>0, "unassigned feature "+id);
      f.providers.forEach(addP);
      f.depends_on.forEach(addF);
      f.requirements.forEach(x=>{ if(!(profile==="E" && x==="EV-IME")) gs.add(x); });
    }
    function addP(id){
      const a=P.get(id);
      assert(a && VALID_MODES.slice(0,3).includes(a.mode), "PR not selectable "+id);
      assert(!excluded.includes(id), "required/selected PR excluded "+id);
      if(ps.has(id))return;
      ps.add(id);
      a.features.forEach(addF);
      a.integrate_after.forEach(d=>P.has(d)?addP(d):addM(d));
      a.prepare_after.forEach(d=>P.has(d)?addP(d):addM(d));
      a.gates.forEach(g=>gs.add(g));
    }
    function addM(id){
      const a=M.get(id);
      assert(a, "unknown milestone "+id);
      if(ms.has(id))return;
      ms.add(id);
      const reqs = (profile==="E" && a.emergency_requires) ? a.emergency_requires : a.requires;
      const gts = (profile==="E" && a.emergency_gates) ? a.emergency_gates : a.gates;
      reqs.forEach(d=>P.has(d)?addP(d):addM(d));
      gts.forEach(g=>gs.add(g));
    }

    // S0 mandatory security floor is ALWAYS required across S0/S1/X/M/E
    p.selection.s0_security_floor_prs.forEach(addP);
    if(profile==="S0"){
      addM("M-03");
    } else if(profile==="E"){
      addM("M-11");
    } else {
      p.prs.filter(a=>a.mode==="REQUIRED").forEach(a=>addP(a.id));
      p.features.filter(a=>a.mode==="REQUIRED").forEach(a=>addF(a.id));
      request.forEach(addF);
      addM("M-11");
    }

    for(const id of gs) assert(G.get(id) && G.get(id).scope!=="DEFERRED", "deferred/unknown gate "+id);
    for(const c of p.couplings){
      if(["conflict","exclusive_alternative","mutually_exclusive"].includes(c.type)){
        assert(!(fs.has(c.from) && fs.has(c.to)), "selected conflict "+c.from+" "+c.to);
      }
    }
    const finalGates=[...gs].filter(x=>x!=="EV-RELEASE" && !x.startsWith("EV-HUMAN-")).sort();
    const finalPRs=[...ps].filter(x=>P.get(x).phase<=9).sort();
    const selDigest = sha256Hex(canonicalJson({profile, features:[...fs].sort(), prs:[...ps].sort(), milestones:[...ms].sort(), final_gates:finalGates}));
    return {profile, features:[...fs].sort(), prs:[...ps].sort(), milestones:[...ms].sort(), gates:[...gs].sort(), final_prs:finalPRs, final_gates:finalGates, selection_digest:selDigest};
  }

  function expandMilestoneRequirements(p, mid, profile="S1"){
    const M=index(p.milestones,"milestone"), P=index(p.prs,"pr");
    const out = new Set();
    function visitM(id){
      const m = M.get(id); assert(m, "unknown milestone "+id);
      const reqs = (profile==="E" && m.emergency_requires) ? m.emergency_requires : m.requires;
      const gts = (profile==="E" && m.emergency_gates) ? m.emergency_gates : m.gates;
      const G=index(p.gates,"gate"); gts.forEach(g=>{ if(!G.get(g) || G.get(g).kind!=="APPROVAL") out.add(g); });
      for(const d of reqs){
        if(M.has(d)) visitM(d);
        else { out.add(d); P.get(d).gates.forEach(g=>out.add(g)); }
      }
    }
    visitM(mid);
    return [...out].sort();
  }

  // Durable transactional state store (atomic JSON-WAL reference model for Phase 1 design)
  function createStore(filePath, p, initialCtx, profile="S1", request=[], conditional=[]){
    const sel = selection(p, request, conditional, [], profile);
    const trustedCtx = {...initialCtx, selection_digest: sel.selection_digest, profile, epoch: 0};
    const stateObj = {
      repo_id: trustedCtx.repo_id,
      current_state: STATES[0],
      epoch: 0,
      profile,
      request,
      conditional,
      trusted_context: trustedCtx,
      pending_tx: null,
      spent_approval_nonces: [],
      verified_evidence_keys: [],
      m10_artifact_set_digest: null,
      m10_commit_sha: null,
      leases: {}
    };
    function save(obj){
      const tmp = filePath + ".tmp." + process.pid;
      fs.writeFileSync(tmp, JSON.stringify(obj, null, 2));
      fs.renameSync(tmp, filePath);
    }
    function load(){
      return JSON.parse(fs.readFileSync(filePath, "utf8"));
    }
    save(stateObj);
    return {load, save, filePath};
  }

  function authorizeTransition(p, s, store, expectedFrom, to, receipts, now, opts={}){
    // Fail closed if store is missing or not a durable store (rejects stateless caller bypass!)
    assert(store && typeof store.load==="function" && typeof store.save==="function", "durable persistent state store required");
    const st = store.load();
    assert(!st.pending_tx, "pending promotion transaction unreconciled — fail closed");
    assert(st.current_state===expectedFrom, "state mismatch: stored "+st.current_state+" != "+expectedFrom);
    if(opts.expectedEpoch!==undefined) assert(st.epoch===opts.expectedEpoch, "competing concurrent epoch detected");

    const t = s.transitions.find(x=>x.from===st.current_state && x.to===to);
    assert(t, "illegal transition "+st.current_state+" -> "+to);

    // Derive selection & trusted context INTERNALLY (caller cannot inject empty selection or altered context)
    const selected = selection(p, st.request, st.conditional, [], st.profile);
    assert(selected.selection_digest===st.trusted_context.selection_digest, "scope drift detected");
    const G = index(p.gates, "gate");
    const M = index(p.milestones, "milestone");
    const requiredSubjects = new Set();
    for(const item of t.requires){
      if(M.has(item)){
        expandMilestoneRequirements(p, item, st.profile).forEach(x=>requiredSubjects.add(x));
      } else {
        requiredSubjects.add(item);
      }
    }
    if(to==="RELEASE_CANDIDATE"){
      selected.final_gates.forEach(x=>requiredSubjects.add(x));
      selected.final_prs.forEach(x=>requiredSubjects.add(x));
    }
    if(to==="RELEASE_APPROVED"){
      assert(st.m10_artifact_set_digest && st.m10_commit_sha, "M-10 artifact lock missing");
      assert(st.trusted_context.artifact_set_digest===st.m10_artifact_set_digest, "M-10->M-11 artifact_set_digest mismatch");
      assert(st.trusted_context.final_integration_commit_sha===st.m10_commit_sha, "M-10->M-11 commit mismatch");
      selected.final_gates.forEach(x=>requiredSubjects.add(x));
      selected.final_prs.forEach(x=>requiredSubjects.add(x));
      requiredSubjects.add("PR-1102");
    }

    const spent = new Set(st.spent_approval_nonces);
    const newlySpent = [];
    const verifiedEv = new Set(st.verified_evidence_keys);
    const stepCtxBase = {...st.trusted_context, epoch: st.epoch};

    for(const subj of requiredSubjects){
      const r = receipts && receipts[subj];
      assert(r, "missing required receipt for "+subj);
      const gateDef = G.get(subj);
      const expectedKind = (gateDef && gateDef.kind==="APPROVAL") ? "APPROVAL" : "EVIDENCE";
      const expectedOp = (gateDef && gateDef.kind==="APPROVAL") ? gateDef.operation : "VERIFY";
      const expectedCtx = {...stepCtxBase, operation: expectedOp};
      receipt(expectedCtx, r, now, spent, {
        requiredKeys: p.selection.receipt_context_keys,
        policyVersion: p.policy_version,
        expectedKind,
        expectedSubject: subj
      });
      if(expectedKind==="APPROVAL"){
        assert(!newlySpent.includes(r.nonce), "duplicate approval nonce in batch");
        newlySpent.push(r.nonce);
      } else {
        verifiedEv.add(subj + ":" + r.external_evidence_manifest_digest);
      }
    }

    // Two-phase pending promotion record for crash recovery
    const nextState = {
      ...st,
      current_state: to,
      epoch: st.epoch + 1,
      trusted_context: {...st.trusted_context, epoch: st.epoch + 1},
      spent_approval_nonces: [...spent, ...newlySpent],
      verified_evidence_keys: [...verifiedEv],
      m10_artifact_set_digest: to==="RELEASE_CANDIDATE" ? st.trusted_context.artifact_set_digest : st.m10_artifact_set_digest,
      m10_commit_sha: to==="RELEASE_CANDIDATE" ? st.trusted_context.final_integration_commit_sha : st.m10_commit_sha,
      pending_tx: opts.simulatePendingCrash ? {from: st.current_state, to, target_sha: st.trusted_context.final_integration_commit_sha} : null
    };
    if(opts.simulatePreCommitCrash){
      throw Error("simulated pre-commit crash (state and approval nonce rolled back)");
    }
    if(opts.simulatePendingCrash){
      const pendingOnly = {...st, pending_tx: nextState.pending_tx, spent_approval_nonces: nextState.spent_approval_nonces};
      store.save(pendingOnly);
      throw Error("simulated post-pending crash (blocked until reconciliation)");
    }
    store.save(nextState);
    return nextState;
  }

  function reconcilePending(store, remoteRefSha){
    const st = store.load();
    if(!st.pending_tx) return st;
    if(remoteRefSha===st.pending_tx.target_sha){
      st.current_state = st.pending_tx.to;
      st.epoch += 1;
      st.trusted_context.epoch = st.epoch;
    }
    st.pending_tx = null;
    store.save(st);
    return st;
  }

  function withdraw(p, selected, id, store=null){
    assert(!INVARIANT_S0_SECURITY_PRS.includes(id) && !p.selection.s0_security_floor_prs.includes(id), "mandatory S0 security floor withdrawal forbidden");
    if(selected.profile!=="E"){
      assert(!p.selection.required_pr_ids.includes(id), "required PR withdrawal forbidden outside Emergency E");
    }
    assert(selected.prs.includes(id), "PR not selected");
    const P=index(p.prs,"pr"), F=index(p.features,"feature");
    const removed=new Set([id]), removedFeatures=new Set(P.get(id).features);
    let change=true;
    while(change){
      change=false;
      for(const fid of selected.features){
        const f=F.get(fid);
        if(f.depends_on.some(d=>removedFeatures.has(d)) || f.providers.some(d=>removed.has(d))){
          if(!removedFeatures.has(fid)){removedFeatures.add(fid);change=true}
        }
      }
      for(const pid of selected.prs){
        const a=P.get(pid);
        if(a.integrate_after.some(d=>removed.has(d)) || a.features.some(f=>removedFeatures.has(f))){
          if(!removed.has(pid)){removed.add(pid);change=true}
        }
      }
    }
    assert(![...removed].some(x=>p.selection.s0_security_floor_prs.includes(x)), "withdrawal hits S0 security floor");
    if(store){
      const st = store.load();
      st.request = st.request.filter(f=>!removedFeatures.has(f));
      st.epoch += 1;
      const newSel = selection(p, st.request, st.conditional, [], st.profile);
      st.trusted_context.epoch = st.epoch;
      st.trusted_context.selection_digest = newSel.selection_digest;
      store.save(st);
    }
    return [...removed].sort();
  }

  // Short critical-section resource lease & rebase/manifest fencing (R12C-08)
  function acquireLease(store, resource, owner, baseSha, policyVersion, manifestDigest, now, expiry){
    const st = store.load();
    assert(st.trusted_context.previous_main_sha===baseSha && st.trusted_context.policy_version===policyVersion && st.trusted_context.manifest_digest===manifestDigest, "stale base/policy/manifest lease denied");
    const cur = st.leases[resource];
    assert(!cur || cur.expiry <= now, "overlapping active lease denied for "+resource);
    st.leases[resource] = {owner, baseSha, policyVersion, manifestDigest, expiry};
    store.save(st);
    return true;
  }

  function checkLease(store, resource, owner, now){
    const st = store.load();
    const cur = st.leases[resource];
    if(!cur) return false;
    return cur.owner===owner && cur.expiry > now &&
      cur.baseSha===st.trusted_context.previous_main_sha &&
      cur.policyVersion===st.trusted_context.policy_version &&
      cur.manifestDigest===st.trusted_context.manifest_digest;
  }

  function deriveResources(p, topicPaths, integratorPaths){
    const res = new Set();
    const match=(pth,pat)=>{
      if(pat===pth)return true;
      if(pat.endsWith("/**"))return pth.startsWith(pat.slice(0,-3));
      if(pat.endsWith("/*"))return pth.startsWith(pat.slice(0,-2));
      if(pat.includes("*")){const [a,b]=pat.split("*");return pth.startsWith(a)&&pth.endsWith(b)}
      return false;
    };
    for(const pth of [...topicPaths, ...integratorPaths]){
      for(const rule of p.resource_derivation_rules){
        if(rule.path_patterns.some(pat=>match(pth,pat))) res.add(rule.resource_id);
      }
    }
    return [...res].sort();
  }

  function validate(p,s,f,pr,d,ledger,cov){
    assert(p.status==="PROPOSED_NOT_READY","premature approval");
    assert(p.schema_version===3,"schema v3 required");
    assert(p.policy_version==="R11-C/1","policy version R11-C/1 required");
    assert(Object.keys(p.aliases).length===0,"invalid alias");
    const F=index(p.features,"feature"), P=index(p.prs,"pr"), M=index(p.milestones,"milestone"), G=index(p.gates,"gate"), R=index(p.resources,"resource"), B=index(p.blockers,"blocker"), PH=index(p.phases,"phase");
    const A=set(p.adrs); unique(p.adrs,"ADR");

    // Independent security invariants (no brittle hardcoded total counts!)
    for(const pid of INVARIANT_S0_SECURITY_PRS){
      assert(P.has(pid) && P.get(pid).mode==="REQUIRED", "S0 security PR missing or optional: "+pid);
    }
    for(const gid of INVARIANT_S0_SECURITY_GATES){
      assert(G.has(gid) && M.get("M-03").gates.includes(gid), "M-03 missing mandatory S0 security gate: "+gid);
    }
    for(const gid of INVARIANT_M11_GATES){
      assert(G.has(gid) && M.get("M-11").gates.includes(gid), "M-11 missing release gate: "+gid);
    }
    assert(P.get("PR-401").mode==="OPTIONAL", "PR-401 must be OPTIONAL when no extensions selected (R12C-05)");
    assert(P.get("PR-108").phase===3 && P.get("PR-108").mode==="REQUIRED", "PR-108 DLL protection must be Phase 3 REQUIRED (R12C-04)");
    assert(P.get("PR-902").mode==="OPTIONAL", "PR-902 Busy/search UX must be OPTIONAL (R12C-05)");
    assert(P.get("PR-1102").phase===11 && eq(P.get("PR-1102").allowed_paths,["NONE (receipt only)"]), "PR-1102 must be receipt-only at Phase 11");
    assert(G.get("LIC-PROVENANCE").producer==="PR-105" && P.get("PR-105").gates.includes("LIC-PROVENANCE"), "LIC-PROVENANCE producer mismatch (R12C-07)");

    for(const a of p.features){
      assert(VALID_MODES.includes(a.mode),"feature mode");
      refs(a.depends_on,F,a.id+" dependency");
      refs(a.providers,P,a.id+" provider");
      refs(a.requirements,G,a.id+" requirement");
      refs(a.adrs,A,a.id+" ADR");
      assert(a.providers.every(x=>P.get(x).features.includes(a.id)),"reverse provider");
      assert(VALID_MODES.slice(0,3).includes(a.mode)?a.providers.length>0:a.providers.length===0,"unassigned/ineligible feature "+a.id);
    }
    dag(F.keys(),id=>F.get(id).depends_on);

    const N=new Map([...P,...M]);
    for(const a of p.prs){
      assert(VALID_MODES.includes(a.mode),"PR mode");
      refs(a.features,F,a.id+" feature");
      refs(a.prepare_after,N,a.id+" preparation");
      refs(a.integrate_after,N,a.id+" integration");
      refs(a.resources,R,a.id+" resource");
      refs(a.gates,G,a.id+" gate");
      assert(a.features.every(x=>F.get(x).providers.includes(a.id)),"reverse feature");
      assert(Array.isArray(a.topic_allowed_paths) && Array.isArray(a.integrator_owned_paths),"split paths required (R12C-08)");
      assert(eq(a.allowed_paths, [...a.topic_allowed_paths, ...a.integrator_owned_paths]),"allowed_paths union mismatch "+a.id);
      const derivedRes = deriveResources(p, a.topic_allowed_paths, a.integrator_owned_paths);
      assert(eq(a.resources, derivedRes), "derived resource mismatch "+a.id+": "+a.resources+" vs "+derivedRes);
      for(const d of [...a.prepare_after,...a.integrate_after]) assert(N.get(d).phase<=a.phase,"phase order "+a.id+" "+d);
    }
    for(const a of p.milestones){
      refs(a.requires,N,a.id+" requirement");
      refs(a.gates,G,a.id+" gate");
      for(const d of a.requires) assert(N.get(d).phase<=a.phase,"milestone phase order");
    }
    dag(N.keys(),id=>P.has(id)?[...P.get(id).prepare_after,...P.get(id).integrate_after]:M.get(id).requires);

    for(const g of p.gates){
      assert(g.waivable===false,"waivable gate "+g.id);
      assert(g.producer===null||P.has(g.producer),"unknown gate producer");
    }
    assert(eq(s.states.map(x=>x.id),STATES) && s.initial===STATES[0] && s.transitions.length===7,"state graph invalid");
    assert(s.states.every((x,i)=>x.real_account===false && x.public_binary===(i===7) && x.product_main===(i===4||i===7)),"unsafe state");

    // Verify projections match canonical-plan.json
    const ff=index(f.map(a=>({id:a.feature_id,...a})),"matrix");
    assert(eq([...ff.keys()],[...F.keys()]),"matrix ID mismatch");
    const pp=index(pr.map(a=>({id:a.pr_id,...a})),"PR CSV");
    assert(eq([...pp.keys()],[...P.keys()]),"PR projection IDs");
    for(const a of P.values()){
      const r=pp.get(a.id);
      assert(a.mode===r.mode && r.phase==="Phase "+a.phase && eq(a.resources,split(r.shared_resources)) && eq(a.allowed_paths,split(r.allowed_paths)),"PR CSV divergence "+a.id);
    }
    const actual=d.dependency_edges.map(e=>e.from+"->"+e.to), expected=p.features.flatMap(a=>a.depends_on.map(x=>a.id+"->"+x));
    assert(eq(actual,expected) && d.node_count===F.size,"dependency graph divergence");
    assert(ledger.some(x=>x.finding_id==="R12C-01") && ledger.some(x=>x.finding_id==="R12C-10"),"R12C findings missing from remediation ledger");
    assert(cov.commit_crosscheck.original===1196 && cov.mod_crosscheck.r04===937,"source counts");
    return selection(p);
  }

  return {validate,selection,receipt,authorizeTransition,reconcilePending,withdraw,createStore,acquireLease,checkLease,signEnvelope,sha256Hex,canonicalJson,expandMilestoneRequirements,assert};
}

function runFixtures(a, args){
  const [p, s] = args;
  const baseline = a.validate(...args);
  const tests = [];
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "r11c-state-"));

  function makeCtx(overrides={}){
    const base = {
      repo_id: "org/serein-derived",
      operation: "VERIFY",
      epoch: 0,
      upstream_sha: "6d1fa13f776545492a0250ca3973c54890d8a286",
      previous_main_sha: "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
      patch_stack_digest: "b".repeat(64),
      manifest_digest: "c".repeat(64),
      selection_digest: baseline.selection_digest,
      candidate_commit_sha: "dddddddddddddddddddddddddddddddddddddddd",
      candidate_tree_oid: "1111111111111111111111111111111111111111",
      final_integration_commit_sha: "eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee",
      final_integration_tree_oid: "1111111111111111111111111111111111111111",
      approval_target_sha: "eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee",
      policy_version: "R11-C/1",
      target: "x86_64-pc-windows-msvc",
      profile: "S1",
      toolchain: "rustc-1.99.1",
      fixture_digest: "f".repeat(64),
      advisory_db_sha: "3eebb903ba6c43f60c57dc0e15fa61eef06231d1",
      artifact_set_digest: "9".repeat(64),
      external_evidence_manifest_digest: "8".repeat(64)
    };
    return {...base, ...overrides};
  }

  function makeEvidence(subj, ctx, now=1000){
    const cmd = [{argv:["cargo","test","--locked"], exit:0, status:"PASS"}];
    const arts = [{name:"bundle.bin", sha256:"a".repeat(64), size:1024}];
    const extHash = a.sha256Hex(a.canonicalJson({subject:subj, command_results:cmd, artifact_digests:arts}));
    const unsigned = {
      kind: "EVIDENCE", subject: subj, gate_id: subj, status: "PASS",
      issuer_id: "isolated-runner-1", key_id: "kid-runner-1",
      issued_at: now-50, expires_at: now+500,
      command_results: cmd, artifact_digests: arts,
      external_evidence_manifest_digest: extHash,
      context: {...ctx, operation:"VERIFY"}
    };
    return {...unsigned, signature: a.signEnvelope(unsigned, "isolated-runner-1")};
  }

  function makeApproval(subj, op, nonce, ctx, now=1000){
    const unsigned = {
      kind: "APPROVAL", subject: subj, gate_id: subj, status: "PASS",
      issuer_id: "human-approver-1", key_id: "kid-human-1", nonce,
      issued_at: now-50, expires_at: now+500,
      context: {...ctx, operation: op}
    };
    return {...unsigned, signature: a.signEnvelope(unsigned, "human-approver-1")};
  }

  function checkCase(id, expected, fn){
    let observed="ACCEPT", detail="";
    try { fn(); } catch(e){ observed="REJECT"; detail=e.message; }
    tests.push({id, expected, observed, pass: expected===observed, detail});
  }

  const now = 1000;
  const ctx0 = makeCtx();
  const goodEv = makeEvidence("EV-ISOLATION", ctx0, now);
  const goodAp = makeApproval("EV-HUMAN-WORK", "WORK_AUTH", "n-work-1", ctx0, now);
  const optsEv = {requiredKeys: p.selection.receipt_context_keys, policyVersion: p.policy_version, expectedKind:"EVIDENCE", expectedSubject:"EV-ISOLATION"};
  const optsAp = {requiredKeys: p.selection.receipt_context_keys, policyVersion: p.policy_version, expectedKind:"APPROVAL", expectedSubject:"EV-HUMAN-WORK"};

  // 1. All R12-C adversarial receipt cases (MUST have 0 unexpected accepts!)
  checkCase("valid-evidence","ACCEPT",()=>a.receipt(ctx0, goodEv, now, new Set(), optsEv));
  checkCase("valid-approval","ACCEPT",()=>a.receipt({...ctx0, operation:"WORK_AUTH"}, goodAp, now, new Set(), optsAp));
  checkCase("empty-context","REJECT",()=>a.receipt({}, {...goodEv, context:{}}, now, new Set(), optsEv));
  for(const k of p.selection.receipt_context_keys){
    const c = {...ctx0}; delete c[k];
    checkCase("missing:"+k,"REJECT",()=>a.receipt(c, {...goodEv, context:c}, now, new Set(), optsEv));
  }
  for(const [k,v,label] of [["upstream_sha",null,"null"],["manifest_digest",undefined,"undefined"],["patch_stack_digest","","empty"],["target",23,"type"],["policy_version","obsolete","policy"],["target","wrong-target","target"],["profile","INVALID","profile"],["selection_digest","other-product","scope"],["extra","extra","unknown-field"]]){
    const c = {...ctx0, [k]:v};
    checkCase("bad-"+label,"REJECT",()=>a.receipt(ctx0, {...goodEv, context:c}, now, new Set(), optsEv));
  }
  checkCase("untrusted-issuer","REJECT",()=>a.receipt(ctx0, {...goodEv, issuer_id:"attacker"}, now, new Set(), optsEv));
  checkCase("fake-signature","REJECT",()=>a.receipt(ctx0, {...goodEv, signature:"0".repeat(64)}, now, new Set(), optsEv));
  checkCase("gate-scope-mismatch","REJECT",()=>a.receipt(ctx0, {...goodEv, gate_id:"other"}, now, new Set(), optsEv));
  checkCase("nonzero-command","REJECT",()=>a.receipt(ctx0, {...goodEv, command_results:[{argv:["false"],exit:1,status:"PASS"}]}, now, new Set(), optsEv));
  checkCase("malformed-command","REJECT",()=>a.receipt(ctx0, {...goodEv, command_results:"invalid"}, now, new Set(), optsEv));
  checkCase("wrong-artifact-digest","REJECT",()=>a.receipt(ctx0, {...goodEv, artifact_digests:[{name:"bundle.bin",sha256:"0".repeat(64)}]}, now, new Set(), optsEv));
  checkCase("expired-receipt","REJECT",()=>a.receipt(ctx0, {...goodEv, expires_at:999}, now, new Set(), optsEv));
  checkCase("replayed-approval","REJECT",()=>a.receipt({...ctx0, operation:"WORK_AUTH"}, goodAp, now, new Set(["n-work-1"]), optsAp));
  checkCase("context-null","REJECT",()=>a.receipt(null, {...goodEv, context:null}, now, new Set(), optsEv));
  checkCase("same-tree-different-commit","REJECT",()=>a.receipt({...ctx0, final_integration_commit_sha:"f".repeat(40), approval_target_sha:"f".repeat(40)}, goodEv, now, new Set(), optsEv));

  // 2. Durable 7-transition chain + reusable same-context evidence + atomic consume + crash/recovery + withdrawal + M10->M11 equality
  const store = a.createStore(path.join(tmpDir, "chain.json"), p, ctx0, "S1");
  const allSubjects = new Set([
    ...p.prs.map(x=>x.id),
    ...p.gates.filter(g=>g.kind!=="APPROVAL").map(g=>g.id)
  ]);

  function buildStepReceipts(stObj, stepIdx){
    const curCtx = stObj.trusted_context;
    const bag = {};
    for(const subj of allSubjects){
      bag[subj] = makeEvidence(subj, curCtx, now);
    }
    bag["EV-HUMAN-WORK"] = makeApproval("EV-HUMAN-WORK", "WORK_AUTH", "ap-work-"+stepIdx, curCtx, now);
    bag["EV-HUMAN-BASELINE"] = makeApproval("EV-HUMAN-BASELINE", "BASELINE_PROMOTE", "ap-base-"+stepIdx, curCtx, now);
    bag["EV-HUMAN-EXTEND"] = makeApproval("EV-HUMAN-EXTEND", "EXTEND_APPROVE", "ap-ext-"+stepIdx, curCtx, now);
    bag["EV-HUMAN-PUBLISH"] = makeApproval("EV-HUMAN-PUBLISH", "RELEASE_PUBLISH", "ap-pub-"+stepIdx, curCtx, now);
    return bag;
  }

  // Adversarial state machine checks
  checkCase("stateless-bypass-rejected","REJECT",()=>a.authorizeTransition(p, s, null, "EXTENDED_CANDIDATE", "RELEASE_CANDIDATE", {}, now));
  checkCase("jump-state-rejected","REJECT",()=>a.authorizeTransition(p, s, store, "UPSTREAM_PINNED", "SECURE_CANDIDATE", buildStepReceipts(store.load(), 0), now));
  checkCase("precommit-crash-rolls-back","REJECT",()=>a.authorizeTransition(p, s, store, "UPSTREAM_PINNED", "ISOLATED_BOOTSTRAP", buildStepReceipts(store.load(), 0), now, {simulatePreCommitCrash:true}));
  a.assert(store.load().current_state==="UPSTREAM_PINNED" && store.load().spent_approval_nonces.length===0, "crash did not roll back");

  // Run full 7-transition chain with persistent state & reusable evidence (same evidence reused at M-10 -> M-11!)
  let st = store.load();
  for(let i=0; i<7; i++){
    const t = s.transitions[i];
    const bag = buildStepReceipts(st, i);
    // Test M-03 opaque bypass rejected at step 3
    if(i===3){
      checkCase("missing-M03-constituents-rejected","REJECT",()=>{
        const badBag = {...bag}; delete badBag["SEC-UPDATER-OFF"];
        a.authorizeTransition(p, s, store, t.from, t.to, badBag, now);
      });
    }
    // Test M-10 -> M-11 artifact mutation rejected at step 6
    if(i===6){
      checkCase("M10-to-M11-artifact-drift-rejected","REJECT",()=>{
        const mutated = store.load();
        mutated.trusted_context.artifact_set_digest = "0".repeat(64);
        store.save(mutated);
        try { a.authorizeTransition(p, s, store, t.from, t.to, bag, now); }
        finally { mutated.trusted_context.artifact_set_digest = "9".repeat(64); store.save(mutated); }
      });
    }
    st = a.authorizeTransition(p, s, store, t.from, t.to, bag, now, {expectedEpoch: st.epoch});
  }
  a.assert(st.current_state==="RELEASE_APPROVED" && st.epoch===7 && st.spent_approval_nonces.length===4, "7-transition chain postcondition failed");
  tests.push({id:"full-7-transition-chain","expected":"ACCEPT","observed":"ACCEPT","pass":true,"detail":"epoch=7, spent_approvals=4"});

  // Post-pending crash & reconciliation test
  const storeCrash = a.createStore(path.join(tmpDir, "crash.json"), p, ctx0, "S1");
  checkCase("post-pending-crash-blocks","REJECT",()=>a.authorizeTransition(p, s, storeCrash, "UPSTREAM_PINNED", "ISOLATED_BOOTSTRAP", buildStepReceipts(storeCrash.load(), 99), now, {simulatePendingCrash:true}));
  checkCase("blocked-while-pending-unreconciled","REJECT",()=>a.authorizeTransition(p, s, storeCrash, "UPSTREAM_PINNED", "ISOLATED_BOOTSTRAP", buildStepReceipts(storeCrash.load(), 100), now));
  a.reconcilePending(storeCrash, ctx0.final_integration_commit_sha);
  a.assert(storeCrash.load().current_state==="ISOLATED_BOOTSTRAP" && !storeCrash.load().pending_tx, "reconciliation failed");
  tests.push({id:"pending-crash-reconcile","expected":"ACCEPT","observed":"ACCEPT","pass":true,"detail":"reconciled cleanly"});

  // Profile separation checks (R12C-04/05): S0, S1 (no PR-401!), X (with PR-801 -> pulls PR-401!), Emergency E (no PR-901/EV-IME, keeps all SEC/LIC!)
  const s0 = a.selection(p, [], [], [], "S0");
  a.assert(s0.prs.includes("PR-108") && s0.gates.includes("SEC-UPDATER-OFF") && s0.gates.includes("SEC-WASM-OFF") && s0.gates.includes("SEC-DLL") && !s0.prs.includes("PR-401"), "S0 floor check failed");
  const s1 = a.selection(p, [], [], [], "S1");
  a.assert(!s1.prs.includes("PR-401") && !s1.prs.includes("PR-902") && s1.prs.includes("PR-901"), "S1 should not pull optional PR-401 or PR-902");
  const xExt = a.selection(p, ["F16.1"], [], [], "X");
  a.assert(xExt.prs.includes("PR-801") && xExt.prs.includes("PR-401"), "X with extension must pull PR-401");
  const emer = a.selection(p, [], [], [], "E");
  a.assert(!emer.prs.includes("PR-901") && !emer.prs.includes("PR-401") && !emer.gates.includes("EV-IME") && !emer.gates.includes("EV-PERF") && emer.gates.includes("SEC-CRYPTO") && emer.gates.includes("SEC-UPDATER") && emer.gates.includes("LIC-PACKAGE"), "Emergency E closure failed");
  checkCase("s0-security-withdrawal-rejected","REJECT",()=>a.withdraw(p, emer, "PR-108"));

  // Lease overlap / timeout / manifest drift fencing tests (R12C-08)
  const storeLease = a.createStore(path.join(tmpDir, "lease.json"), p, ctx0, "S1");
  a.assert(a.acquireLease(storeLease, "LOCK", "integrator-A", ctx0.previous_main_sha, "R11-C/1", ctx0.manifest_digest, 100, 110), "lease acquire");
  checkCase("lease-overlap-denied","REJECT",()=>a.acquireLease(storeLease, "LOCK", "integrator-B", ctx0.previous_main_sha, "R11-C/1", ctx0.manifest_digest, 105, 115));
  a.assert(a.acquireLease(storeLease, "LOCK", "integrator-B", ctx0.previous_main_sha, "R11-C/1", ctx0.manifest_digest, 110, 120), "lease expiry takeover");
  a.assert(!a.checkLease(storeLease, "LOCK", "integrator-A", 111) && a.checkLease(storeLease, "LOCK", "integrator-B", 111), "old owner fenced");
  const driftSt = storeLease.load(); driftSt.trusted_context.manifest_digest = "e".repeat(64); storeLease.save(driftSt);
  a.assert(!a.checkLease(storeLease, "LOCK", "integrator-B", 111), "manifest drift fences active lease");
  tests.push({id:"lease-fencing-suite","expected":"ACCEPT","observed":"ACCEPT","pass":true,"detail":"overlap/expiry/drift fencing verified"});

  fs.rmSync(tmpDir, {recursive:true, force:true});
  const unexpectedAccepts = tests.filter(t=>t.expected==="REJECT" && t.observed==="ACCEPT").length;
  a.assert(tests.every(t=>t.pass) && unexpectedAccepts===0, "fixture failure: unexpectedAccepts="+unexpectedAccepts);
  return {positive:"PASS", unexpected_accepts: unexpectedAccepts, total: tests.length, passed: tests.filter(t=>t.pass).length, tests};
}

function checkCoverage(a,p,rows,summary){
  a.assert(rows.length===summary.total,"coverage row count");
  const keys=new Set(), counts={}, ids=new Set(p.features.map(f=>f.id));
  for(const r of rows){
    const k=[r.research_id,r.source_file,r.source_id].join("\0");
    a.assert(!keys.has(k),"duplicate source key"); keys.add(k);
    a.assert(["MAPPED","UPSTREAM_EXISTS","DUPLICATE","SUPERSEDED","DEFERRED","REJECTED","UNVERIFIED"].includes(r.disposition),"invalid disposition");
    for(const f of r.feature_ids.split(";").filter(Boolean)) a.assert(ids.has(f),"unknown coverage feature");
    counts[r.disposition]=(counts[r.disposition]||0)+1;
  }
  for(const [k,n] of Object.entries(summary.counts)) a.assert(counts[k]===n,"coverage disposition count");
}

const dir=process.argv[2]||path.dirname(fileURLToPath(import.meta.url));
const read=n=>fs.readFileSync(path.join(dir,n),'utf8');
const j=n=>JSON.parse(read(n));
try {
  const p=j('canonical-plan.json'), s=j('bootstrap-state-machine.json'), a=model(), cov=j('source-coverage-summary.json');
  const args=[p,s,csv(read('feature-adoption-matrix.csv')),csv(read('pr-plan.csv')),j('dependency-graph.json'),csv(read('remediation-ledger.csv')),cov];
  const selected=a.validate(...args);
  checkCoverage(a,p,csv(read('source-coverage.csv')),cov);
  const fixtures=runFixtures(a,args);
  console.log(JSON.stringify({status:'DESIGN_MODEL_PASS_NOT_INDEPENDENT', policy_version: p.policy_version, selected, fixtures_summary:{total:fixtures.total, passed:fixtures.passed, unexpected_accepts:fixtures.unexpected_accepts}},null,2));
} catch(e){
  console.error(e.message);
  process.exitCode=1;
}
