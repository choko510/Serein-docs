#!/usr/bin/env python3
"""Research-only R07: actual upstream clone, historical patch replay, evidence.
No Discord account, no remote writes, no candidate publishing."""
import argparse, collections, csv, hashlib, json, os, pathlib, subprocess, sys, time
B="16b235feb309d6cf6071d19dfd939ea9af18b73f"
A="e5fe9f0b58a53237a338aca36351d6325420199e"
H="6d1fa13f776545492a0250ca3973c54890d8a286"
SINCE="2026-08-29T16:05:36Z"
ROOT=pathlib.Path.cwd()
OUT=ROOT/"r07-evidence"
REPO=ROOT/"r07-scratch"
OUT.mkdir(exist_ok=True)
LOG=OUT/"commands.log"
results=[]
def record(**kw):
    results.append(kw)
    (OUT/"results.json").write_text(json.dumps(results,indent=2,ensure_ascii=False),encoding="utf-8")
    print(json.dumps(kw,ensure_ascii=False),flush=True)
def run(args,cwd=REPO,check=True,capture=False,timeout=1800):
    start=time.monotonic()
    with LOG.open("a",encoding="utf-8") as f:
        f.write("\n$ "+repr(args)+"\n"); f.flush()
        try:
            p=subprocess.run(args,cwd=cwd,stdout=subprocess.PIPE if capture else f,stderr=f,timeout=timeout)
            if capture: f.write(p.stdout.decode("utf-8",errors="replace"))
            f.write("\nexit=%s elapsed=%.3fs\n"%(p.returncode,time.monotonic()-start))
        except subprocess.TimeoutExpired:
            f.write("TIMEOUT\n");raise
    if check and p.returncode: raise RuntimeError(repr(args)+" exit "+str(p.returncode))
    return p
def git(*a,check=True,capture=True):
    return run(["git",*a],check=check,capture=capture)
def get(*a):return git(*a).stdout.decode("utf-8",errors="strict").strip()
def write(path,content):
    p=REPO/path;p.parent.mkdir(parents=True,exist_ok=True);p.write_bytes(content.encode())
def replace(path,old,new):
    p=REPO/path;s=p.read_bytes().decode()
    if s.count(old)!=1:raise RuntimeError("anchor mismatch "+path)
    write(path,s.replace(old,new))
def commit(label):
    git("add","--all");git("commit","-m",label);return get("rev-parse","HEAD")
def checkout(sha):git("checkout","--detach",sha)
def clone():
    if REPO.exists():raise RuntimeError("scratch exists")
    run(["git","clone","--filter=blob:none","--no-checkout","--single-branch","--branch","main","https://github.com/ViceVerse-cz/Serein.git",str(REPO)],cwd=ROOT)
    git("remote","set-url","--push","origin","DISABLED")
    git("config","user.name","R07 research");git("config","user.email","r07@example.invalid")
    git("config","core.autocrlf","false");git("config","rerere.enabled","false")
    for sha in (B,A,H):git("cat-file","-e",sha+"^{commit}")
    for x,y in ((B,A),(A,H)):git("merge-base","--is-ancestor",x,y)
    record(gate="clone",status="PASS",head=H,shallow=get("rev-parse","--is-shallow-repository"),git=get("--version"))
