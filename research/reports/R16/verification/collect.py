"""R16 read-only research collector. No application builds, tests or real service access."""
import csv, hashlib, json, os, pathlib, subprocess, sys, tempfile, tomllib

PROJECTS = [
    ("Serein","ViceVerse-cz/Serein","6d1fa13f776545492a0250ca3973c54890d8a286"),
    ("NuSerein","MCShotty/NuSerein","d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3"),
    ("Nivra","vitorhubdev/Nivra","53f89bf4f7e2a64f3d57093ab505716ac163ae37"),
    ("dsrp","projecthorizon993/dsrp","f5a8dfec0dfbfd345ad94dac980251783d90ac61"),
    ("YapFast","yapfast/yapfast","cfa11e7cad4849dd4b29307ef862ac4216deb6c7")]
DB = "3eebb903ba6c43f60c57dc0e15fa61eef06231d1"
OUT = pathlib.Path("r16-evidence").resolve()
OUT.mkdir(exist_ok=True)
ROOT = pathlib.Path(tempfile.mkdtemp(prefix="r16-"))
ENV = {k:v for k,v in os.environ.items() if k in ("PATH","HOME","USER","LANG","LC_ALL","RUSTUP_HOME","CARGO_HOME","SSL_CERT_FILE","SSL_CERT_DIR","SYSTEMROOT")}
ENV.update(GIT_TERMINAL_PROMPT="0", CARGO_TERM_COLOR="never", GIT_CONFIG_NOSYSTEM="1", GIT_CONFIG_GLOBAL=os.devnull)
records = []
def run(label, args, cwd=ROOT, timeout=240):
    target=OUT/label
    target.parent.mkdir(parents=True,exist_ok=True)
    try:
        p=subprocess.run(args,cwd=cwd,env=ENV,capture_output=True,timeout=timeout)
        code=p.returncode
        target.with_suffix(".stdout").write_bytes(p.stdout)
        target.with_suffix(".stderr").write_bytes(p.stderr)
        result=p.stdout
    except (OSError, subprocess.TimeoutExpired) as e:
        code=-1
        target.with_suffix(".stderr").write_text(str(e))
        result=b""
    row={"label":label,"argv":args,"exit":code,"status":"EXIT_0" if code==0 else "NONZERO_OR_NOT_RUN"}
    records.append(row)
    (OUT/"commands.json").write_text(json.dumps(records,indent=2))
    print(json.dumps(row),flush=True)
    return code,result
def require(label,args,cwd=ROOT,timeout=240):
    code,data=run(label,args,cwd,timeout)
    if code: raise RuntimeError(label)
    return data
def clone(name,repo,sha):
    dst=ROOT/name
    require(name+"/init",["git","init",str(dst)])
    require(name+"/fetch",["git","-C",str(dst),"-c","protocol.file.allow=never","fetch","--depth=1","https://github.com/"+repo+".git",sha],timeout=600)
    require(name+"/checkout",["git","-C",str(dst),"checkout","--detach","FETCH_HEAD"])
    assert require(name+"/head",["git","-C",str(dst),"rev-parse","HEAD"]).decode().strip()==sha
    return dst
def locks(name,dst):
    files=require(name+"/tracked",["git","-C",str(dst),"ls-files","-z"]).decode().split("\\0")
    # ls-files -z uses NUL, not a literal backslash.
    if len(files)==1: files=files[0].split(chr(0))
    result=[]
    for f in files:
        p=dst/f
        if p.name=="Cargo.lock" and p.is_file() and not p.is_symlink():
            result.append(p)
    (OUT/name/"lock-digests.json").write_text(json.dumps({str(p.relative_to(dst)):hashlib.sha256(p.read_bytes()).hexdigest() for p in result},indent=2))
    return result
def lock_ids(p):
    return {(x["name"],x["version"],x.get("source","PATH")) for x in tomllib.loads(p.read_text())["package"]}
