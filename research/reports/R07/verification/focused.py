#!/usr/bin/env python3
"""Focused R07-B evidence: historical panic backtrace, real Rust API/dependency drift.
Research scratch only. Expected failures require exact exit and diagnostic markers."""
import hashlib, importlib.util, json, os, pathlib, subprocess, sys, time, types
sys.dont_write_bytecode=True
HERE=pathlib.Path(__file__).resolve().parent
spec=importlib.util.spec_from_file_location("r07",HERE/"verify.py")
v=importlib.util.module_from_spec(spec);spec.loader.exec_module(v)
OLD="882a2531caed49b66347f5961451860009eedbc2"
TEST="tests::deleted_rows_keep_payloads_reject_late_content_and_hide_from_get"
CACHE="crates/session-cache/src/lib.rs"
def checked(name,cmd,expected,markers=(),cwd=None):
    cwd=cwd or v.REPO
    start=time.monotonic()
    q=subprocess.run(cmd,cwd=cwd,stdout=subprocess.PIPE,stderr=subprocess.STDOUT,timeout=1800)
    text=q.stdout.decode("utf-8",errors="replace")
    with v.LOG.open("a",encoding="utf-8") as f:
        f.write("\n$ "+repr(cmd)+"\n"+text+"\nexit="+str(q.returncode)+"\n")
    ok=q.returncode==expected and all(m in text for m in markers)
    v.record(gate=name,status="PASS" if ok else "FAIL",command=cmd,expected_exit=expected,actual_exit=q.returncode,markers=list(markers),commit=v.get("rev-parse","HEAD"),elapsed_s=round(time.monotonic()-start,3))
    return ok
def historical():
    raw=subprocess.check_output(["git","show",OLD+":research/reports/R07/verification/verify.py"],cwd=v.ROOT)
    mod=types.ModuleType("r07_historical")
    exec(compile(raw,"historical-verify.py","exec"),mod.__dict__)
    assert mod.REPO==v.REPO and mod.OUT==v.OUT
    mod.results=v.results
    v.record(gate="historical-harness",status="PASS",source_sha=OLD,source_sha256=hashlib.sha256(raw).hexdigest())
    stack=mod.make_stack();a=mod.replay(stack,v.B,v.A);h=mod.replay(a,v.A,v.H)
    good=True
    for label,sha in (("A",a[-1]),("H",h[-1])):
        v.checkout(sha)
        good=checked("historical-backtrace-"+label,["cargo","test","--locked","-p","session-cache","--features","r07-low-cache",TEST,"--","--exact"],101,["test "+TEST+" ... FAILED","left: 449","right: 498","stack backtrace:",TEST]) and good
    return good
def corrected():
    stack=v.make_stack();a=v.replay(stack,v.B,v.A);h=v.replay(a,v.A,v.H)
    good=True
    for label,base,sha in (("A",v.A,a[-1]),("H",v.H,h[-1])):
        v.checkout(base)
        good=checked("focused-baseline-"+label,["cargo","test","--locked","-p","session-cache"],0,["test result: ok"]) and good
        v.checkout(sha)
        good=checked("focused-off-"+label,["cargo","test","--locked","-p","session-cache"],0,["test "+TEST+" ... ok","test result: ok"]) and good
        good=checked("focused-on-"+label,["cargo","test","--locked","-p","session-cache","--features","r07-low-cache"],0,["test "+TEST+" ... ok","test r07_cache_limit_contract ... ok","test result: ok"]) and good
    # Actual deletion visibility mutation, not just changed cap.
    v.checkout(h[-1])
    v.replace(CACHE,"self.get_display(id).filter(|_| !self.is_deleted(id))","self.get_display(id)")
    bad=v.commit("R07 negative deletion visibility mutation")
    try:
        good=checked("negative-deletion-visibility",["cargo","test","--locked","-p","session-cache","--features","r07-low-cache",TEST,"--","--exact"],101,["test "+TEST+" ... FAILED","assertion failed: timeline.get(Id(10)).is_none()","stack backtrace:"]) and good
    finally:v.checkout(h[-1])
    v.record(gate="negative-deletion-provenance",mutation=bad,restored=h[-1],status="PASS" if not v.get("status","--porcelain") else "FAIL")
    return good
