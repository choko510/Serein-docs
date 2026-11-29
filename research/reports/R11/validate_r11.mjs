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

  // Gate-specific verification command allowlist (rejects unrelated binaries like 'true' or 'git --version')
  const ALLOWED_VERIFICATION_COMMANDS = [
    ["cargo","test"],
    ["cargo","clippy"],
    ["cargo","audit"],
    ["cargo","deny"],
    ["cargo","check"],
    ["cargo","build"],
    ["python3"],
    ["node"]
  ];
  const DEFAULT_ALLOWED_ARTIFACT_NAMES = new Set(["bundle.bin","audit-report.json","sbom.spdx.json","receipt.json","checksums.sha256"]);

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
  const INVARIANT_APPROVAL_GATES = {
    "EV-HUMAN-WORK": { kind: "APPROVAL", issuer_role: "human_approver", operation: "WORK_AUTH" },
    "EV-HUMAN-BASELINE": { kind: "APPROVAL", issuer_role: "human_approver", operation: "BASELINE_PROMOTE" },
    "EV-HUMAN-EXTEND": { kind: "APPROVAL", issuer_role: "human_approver", operation: "EXTEND_APPROVE" },
    "EV-HUMAN-PUBLISH": { kind: "APPROVAL", issuer_role: "human_approver", operation: "RELEASE_PUBLISH" }
  };
  const INVARIANT_STATE_POLICY = {
    UPSTREAM_PINNED: {
      roles: ["authorized_researcher", "integrator"],
      operations: ["synthetic_fixture", "isolation_positive_negative_canaries", "pin_source_and_dependencies"]
    },
    ISOLATED_BOOTSTRAP: {
      roles: ["authorized_researcher", "integrator"],
      operations: ["synthetic_fixture", "isolated_build", "private_evidence"]
    },
    SECURITY_REMEDIATION: {
      roles: ["authorized_researcher", "integrator"],
      operations: ["synthetic_fixture", "isolated_build", "private_evidence"]
    },
    SECURE_CANDIDATE: {
      roles: ["authorized_researcher", "integrator"],
      operations: ["synthetic_fixture", "isolated_build", "private_evidence"]
    },
    APPROVED_PRODUCT_BASELINE: {
      roles: ["integrator", "independent_reviewer", "human_approver"],
      operations: ["approved_scope_test", "private_candidate", "review"]
    },
    EXTENDED_CANDIDATE: {
      roles: ["integrator", "independent_reviewer", "human_approver"],
      operations: ["approved_scope_test", "private_candidate", "review"]
    },
    RELEASE_CANDIDATE: {
      roles: ["integrator", "independent_reviewer", "human_approver"],
      operations: ["approved_scope_test", "private_candidate", "review"]
    },
    RELEASE_APPROVED: {
      roles: ["integrator", "independent_reviewer", "human_approver"],
      operations: ["promote_exact_final_commit", "publish_exact_approved_artifact"]
    }
  };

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

  function matchesCommandPrefix(argv, allowedPrefixes){
    return allowedPrefixes.some(pref => argv.length >= pref.length && pref.every((tok, idx) => argv[idx] === tok));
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
    const expectedCommandPrefixes = opts.expectedCommandPrefixes || ALLOWED_VERIFICATION_COMMANDS;
    const expectedManifestDigest = opts.expectedManifestDigest || null;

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
        assert(matchesCommandPrefix(c.argv, expectedCommandPrefixes), "unrelated or disallowed verification command: "+c.argv.join(" "));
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
        } else {
          assert(DEFAULT_ALLOWED_ARTIFACT_NAMES.has(ad.name), "unexpected artifact name "+ad.name);
        }
      }
      if(expectedArtifactDigests){
        for(const reqName of Object.keys(expectedArtifactDigests)){
          assert(seenNames.has(reqName), "missing expected artifact "+reqName);
        }
      }
      // External manifest digest excludes envelope & signature AND MUST bind to trusted context or trusted per-gate manifest (no bypass!)
      const extManifestHash = sha256Hex(canonicalJson({subject:r.subject, command_results:r.command_results, artifact_digests:r.artifact_digests}));
      assert(r.external_evidence_manifest_digest===extManifestHash, "external evidence manifest digest mismatch");
      if(expectedManifestDigest){
        assert(r.external_evidence_manifest_digest===expectedManifestDigest, "external manifest does not match trusted per-gate manifest");
      } else {
        assert(expectedCtx && r.external_evidence_manifest_digest===expectedCtx.external_evidence_manifest_digest, "external manifest unbound to trusted context");
      }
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

    const fsSet=new Set(), ps=new Set(), ms=new Set(), gs=new Set();

    function addF(id){
      const f=F.get(id);
      assert(f && VALID_MODES.slice(0,3).includes(f.mode), "feature not selectable "+id);
      if(fsSet.has(id))return;
      if(f.mode==="CONDITIONAL") assert(conditional.includes(id), "conditional approval missing "+id);
      fsSet.add(id);
      assert(f.providers.length>0, "unassigned feature "+id);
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
        assert(!(fsSet.has(c.from) && fsSet.has(c.to)), "selected conflict "+c.from+" "+c.to);
      }
    }
    const finalGates=[...gs].filter(x=>x!=="EV-RELEASE" && !x.startsWith("EV-HUMAN-")).sort();
    const finalPRs=[...ps].filter(x=>P.get(x).phase<=9).sort();
    const selDigest = sha256Hex(canonicalJson({profile, features:[...fsSet].sort(), prs:[...ps].sort(), milestones:[...ms].sort(), final_gates:finalGates}));
    return {profile, features:[...fsSet].sort(), prs:[...ps].sort(), milestones:[...ms].sort(), gates:[...gs].sort(), final_prs:finalPRs, final_gates:finalGates, selection_digest:selDigest};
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

  // Helper to normalize and validate a trusted per-subject gate manifest map
  function buildTrustedGateManifests(rawMap){
    if(!rawMap) return null;
    assert(typeof rawMap==="object" && !Array.isArray(rawMap), "invalid trusted_gate_manifests");
    const out = {};
    for(const [subj, spec] of Object.entries(rawMap)){
      assert(spec && typeof spec==="object", "invalid manifest spec for "+subj);
      assert(typeof spec.manifest_digest==="string" && /^[0-9a-f]{64}$/.test(spec.manifest_digest), "invalid manifest_digest for "+subj);
      if(spec.expected_commands){
        assert(Array.isArray(spec.expected_commands) && spec.expected_commands.length>0, "invalid expected_commands for "+subj);
      }
      if(spec.expected_artifacts){
        assert(typeof spec.expected_artifacts==="object" && !Array.isArray(spec.expected_artifacts), "invalid expected_artifacts for "+subj);
        for(const [k,v] of Object.entries(spec.expected_artifacts)){
          assert(typeof k==="string" && k.length>0 && typeof v==="string" && /^[0-9a-f]{64}$/.test(v), "invalid expected_artifacts entry for "+subj);
        }
      }
      out[subj] = {
        manifest_digest: spec.manifest_digest,
        expected_commands: spec.expected_commands || ALLOWED_VERIFICATION_COMMANDS,
        expected_artifacts: spec.expected_artifacts || null
      };
    }
    return out;
  }

  // Intentionally single-writer transactional executable specification (R12E-03):
  // Serializes mutations in-process with revision CAS check, repo_id reopen validation,
  // pending-tx lock, and atomic temp-file rename. Production multi-process storage is PR-102/201.
  function createStore(filePath, p, initialCtx, profile="S1", request=[], conditional=[], opts={}){
    let writeInProgress = false;
    function load(){
      return JSON.parse(fs.readFileSync(filePath, "utf8"));
    }
    function save(obj, expectedEpoch){
      assert(!writeInProgress, "single-writer reentrant write blocked");
      writeInProgress = true;
      try {
        if(expectedEpoch!==undefined && fs.existsSync(filePath)){
          const onDisk = load();
          assert(onDisk.epoch === expectedEpoch, "concurrent modification detected: disk epoch "+onDisk.epoch+" != "+expectedEpoch);
        }
        const tmp = filePath + ".tmp." + process.pid + "." + Math.random().toString(16).slice(2);
        fs.writeFileSync(tmp, JSON.stringify(obj, null, 2));
        fs.renameSync(tmp, filePath);
      } finally {
        writeInProgress = false;
      }
    }
    function casSave(expectedEpoch, obj){
      const onDisk = load();
      assert(onDisk.epoch === expectedEpoch, "concurrent modification detected: disk epoch "+onDisk.epoch+" != "+expectedEpoch);
      save(obj, expectedEpoch);
    }
    if(fs.existsSync(filePath)){
      const existing = load();
      assert(initialCtx && existing.repo_id === initialCtx.repo_id, "reopen repo_id mismatch: stored "+existing.repo_id+" != "+(initialCtx && initialCtx.repo_id));
      return {load, save, casSave, filePath};
    }
    const sel = selection(p, request, conditional, [], profile);
    const gateManifests = buildTrustedGateManifests(opts.trustedGateManifests || null);
    const manifestRoot = gateManifests ? sha256Hex(canonicalJson(gateManifests)) : initialCtx.external_evidence_manifest_digest;
    const trustedCtx = {...initialCtx, selection_digest: sel.selection_digest, profile, epoch: 0, external_evidence_manifest_digest: manifestRoot};
    const stateObj = {
      repo_id: trustedCtx.repo_id,
      current_state: STATES[0],
      epoch: 0,
      candidate_generation: 0,
      generation_start_epoch: 0,
      candidate_base_main_sha: trustedCtx.previous_main_sha,
      approved_baseline_sha: null,
      approved_baseline_receipt: null,
      approved_release_sha: null,
      profile,
      request: [...request],
      conditional: [...conditional],
      trusted_context: trustedCtx,
      trusted_gate_manifests: gateManifests,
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

  function openStore(filePath, expectedRepoId){
    assert(fs.existsSync(filePath), "store does not exist: "+filePath);
    const existing = JSON.parse(fs.readFileSync(filePath, "utf8"));
    assert(typeof expectedRepoId==="string" && existing.repo_id === expectedRepoId, "openStore repo_id mismatch");
    return createStore(filePath, null, {repo_id: expectedRepoId});
  }

  function commitMutation(store, expectedEpoch, nextObj){
    if(typeof store.casSave==="function") store.casSave(expectedEpoch, nextObj);
    else store.save(nextObj, expectedEpoch);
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
    let baselineApprovalRecord = st.approved_baseline_receipt;

    for(const subj of requiredSubjects){
      const r = receipts && receipts[subj];
      assert(r, "missing required receipt for "+subj);
      const gateDef = G.get(subj);
      const expectedKind = (gateDef && gateDef.kind==="APPROVAL") ? "APPROVAL" : "EVIDENCE";
      const expectedOp = (gateDef && gateDef.kind==="APPROVAL") ? gateDef.operation : "VERIFY";
      // Evidence binds to candidate_generation (reusable across transitions for identical context);
      // one-time Approvals bind strictly to exact transaction revision (st.epoch).
      const genStartEpoch = Number.isInteger(st.generation_start_epoch) ? st.generation_start_epoch : 0;
      const isReusedEv = expectedKind==="EVIDENCE" && r.context && Number.isInteger(r.context.epoch) && r.context.epoch >= genStartEpoch && r.context.epoch <= st.epoch;
      const expectedEpoch = isReusedEv ? r.context.epoch : st.epoch;
      // If M-03 advanced trusted_context.previous_main_sha within the same candidate_generation,
      // reused evidence from earlier in that same candidate_generation matches candidate_base_main_sha.
      const expectedPrevMain = (expectedKind==="EVIDENCE" && isReusedEv && r.context.epoch < st.epoch && st.candidate_base_main_sha)
        ? st.candidate_base_main_sha
        : st.trusted_context.previous_main_sha;
      const expectedCtx = {
        ...st.trusted_context,
        previous_main_sha: expectedPrevMain,
        epoch: expectedEpoch,
        operation: expectedOp,
        external_evidence_manifest_digest: st.trusted_context.external_evidence_manifest_digest
      };
      const gateSpec = (expectedKind==="EVIDENCE" && st.trusted_gate_manifests && Object.prototype.hasOwnProperty.call(st.trusted_gate_manifests, subj))
        ? st.trusted_gate_manifests[subj]
        : null;
      receipt(expectedCtx, r, now, spent, {
        policyVersion: p.policy_version,
        expectedKind,
        expectedSubject: subj,
        expectedIssuerRole: gateDef ? gateDef.issuer_role : "isolated_runner",
        expectedManifestDigest: gateSpec ? gateSpec.manifest_digest : null,
        expectedCommandPrefixes: gateSpec ? gateSpec.expected_commands : ALLOWED_VERIFICATION_COMMANDS,
        expectedArtifactDigests: gateSpec ? gateSpec.expected_artifacts : null
      });
      if(expectedKind==="APPROVAL"){
        assert(!newlySpent.includes(r.nonce), "duplicate approval nonce in batch");
        newlySpent.push(r.nonce);
        if(subj==="EV-HUMAN-BASELINE"){
          baselineApprovalRecord = {
            nonce: r.nonce,
            approval_target_sha: r.context.approval_target_sha,
            epoch: st.epoch,
            profile: st.profile
          };
        }
      } else {
        verifiedEv.add(subj + ":" + r.external_evidence_manifest_digest);
      }
    }

    const nextPrevMain = (to==="APPROVED_PRODUCT_BASELINE" || to==="RELEASE_APPROVED")
      ? st.trusted_context.final_integration_commit_sha
      : st.trusted_context.previous_main_sha;
    const nextApprovedBaselineSha = to==="APPROVED_PRODUCT_BASELINE"
      ? st.trusted_context.final_integration_commit_sha
      : st.approved_baseline_sha;
    const nextApprovedReleaseSha = to==="RELEASE_APPROVED"
      ? st.trusted_context.final_integration_commit_sha
      : st.approved_release_sha;

    const committedEpoch = opts.simulatePendingCrash ? (st.epoch + 2) : (st.epoch + 1);
    const nextState = {
      ...st,
      current_state: to,
      epoch: committedEpoch,
      approved_baseline_sha: nextApprovedBaselineSha,
      approved_baseline_receipt: baselineApprovalRecord,
      approved_release_sha: nextApprovedReleaseSha,
      trusted_context: {
        ...st.trusted_context,
        previous_main_sha: nextPrevMain,
        epoch: committedEpoch
      },
      spent_approval_nonces: [...spent, ...newlySpent],
      verified_evidence_keys: [...verifiedEv],
      m10_artifact_set_digest: to==="RELEASE_CANDIDATE" ? st.trusted_context.artifact_set_digest : st.m10_artifact_set_digest,
      m10_commit_sha: to==="RELEASE_CANDIDATE" ? st.trusted_context.final_integration_commit_sha : st.m10_commit_sha,
      pending_tx: null
    };
    if(opts.simulatePreCommitCrash){
      throw Error("simulated pre-commit crash (state and approval nonce rolled back)");
    }
    if(opts.simulatePendingCrash){
      const pendingEpoch = st.epoch + 1;
      const pendingRecord = {
        from: st.current_state,
        to,
        expected_old_sha: st.trusted_context.previous_main_sha,
        target_sha: st.trusted_context.final_integration_commit_sha,
        next_state_snapshot: nextState
      };
      commitMutation(store, st.epoch, {
        ...st,
        epoch: pendingEpoch,
        trusted_context: {...st.trusted_context, epoch: pendingEpoch},
        pending_tx: pendingRecord,
        spent_approval_nonces: nextState.spent_approval_nonces
      });
      throw Error("simulated post-pending crash (blocked until reconciliation)");
    }
    commitMutation(store, st.epoch, nextState);
    return nextState;
  }

  function reconcilePending(store, remoteRefSha){
    const st = store.load();
    if(!st.pending_tx) return st;
    if(remoteRefSha === st.pending_tx.target_sha){
      const committed = {...st.pending_tx.next_state_snapshot, pending_tx: null};
      commitMutation(store, st.epoch, committed);
      return committed;
    }
    if(remoteRefSha === st.pending_tx.expected_old_sha){
      const rolledBack = {
        ...st,
        epoch: st.epoch + 1,
        trusted_context: {...st.trusted_context, epoch: st.epoch + 1},
        pending_tx: null
      };
      commitMutation(store, st.epoch, rolledBack);
      return rolledBack;
    }
    // Unexpected remote ref: MUST STAY BLOCKED (fail closed, R12D-04/R12E-03)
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
      assert(!st.pending_tx, "cannot withdraw while pending_tx active — fail closed");
      const oldEpoch = st.epoch;
      const nextRequest = st.request.filter(f=>!removedFeatures.has(f));
      const newSel = selection(p, nextRequest, st.conditional, [], st.profile);
      const nextEpoch = oldEpoch + 1;
      const nextState = {
        ...st,
        request: nextRequest,
        epoch: nextEpoch,
        candidate_generation: st.candidate_generation + 1,
        generation_start_epoch: nextEpoch,
        candidate_base_main_sha: st.trusted_context.previous_main_sha,
        trusted_context: {
          ...st.trusted_context,
          epoch: nextEpoch,
          selection_digest: newSel.selection_digest
        },
        m10_artifact_set_digest: null,
        m10_commit_sha: null,
        current_state: (st.current_state==="RELEASE_CANDIDATE" || st.current_state==="RELEASE_APPROVED") ? "EXTENDED_CANDIDATE" : st.current_state
      };
      commitMutation(store, oldEpoch, nextState);
    }
    return [...removed].sort();
  }

  function restoreNormalProfile(p, store, targetProfile="S1", request=[], conditional=[]){
    assert(targetProfile==="S1" || targetProfile==="X", "restore target must be S1 or X");
    const st = store.load();
    assert(!st.pending_tx, "cannot restore while pending_tx active");
    assert(st.profile!=="U", "profile U cannot restore to a product profile");
    assert(st.approved_baseline_sha && st.approved_baseline_receipt, "restore requires a durable recorded approved baseline receipt");
    const eligibleSourceStates = new Set(["APPROVED_PRODUCT_BASELINE","EXTENDED_CANDIDATE","RELEASE_CANDIDATE","RELEASE_APPROVED"]);
    assert(eligibleSourceStates.has(st.current_state), "restore denied from unapproved/unstarted state "+st.current_state);
    const oldEpoch = st.epoch;
    const newSel = selection(p, request, conditional, [], targetProfile);
    const preservedMain = st.approved_release_sha || st.approved_baseline_sha;
    const nextEpoch = oldEpoch + 1;
    const nextState = {
      ...st,
      profile: targetProfile,
      request: [...request],
      conditional: [...conditional],
      epoch: nextEpoch,
      candidate_generation: st.candidate_generation + 1,
      generation_start_epoch: nextEpoch,
      candidate_base_main_sha: preservedMain,
      current_state: "APPROVED_PRODUCT_BASELINE",
      m10_artifact_set_digest: null,
      m10_commit_sha: null,
      trusted_context: {
        ...st.trusted_context,
        previous_main_sha: preservedMain,
        profile: targetProfile,
        epoch: nextEpoch,
        selection_digest: newSel.selection_digest
      }
    };
    commitMutation(store, oldEpoch, nextState);
    return nextState;
  }

  // Explicit candidate preparation after M-03 baseline (or release) promotion (R12E-04):
  // Binds new candidate_generation to recorded approved_main with a distinct final commit SHA and fresh manifests.
  function prepareNextCandidate(p, store, nextSpec){
    const st = store.load();
    assert(!st.pending_tx, "cannot prepare next candidate while pending_tx active");
    assert(st.approved_baseline_sha && st.approved_baseline_receipt, "approved baseline required before preparing next candidate");
    assert(st.current_state==="APPROVED_PRODUCT_BASELINE" || st.current_state==="RELEASE_APPROVED", "prepareNextCandidate requires APPROVED_PRODUCT_BASELINE or RELEASE_APPROVED");
    assert(nextSpec && typeof nextSpec==="object", "next candidate specification required");
    const ALLOWED_NEXT_SPEC_KEYS = new Set([
      "candidate_commit_sha","final_integration_commit_sha","candidate_tree_oid",
      "artifact_set_digest","external_evidence_manifest_digest","trustedGateManifests",
      "profile","request","conditional","upstream_sha","patch_stack_digest",
      "manifest_digest","target","toolchain","fixture_digest","advisory_db_sha"
    ]);
    for(const k of Object.keys(nextSpec)) assert(ALLOWED_NEXT_SPEC_KEYS.has(k), "unsupported next candidate input: "+k);
    const baseMain = st.approved_release_sha || st.approved_baseline_sha;
    assert(typeof nextSpec.candidate_commit_sha==="string" && /^[0-9a-f]{40}$/.test(nextSpec.candidate_commit_sha), "invalid candidate_commit_sha");
    assert(typeof nextSpec.final_integration_commit_sha==="string" && /^[0-9a-f]{40}$/.test(nextSpec.final_integration_commit_sha), "invalid final_integration_commit_sha");
    assert(nextSpec.final_integration_commit_sha !== baseMain, "next candidate final_integration_commit_sha must be distinct from approved base");
    const treeOid = nextSpec.candidate_tree_oid || st.trusted_context.candidate_tree_oid;
    assert(typeof treeOid==="string" && /^[0-9a-f]{40}$/.test(treeOid), "invalid candidate_tree_oid");
    const nextUpstream = nextSpec.upstream_sha !== undefined ? nextSpec.upstream_sha : st.trusted_context.upstream_sha;
    assert(typeof nextUpstream==="string" && /^[0-9a-f]{40}$/.test(nextUpstream), "invalid upstream_sha");
    const nextAdvisory = nextSpec.advisory_db_sha !== undefined ? nextSpec.advisory_db_sha : st.trusted_context.advisory_db_sha;
    assert(typeof nextAdvisory==="string" && /^[0-9a-f]{40}$/.test(nextAdvisory), "invalid advisory_db_sha");
    const nextPatch = nextSpec.patch_stack_digest !== undefined ? nextSpec.patch_stack_digest : st.trusted_context.patch_stack_digest;
    assert(typeof nextPatch==="string" && /^[0-9a-f]{64}$/.test(nextPatch), "invalid patch_stack_digest");
    const nextManifest = nextSpec.manifest_digest !== undefined ? nextSpec.manifest_digest : st.trusted_context.manifest_digest;
    assert(typeof nextManifest==="string" && /^[0-9a-f]{64}$/.test(nextManifest), "invalid manifest_digest");
    const nextFixture = nextSpec.fixture_digest !== undefined ? nextSpec.fixture_digest : st.trusted_context.fixture_digest;
    assert(typeof nextFixture==="string" && /^[0-9a-f]{64}$/.test(nextFixture), "invalid fixture_digest");
    const nextArtifactSet = nextSpec.artifact_set_digest !== undefined ? nextSpec.artifact_set_digest : st.trusted_context.artifact_set_digest;
    assert(typeof nextArtifactSet==="string" && /^[0-9a-f]{64}$/.test(nextArtifactSet), "invalid artifact_set_digest");
    const nextTarget = nextSpec.target !== undefined ? nextSpec.target : st.trusted_context.target;
    assert(VALID_TARGETS.has(nextTarget), "invalid target "+nextTarget);
    const nextToolchain = nextSpec.toolchain !== undefined ? nextSpec.toolchain : st.trusted_context.toolchain;
    assert(typeof nextToolchain==="string" && nextToolchain.length>0, "invalid toolchain");
    const nextProfile = nextSpec.profile || st.profile;
    const nextRequest = nextSpec.request !== undefined ? [...nextSpec.request] : [...st.request];
    const nextConditional = nextSpec.conditional !== undefined ? [...nextSpec.conditional] : [...st.conditional];
    const newSel = selection(p, nextRequest, nextConditional, [], nextProfile);
    const gateManifests = buildTrustedGateManifests(nextSpec.trustedGateManifests || null);
    const manifestRoot = gateManifests
      ? sha256Hex(canonicalJson(gateManifests))
      : (nextSpec.external_evidence_manifest_digest || st.trusted_context.external_evidence_manifest_digest);
    const oldEpoch = st.epoch;
    const nextEpoch = oldEpoch + 1;
    const nextState = {
      ...st,
      profile: nextProfile,
      request: nextRequest,
      conditional: nextConditional,
      epoch: nextEpoch,
      candidate_generation: st.candidate_generation + 1,
      generation_start_epoch: nextEpoch,
      candidate_base_main_sha: baseMain,
      current_state: "APPROVED_PRODUCT_BASELINE",
      trusted_gate_manifests: gateManifests,
      m10_artifact_set_digest: null,
      m10_commit_sha: null,
      trusted_context: {
        ...st.trusted_context,
        upstream_sha: nextUpstream,
        previous_main_sha: baseMain,
        patch_stack_digest: nextPatch,
        manifest_digest: nextManifest,
        candidate_commit_sha: nextSpec.candidate_commit_sha,
        candidate_tree_oid: treeOid,
        final_integration_commit_sha: nextSpec.final_integration_commit_sha,
        final_integration_tree_oid: treeOid,
        approval_target_sha: nextSpec.final_integration_commit_sha,
        target: nextTarget,
        toolchain: nextToolchain,
        fixture_digest: nextFixture,
        advisory_db_sha: nextAdvisory,
        artifact_set_digest: nextArtifactSet,
        external_evidence_manifest_digest: manifestRoot,
        profile: nextProfile,
        selection_digest: newSel.selection_digest,
        epoch: nextEpoch
      }
    };
    commitMutation(store, oldEpoch, nextState);
    return nextState;
  }

  // Known-resource, positive-TTL, monotonic fencing-token lease with generation & scope fencing (R12D-06/R12E-03)
  const KNOWN_RESOURCES = new Set(["CARGO","LOCK","AUXLOCK","PATCH","ADAPTER","FLAGS","UI","DESKTOP","SCHEMA","CI","FIXTURES","CORE","RELEASE"]);
  function acquireLease(store, resource, owner, baseSha, policyVersion, manifestDigest, now, expiry){
    assert(KNOWN_RESOURCES.has(resource), "unknown resource "+resource);
    assert(typeof owner==="string" && owner.length>0, "invalid lease owner");
    assert(Number.isFinite(now) && Number.isFinite(expiry) && expiry > now, "invalid lease expiry (must be > now)");
    const st = store.load();
    assert(!st.pending_tx, "cannot acquire lease while pending_tx active");
    assert(st.trusted_context.previous_main_sha===baseSha && st.trusted_context.policy_version===policyVersion && st.trusted_context.manifest_digest===manifestDigest, "stale base/policy/manifest lease denied");
    const cur = st.leases[resource];
    assert(!cur || cur.expiry <= now, "overlapping active lease denied for "+resource);
    const oldEpoch = st.epoch;
    const nextEpoch = oldEpoch + 1;
    const token = (st.next_lease_token || 1);
    const nextState = {
      ...st,
      epoch: nextEpoch,
      trusted_context: {
        ...st.trusted_context,
        epoch: nextEpoch
      },
      next_lease_token: token + 1,
      leases: {
        ...st.leases,
        [resource]: {
          owner,
          token,
          baseSha,
          policyVersion,
          manifestDigest,
          candidateGeneration: st.candidate_generation,
          selectionDigest: st.trusted_context.selection_digest,
          expiry
        }
      }
    };
    commitMutation(store, oldEpoch, nextState);
    return token;
  }

  function checkLease(store, resource, owner, now, token){
    const st = store.load();
    if(st.pending_tx) return false;
    const cur = st.leases[resource];
    if(!cur) return false;
    if(token===undefined || cur.token!==token) return false;
    return cur.owner===owner && cur.expiry > now &&
      cur.baseSha===st.trusted_context.previous_main_sha &&
      cur.policyVersion===st.trusted_context.policy_version &&
      cur.manifestDigest===st.trusted_context.manifest_digest &&
      cur.candidateGeneration===st.candidate_generation &&
      cur.selectionDigest===st.trusted_context.selection_digest;
  }

  // Component-aware glob matching (prevents apps/desktop-malicious/file.rs matching apps/desktop/**, R12D-06)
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

    // Independent security invariants (R12D-05/R12E-05)
    for(const pid of INVARIANT_S0_SECURITY_PRS){
      assert(P.has(pid) && P.get(pid).mode==="REQUIRED", "S0 security PR missing or optional: "+pid);
    }
    for(const gid of INVARIANT_S0_SECURITY_GATES){
      assert(G.has(gid) && M.get("M-03").gates.includes(gid), "M-03 missing mandatory S0 security gate: "+gid);
    }
    for(const [gid, spec] of Object.entries(INVARIANT_APPROVAL_GATES)){
      const g = G.get(gid);
      assert(g && g.kind===spec.kind && g.issuer_role===spec.issuer_role && g.operation===spec.operation, "approval gate invariant violated: "+gid);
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
      if(a.emergency_requires){
        refs(a.emergency_requires,N,a.id+" emergency_requires");
        for(const d of a.emergency_requires) assert(N.get(d).phase<=a.phase,"emergency milestone phase order");
      }
      if(a.emergency_gates){
        refs(a.emergency_gates,G,a.id+" emergency_gates");
        for(const sg of ["SEC-CRYPTO","SEC-CREDENTIAL","SEC-CACHE","SEC-REDACTION","SEC-UPDATER","SEC-DLL","LIC-ASSETS","LIC-PACKAGE","LIC-PROVENANCE"]){
          assert(a.emergency_gates.includes(sg), "emergency gate missing security/license floor "+sg);
        }
      }
      for(const d of a.requires) assert(N.get(d).phase<=a.phase,"milestone phase order");
    }
    dag(N.keys(),id=>P.has(id)?[...P.get(id).prepare_after,...P.get(id).integrate_after]:M.get(id).requires);
    dag(N.keys(),id=>P.has(id)?[...P.get(id).prepare_after,...P.get(id).integrate_after]:(M.get(id).emergency_requires||M.get(id).requires));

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

    // Strict transition allowlist, mandatory floor & state role/operation policy validation (R12D-05/R12E-05)
    assert(eq(s.states.map(x=>x.id),STATES) && s.initial===STATES[0] && s.transitions.length===7,"state graph invalid");
    for(let i=0;i<7;i++){
      const t=s.transitions[i];
      assert(t.from===STATES[i] && t.to===STATES[i+1] && t.exact_context===true, "state transition bypass at "+i);
      for(const req of INVARIANT_TRANSITION_FLOORS[i]){
        assert(t.requires.includes(req), "missing mandatory transition requirement "+req+" at step "+i);
      }
      assert(t.requires.every(x=>G.has(x)||M.has(x)),"unknown transition requirement at "+i);
    }
    for(let i=0;i<s.states.length;i++){
      const stObj = s.states[i];
      const pol = INVARIANT_STATE_POLICY[stObj.id];
      assert(stObj.real_account===false && stObj.public_binary===(i===7) && stObj.product_main===(i===4||i===7), "unsafe state "+stObj.id);
      assert(pol && Array.isArray(stObj.roles) && eq(stObj.roles, pol.roles), "state role policy violated: "+stObj.id);
      assert(Array.isArray(stObj.operations) && eq(stObj.operations, pol.operations), "state operation policy violated: "+stObj.id);
    }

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

  return {deriveResources,validate,selection,receipt,authorizeTransition,reconcilePending,withdraw,restoreNormalProfile,prepareNextCandidate,createStore,openStore,acquireLease,checkLease,signEnvelope,sha256Hex,canonicalJson,expandMilestoneRequirements,assert};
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

  const subjects = [...p.prs.map(x=>x.id), ...p.gates.filter(g=>g.kind!=="APPROVAL").map(g=>g.id)];
  function defaultCmd(){ return [{argv:["cargo","test","--locked"], exit:0, status:"PASS"}]; }
  function defaultArts(){ return [{name:"bundle.bin", sha256:"a".repeat(64), size:1024}]; }
  function buildTrustedManifests(){
    const m = {};
    for(const subj of subjects){
      const cmd = defaultCmd();
      const arts = defaultArts();
      m[subj] = {
        manifest_digest: a.sha256Hex(a.canonicalJson({subject:subj, command_results:cmd, artifact_digests:arts})),
        expected_commands: [["cargo","test"]],
        expected_artifacts: {"bundle.bin": "a".repeat(64)}
      };
    }
    return m;
  }

  function makeEvidence(subj, ctx, now=1000, mods={}, bindCtxManifest=false){
    const cmd = mods.command_results || defaultCmd();
    const arts = mods.artifact_digests || defaultArts();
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
  const trustedManifests = buildTrustedManifests();
  const {ev: goodEv, evCtx: goodEvCtx} = makeEvidence("EV-ISOLATION", ctx0, now, {}, true);
  const goodAp = makeApproval("EV-HUMAN-WORK", "WORK_AUTH", "n-work-1", ctx0, now);

  // Group 1 (R12D-01/R12E-02): Signed positives & negatives + standard crypto non-BMP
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

  function makeSameEvidenceBag(stObj){
    const evBase = {...stObj.trusted_context, epoch: stObj.generation_start_epoch};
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

  // Group 2 (R12E-02): Actual transition entrypoint manifest/command/artifact enforcement
  const stUnbound = a.createStore(path.join(tmpDir,"unbound.json"), p, ctx0, "S1");
  checkCase("transition-unbound-manifest","REJECT",()=>{
    const cur = stUnbound.load();
    a.authorizeTransition(p, s, stUnbound, "UPSTREAM_PINNED", "ISOLATED_BOOTSTRAP", addApprovals(makeSameEvidenceBag(cur), cur, "unb"), now);
  });
  const stBadCmd = a.createStore(path.join(tmpDir,"badcmd.json"), p, ctx0, "S1", [], [], {trustedGateManifests: trustedManifests});
  checkCase("transition-unrelated-git-version","REJECT",()=>{
    const cur = stBadCmd.load();
    const b = addApprovals(makeSameEvidenceBag(cur), cur, "cmd");
    b["EV-ISOLATION"] = makeEvidence("EV-ISOLATION", cur.trusted_context, now, {command_results:[{argv:["git","--version"],exit:0,status:"PASS"}]}).ev;
    a.authorizeTransition(p, s, stBadCmd, "UPSTREAM_PINNED", "ISOLATED_BOOTSTRAP", b, now);
  });
  checkCase("transition-wrong-artifact","REJECT",()=>{
    const cur = stBadCmd.load();
    const b = addApprovals(makeSameEvidenceBag(cur), cur, "art");
    b["EV-ISOLATION"] = makeEvidence("EV-ISOLATION", cur.trusted_context, now, {artifact_digests:[{name:"unrelated.bin",sha256:"f".repeat(64),size:1}]}).ev;
    a.authorizeTransition(p, s, stBadCmd, "UPSTREAM_PINNED", "ISOLATED_BOOTSTRAP", b, now);
  });

  // Group 3 (R12D-02/03/04 & R12E-01/03/04): Same-evidence 7-step chain + distinct M-03 -> next candidate -> M-10/M-11 chain
  const stS1 = a.createStore(path.join(tmpDir,"s1.json"), p, ctx0, "S1", [], [], {trustedGateManifests: trustedManifests});
  const immutableEvBag = makeSameEvidenceBag(stS1.load());
  for(let i=0;i<7;i++){
    const cur = stS1.load();
    a.authorizeTransition(p, s, stS1, s.transitions[i].from, s.transitions[i].to, addApprovals(immutableEvBag, cur, "s1-"+i), now, {expectedEpoch: cur.epoch});
  }
  a.assert(stS1.load().current_state==="RELEASE_APPROVED" && stS1.load().epoch===7 && stS1.load().spent_approval_nonces.length===4, "same-evidence 7-step chain failed");
  tests.push({id:"same-evidence-7-step-chain","expected":"ACCEPT","observed":"ACCEPT","pass":true,"detail":"reused identical evidence across all 7 steps with trusted per-gate manifests"});

  // Distinct baseline commit (eee...) -> prepareNextCandidate (base=eee..., final=fff...) -> M-10/M-11 release!
  const stDistinct = a.createStore(path.join(tmpDir,"distinct.json"), p, ctx0, "S1", [], [], {trustedGateManifests: trustedManifests});
  const baseEv = makeSameEvidenceBag(stDistinct.load());
  for(let i=0;i<4;i++) a.authorizeTransition(p, s, stDistinct, s.transitions[i].from, s.transitions[i].to, addApprovals(baseEv, stDistinct.load(), "d-"+i), now);
  a.assert(stDistinct.load().approved_baseline_sha===ctx0.final_integration_commit_sha && stDistinct.load().trusted_context.previous_main_sha===ctx0.final_integration_commit_sha, "M-03 did not advance trusted previous_main_sha");
  a.prepareNextCandidate(p, stDistinct, {
    candidate_commit_sha: "1234567890abcdef1234567890abcdef12345678",
    final_integration_commit_sha: "ffffffffffffffffffffffffffffffffffffffff",
    artifact_set_digest: "7".repeat(64),
    trustedGateManifests: trustedManifests
  });
  const nextEv = makeSameEvidenceBag(stDistinct.load());
  for(let i=4;i<7;i++) a.authorizeTransition(p, s, stDistinct, s.transitions[i].from, s.transitions[i].to, addApprovals(nextEv, stDistinct.load(), "d2-"+i), now);
  a.assert(stDistinct.load().current_state==="RELEASE_APPROVED" && stDistinct.load().m10_commit_sha==="ffffffffffffffffffffffffffffffffffffffff" && stDistinct.load().m10_artifact_set_digest==="7".repeat(64), "distinct baseline->next candidate->release failed");
  tests.push({id:"distinct-baseline-and-final-candidate-chain","expected":"ACCEPT","observed":"ACCEPT","pass":true,"detail":"M-03 advanced main, prepareNextCandidate bound new base & distinct final SHA"});

  // Restore guards (R12E-01): U and unstarted E/S1 denied; legitimate E release restore accepted
  const stU = a.createStore(path.join(tmpDir,"u.json"), p, ctx0, "U", [], [], {trustedGateManifests: trustedManifests});
  checkCase("U-cannot-promote","REJECT",()=>a.authorizeTransition(p, s, stU, "UPSTREAM_PINNED", "ISOLATED_BOOTSTRAP", addApprovals(makeSameEvidenceBag(stU.load()), stU.load(), "u0"), now));
  checkCase("restore-from-U-denied","REJECT",()=>a.restoreNormalProfile(p, stU, "S1"));
  const stUnstartedE = a.createStore(path.join(tmpDir,"ue.json"), p, ctx0, "E", [], [], {trustedGateManifests: trustedManifests});
  checkCase("restore-from-unstarted-E-denied","REJECT",()=>a.restoreNormalProfile(p, stUnstartedE, "S1"));
  const stUnstartedS1 = a.createStore(path.join(tmpDir,"us1.json"), p, ctx0, "S1", [], [], {trustedGateManifests: trustedManifests});
  checkCase("restore-from-unstarted-S1-denied","REJECT",()=>a.restoreNormalProfile(p, stUnstartedS1, "X", ["F12.1"]));

  const stS0 = a.createStore(path.join(tmpDir,"s0.json"), p, ctx0, "S0", [], [], {trustedGateManifests: trustedManifests});
  const s0Ev = makeSameEvidenceBag(stS0.load());
  for(let i=0;i<4;i++) a.authorizeTransition(p, s, stS0, s.transitions[i].from, s.transitions[i].to, addApprovals(s0Ev, stS0.load(), "s0-"+i), now);
  a.assert(stS0.load().current_state==="APPROVED_PRODUCT_BASELINE", "S0 baseline failed");
  checkCase("S0-cannot-extend-or-publish","REJECT",()=>a.authorizeTransition(p, s, stS0, "APPROVED_PRODUCT_BASELINE", "EXTENDED_CANDIDATE", addApprovals(s0Ev, stS0.load(), "s0-4"), now));

  // Reopen identity & preservation (R12E-03)
  const reopened = a.createStore(stS0.filePath, p, ctx0, "S0");
  a.assert(reopened.load().epoch===4 && reopened.load().spent_approval_nonces.length===2, "reopen reset state");
  checkCase("reopen-wrong-repo-denied","REJECT",()=>a.createStore(stS0.filePath, p, {...ctx0, repo_id:"other/repo"}, "S0"));

  // Competing writers: only 1 winner
  const stRace = a.createStore(path.join(tmpDir,"race.json"), p, ctx0, "S1", [], [], {trustedGateManifests: trustedManifests});
  const raceEv = makeSameEvidenceBag(stRace.load());
  const b1 = addApprovals(raceEv, stRace.load(), "rA"), b2 = addApprovals(raceEv, stRace.load(), "rB");
  let w2=false, w1=false;
  const interleave = {load(){const snap=stRace.load(); a.authorizeTransition(p,s,stRace,"UPSTREAM_PINNED","ISOLATED_BOOTSTRAP",b2,now,{expectedEpoch:0}); w2=true; return snap;}, save:stRace.save, casSave:stRace.casSave};
  try{ a.authorizeTransition(p,s,interleave,"UPSTREAM_PINNED","ISOLATED_BOOTSTRAP",b1,now,{expectedEpoch:0}); w1=true; }catch{}
  a.assert(w2 && !w1, "competing writers both succeeded");

  // Pending M10 advances epoch, blocks withdrawal/restore, retains lock on reconcile, stays blocked on unknown remote
  const stM10 = a.createStore(path.join(tmpDir,"m10.json"), p, ctx0, "X", ["F12.1"], [], {trustedGateManifests: trustedManifests});
  const m10Ev = makeSameEvidenceBag(stM10.load());
  for(let i=0;i<5;i++) a.authorizeTransition(p,s,stM10,s.transitions[i].from,s.transitions[i].to,addApprovals(m10Ev,stM10.load(),"m"+i),now);
  const prePendingEpoch = stM10.load().epoch;
  checkCase("pending-m10-crash","REJECT",()=>a.authorizeTransition(p,s,stM10,"EXTENDED_CANDIDATE","RELEASE_CANDIDATE",addApprovals(m10Ev,stM10.load(),"m5"),now,{simulatePendingCrash:true}));
  a.assert(stM10.load().epoch > prePendingEpoch, "pending write did not advance epoch");
  checkCase("pending-blocks-withdrawal","REJECT",()=>a.withdraw(p, a.selection(p,["F12.1"],[],[],"X"), "PR-702", stM10));
  a.reconcilePending(stM10, "f".repeat(40));
  a.assert(stM10.load().pending_tx!==null, "unknown remote cleared pending");
  a.reconcilePending(stM10, ctx0.final_integration_commit_sha);
  a.assert(stM10.load().m10_artifact_set_digest===ctx0.artifact_set_digest && stM10.load().m10_commit_sha===ctx0.final_integration_commit_sha, "M10 lock lost on reconcile");

  // Withdrawal invalidates M10; Emergency E release restores to S1 and invalidates leases
  const stW = a.createStore(path.join(tmpDir,"w.json"), p, ctx0, "X", ["F12.1"], [], {trustedGateManifests: trustedManifests});
  const wEv = makeSameEvidenceBag(stW.load());
  for(let i=0;i<6;i++) a.authorizeTransition(p,s,stW,s.transitions[i].from,s.transitions[i].to,addApprovals(wEv,stW.load(),"w"+i),now);
  a.withdraw(p, a.selection(p,["F12.1"],[],[],"X"), "PR-702", stW);
  a.assert(stW.load().current_state==="EXTENDED_CANDIDATE" && stW.load().m10_commit_sha===null, "withdrawal left stale M10");

  const stE = a.createStore(path.join(tmpDir,"e.json"), p, ctx0, "E", [], [], {trustedGateManifests: trustedManifests});
  const eEv = makeSameEvidenceBag(stE.load());
  for(let i=0;i<7;i++) a.authorizeTransition(p,s,stE,s.transitions[i].from,s.transitions[i].to,addApprovals(eEv,stE.load(),"e"+i),now);
  const eTok = a.acquireLease(stE,"LOCK","worker",stE.load().trusted_context.previous_main_sha,p.policy_version,ctx0.manifest_digest,0,100);
  a.restoreNormalProfile(p, stE, "S1");
  a.assert(stE.load().profile==="S1" && stE.load().current_state==="APPROVED_PRODUCT_BASELINE" && stE.load().candidate_generation===1, "E->S1 restore failed");
  a.assert(!a.checkLease(stE,"LOCK","worker",1,eTok), "lease survived generation/scope change");

  // Group 4 (R12D-06): Lease fencing token ABA, unknown resource, invalid TTL, component-aware path matching
  const stL = a.createStore(path.join(tmpDir,"l.json"), p, ctx0, "S1", [], [], {trustedGateManifests: trustedManifests});
  const tok1 = a.acquireLease(stL,"LOCK","same",ctx0.previous_main_sha,p.policy_version,ctx0.manifest_digest,0,10);
  const tok2 = a.acquireLease(stL,"LOCK","same",ctx0.previous_main_sha,p.policy_version,ctx0.manifest_digest,10,20);
  a.assert(!a.checkLease(stL,"LOCK","same",11,tok1) && a.checkLease(stL,"LOCK","same",11,tok2), "fencing token ABA failed");
  checkCase("lease-unknown-resource","REJECT",()=>a.acquireLease(stL,"UNKNOWN","w",ctx0.previous_main_sha,p.policy_version,ctx0.manifest_digest,0,10));
  checkCase("lease-invalid-ttl","REJECT",()=>a.acquireLease(stL,"LOCK","w",ctx0.previous_main_sha,p.policy_version,ctx0.manifest_digest,10,0));
  a.assert(!a.deriveResources(p,["apps/desktop-malicious/file.rs"],[]).includes("DESKTOP"), "prefix collision");

  // Group 5 (R12E-05): Validator policy mutation negatives
  const clone = x => JSON.parse(JSON.stringify(x));
  checkCase("validator-approval-kind-downgrade","REJECT",()=>{
    const pp = clone(p);
    const g = pp.gates.find(x=>x.id==="EV-HUMAN-PUBLISH");
    g.kind="EVIDENCE"; g.issuer_role="isolated_runner"; g.operation="VERIFY";
    a.validate(pp, s, ...args.slice(2));
  });
  checkCase("validator-emergency-self-loop","REJECT",()=>{
    const pp = clone(p);
    pp.milestones.find(x=>x.id==="M-10").emergency_requires.push("M-10");
    a.validate(pp, s, ...args.slice(2));
  });
  checkCase("validator-state-operation-mutation","REJECT",()=>{
    const ss = clone(s);
    ss.states[0].operations.push("publish_exact_approved_artifact");
    a.validate(p, ss, ...args.slice(2));
  });

  // Group 6 (R12F-01/02/03): Lease revision CAS, pending blocks lease use, same-scope restore invalidates prior-generation evidence, prepareNextCandidate validates updated identity
  const stL2 = a.createStore(path.join(tmpDir,"l2.json"), p, ctx0, "S1", [], [], {trustedGateManifests: trustedManifests});
  const preLeaseEpoch = stL2.load().epoch;
  const lt1 = a.acquireLease(stL2,"LOCK","wA",ctx0.previous_main_sha,p.policy_version,ctx0.manifest_digest,0,100);
  a.assert(stL2.load().epoch > preLeaseEpoch, "acquireLease did not advance revision");
  // Reentrant stale snapshot lease acquisition fails CAS
  let nestedLease = false, outerLease = false;
  const leaseRace = {load(){const snap=stL2.load(); a.acquireLease(stL2,"UI","wB",ctx0.previous_main_sha,p.policy_version,ctx0.manifest_digest,0,100); nestedLease=true; return snap;}, save:stL2.save, casSave:stL2.casSave};
  try { a.acquireLease(leaseRace,"UI","wC",ctx0.previous_main_sha,p.policy_version,ctx0.manifest_digest,0,100); outerLease=true; } catch {}
  a.assert(nestedLease && !outerLease, "reentrant lease acquisition allowed both writers");
  tests.push({id:"r12f01-lease-revision-and-reentrant-cas","expected":"ACCEPT","observed":"ACCEPT","pass":true,"detail":"lease advances epoch and rejects stale snapshot"});
  // Pending blocks existing lease use
  const l2Ev = makeSameEvidenceBag(stL2.load());
  checkCase("r12f01-pending-blocks-lease-use","ACCEPT",()=>{
    try { a.authorizeTransition(p,s,stL2,"UPSTREAM_PINNED","ISOLATED_BOOTSTRAP",addApprovals(l2Ev,stL2.load(),"lp0"),now,{simulatePendingCrash:true}); } catch {}
    a.assert(stL2.load().pending_tx && !a.checkLease(stL2,"LOCK","wA",1,lt1), "existing lease remained usable during pending_tx");
  });
  // R12F-02: Same-scope restore invalidates prior-generation evidence
  const stGen = a.createStore(path.join(tmpDir,"gen.json"), p, ctx0, "S1", [], [], {trustedGateManifests: trustedManifests});
  const gen0Ev = makeSameEvidenceBag(stGen.load());
  for(let i=0;i<4;i++) a.authorizeTransition(p,s,stGen,s.transitions[i].from,s.transitions[i].to,addApprovals(gen0Ev,stGen.load(),"g0-"+i),now);
  const oldAtEpoch4 = {};
  for(const subj of subjects) oldAtEpoch4[subj] = makeEvidence(subj, stGen.load().trusted_context, now).ev;
  a.restoreNormalProfile(p, stGen, "S1");
  checkCase("r12f02-old-generation-evidence-rejected-after-same-scope-restore","REJECT",()=>{
    a.authorizeTransition(p,s,stGen,"APPROVED_PRODUCT_BASELINE","EXTENDED_CANDIDATE",addApprovals(oldAtEpoch4,stGen.load(),"g1-4"),now);
    a.authorizeTransition(p,s,stGen,"EXTENDED_CANDIDATE","RELEASE_CANDIDATE",addApprovals(oldAtEpoch4,stGen.load(),"g1-5"),now);
  });
  // R12F-03: prepareNextCandidate accepts validated updated upstream/patch/manifest and rejects unsupported keys
  const stUp = a.createStore(path.join(tmpDir,"up.json"), p, ctx0, "S1", [], [], {trustedGateManifests: trustedManifests});
  const upEv = makeSameEvidenceBag(stUp.load());
  for(let i=0;i<4;i++) a.authorizeTransition(p,s,stUp,s.transitions[i].from,s.transitions[i].to,addApprovals(upEv,stUp.load(),"u-"+i),now);
  checkCase("r12f03-reject-unsupported-candidate-input","REJECT",()=>a.prepareNextCandidate(p, stUp, {candidate_commit_sha:"9".repeat(40), final_integration_commit_sha:"f".repeat(40), unsupported_field:"bad"}));
  a.prepareNextCandidate(p, stUp, {candidate_commit_sha:"9".repeat(40), final_integration_commit_sha:"f".repeat(40), upstream_sha:"a".repeat(40), patch_stack_digest:"e".repeat(64), manifest_digest:"d".repeat(64), trustedGateManifests: trustedManifests});
  a.assert(stUp.load().trusted_context.upstream_sha==="a".repeat(40) && stUp.load().trusted_context.patch_stack_digest==="e".repeat(64) && stUp.load().trusted_context.manifest_digest==="d".repeat(64), "prepareNextCandidate did not persist updated upstream/patch/manifest");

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
