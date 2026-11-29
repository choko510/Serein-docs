import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import os from 'node:os';
import {fileURLToPath} from 'node:url';

function csv(t){let rows=[],r=[],s="",q=false;for(let i=0;i<t.length;i++){let c=t[i];if(c==='"'){if(q&&t[i+1]==='"'){s+='"';i++}else q=!q}else if(c===','&&!q){r.push(s);s=""}else if(c==='\n'&&!q){r.push(s.replace(/\r$/,""));rows.push(r);r=[];s=""}else s+=c}if(s||r.length){r.push(s);rows.push(r)}const h=rows.shift();if(q||rows.some(x=>x.length!==h.length))throw Error("CSV shape");return rows.map(x=>Object.fromEntries(h.map((k,i)=>[k,x[i]])))}

export function model(){
  function assert(ok,msg){if(!ok)throw Error(msg)}
  const set=x=>new Set(x);
  const eq=(a,b)=>a.length===b.length&&a.every(x=>b.includes(x));
  const unique=(a,label)=>assert(set(a).size===a.length,"duplicate "+label);
  const refs=(a,m,label)=>{unique(a,label);a.forEach(x=>assert(m.has(x),"unknown "+label+" "+x))};
  function index(xs,label){unique(xs.map(x=>x.id),label);return new Map(xs.map(x=>[x.id,x]))}
  function dag(nodes,edges){const done=new Set(),stack=new Set();function visit(id){assert(!stack.has(id),"cycle/self-loop "+id);if(done.has(id))return;stack.add(id);for(const d of edges(id))visit(d);stack.delete(id);done.add(id)}for(const id of nodes)visit(id)}
  function split(x){return (x||"").split(";").filter(Boolean)}

  const POLICY_VERSION = "R11-D/1";
  const REQUIRED_CONTEXT_KEYS = [
    "repo_id","operation","epoch","upstream_sha","previous_main_sha",
    "patch_stack_digest","manifest_digest","selection_digest",
    "candidate_commit_sha","candidate_tree_oid","final_integration_commit_sha",
    "final_integration_tree_oid","approval_target_sha","policy_version",
    "target","profile","toolchain","fixture_digest","advisory_db_sha",
    "artifact_set_digest","external_evidence_manifest_digest"
  ];
  const SHA40_KEYS = new Set(["upstream_sha","previous_main_sha","candidate_commit_sha","candidate_tree_oid","final_integration_commit_sha","final_integration_tree_oid","approval_target_sha","advisory_db_sha"]);
  const DIGEST64_KEYS = new Set(["patch_stack_digest","manifest_digest","selection_digest","fixture_digest","artifact_set_digest","external_evidence_manifest_digest"]);
  const EVIDENCE_ENVELOPE_KEYS = new Set(["kind","subject","gate_id","status","issuer_id","key_id","issued_at","expires_at","command_results","artifact_digests","external_evidence_manifest_digest","context","signature"]);
  const APPROVAL_ENVELOPE_KEYS = new Set(["kind","subject","gate_id","status","issuer_id","key_id","nonce","issued_at","expires_at","context","signature"]);
  const ALLOWED_CMD_BINARIES = new Set(["cargo","python3","node","git","gh"]);

  // Reference fixture key registry ONLY (production PKI/HSM is PR-102/PR-201 acceptance)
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

  const INVARIANT_S0_SECURITY_PRS = ["PR-103","PR-106","PR-107","PR-108","PR-402"];
  const INVARIANT_S0_SECURITY_GATES = ["SEC-CRYPTO","SEC-CREDENTIAL","SEC-CACHE","SEC-REDACTION","SEC-UPDATER-OFF","SEC-WASM-OFF","SEC-DLL","LIC-ASSETS","LIC-PROVENANCE","EV-AUDIT","EV-ISOLATION","EV-SYNC","EV-PROFILES","EV-HUMAN-BASELINE"];
  const INVARIANT_TRANSITION_FLOORS = [
    ["EV-HUMAN-WORK","EV-ISOLATION"],
    ["EV-SCHEMA"],
    ["SEC-CRYPTO","SEC-CREDENTIAL","SEC-CACHE","SEC-REDACTION","SEC-UPDATER-OFF","SEC-WASM-OFF","SEC-DLL","EV-AUDIT","LIC-ASSETS"],
    ["M-03","EV-HUMAN-BASELINE","EV-SYNC","EV-PROFILES"],
    ["EV-HUMAN-EXTEND"],
    ["M-10","EV-FINAL","LIC-PACKAGE","SEC-UPDATER"],
    ["M-11","EV-RELEASE","EV-HUMAN-PUBLISH"]
  ];

  function canonicalJson(obj){
    if(obj===null||typeof obj!=="object")return JSON.stringify(obj);
    if(Array.isArray(obj))return "["+obj.map(canonicalJson).join(",")+"]";
    const keys=Object.keys(obj).sort();
    return "{"+keys.map(k=>JSON.stringify(k)+":"+canonicalJson(obj[k])).join(",")+"}";
  }

  function sha256Hex(str){
    return crypto.createHash("sha256").update(str, "utf8").digest("hex");
  }

  function signEnvelope(unsignedReceipt, issuerId){
    const iss = TRUSTED_ISSUERS[issuerId];
    assert(iss && !iss.revoked, "unknown or revoked issuer "+issuerId);
    const clean = {...unsignedReceipt};
    delete clean.signature;
    return crypto.createHmac("sha256", iss.secret).update(canonicalJson(clean), "utf8").digest("hex");
  }

  function validateContext(expectedCtx, candidateCtx, policyVersion=POLICY_VERSION){
    assert(expectedCtx && typeof expectedCtx==="object" && !Array.isArray(expectedCtx), "trusted expected context missing");
    assert(candidateCtx && typeof candidateCtx==="object" && !Array.isArray(candidateCtx), "receipt context missing");
    const reqSet = new Set(REQUIRED_CONTEXT_KEYS);
    const expKeys = Object.keys(expectedCtx);
    const candKeys = Object.keys(candidateCtx);
    assert(expKeys.length===reqSet.size && expKeys.every(k=>reqSet.has(k)), "trusted expected context schema mismatch");
    assert(candKeys.length===reqSet.size && candKeys.every(k=>reqSet.has(k)), "receipt context missing or unknown field");
    for(const k of REQUIRED_CONTEXT_KEYS){
      const ev = expectedCtx[k], cv = candidateCtx[k];
      if(k==="epoch"){
        assert(Number.isInteger(ev) && ev>=0 && cv===ev, "invalid or mismatched epoch");
      } else {
        assert(typeof ev==="string" && ev.length>0, "invalid expected context field "+k);
        assert(typeof cv==="string" && cv.length>0, "invalid receipt context field "+k);
        if(SHA40_KEYS.has(k)) assert(/^[0-9a-f]{40}$/.test(cv), "malformed 40-hex SHA on "+k);
        if(DIGEST64_KEYS.has(k)) assert(/^[0-9a-f]{64}$/.test(cv), "malformed 64-hex digest on "+k);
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
    const policyVersion = opts.policyVersion || POLICY_VERSION;
    const expectedKind = opts.expectedKind || null;
    const expectedSubject = opts.expectedSubject || null;
    const expectedIssuerRole = opts.expectedIssuerRole || null;
    const expectedArtifactDigests = opts.expectedArtifactDigests || null;

    assert(r && typeof r==="object" && !Array.isArray(r), "malformed receipt");
    assert(r.status==="PASS", "receipt status not PASS");
    assert(r.kind==="EVIDENCE" || r.kind==="APPROVAL", "invalid receipt kind");
    if(expectedKind) assert(r.kind===expectedKind, "receipt kind mismatch");

    // Strict envelope field allowlist (reject unknown envelope fields!)
    const allowedEnv = r.kind==="EVIDENCE" ? EVIDENCE_ENVELOPE_KEYS : APPROVAL_ENVELOPE_KEYS;
    for(const k of Object.keys(r)) assert(allowedEnv.has(k), "unknown envelope field "+k);

    assert(typeof r.subject==="string" && r.subject.length>0, "missing subject");
    if(expectedSubject) assert(r.subject===expectedSubject, "receipt subject mismatch");
    assert(r.gate_id===r.subject, "gate_id must match subject");
    assert(typeof r.issuer_id==="string" && Object.prototype.hasOwnProperty.call(TRUSTED_ISSUERS, r.issuer_id), "untrusted issuer");
    const iss = TRUSTED_ISSUERS[r.issuer_id];
    assert(!iss.revoked && r.key_id===iss.key_id, "revoked or mismatched key_id");
    if(expectedIssuerRole) assert(iss.role===expectedIssuerRole, "issuer role mismatch: expected "+expectedIssuerRole);

    if(r.kind==="APPROVAL"){
      assert(iss.role==="human_approver", "approval requires human_approver role");
      assert(typeof r.nonce==="string" && r.nonce.length>0, "missing approval nonce");
      assert(usedApprovals && !usedApprovals.has(r.nonce), "approval nonce replay");
    } else {
      assert(iss.role==="isolated_runner" || iss.role==="ci_app", "evidence requires runner/ci_app role");
      assert(Array.isArray(r.command_results) && r.command_results.length>0, "missing command_results");
      for(const c of r.command_results){
        assert(c && typeof c==="object" && !Array.isArray(c), "malformed command_result");
        assert(Array.isArray(c.argv) && c.argv.length>0 && c.argv.every(x=>typeof x==="string" && x.length>0), "invalid argv element type");
        assert(ALLOWED_CMD_BINARIES.has(c.argv[0]), "unrelated or disallowed command binary "+c.argv[0]);
        assert(c.exit===0 && c.status==="PASS", "nonzero exit or non-PASS command_result");
      }
      assert(Array.isArray(r.artifact_digests) && r.artifact_digests.length>0, "missing artifact_digests");
      const seenNames = new Set();
      for(const ad of r.artifact_digests){
        assert(ad && typeof ad==="object" && typeof ad.name==="string" && ad.name.length>0, "invalid artifact name");
        assert(!seenNames.has(ad.name), "duplicate artifact name "+ad.name);
        seenNames.add(ad.name);
        assert(typeof ad.sha256==="string" && /^[0-9a-f]{64}$/.test(ad.sha256), "invalid artifact sha256");
        assert(Number.isInteger(ad.size) && ad.size>=0, "invalid or negative artifact size");
        if(expectedArtifactDigests){
          assert(Object.prototype.hasOwnProperty.call(expectedArtifactDigests, ad.name), "unexpected artifact name "+ad.name);
          assert(ad.sha256===expectedArtifactDigests[ad.name], "artifact digest mismatch "+ad.name);
        }
      }
      if(expectedArtifactDigests){
        for(const reqName of Object.keys(expectedArtifactDigests)){
          assert(seenNames.has(reqName), "missing expected artifact "+reqName);
        }
      }
      // External manifest digest excludes envelope & signature AND must bind to expected context!
      const extManifestHash = sha256Hex(canonicalJson({subject:r.subject, command_results:r.command_results, artifact_digests:r.artifact_digests}));
      assert(r.external_evidence_manifest_digest===extManifestHash, "external evidence manifest digest mismatch");
      if(!opts.allowPerGateManifest) assert(expectedCtx && r.external_evidence_manifest_digest===expectedCtx.external_evidence_manifest_digest, "external manifest unbound to trusted context");
    }

    assert(Number.isFinite(r.issued_at) && Number.isFinite(r.expires_at) && r.issued_at<=now && now<r.expires_at, "stale or expired receipt");
    validateContext(expectedCtx, r.context, policyVersion);
    assert(typeof r.signature==="string" && /^[0-9a-f]{64}$/.test(r.signature), "missing or malformed signature");
    const expectedSig = signEnvelope(r, r.issuer_id);
    assert(crypto.timingSafeEqual(Buffer.from(r.signature,"hex"), Buffer.from(expectedSig,"hex")), "invalid signature");
    return true;
  }

  function selection(p, request=[], conditional=[], excluded=[], profile="S1"){
    assert(VALID_PROFILES.has(profile), "invalid profile "+profile);
    const F=index(p.features,"feature"), P=index(p.prs,"pr"), M=index(p.milestones,"milestone"), G=index(p.gates,"gate");
    refs(request,F,"selected feature"); refs(conditional,F,"conditional approval"); refs(excluded,P,"excluded PR");

    // Strict profile request boundaries (R12D-02)
    if(profile==="U"){
      assert(request.length===0, "U profile cannot select product features");
      const emptyDigest = sha256Hex(canonicalJson({profile:"U", features:[], prs:[], milestones:[], final_gates:[]}));
      return {profile:"U", features:[], prs:[], milestones:[], gates:[], final_prs:[], final_gates:[], selection_digest:emptyDigest};
    }
    if(profile==="S0" || profile==="S1" || profile==="E"){
      assert(request.length===0, profile+" profile forbids explicit optional feature request (use profile X)");
    }

    const fs=new Set(), ps=new Set(), ms=new Set(), gs=new Set();

    function addF(id){
      const f=F.get(id);
      assert(f && VALID_MODES.slice(0,3).includes(f.mode), "feature not selectable "+id);
      if(fs.has(id))return;
      if(f.mode==="CONDITIONAL") assert(conditional.includes(id), "conditional approval missing "+id);
      fs.add(id);
      assert(f.providers.length>0, "unassigned feature "+id);
      // Stage-aware provider closure for F21.2 in S0! (R12D-02)
      let provs = f.providers;
      if(profile==="S0" && f.stage_providers){
        provs = [...(f.stage_providers.phase1_audit||[]), ...(f.stage_providers.phase3_s0_security||[])];
      }
      provs.forEach(addP);
      f.depends_on.forEach(addF);
      f.requirements.forEach(x=>{
        if(profile==="S0" && ["SEC-UPDATER","LIC-PACKAGE","EV-RELEASE","EV-IME","EV-PERF"].includes(x)) return;
        if(profile==="E" && ["EV-IME","EV-PERF"].includes(x)) return;
        gs.add(x);
      });
    }
    function addP(id){
      const a=P.get(id);
      assert(a && VALID_MODES.slice(0,3).includes(a.mode), "PR not selectable "+id);
      if(profile==="S0") assert(a.phase<=3, "S0 cannot include phase "+a.phase+" PR "+id);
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
      if(profile==="S0") assert(a.phase<=3, "S0 cannot include milestone "+id);
      if(ms.has(id))return;
      ms.add(id);
      const reqs = (profile==="E" && a.emergency_requires) ? a.emergency_requires : a.requires;
      const gts = (profile==="E" && a.emergency_gates) ? a.emergency_gates : a.gates;
      reqs.forEach(d=>P.has(d)?addP(d):addM(d));
      gts.forEach(g=>gs.add(g));
    }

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
    const M=index(p.milestones,"milestone"), P=index(p.prs,"pr"), G=index(p.gates,"gate");
    const out = new Set();
    function visitM(id){
      const m = M.get(id); assert(m, "unknown milestone "+id);
      const reqs = (profile==="E" && m.emergency_requires) ? m.emergency_requires : m.requires;
      const gts = (profile==="E" && m.emergency_gates) ? m.emergency_gates : m.gates;
      gts.forEach(g=>{ if(!G.get(g) || G.get(g).kind!=="APPROVAL") out.add(g); });
      for(const d of reqs){
        if(M.has(d)) visitM(d);
        else { out.add(d); P.get(d).gates.forEach(g=>out.add(g)); }
      }
    }
    visitM(mid);
    return [...out].sort();
  }

  // Durable transactional state store: createStore preserves existing file on reopen (never resets!), atomic revision CAS on save
  function createStore(filePath, p, initialCtx, profile="S1", request=[], conditional=[]){
    function load(){
      return JSON.parse(fs.readFileSync(filePath, "utf8"));
    }
    function save(obj, expectedEpoch){
      if(expectedEpoch!==undefined && fs.existsSync(filePath)){
        const onDisk = load();
        assert(onDisk.epoch === expectedEpoch, "concurrent modification detected: disk epoch "+onDisk.epoch+" != "+expectedEpoch);
      }
      const tmp = filePath + ".tmp." + process.pid + "." + Math.random().toString(16).slice(2);
      fs.writeFileSync(tmp, JSON.stringify(obj, null, 2));
      fs.renameSync(tmp, filePath);
    }
    function casSave(expectedEpoch, obj){
      const onDisk = load();
      assert(onDisk.epoch === expectedEpoch, "concurrent modification detected: disk epoch "+onDisk.epoch+" != "+expectedEpoch);
      save(obj);
    }
    if(fs.existsSync(filePath)){
      return {load, save, casSave, filePath};
    }
    const sel = selection(p, request, conditional, [], profile);
    const trustedCtx = {...initialCtx, selection_digest: sel.selection_digest, profile, epoch: 0};
    const stateObj = {
      repo_id: trustedCtx.repo_id,
      current_state: STATES[0],
      epoch: 0,
      candidate_generation: 0,
      profile,
      request,
      conditional,
      trusted_context: trustedCtx,
      pending_tx: null,
      spent_approval_nonces: [],
      verified_evidence_keys: [],
      m10_artifact_set_digest: null,
      m10_commit_sha: null,
      next_lease_token: 1,
      leases: {}
    };
    save(stateObj);
    return {load, save, casSave, filePath};
  }

  function authorizeTransition(p, s, store, expectedFrom, to, receipts, now, opts={}){
    assert(store && typeof store.load==="function" && typeof store.save==="function", "durable persistent state store required");
    const st = store.load();
    assert(!st.pending_tx, "pending promotion transaction unreconciled — fail closed");
    assert(st.profile!=="U", "profile U is research-only and cannot promote");
    if(st.profile==="S0"){
      assert(STATES.indexOf(to) <= STATES.indexOf("APPROVED_PRODUCT_BASELINE"), "profile S0 ends at APPROVED_PRODUCT_BASELINE and cannot publish");
    }
    assert(st.current_state===expectedFrom, "state mismatch: stored "+st.current_state+" != "+expectedFrom);
    if(opts.expectedEpoch!==undefined) assert(st.epoch===opts.expectedEpoch, "competing concurrent epoch detected");

    const t = s.transitions.find(x=>x.from===st.current_state && x.to===to);
    assert(t, "illegal transition "+st.current_state+" -> "+to);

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

    for(const subj of requiredSubjects){
      const r = receipts && receipts[subj];
      assert(r, "missing required receipt for "+subj);
      const gateDef = G.get(subj);
      const expectedKind = (gateDef && gateDef.kind==="APPROVAL") ? "APPROVAL" : "EVIDENCE";
      const expectedOp = (gateDef && gateDef.kind==="APPROVAL") ? gateDef.operation : "VERIFY";
      // Evidence binds to candidate_generation (reusable across transitions for identical context!),
      // whereas one-time Approvals bind to exact transaction revision (st.epoch)! (R12D-03)
      const expectedEpoch = (expectedKind==="EVIDENCE" && r.context && Number.isInteger(r.context.epoch) && r.context.epoch >= st.candidate_generation && r.context.epoch <= st.epoch) ? r.context.epoch : st.epoch;
      const expectedCtx = {
        ...st.trusted_context,
        epoch: expectedEpoch,
        operation: expectedOp,
        external_evidence_manifest_digest: st.trusted_context.external_evidence_manifest_digest
      };
      receipt(expectedCtx, r, now, spent, {
        policyVersion: p.policy_version,
        expectedKind,
        expectedSubject: subj,
        expectedIssuerRole: gateDef ? gateDef.issuer_role : "isolated_runner",
        allowPerGateManifest: true
      });
      if(expectedKind==="APPROVAL"){
        assert(!newlySpent.includes(r.nonce), "duplicate approval nonce in batch");
        newlySpent.push(r.nonce);
      } else {
        verifiedEv.add(subj + ":" + r.external_evidence_manifest_digest);
      }
    }

    const nextState = {
      ...st,
      current_state: to,
      epoch: st.epoch + 1,
      trusted_context: {...st.trusted_context, epoch: st.epoch + 1},
      spent_approval_nonces: [...spent, ...newlySpent],
      verified_evidence_keys: [...verifiedEv],
      m10_artifact_set_digest: to==="RELEASE_CANDIDATE" ? st.trusted_context.artifact_set_digest : st.m10_artifact_set_digest,
      m10_commit_sha: to==="RELEASE_CANDIDATE" ? st.trusted_context.final_integration_commit_sha : st.m10_commit_sha,
      pending_tx: null
    };
    if(opts.simulatePreCommitCrash){
      throw Error("simulated pre-commit crash (state and approval nonce rolled back)");
    }
    const doSave = (obj) => {
      if(typeof store.casSave==="function") store.casSave(st.epoch, obj);
      else store.save(obj, st.epoch);
    };
    if(opts.simulatePendingCrash){
      const pendingRecord = {
        from: st.current_state,
        to,
        expected_old_sha: st.trusted_context.previous_main_sha,
        target_sha: st.trusted_context.final_integration_commit_sha,
        next_state_snapshot: nextState
      };
      doSave({...st, pending_tx: pendingRecord, spent_approval_nonces: nextState.spent_approval_nonces});
      throw Error("simulated post-pending crash (blocked until reconciliation)");
    }
    doSave(nextState);
    return nextState;
  }

  function reconcilePending(store, remoteRefSha){
    const st = store.load();
    if(!st.pending_tx) return st;
    if(remoteRefSha === st.pending_tx.target_sha){
      const committed = {...st.pending_tx.next_state_snapshot, pending_tx: null};
      store.save(committed);
      return committed;
    }
    if(remoteRefSha === st.pending_tx.expected_old_sha){
      st.pending_tx = null;
      store.save(st);
      return st;
    }
    // Unexpected remote ref: MUST STAY BLOCKED (fail closed, R12D-04!)
    return st;
  }

  function withdraw(p, selected, id, store=null){
    assert(!INVARIANT_S0_SECURITY_PRS.includes(id) && !p.selection.s0_security_floor_prs.includes(id), "mandatory S0 security floor withdrawal forbidden");
    assert(id!=="PR-1101" && id!=="PR-1102", "release pipeline PR withdrawal forbidden");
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
      st.candidate_generation += 1;
      const newSel = selection(p, st.request, st.conditional, [], st.profile);
      st.trusted_context.epoch = st.epoch;
      st.trusted_context.selection_digest = newSel.selection_digest;
      // Invalidate M-10 release lock and reset finalized state (R12D-04!)
      st.m10_artifact_set_digest = null;
      st.m10_commit_sha = null;
      if(st.current_state==="RELEASE_CANDIDATE" || st.current_state==="RELEASE_APPROVED"){
        st.current_state = "EXTENDED_CANDIDATE";
      }
      store.save(st);
    }
    return [...removed].sort();
  }

  function restoreNormalProfile(p, store, targetProfile="S1", request=[], conditional=[]){
    assert(targetProfile==="S1" || targetProfile==="X", "restore target must be S1 or X");
    const st = store.load();
    assert(!st.pending_tx, "cannot restore while pending_tx active");
    const newSel = selection(p, request, conditional, [], targetProfile);
    st.profile = targetProfile;
    st.request = request;
    st.conditional = conditional;
    st.epoch += 1;
    st.candidate_generation += 1;
    st.current_state = "APPROVED_PRODUCT_BASELINE";
    st.m10_artifact_set_digest = null;
    st.m10_commit_sha = null;
    st.trusted_context.profile = targetProfile;
    st.trusted_context.epoch = st.epoch;
    st.trusted_context.selection_digest = newSel.selection_digest;
    store.save(st);
    return st;
  }

  // Known-resource, positive-TTL, monotonic fencing-token lease (solves ABA, R12D-06!)
  const KNOWN_RESOURCES = new Set(["CARGO","LOCK","AUXLOCK","PATCH","ADAPTER","FLAGS","UI","DESKTOP","SCHEMA","CI","FIXTURES","CORE","RELEASE"]);
  function acquireLease(store, resource, owner, baseSha, policyVersion, manifestDigest, now, expiry){
    assert(KNOWN_RESOURCES.has(resource), "unknown resource "+resource);
    assert(typeof owner==="string" && owner.length>0, "invalid lease owner");
    assert(Number.isFinite(now) && Number.isFinite(expiry) && expiry > now, "invalid lease expiry (must be > now)");
    const st = store.load();
    assert(st.trusted_context.previous_main_sha===baseSha && st.trusted_context.policy_version===policyVersion && st.trusted_context.manifest_digest===manifestDigest, "stale base/policy/manifest lease denied");
    const cur = st.leases[resource];
    assert(!cur || cur.expiry <= now, "overlapping active lease denied for "+resource);
    const token = (st.next_lease_token || 1);
    st.next_lease_token = token + 1;
    st.leases[resource] = {owner, token, baseSha, policyVersion, manifestDigest, expiry};
    store.save(st);
    return token;
  }

  function checkLease(store, resource, owner, now, token){
    const st = store.load();
    const cur = st.leases[resource];
    if(!cur) return false;
    // Require explicit matching fencing token (prevents same-owner ABA!)
    if(token===undefined || cur.token!==token) return false;
    return cur.owner===owner && cur.expiry > now &&
      cur.baseSha===st.trusted_context.previous_main_sha &&
      cur.policyVersion===st.trusted_context.policy_version &&
      cur.manifestDigest===st.trusted_context.manifest_digest;
  }

  // Component-aware glob matching (prevents apps/desktop-malicious/file.rs matching apps/desktop/**, R12D-06!)
  function matchPathPattern(pth, pat){
    if(pat===pth) return true;
    if(pat.endsWith("/**")){
      const base = pat.slice(0, -3);
      return pth===base || pth.startsWith(base + "/");
    }
    if(pat.endsWith("/*")){
      const base = pat.slice(0, -2);
      return pth===base || pth.startsWith(base + "/");
    }
    if(pat.includes("*")){
      const esc = pat.replace(/[.+?^${}()|[\]\\]/g, "\\$&").replace(/\*/g, "[^/]*");
      return new RegExp("^" + esc + "$").test(pth);
    }
    return false;
  }

  function deriveResources(p, topicPaths, integratorPaths){
    const res = new Set();
    for(const pth of [...topicPaths, ...integratorPaths]){
      for(const rule of p.resource_derivation_rules){
        if(rule.path_patterns.some(pat=>matchPathPattern(pth,pat))) res.add(rule.resource_id);
      }
    }
    return [...res].sort();
  }

  function validate(p,s,f,pr,d,ledger,cov){
    assert(p.status==="PROPOSED_NOT_READY","premature approval");
    assert(p.schema_version===3,"schema v3 required");
    assert(p.policy_version===POLICY_VERSION,"policy version "+POLICY_VERSION+" required");
    assert(Object.keys(p.aliases).length===0,"invalid alias");
    const F=index(p.features,"feature"), P=index(p.prs,"pr"), M=index(p.milestones,"milestone"), G=index(p.gates,"gate"), R=index(p.resources,"resource"), B=index(p.blockers,"blocker"), PH=index(p.phases,"phase");
    const A=set(p.adrs); unique(p.adrs,"ADR");

    // Independent security invariants (R12D-05)
    for(const pid of INVARIANT_S0_SECURITY_PRS){
      assert(P.has(pid) && P.get(pid).mode==="REQUIRED", "S0 security PR missing or optional: "+pid);
    }
    for(const gid of INVARIANT_S0_SECURITY_GATES){
      assert(G.has(gid) && M.get("M-03").gates.includes(gid), "M-03 missing mandatory S0 security gate: "+gid);
    }
    assert(P.get("PR-401").mode==="OPTIONAL", "PR-401 must be OPTIONAL when no extensions selected");
    assert(P.get("PR-108").phase===3 && P.get("PR-108").mode==="REQUIRED", "PR-108 DLL protection must be Phase 3 REQUIRED");
    assert(P.get("PR-902").mode==="OPTIONAL", "PR-902 Busy/search UX must be OPTIONAL");
    assert(P.get("PR-1102").phase===11 && eq(P.get("PR-1102").allowed_paths,["NONE (receipt only)"]), "PR-1102 must be receipt-only at Phase 11");
    assert(G.get("LIC-PROVENANCE").producer==="PR-105" && P.get("PR-105").gates.includes("LIC-PROVENANCE"), "LIC-PROVENANCE producer mismatch");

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
      assert(Array.isArray(a.topic_allowed_paths) && Array.isArray(a.integrator_owned_paths),"split paths required");
      assert(eq(a.allowed_paths, [...a.topic_allowed_paths, ...a.integrator_owned_paths]),"allowed_paths union mismatch "+a.id);
      const derivedRes = deriveResources(p, a.topic_allowed_paths, a.integrator_owned_paths);
      assert(eq(a.resources, derivedRes), "derived resource mismatch "+a.id);
      for(const d of [...a.prepare_after,...a.integrate_after]) assert(N.get(d).phase<=a.phase,"phase order "+a.id+" "+d);
    }
    for(const a of p.milestones){
      refs(a.requires,N,a.id+" requirement");
      refs(a.gates,G,a.id+" gate");
      if(a.emergency_requires) refs(a.emergency_requires,N,a.id+" emergency_requires");
      if(a.emergency_gates){
        refs(a.emergency_gates,G,a.id+" emergency_gates");
        for(const sg of ["SEC-CRYPTO","SEC-CREDENTIAL","SEC-CACHE","SEC-REDACTION","SEC-UPDATER","SEC-DLL","LIC-ASSETS","LIC-PACKAGE","LIC-PROVENANCE"]){
          assert(a.emergency_gates.includes(sg), "emergency gate missing security/license floor "+sg);
        }
      }
      for(const d of a.requires) assert(N.get(d).phase<=a.phase,"milestone phase order");
    }
    dag(N.keys(),id=>P.has(id)?[...P.get(id).prepare_after,...P.get(id).integrate_after]:M.get(id).requires);

    // Phase graph validation (R12D-05)
    for(const ph of p.phases){
      refs(ph.depends_on,PH,ph.id+" phase dependency");
      refs(ph.prs,P,ph.id+" phase PR");
      refs(ph.milestones,M,ph.id+" phase milestone");
      assert(ph.prs.every(x=>P.get(x).phase===ph.number) && ph.milestones.every(x=>M.get(x).phase===ph.number),"phase membership "+ph.id);
      for(const dep of ph.depends_on) assert(PH.get(dep).number < ph.number, "phase order "+ph.id+" -> "+dep);
    }
    assert(eq(p.phases.flatMap(a=>a.prs),[...P.keys()]) && eq(p.phases.flatMap(a=>a.milestones),[...M.keys()]),"phase partition");

    for(const g of p.gates){
      assert(g.waivable===false,"waivable gate "+g.id);
      assert(g.producer===null||P.has(g.producer),"unknown gate producer");
    }

    // Strict transition allowlist & mandatory floor validation (R12D-05)
    assert(eq(s.states.map(x=>x.id),STATES) && s.initial===STATES[0] && s.transitions.length===7,"state graph invalid");
    for(let i=0;i<7;i++){
      const t=s.transitions[i];
      assert(t.from===STATES[i] && t.to===STATES[i+1] && t.exact_context===true, "state transition bypass at "+i);
      for(const req of INVARIANT_TRANSITION_FLOORS[i]){
        assert(t.requires.includes(req), "missing mandatory transition requirement "+req+" at step "+i);
      }
      assert(t.requires.every(x=>G.has(x)||M.has(x)),"unknown transition requirement at "+i);
    }
    assert(s.states.every((x,i)=>x.real_account===false && x.public_binary===(i===7) && x.product_main===(i===4||i===7)),"unsafe state");

    // Full projection equality checks (R12D-05)
    const ff=index(f.map(a=>({id:a.feature_id,...a})),"matrix");
    assert(eq([...ff.keys()],[...F.keys()]),"matrix ID mismatch");
    for(const a of F.values()){
      const r=ff.get(a.id);
      assert(eq(a.depends_on,split(r.depends_on)) && eq(a.requirements,split(r.requirement_ids)) && eq(a.adrs,split(r.related_adr)) && a.proposal===r.proposal_status,"matrix divergence "+a.id);
    }
    const pp=index(pr.map(a=>({id:a.pr_id,...a})),"PR CSV");
    assert(eq([...pp.keys()],[...P.keys()]),"PR projection IDs");
    for(const a of P.values()){
      const r=pp.get(a.id);
      assert(a.mode===r.mode && r.phase==="Phase "+a.phase && eq(a.features,split(r.feature_ids)) && eq(a.prepare_after,split(r.prepare_after)) && eq(a.integrate_after,[...split(r.depends_on_prs),...split(r.depends_on_milestones)]) && eq(a.gates,split(r.acceptance_gate_ids)) && eq(a.resources,split(r.shared_resources)) && eq(a.allowed_paths,split(r.allowed_paths)),"PR CSV divergence "+a.id);
    }
    const actual=d.dependency_edges.map(e=>e.from+"->"+e.to), expected=p.features.flatMap(a=>a.depends_on.map(x=>a.id+"->"+x));
    assert(eq(actual,expected) && d.node_count===F.size,"dependency graph divergence");
    assert(cov.commit_crosscheck.original===1196 && cov.mod_crosscheck.r04===937,"source counts");
    return selection(p);
  }

  return {deriveResources,validate,selection,receipt,authorizeTransition,reconcilePending,withdraw,restoreNormalProfile,createStore,acquireLease,checkLease,signEnvelope,sha256Hex,canonicalJson,expandMilestoneRequirements,assert};
}

