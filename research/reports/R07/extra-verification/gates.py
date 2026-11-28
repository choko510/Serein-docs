#!/usr/bin/env python3
"""Additional R07 gates. Only disposable clones, no deployment or account access."""
import importlib.util, pathlib, os, sys, subprocess, time, json, statistics, shutil, re, hashlib
sys.dont_write_bytecode=True
spec=importlib.util.spec_from_file_location("r07",pathlib.Path(__file__).resolve().parents[1]/"verification"/"verify.py")
v=importlib.util.module_from_spec(spec);spec.loader.exec_module(v)
def gate(name,args,cwd=None,timeout=2400):
    try:
        p=v.run(args,cwd=cwd or v.REPO,check=False,timeout=timeout)
        v.record(gate=name,status="PASS" if p.returncode==0 else "FAIL",exit=p.returncode,commit=v.get("rev-parse","HEAD"))
        return p.returncode==0
    except Exception as e:
        v.record(gate=name,status="FAIL",reason=str(e));return False
def sdk(candidate):
    v.checkout(candidate);good=True
    os.environ.pop("CARGO_TARGET_DIR",None)
    for name,args in [
        ("wasm-target",["rustup","target","add","wasm32-unknown-unknown"]),
        ("catalog-test",["python3","extensions/test_catalog.py"]),
        ("catalog-validate",["python3","extensions/catalog.py","--validate"]),
        ("host-contract",["cargo","test","--locked","-p","extensions","--test","app_contract","--example","manifest_check"]),
        ("sdk-examples-test",["cargo","test","--manifest-path","examples/extensions/Cargo.toml","--workspace","--locked"]),
        ("sdk-catalog-test",["cargo","test","--manifest-path","extensions/Cargo.toml","--workspace","--locked"]),
        ("sdk-examples-wasm",["cargo","build","--manifest-path","examples/extensions/Cargo.toml","--workspace","--locked","--release","--target","wasm32-unknown-unknown"]),
        ("sdk-catalog-wasm",["cargo","build","--manifest-path","extensions/Cargo.toml","--workspace","--locked","--release","--target","wasm32-unknown-unknown"]),
        ("sdk-host-run",["cargo","run","--locked","--release","-p","extensions","--example","sdk_check","--","examples/extensions/target/wasm32-unknown-unknown/release","extensions/target/wasm32-unknown-unknown/release"]),
        ("sdk-legacy-run",["cargo","run","--locked","--release","-p","extensions","--example","legacy_sdk_check"])]:
        good=gate(name,args) and good
    return good
def audit(candidate):
    v.checkout(candidate);good=True
    for name,args in [
        ("install-audit",["cargo","install","cargo-audit","--version","0.22.2","--locked","--no-default-features"]),
        ("install-deny",["cargo","install","cargo-deny","--version","0.20.2","--locked"]),
        ("install-bun",["npm","install","-g","bun@1.4.2"]),
        ("fetch-root",["cargo","fetch","--locked"]),
        ("fetch-fuzz",["cargo","fetch","--locked","--manifest-path","fuzz/Cargo.toml"]),
        ("cargo-audit",["cargo","audit","--deny","warnings"]),
        ("cargo-licenses",["cargo","xtask","licenses"]),
        ("license-policy",["bun","tests/license-policy.cjs"])]:
        good=gate(name,args) and good
    for path in ("Cargo.lock","extensions/Cargo.lock","examples/extensions/Cargo.lock","fuzz/Cargo.lock"):
        p=v.REPO/path
        if p.exists():v.record(gate="lock-digest",path=path,sha256=hashlib.sha256(p.read_bytes()).hexdigest())
    db=pathlib.Path(os.environ.get("CARGO_HOME",str(pathlib.Path.home()/".cargo")))/"advisory-db"
    if (db/".git").exists():
        p=subprocess.run(["git","-C",str(db),"rev-parse","HEAD"],capture_output=True,text=True)
        if p.returncode==0:v.record(gate="advisory-db",sha=p.stdout.strip())
    return good