def hotspots():
    # NUL-delimited per-commit names; --no-renames intentionally counts old and new paths.
    # first-parent merge diffs are separate from nonmerge reachable history.
    for label,flags in (("first-parent",["--first-parent","--diff-merges=first-parent"]),("nonmerge",["--no-merges"])):
        args=["git","log",H,"--since="+SINCE,"--format=%x00R07:%H%x00","--name-only","-z","--no-renames",*flags]
        raw=run(args,capture=True).stdout
        freq=collections.Counter();seen=set();paths=set();current=None
        for token in raw.split(b"\0"):
            token=token.lstrip(b"\n")
            if token.startswith(b"R07:") and len(token)==44:
                if current is not None:freq.update(paths)
                current=token[4:].decode();seen.add(current);paths=set()
            elif token and current:paths.add(token.decode("utf-8",errors="surrogateescape"))
        if current is not None:freq.update(paths)
        if not seen or not freq:raise RuntimeError("empty history")
        rows=sorted(freq.items(),key=lambda x:(-x[1],x[0]))
        with (OUT/("hotspots-"+label+".csv")).open("w",encoding="utf-8",errors="backslashreplace",newline="") as f:
            w=csv.writer(f);w.writerow(["path","commits"]);w.writerows(rows)
        record(gate="hotspots",mode=label,status="PASS",commits=len(seen),paths=len(freq),top=rows[:20],top10pct_count=max(10,(len(rows)+9)//10))
def make_stack():
    checkout(B)
    # A: independent SDK author fixture; no host or workspace changes.
    write("r07-probes/author.rs",'''use serein_extension_sdk::{dispatch, Invocation, Output, serde_json};
fn handle(input: Invocation) -> Output {
    Output { replacement: input.composer.map(|s| s.to_uppercase()), ..Default::default() }
}
#[test]
fn contract() {
    let bytes = dispatch(br#"{"action":"upper","composer":"hello"}"#, handle).unwrap();
    let out: Output = serde_json::from_slice(&bytes).unwrap();
    assert_eq!(out.replacement.as_deref(), Some("HELLO"));
    assert!(out.storage.is_none());
}
#[test]
fn invalid_input() { assert!(dispatch(b"not-json", handle).is_err()); }
''')
    p1=commit("R07-A SDK-only author contract probe")
    # B: isolated, opt-in native diagnostics seam probe (not integrated into host).
    replace("crates/diagnostics/Cargo.toml","[dependencies]","[features]\nr07-probe = []\n\n[dependencies]")
    p=REPO/"crates/diagnostics/src/lib.rs"
    with p.open("ab") as f:f.write(b'\n#[cfg(feature = "r07-probe")]\npub fn r07_bounded_count(value: u64) -> u64 { value.min(1024) }\n#[cfg(all(test, feature = "r07-probe"))]\n#[test]\nfn r07_bounded_count_contract() { assert_eq!(r07_bounded_count(u64::MAX), 1024); }\n')
    p2=commit("R07-B optional diagnostic seam probe")
    # C: real local cache policy change; default unchanged and bytes/mutations unchanged.
    replace("crates/session-cache/Cargo.toml","[dependencies]","[features]\nr07-low-cache = []\n\n[dependencies]")
    replace("crates/session-cache/src/lib.rs","pub const MAX_MESSAGES: usize = 500;",'''#[cfg(not(feature = "r07-low-cache"))]
pub const MAX_MESSAGES: usize = 500;
#[cfg(feature = "r07-low-cache")]
pub const MAX_MESSAGES: usize = 450;''')
    p=REPO/"crates/session-cache/src/lib.rs"
    with p.open("ab") as f:f.write(b'\n#[cfg(test)]\n#[test]\nfn r07_cache_limit_contract() {\n    assert_eq!(MAX_MESSAGES, if cfg!(feature = "r07-low-cache") { 450 } else { 500 });\n    assert_eq!(MAX_BYTES, 4 * 1024 * 1024);\n    assert_eq!(MAX_MUTATIONS, 1024);\n}\n')
    # Fill exactly the configured window; preserve exact deletion/paging invariants.
    cache="crates/session-cache/src/lib.rs"
    replace(cache,'''			for id in 1001..=1500 {
				timeline.insert(message(id), false, false).unwrap();
			}
			timeline.delete(Id(1001)).unwrap();
			timeline.delete(Id(1500)).unwrap();
			assert_eq!(timeline.len(), 498);''','''			let first = 1501 - MAX_MESSAGES as u64;
			for id in first..=1500 {
				timeline.insert(message(id), false, false).unwrap();
			}
			assert_eq!(timeline.len(), MAX_MESSAGES);
			timeline.delete(Id(first)).unwrap();
			timeline.delete(Id(1500)).unwrap();
			assert_eq!(timeline.len(), MAX_MESSAGES - 2);''')
    replace(cache,'''assert_eq!(timeline.row_ids().next(), Some(Id(1002)));
			assert_eq!(timeline.len(), 499);
			timeline.begin_page(true);
			timeline.finish_page(vec![message(1000)], true).unwrap();''','''assert_eq!(timeline.row_ids().next(), Some(Id(first + 1)));
			assert_eq!(timeline.len(), MAX_MESSAGES - 1);
			timeline.begin_page(true);
			timeline.finish_page(vec![message(first - 1)], true).unwrap();''')
    replace(cache,"timeline.finish_page(vec![message(999)], true).unwrap();","timeline.finish_page(vec![message(first - 2)], true).unwrap();")
    # Independent runner expectation; not derived from the modified constant.
    bench="tools/replay-bench/src/main.rs"
    replace(bench,"fn main() {",'''fn r07_expected_cap() -> usize {
	match std::env::var("R07_EXPECTED_CAP").as_deref() {
		Err(std::env::VarError::NotPresent) | Ok("500") => 500,
		Ok("450") => 450,
		_ => panic!("invalid R07_EXPECTED_CAP"),
	}
}
fn main() {''')
    replace(bench,"assert!(state.timeline.len() <= 500);","assert!(state.timeline.len() <= r07_expected_cap());")
    replace(bench,"let tail = &samples[100..];","assert_eq!(state.timeline.len(), r07_expected_cap());\n\tlet tail = &samples[100..];")
    replace(bench,"assert_eq!(state.timeline.len(), 500);","assert_eq!(state.timeline.len(), r07_expected_cap());")
    soak="tools/replay-bench/src/soak.rs"
    replace(soak,"assert!(state.timeline.row_count() <= 500);","assert!(state.timeline.row_count() <= super::r07_expected_cap());")
    replace(soak,"assert!(state.timeline.row_count() < 500);","assert!(state.timeline.row_count() < super::r07_expected_cap());")
    replace(soak,"assert_eq!(state.timeline.row_count(), 500);","assert_eq!(state.timeline.row_count(), super::r07_expected_cap());")
    p3=commit("R07-C optional cache count and exact parameterized fixtures")
    return [p1,p2,p3]
def replay(patches,old,new):
    checkout(new);out=[]
    for label,patch in zip("ABC",patches):
        before=get("rev-parse","HEAD");t=time.monotonic()
        p=git("cherry-pick","-x",patch,check=False,capture=False)
        elapsed=round(time.monotonic()-t,4)
        if p.returncode:
            conflicts=get("diff","--name-only","--diff-filter=U").splitlines()
            record(gate="replay",base=old,target=new,patch=label,source=patch,status="CONFLICT" if conflicts else "FAIL",paths=conflicts,elapsed_s=elapsed,repair_minutes=None)
            git("cherry-pick","--abort")
            assert get("rev-parse","HEAD")==before and not get("status","--porcelain")
            raise RuntimeError("replay stopped; no auto-resolution")
        applied=get("rev-parse","HEAD");out.append(applied)
        record(gate="replay",base=old,target=new,patch=label,source=patch,applied=applied,status="PASS",elapsed_s=elapsed,conflicts=0,repair_minutes=0)
    git("range-diff",old+".."+patches[-1],new+".."+out[-1])
    record(gate="candidate",status="PASS",base=new,head=out[-1],tree=get("rev-parse","HEAD^{tree}"),files=get("diff","--name-only",new,"HEAD").splitlines())
    return out
def cargo_gate(name,args,where=REPO,timeout=2400):
    t=time.monotonic()
    try:
        p=run(["cargo",*args],cwd=where,check=False,timeout=timeout)
        status="PASS" if p.returncode==0 else "FAIL"
        record(gate=name,status=status,command=["cargo",*args],exit=p.returncode,elapsed_s=round(time.monotonic()-t,3),commit=get("rev-parse","HEAD"))
    except subprocess.TimeoutExpired:
        status="FAIL";record(gate=name,status=status,reason="timeout")
    return status=="PASS"
def build_cycle(target,candidate,native):
    # Same upstream SHA, same runner; separate target dirs by baseline/candidate.
    good=True; checkout(target)
    os.environ["CARGO_TARGET_DIR"]=str(ROOT/"target-baseline")
    good=cargo_gate("baseline-cache",["test","--locked","-p","session-cache"]) and good
    good=cargo_gate("baseline-diagnostics",["test","--locked","-p","diagnostics"]) and good
    if native:
        good=cargo_gate("baseline-desktop",["check","--locked","-p","serein","--bin","serein","--no-default-features"]) and good
        good=cargo_gate("baseline-replay",["replay"]) and good
        good=cargo_gate("baseline-soak",["replay","--soak","5"]) and good
    checkout(candidate)
    os.environ["CARGO_TARGET_DIR"]=str(ROOT/"target-candidate")
    for name,cmd in [
        ("candidate-cache-off",["test","--locked","-p","session-cache"]),
        ("candidate-cache-on",["test","--locked","-p","session-cache","--features","r07-low-cache"]),
        ("candidate-diagnostics-off",["test","--locked","-p","diagnostics"]),
        ("candidate-diagnostics-on",["test","--locked","-p","diagnostics","--features","r07-probe"])]:
        good=cargo_gate(name,cmd) and good
    # Temporary integration-test adapter; same SDK lock, no new dependencies.
    test=REPO/"extensions/sdk/tests/r07_author_probe.rs"
    assert not test.exists()
    test.write_bytes((REPO/"r07-probes/author.rs").read_bytes())
    try:
        good=cargo_gate("sdk-author-contract",["test","--manifest-path","extensions/Cargo.toml","--locked","-p","serein-extension-sdk","--test","r07_author_probe"]) and good
    finally:test.unlink()
    if native:
        for name,cmd in [
            ("candidate-desktop-off",["check","--locked","-p","serein","--bin","serein","--no-default-features"]),
            ("candidate-desktop-on",["check","--locked","-p","serein","-p","session-cache","-p","diagnostics","--no-default-features","--features","session-cache/r07-low-cache,diagnostics/r07-probe"]),
            ("candidate-replay",["replay"]),
            ("candidate-soak",["replay","--soak","5"])]:
            good=cargo_gate(name,cmd) and good
        on_build=cargo_gate("candidate-reducer-on-build",["build","--locked","--release","-p","replay-bench","-p","session-cache","--features","session-cache/r07-low-cache"])
        good=on_build and good
        if on_build:
            binary=ROOT/"target-candidate"/"release"/("replay-bench.exe" if os.name=="nt" else "replay-bench")
            os.environ["R07_EXPECTED_CAP"]="450"
            try:
                for name,args in [("candidate-replay-on",[]),("candidate-wide-on",["--wide-channels"]),("candidate-soak-on",["--soak","5"])]:
                    cmd=[str(binary),*args]
                    q=run(cmd,check=False,timeout=120)
                    record(gate=name,status="PASS" if q.returncode==0 else "FAIL",exit=q.returncode,command=cmd,expected_cap=450,commit=candidate)
                    good=(q.returncode==0) and good
            finally:os.environ.pop("R07_EXPECTED_CAP",None)
        else:
            for name in ("candidate-replay-on","candidate-wide-on","candidate-soak-on"):
                record(gate=name,status="NOT_RUN",reason="enabled build failed",commit=candidate)
    record(gate="cycle-tests",target=target,candidate=candidate,status="PASS" if good else "FAIL")
    return good
def expect_rejection(name,cmd,needle,exit_code=101,cwd=REPO):
    q=run(cmd,cwd=cwd,check=False,capture=True)
    output=q.stdout.decode("utf-8",errors="replace")
    ok=q.returncode==exit_code and all(x in output for x in needle)
    record(gate=name,status="PASS" if ok else "FAIL",expected_exit=exit_code,actual_exit=q.returncode,required_output=needle,command=cmd,commit=get("rev-parse","HEAD"))
    return ok
def negative_contracts(candidate,author_patch):
    checkout(candidate)
    cache="crates/session-cache/src/lib.rs"
    replace(cache,"pub const MAX_MESSAGES: usize = 450;","pub const MAX_MESSAGES: usize = 451;")
    try:
        good=expect_rejection("negative-cache-cap",["cargo","test","--locked","-p","session-cache","--features","r07-low-cache","r07_cache_limit_contract","--","--exact"],["test r07_cache_limit_contract ... FAILED","left: 451","right: 450"])
    finally:git("restore","--",cache)
    # Real SDK schema mutation; the independent author patch has no overlapping file.
    checkout(H)
    sdk="extensions/sdk/src/lib.rs"
    replace(sdk,"\tpub composer: Option<String>,",'\t#[serde(rename = "r07_incompatible_composer")]\n\tpub composer: Option<String>,')
    changed=commit("R07 negative upstream schema mutation")
    git("cherry-pick","-x",author_patch)
    test=REPO/"extensions/sdk/tests/r07_author_probe.rs"
    assert not test.exists()
    test.write_bytes((REPO/"r07-probes/author.rs").read_bytes())
    try:
        good=expect_rejection("negative-sdk-schema-no-git-conflict",["cargo","test","--manifest-path","extensions/Cargo.toml","--locked","-p","serein-extension-sdk","--test","r07_author_probe","contract","--","--exact"],["test contract ... FAILED","left: None","right: Some(\"HELLO\")"]) and good
        record(gate="semantic-replay-schema",status="PASS",upstream_mutation=changed,patch=author_patch,conflicts=0)
    finally:test.unlink();checkout(candidate)
    # API/dependency drift: synthetic contract descriptors, not actual dependency upgrades.
    for name,key,old,new in (("api","api_version",1,2),("dependency","dependency_version","1.0","2.0")):
        checkout(H)
        write("r07-semantic/provider.json",json.dumps({key:old}))
        base=commit("R07 synthetic provider "+name)
        write("r07-semantic/consumer.json",json.dumps({key:old}))
        consumer=commit("R07 synthetic independent consumer "+name)
        command=[sys.executable,"-c","import json,sys; a=json.load(open('r07-semantic/provider.json')); b=json.load(open('r07-semantic/consumer.json')); print('R07_CONTRACT_MISMATCH' if a!=b else 'R07_CONTRACT_OK'); sys.exit(23 if a!=b else 0)"]
        positive=run(command,check=False,capture=True)
        if positive.returncode!=0 or b"R07_CONTRACT_OK" not in positive.stdout:good=False
        checkout(base);write("r07-semantic/provider.json",json.dumps({key:new}))
        mutation=commit("R07 synthetic upstream drift "+name)
        git("cherry-pick","-x",consumer)
        good=expect_rejection("negative-"+name+"-no-git-conflict",command,["R07_CONTRACT_MISMATCH"],23) and good
        record(gate="semantic-replay-"+name,status="PASS",upstream_mutation=mutation,patch=consumer,conflicts=0,scope="synthetic descriptor")
    checkout(candidate);assert not get("status","--porcelain")
    return good
def main():
    p=argparse.ArgumentParser();p.add_argument("--mode",choices=["history","test"],required=True);p.add_argument("--native",action="store_true");a=p.parse_args()
    os.environ["RUST_BACKTRACE"]="1"
    os.environ.pop("R07_EXPECTED_CAP",None)
    clone()
    if a.mode=="history":hotspots()
    patches=make_stack();first=replay(patches,B,A);second=replay(first,A,H)
    # Real-history rollback/promotion tree and ancestry probe, no remote mutation.
    checkout(second[-1]);tree=get("rev-parse","HEAD^{tree}")
    integrated=get("commit-tree",tree,"-p",patches[-1],"-p",second[-1],"-m","R07 exact tree")
    assert get("rev-parse",integrated+"^{tree}")==tree
    for sha in (patches[-1],second[-1],H):git("merge-base","--is-ancestor",sha,integrated)
    checkout(H);assert not get("diff","--name-only",H,"HEAD") and not get("status","--porcelain")
    record(gate="git-tree-rollback",status="PASS",integration=integrated,tree=tree,scope="git tree only; not user data")
    if a.mode=="test":
        # Run both non-overlapping cycles; no short-circuit on test failure.
        good1=build_cycle(A,first[-1],a.native);good2=build_cycle(H,second[-1],a.native)
        negative=negative_contracts(second[-1],second[0])
        if not (good1 and good2 and negative):raise RuntimeError("one or more tests failed")
if __name__=="__main__":
    try:main()
    except Exception as e:
        record(gate="execution",status="FAIL",reason=str(e));sys.exit(1)
    record(gate="execution",status="PASS")