def collect_graph(name,repo,sha):
    dst=clone(name,repo,sha)
    rows=[]
    for lock in locks(name,dst):
        manifest=lock.with_name("Cargo.toml")
        if not manifest.is_file():
            records.append({"label":str(lock),"status":"NO_MANIFEST"});continue
        key=str(lock.relative_to(dst)).replace("/","_")
        expected=lock_ids(lock)
        targets=["x86_64-unknown-linux-gnu","x86_64-pc-windows-msvc","aarch64-pc-windows-msvc","x86_64-apple-darwin","aarch64-apple-darwin","aarch64-unknown-linux-gnu"] if lock.parent==dst else ["x86_64-unknown-linux-gnu","wasm32-unknown-unknown"]
        for target in targets:
            for mode,flags in [("default",[]),("no-default",["--no-default-features"]),("all",["--all-features"])]:
                prefix=f"{name}/{key}/{target}/{mode}"
                cmd=["cargo","metadata","--locked","--format-version","1","--manifest-path",str(manifest),"--filter-platform",target,*flags]
                code,data=run(prefix+"/metadata",cmd,cwd=dst,timeout=240)
                if code: 
                    rows.append([name,sha,key,target,mode,"","","","","","","","METADATA_NONZERO"])
                    continue
                m=json.loads(data)
                nodes={n["id"]:n for n in m["resolve"]["nodes"]}
                actual=set()
                for p in m["packages"]:
                    ident=(p["name"],p["version"],p.get("source") or "PATH")
                    if p["id"] not in nodes:continue
                    actual.add(ident)
                    n=nodes[p["id"]]
                    rows.append([name,sha,key,target,mode,*ident,p.get("license") or "NOASSERTION",p.get("links") or "",json.dumps(n["features"]),json.dumps(n["deps"]), "LOCK_MATCH" if ident in expected else "RESOLVED_ONLY"])
                for ident in sorted(expected-actual):
                    rows.append([name,sha,key,target,mode,*ident,"","","","","LOCK_ONLY_IN_THIS_GRAPH"])
                run(prefix+"/tree",["cargo","tree","--locked","--workspace","--manifest-path",str(manifest),"--target",target,"-e","normal,build,dev,features",*flags],cwd=dst)
                run(prefix+"/tree-normal-build",["cargo","tree","--locked","--workspace","--manifest-path",str(manifest),"--target",target,"-e","normal,build",*flags],cwd=dst)
    with (OUT/name/"resolved-dependencies.csv").open("w",newline="") as f:
        w=csv.writer(f);w.writerow(["project","sha","lock","target","feature_mode","crate","version","source","declared_license","native_links","enabled_features","resolved_edges_with_kinds","comparison"]);w.writerows(rows)
    run(name+"/diff",["git","-C",str(dst),"status","--porcelain"])
def audit():
    db=clone("advisory-db","rustsec/advisory-db",DB)
    require("tool-audit",["cargo","install","cargo-audit","--version","0.22.2","--locked","--no-default-features"],timeout=1200)
    require("tool-deny",["cargo","install","cargo-deny","--version","0.20.2","--locked"],timeout=1200)
    require("audit-version",["cargo","audit","--version"])
    require("deny-version",["cargo","deny","--version"])
    # Cargo deny uses URL-keyed db directories. Fetch first, then pin each fetched DB.
    strict=ROOT/"strict.toml"
    dbroot=ROOT/"deny-dbs"
    strict.write_text('[advisories]\ndb-path = "'+str(dbroot)+'"\ndb-urls = ["https://github.com/RustSec/advisory-db"]\n')
    for name,repo,sha in PROJECTS:
        try: dst=clone(name,repo,sha)
        except RuntimeError:continue
        for lock in locks(name,dst):
            key=str(lock.relative_to(dst)).replace("/","_")
            prefix=name+"/"+key
            args=["cargo","audit","--file",str(lock),"--db",str(db),"--no-fetch","--json"]
            run(prefix+"/audit-strict",args,cwd=ROOT)
            run(prefix+"/audit-repo-policy",args,cwd=lock.parent)
            manifest=lock.with_name("Cargo.toml")
            if not manifest.is_file():continue
            deny=["cargo","deny","--locked","--manifest-path",str(manifest)]
            status,_=run(prefix+"/deny-db-fetch",deny+["fetch","--config",str(strict),"db"],cwd=dst)
            if not status:
                dbs=[p.parent for p in dbroot.rglob(".git") if p.is_dir()]
                if len(dbs)==1:
                    require(prefix+"/deny-db-pin",["git","-C",str(dbs[0]),"checkout","--detach",DB])
                    require(prefix+"/deny-db-head",["git","-C",str(dbs[0]),"rev-parse","HEAD"])
                    run(prefix+"/deny-strict-advisories",deny+["check","--disable-fetch","--config",str(strict),"advisories"],cwd=dst)
            # Original license/bans/sources policy; separate from pinned advisory check.
            run(prefix+"/deny-repo-policy",deny+["check","--disable-fetch","licenses","bans","sources"],cwd=dst)
        run(name+"/diff",["git","-C",str(dst),"status","--porcelain"])
if __name__=="__main__":
    require("cargo-version",["cargo","--version"])
    require("rustc-version",["rustc","-vV"])
    if sys.argv[1]=="graph":
        project=(os.environ["PROJECT"],os.environ["REPOSITORY"],os.environ["SOURCE_SHA"])
        assert project in PROJECTS
        collect_graph(*project)
    elif sys.argv[1]=="audit":audit()
    else:raise ValueError("unknown mode")
    # A command failure is not a successful closure even if collection continued.
    if any(r.get("exit",0)!=0 or r.get("status")=="NO_MANIFEST" for r in records):sys.exit(1)