def real_rust_drift(kind):
    # Separate local crates: use actual Rust compilation / Cargo dependency
    # resolution, no registry dependencies, no network. Not a real Serein
    # dependency upgrade; demonstrates the detector on a controlled fixture.
    v.checkout(v.H)
    root="r07-drift-"+kind
    prov=root+"/provider";cons=root+"/consumer"
    v.write(prov+"/Cargo.toml",'[package]\nname="r07-provider"\nversion="1.0.0"\nedition="2024"\n[workspace]\n')
    v.write(prov+"/src/lib.rs","pub fn value() -> u64 { 7 }\n")
    base=v.commit("R07 real Rust provider "+kind)
    v.write(cons+"/Cargo.toml",'[package]\nname="r07-consumer"\nversion="0.1.0"\nedition="2024"\n[dependencies]\nr07-provider={path="../provider",version="1"}\n[workspace]\n')
    v.write(cons+"/src/lib.rs",'#[test]\nfn contract() { let actual: u64 = r07_provider::value(); assert_eq!(actual, 7); }\n')
    # Keep the lock generated outside the independent patch, since we want to
    # exercise actual dependency resolution after replay. Never edit a lock
    # or bypass --locked during test execution.
    patch=v.commit("R07 real Rust independent consumer "+kind)
    path=v.REPO/cons
    os.environ["CARGO_TARGET_DIR"]=str(v.ROOT/("drift-target-"+kind))
    try:
        good=checked("real-"+kind+"-positive-lock",["cargo","generate-lockfile","--offline"],0,cwd=path)
        before=(path/"Cargo.lock").read_bytes()
        good=checked("real-"+kind+"-positive-test",["cargo","test","--offline","--locked"],0,["test contract ... ok"],path) and good
        (path/"Cargo.lock").unlink()
        v.checkout(base)
        if kind=="api":
            v.write(prov+"/src/lib.rs",'pub fn value() -> String { "7".into() }\n')
        else:
            v.replace(prov+"/Cargo.toml",'version="1.0.0"','version="1.1.0"')
            v.write(prov+"/src/lib.rs","pub fn value() -> u64 { 8 }\n")
        mutation=v.commit("R07 real Rust upstream drift "+kind)
        v.git("cherry-pick","-x",patch)
        replayed=v.get("rev-parse","HEAD")
        good=checked("real-"+kind+"-negative-lock",["cargo","generate-lockfile","--offline"],0,cwd=path) and good
        after=(path/"Cargo.lock").read_bytes()
        if kind=="dependency":
            assert b'version = "1.0.0"' in before and b'version = "1.1.0"' in after
            markers=["test contract ... FAILED","left: 8","right: 7","stack backtrace:"]
        else:markers=["error[E0308]","mismatched types","expected "+chr(96)+"u64"+chr(96)]
        good=checked("real-"+kind+"-semantic-negative",["cargo","test","--offline","--locked"],101,markers,path) and good
        v.record(gate="real-"+kind+"-semantic-provenance",status="PASS" if good else "FAIL",base=base,patch=patch,upstream_mutation=mutation,replayed=replayed,conflicts=0,lock_before_sha256=hashlib.sha256(before).hexdigest(),lock_after_sha256=hashlib.sha256(after).hexdigest())
        return good
    finally:
        if (path/"Cargo.lock").exists():(path/"Cargo.lock").unlink()
        v.checkout(v.H)
def main():
    os.environ["RUST_BACKTRACE"]="1"
    os.environ.pop("R07_EXPECTED_CAP",None)
    os.environ["CARGO_TARGET_DIR"]=str(v.ROOT/"focused-target")
    v.clone()
    good=historical()
    good=corrected() and good
    good=real_rust_drift("api") and good
    good=real_rust_drift("dependency") and good
    if not good:raise RuntimeError("one or more focused gates failed")
if __name__=="__main__":
    try:main()
    except Exception as e:
        v.record(gate="focused-execution",status="FAIL",reason=str(e));sys.exit(1)
    v.record(gate="focused-execution",status="PASS")