def perf(candidate):
    target=v.ROOT/"r07-perf-target";os.environ["CARGO_TARGET_DIR"]=str(target)
    binaries={};good=True
    for name,sha,extra in [
        ("baseline",v.H,[]),("off",candidate,[]),
        ("on",candidate,["-p","session-cache","--features","session-cache/r07-low-cache"])]:
        v.checkout(sha)
        ok=gate("compile-reducer-"+name,["cargo","build","--locked","--release","-p","replay-bench",*extra])
        if not ok:good=False;continue
        src=target/"release"/"replay-bench";dst=v.OUT/("replay-"+name)
        shutil.copy2(src,dst);binaries[name]=dst
        v.record(gate="binary-digest",variant=name,sha256=hashlib.sha256(dst.read_bytes()).hexdigest(),commit=sha)
    if len(binaries)!=3:
        for b in binaries.values():b.unlink()
        return False
    results={k:[] for k in binaries}
    try:
        # Warm up once, then five rounds, rotating the order to limit runner drift.
        for name,b in binaries.items():subprocess.run([str(b)],cwd=v.REPO,check=True,capture_output=True,timeout=120,env={**os.environ,"R07_EXPECTED_CAP":"450" if name=="on" else "500"})
        names=list(binaries)
        for i in range(5):
            for name in names[i%3:]+names[:i%3]:
                p=subprocess.run(["/usr/bin/time","-f","R07_RSS_KIB=%M",str(binaries[name])],cwd=v.REPO,capture_output=True,text=True,timeout=120,env={**os.environ,"R07_EXPECTED_CAP":"450" if name=="on" else "500"})
                m=re.search(r"100000 events in ([0-9.]+)(ns|µs|us|ms|s); retained timeline (\d+)\.\.(\d+) estimated bytes, (\d+) records",p.stdout)
                rss=re.search(r"R07_RSS_KIB=(\d+)",p.stderr)
                if p.returncode or not m or not rss:
                    v.record(gate="perf-sample",variant=name,round=i,status="FAIL",exit=p.returncode,stdout=p.stdout,stderr=p.stderr);good=False;continue
                unit={"ns":1e-6,"µs":1e-3,"us":1e-3,"ms":1,"s":1000}
                row={"elapsed_ms":float(m[1])*unit[m[2]],"retained_min":int(m[3]),"retained_max":int(m[4]),"records":int(m[5]),"rss_kib":int(rss[1])}
                results[name].append(row);v.record(gate="perf-sample",variant=name,round=i,status="PASS",**row)
        if not all(len(rows)==5 for rows in results.values()):return False
        med={k:{metric:statistics.median(x[metric] for x in rows) for metric in rows[0]} for k,rows in results.items()}
        # Record provisional reducer-only non-regression; no native UI/VRAM/audio inference.
        # Retained bytes/record equality is functional evidence for the chosen reducer fixture.
        same=all(med["baseline"][k]==med["off"][k] for k in ("retained_min","retained_max","records"))
        ratios={k:med["off"][k]/med["baseline"][k] for k in ("elapsed_ms","rss_kib") if med["baseline"][k]>0}
        within=all(x<=1.05 for x in ratios.values()) and len(ratios)==2
        onbounded=all(row["records"]==450 and row["retained_max"]<=4*1024*1024 for row in results["on"]) and med["on"]["records"]==450 and med["on"]["retained_max"]<=4*1024*1024
        ok=good and same and within and onbounded
        v.record(gate="reducer-perf",status="PASS" if ok else "FAIL",medians=med,off_ratios=ratios,off_retained_parity=same,on_bounded=onbounded,scope="hosted runner, reducer process only; provisional 5% threshold")
        return ok
    finally:
        for b in binaries.values():b.unlink()
if __name__=="__main__":
    try:
        mode=sys.argv[1];v.clone();stack=v.make_stack();a=v.replay(stack,v.B,v.A);h=v.replay(a,v.A,v.H)
        good={"sdk":sdk,"audit":audit,"perf":perf}[mode](h[-1])
        v.record(gate="supplement-execution",mode=mode,status="PASS" if good else "FAIL")
        sys.exit(0 if good else 1)
    except Exception as e:
        v.record(gate="supplement-execution",status="FAIL",reason=str(e));sys.exit(1)