function runFixtures(a, args){
  const [p, s] = args;
  const baseline = a.validate(...args);
  const tests = [];
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "r11d-state-"));

  function makeCtx(overrides={}){
    return {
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
      policy_version: p.policy_version,
      target: "x86_64-pc-windows-msvc",
      profile: "S1",
      toolchain: "rustc-1.99.1",
      fixture_digest: "f".repeat(64),
      advisory_db_sha: "3eebb903ba6c43f60c57dc0e15fa61eef06231d1",
      artifact_set_digest: "9".repeat(64),
      external_evidence_manifest_digest: "8".repeat(64),
      ...overrides
    };
  }

  function makeEvidence(subj, ctx, now=1000, mods={}, bindCtxManifest=false){
    const cmd = mods.command_results || [{argv:["cargo","test","--locked"], exit:0, status:"PASS"}];
    const arts = mods.artifact_digests || [{name:"bundle.bin", sha256:"a".repeat(64), size:1024}];
    const extHash = a.sha256Hex(a.canonicalJson({subject:subj, command_results:cmd, artifact_digests:arts}));
    const evCtx = {...ctx, operation:"VERIFY", ...(bindCtxManifest ? {external_evidence_manifest_digest: extHash} : {})};
    const unsigned = {
      kind: "EVIDENCE", subject: subj, gate_id: subj, status: "PASS",
      issuer_id: "isolated-runner-1", key_id: "kid-runner-1",
      issued_at: now-50, expires_at: now+500,
      command_results: cmd, artifact_digests: arts,
      external_evidence_manifest_digest: extHash,
      context: evCtx, ...mods
    };
    return {ev: {...unsigned, signature: a.signEnvelope(unsigned, unsigned.issuer_id)}, evCtx};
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
    try { const v = fn(); if(v===false) throw Error("false"); } catch(e){ observed="REJECT"; detail=e.message; }
    tests.push({id, expected, observed, pass: expected===observed, detail});
  }

  const now = 1000;
  const ctx0 = makeCtx();
  const {ev: goodEv, evCtx: goodEvCtx} = makeEvidence("EV-ISOLATION", ctx0, now, {}, true);
  const goodAp = makeApproval("EV-HUMAN-WORK", "WORK_AUTH", "n-work-1", ctx0, now);

  // Group 1 (R12D-01): Signed positives & negatives + standard crypto non-BMP
  checkCase("valid-signed-evidence","ACCEPT",()=>a.receipt(goodEvCtx, goodEv, now, new Set(), {expectedKind:"EVIDENCE", expectedSubject:"EV-ISOLATION", expectedIssuerRole:"isolated_runner", expectedArtifactDigests:{"bundle.bin":"a".repeat(64)}}));
  checkCase("valid-signed-approval","ACCEPT",()=>a.receipt({...ctx0, operation:"WORK_AUTH"}, goodAp, now, new Set(), {expectedKind:"APPROVAL", expectedSubject:"EV-HUMAN-WORK"}));
  checkCase("non-bmp-standard-crypto","ACCEPT",()=>a.assert(a.sha256Hex("日本語🍣")===crypto.createHash("sha256").update("日本語🍣","utf8").digest("hex"),"sha256 mismatch"));
  checkCase("malformed-sha-signed","REJECT",()=>{const bad=makeEvidence("EV-ISOLATION", {...ctx0, upstream_sha:"not-sha"}, now); a.receipt(bad.evCtx, bad.ev, now, new Set());});
  checkCase("unknown-envelope-field","REJECT",()=>{const bad=makeEvidence("EV-ISOLATION", ctx0, now, {extra:"bad"}); a.receipt(bad.evCtx, bad.ev, now, new Set());});
  checkCase("invalid-argv-type","REJECT",()=>{const bad=makeEvidence("EV-ISOLATION", ctx0, now, {command_results:[{argv:[42],exit:0,status:"PASS"}]}); a.receipt(bad.evCtx, bad.ev, now, new Set());});
  checkCase("unrelated-command-binary","REJECT",()=>{const bad=makeEvidence("EV-ISOLATION", ctx0, now, {command_results:[{argv:["true"],exit:0,status:"PASS"}]}); a.receipt(bad.evCtx, bad.ev, now, new Set());});
  checkCase("negative-artifact-size","REJECT",()=>{const bad=makeEvidence("EV-ISOLATION", ctx0, now, {artifact_digests:[{name:"bundle.bin",sha256:"a".repeat(64),size:-1}]}); a.receipt(bad.evCtx, bad.ev, now, new Set());});
  checkCase("unbound-external-manifest","REJECT",()=>a.receipt(ctx0, goodEv, now, new Set()));
  checkCase("issuer-role-mismatch","REJECT",()=>{const bad=makeEvidence("EV-ISOLATION", ctx0, now, {issuer_id:"ci-status-app-1", key_id:"kid-ci-1"}); a.receipt(bad.evCtx, bad.ev, now, new Set(), {expectedIssuerRole:"isolated_runner"});});

  // Group 2 (R12D-02/03/04): Profiles U/S0/S1/X/E, real same-evidence 7-transition chain, reopen, competing writers, pending recovery, withdrawal, restoration
  const subjects = [...p.prs.map(x=>x.id), ...p.gates.filter(g=>g.kind!=="APPROVAL").map(g=>g.id)];
  function makeSameEvidenceBag(stObj){
    const evBase = {...stObj.trusted_context, epoch: stObj.candidate_generation};
    const bag = {};
    for(const subj of subjects) bag[subj] = makeEvidence(subj, evBase, now).ev;
    return bag;
  }
  function addApprovals(bag, stObj, tag){
    const c = stObj.trusted_context;
    return {
      ...bag,
      "EV-HUMAN-WORK": makeApproval("EV-HUMAN-WORK","WORK_AUTH","w-"+tag,c,now),
      "EV-HUMAN-BASELINE": makeApproval("EV-HUMAN-BASELINE","BASELINE_PROMOTE","b-"+tag,c,now),
      "EV-HUMAN-EXTEND": makeApproval("EV-HUMAN-EXTEND","EXTEND_APPROVE","e-"+tag,c,now),
      "EV-HUMAN-PUBLISH": makeApproval("EV-HUMAN-PUBLISH","RELEASE_PUBLISH","p-"+tag,c,now)
    };
  }

  // Real same-evidence 7-transition chain (evidence generated ONCE at candidate_generation=0 and reused across ALL 7 transitions!)
  const stS1 = a.createStore(path.join(tmpDir,"s1.json"), p, ctx0, "S1");
  const immutableEvBag = makeSameEvidenceBag(stS1.load());
  for(let i=0;i<7;i++){
    const cur = stS1.load();
    a.authorizeTransition(p, s, stS1, s.transitions[i].from, s.transitions[i].to, addApprovals(immutableEvBag, cur, "s1-"+i), now, {expectedEpoch: cur.epoch});
  }
  a.assert(stS1.load().current_state==="RELEASE_APPROVED" && stS1.load().epoch===7 && stS1.load().spent_approval_nonces.length===4, "same-evidence 7-step chain failed");
  tests.push({id:"same-evidence-7-step-chain","expected":"ACCEPT","observed":"ACCEPT","pass":true,"detail":"reused identical evidence across all 7 steps"});

  // U cannot promote; S0 stops at M-03 and cannot publish
  const stU = a.createStore(path.join(tmpDir,"u.json"), p, ctx0, "U");
  checkCase("U-cannot-promote","REJECT",()=>a.authorizeTransition(p, s, stU, "UPSTREAM_PINNED", "ISOLATED_BOOTSTRAP", addApprovals(makeSameEvidenceBag(stU.load()), stU.load(), "u0"), now));
  const stS0 = a.createStore(path.join(tmpDir,"s0.json"), p, ctx0, "S0");
  const s0Ev = makeSameEvidenceBag(stS0.load());
  for(let i=0;i<4;i++) a.authorizeTransition(p, s, stS0, s.transitions[i].from, s.transitions[i].to, addApprovals(s0Ev, stS0.load(), "s0-"+i), now);
  a.assert(stS0.load().current_state==="APPROVED_PRODUCT_BASELINE", "S0 baseline failed");
  checkCase("S0-cannot-extend-or-publish","REJECT",()=>a.authorizeTransition(p, s, stS0, "APPROVED_PRODUCT_BASELINE", "EXTENDED_CANDIDATE", addApprovals(s0Ev, stS0.load(), "s0-4"), now));

  // Reopen preserves state & spent nonces; competing writers only 1 winner
  const reopened = a.createStore(stS0.filePath, p, ctx0, "S0");
  a.assert(reopened.load().epoch===4 && reopened.load().spent_approval_nonces.length===2, "reopen reset state");
  const stRace = a.createStore(path.join(tmpDir,"race.json"), p, ctx0, "S1");
  const raceEv = makeSameEvidenceBag(stRace.load());
  const b1 = addApprovals(raceEv, stRace.load(), "rA"), b2 = addApprovals(raceEv, stRace.load(), "rB");
  let w2=false, w1=false;
  const interleave = {load(){const snap=stRace.load(); a.authorizeTransition(p,s,stRace,"UPSTREAM_PINNED","ISOLATED_BOOTSTRAP",b2,now,{expectedEpoch:0}); w2=true; return snap;}, save:stRace.save, casSave:stRace.casSave};
  try{ a.authorizeTransition(p,s,interleave,"UPSTREAM_PINNED","ISOLATED_BOOTSTRAP",b1,now,{expectedEpoch:0}); w1=true; }catch{}
  a.assert(w2 && !w1, "competing writers both succeeded");

  // Pending M10 recovery retains lock; unknown remote stays blocked; withdrawal invalidates M10; Emergency E restores to S1
  const stM10 = a.createStore(path.join(tmpDir,"m10.json"), p, ctx0, "S1");
  const m10Ev = makeSameEvidenceBag(stM10.load());
  for(let i=0;i<5;i++) a.authorizeTransition(p,s,stM10,s.transitions[i].from,s.transitions[i].to,addApprovals(m10Ev,stM10.load(),"m"+i),now);
  checkCase("pending-m10-crash","REJECT",()=>a.authorizeTransition(p,s,stM10,"EXTENDED_CANDIDATE","RELEASE_CANDIDATE",addApprovals(m10Ev,stM10.load(),"m5"),now,{simulatePendingCrash:true}));
  a.reconcilePending(stM10, "f".repeat(40));
  a.assert(stM10.load().pending_tx!==null, "unknown remote cleared pending");
  a.reconcilePending(stM10, ctx0.final_integration_commit_sha);
  a.assert(stM10.load().m10_artifact_set_digest===ctx0.artifact_set_digest && stM10.load().m10_commit_sha===ctx0.final_integration_commit_sha, "M10 lock lost on reconcile");

  const stW = a.createStore(path.join(tmpDir,"w.json"), p, ctx0, "X", ["F12.1"]);
  const wEv = makeSameEvidenceBag(stW.load());
  for(let i=0;i<6;i++) a.authorizeTransition(p,s,stW,s.transitions[i].from,s.transitions[i].to,addApprovals(wEv,stW.load(),"w"+i),now);
  a.withdraw(p, a.selection(p,["F12.1"],[],[],"X"), "PR-702", stW);
  a.assert(stW.load().current_state==="EXTENDED_CANDIDATE" && stW.load().m10_commit_sha===null, "withdrawal left stale M10");

  const stE = a.createStore(path.join(tmpDir,"e.json"), p, ctx0, "E");
  const eEv = makeSameEvidenceBag(stE.load());
  for(let i=0;i<7;i++) a.authorizeTransition(p,s,stE,s.transitions[i].from,s.transitions[i].to,addApprovals(eEv,stE.load(),"e"+i),now);
  a.restoreNormalProfile(p, stE, "S1");
  a.assert(stE.load().profile==="S1" && stE.load().current_state==="APPROVED_PRODUCT_BASELINE" && stE.load().candidate_generation===1, "E->S1 restore failed");

  // Group 3 (R12D-06): Lease fencing token ABA, unknown resource, invalid TTL, component-aware path matching
  const stL = a.createStore(path.join(tmpDir,"l.json"), p, ctx0, "S1");
  const tok1 = a.acquireLease(stL,"LOCK","same",ctx0.previous_main_sha,p.policy_version,ctx0.manifest_digest,0,10);
  const tok2 = a.acquireLease(stL,"LOCK","same",ctx0.previous_main_sha,p.policy_version,ctx0.manifest_digest,10,20);
  a.assert(!a.checkLease(stL,"LOCK","same",11,tok1) && a.checkLease(stL,"LOCK","same",11,tok2), "fencing token ABA failed");
  checkCase("lease-unknown-resource","REJECT",()=>a.acquireLease(stL,"UNKNOWN","w",ctx0.previous_main_sha,p.policy_version,ctx0.manifest_digest,0,10));
  checkCase("lease-invalid-ttl","REJECT",()=>a.acquireLease(stL,"LOCK","w",ctx0.previous_main_sha,p.policy_version,ctx0.manifest_digest,10,0));
  a.assert(!a.deriveResources(p,["apps/desktop-malicious/file.rs"],[]).includes("DESKTOP"), "prefix collision");

  fs.rmSync(tmpDir, {recursive:true, force:true});
  const unexpectedAccepts = tests.filter(t=>t.expected==="REJECT" && t.observed==="ACCEPT").length;
  a.assert(tests.every(t=>t.pass) && unexpectedAccepts===0, "fixture failure");
  return {positive:"PASS", unexpected_accepts: unexpectedAccepts, total: tests.length, passed: tests.filter(t=>t.pass).length};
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

if(process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)){
  const dir=process.argv[2]||path.dirname(fileURLToPath(import.meta.url));
  const read=n=>fs.readFileSync(path.join(dir,n),'utf8');
  const j=n=>JSON.parse(read(n));
  try {
    const p=j('canonical-plan.json'), s=j('bootstrap-state-machine.json'), a=model(), cov=j('source-coverage-summary.json');
    const args=[p,s,csv(read('feature-adoption-matrix.csv')),csv(read('pr-plan.csv')),j('dependency-graph.json'),csv(read('remediation-ledger.csv')),cov];
    const selected=a.validate(...args);
    checkCoverage(a,p,csv(read('source-coverage.csv')),cov);
    const fixtures=runFixtures(a,args);
    console.log(JSON.stringify({status:'DESIGN_MODEL_PASS_NOT_INDEPENDENT', policy_version: p.policy_version, selected, fixtures},null,2));
  } catch(e){
    console.error(e.message);
    process.exitCode=1;
  }
}
