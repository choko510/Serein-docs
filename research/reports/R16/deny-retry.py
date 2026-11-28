"""R16 research-only cargo-deny retry; preserve all exit codes and raw output."""
import importlib.util, pathlib, sys
sys.dont_write_bytecode=True
spec=importlib.util.spec_from_file_location("collector",pathlib.Path(__file__).parent/"verification"/"collect.py")
v=importlib.util.module_from_spec(spec);spec.loader.exec_module(v)
v.require("tool-deny",["cargo","install","cargo-deny","--version","0.20.2","--locked"],timeout=1200)
v.require("deny-version",["cargo","deny","--version"])
v.require("deny-help",["cargo","deny","--help"])
v.require("deny-check-help",["cargo","deny","check","--help"])
strict=v.ROOT/"strict.toml"
dbroot=v.ROOT/"deny-dbs"
strict.write_text('[advisories]\ndb-path = "'+str(dbroot)+'"\ndb-urls = ["https://github.com/RustSec/advisory-db"]\n')
pinned=False
for name,repo,sha in v.PROJECTS:
    dst=v.clone(name,repo,sha)
    for lock in v.locks(name,dst):
        manifest=lock.with_name("Cargo.toml")
        prefix=name+"/"+str(lock.relative_to(dst)).replace("/","_")
        if not manifest.is_file():
            v.records.append({"label":prefix,"exit":-1,"status":"NO_MANIFEST"});continue
        base=["cargo","deny","--locked","--manifest-path",str(manifest),"--all-features"]
        if not pinned:
            v.require("db-fetch",base+["--config",str(strict),"fetch","db"],cwd=dst,timeout=600)
            candidates=[p.parent for p in dbroot.rglob(".git") if p.is_dir() or p.is_file()]
            if not candidates:
                candidates=[p for p in dbroot.iterdir() if p.is_dir() and (p/"HEAD").is_file()]
            if len(candidates)!=1: raise RuntimeError("Unexpected DB layout: "+str(candidates))
            db=candidates[0]
            v.require("db-pin",["git","-C",str(db),"checkout","--detach",v.DB],timeout=240)
            assert v.require("db-head",["git","-C",str(db),"rev-parse","HEAD"]).decode().strip()==v.DB
            pinned=True
        v.run(prefix+"/prefetch",["cargo","fetch","--locked","--manifest-path",str(manifest)],cwd=dst,timeout=600)
        v.run(prefix+"/strict-advisories",base+["--offline","--config",str(strict),"check","advisories"],cwd=dst,timeout=240)
        # Repository policy may include exceptions; never present it as strict.
        v.run(prefix+"/repo-policy",base+["--offline","check","licenses","bans","sources"],cwd=lock.parent,timeout=240)
    v.run(name+"/diff",["git","-C",str(dst),"status","--porcelain"])
if any(x.get("exit",0)!=0 for x in v.records):sys.exit(1)
