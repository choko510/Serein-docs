#!/usr/bin/env python3
"""Read-only Git evidence collector. Never runs target code; no remote writes."""
import csv, json, os, pathlib, re, subprocess, tempfile, hashlib
PINS = [["Serein","ViceVerse-cz/Serein","6d1fa13f776545492a0250ca3973c54890d8a286"],["NuSerein","MCShotty/NuSerein","d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3"],["Nivra","vitorhubdev/Nivra","53f89bf4f7e2a64f3d57093ab505716ac163ae37"],["dsrp","projecthorizon993/dsrp","f5a8dfec0dfbfd345ad94dac980251783d90ac61"]]
def git(repo,*args,check=True,input=None):
    return subprocess.run(["git","-C",str(repo),"-c","core.hooksPath=/dev/null","-c","protocol.file.allow=never",*args],input=input,stdout=subprocess.PIPE,stderr=subprocess.PIPE,check=check)
def writecsv(path,header,rows):
    with path.open("w",encoding="utf-8",newline="") as f:
        w=csv.writer(f);w.writerow(header);w.writerows(rows)
def main():
    out=pathlib.Path(os.environ.get("R15_OUTPUT","r15-evidence")).resolve();out.mkdir(parents=True,exist_ok=True)
    ledger=pathlib.Path(__file__).with_name("commit-to-feature.csv")
    with ledger.open(encoding="utf-8",newline="") as f:
        expected={}
        for r in csv.DictReader(f): expected.setdefault(r["fork"],set()).add(r["commit_sha"])
    with tempfile.TemporaryDirectory() as t:
        repo=pathlib.Path(t)
        git(repo,"init","--bare")
        for name,remote,sha in PINS:
            git(repo,"fetch","--no-tags","https://github.com/"+remote+".git",sha)
            assert git(repo,"rev-parse","FETCH_HEAD").stdout.decode().strip()==sha
            git(repo,"update-ref","refs/heads/"+name,sha)
        assert git(repo,"rev-parse","--is-shallow-repository").stdout.strip()==b"false"
        git(repo,"fsck","--connectivity-only")
        upstream=PINS[0][2]; rows=[]; pairs=[]; symbols=[]; reach=[]; errors=[]; candidates={}
        pattern=re.compile(rb"^[+-](?![+-])\s*(?:(?:pub(?:\([^)]*\))?|async|unsafe|const)\s+)*(?:fn|struct|enum|trait|type)\s+([A-Za-z_][A-Za-z0-9_]*)")
        def scan(name,sha):
            parents=git(repo,"show","-s","--format=%P",sha).stdout.decode().split()
            pids=[]
            for parent in parents:
                patch=git(repo,"diff","--no-ext-diff","--no-textconv","--binary",parent,sha).stdout
                pid=git(repo,"patch-id","--stable",input=patch).stdout.decode().split()
                pids.append(pid[0] if pid else "")
                raw=git(repo,"diff","--raw","--no-abbrev","-z","--no-renames",parent,sha).stdout.split(b"\0")
                for i in range(0,len(raw)-1,2):
                    meta=raw[i].decode().split()
                    if len(meta)!=5: raise ValueError("unexpected raw diff")
                    path=raw[i+1].decode("utf-8","surrogateescape")
                    pairs.append([name,sha,parent,path,meta[2],meta[3],meta[4]])
                if len(parents)==1:
                    for ln in patch.splitlines():
                        if ln.startswith(b"diff --git "): path=ln.decode("utf-8","replace")
                        m=pattern.match(ln)
                        if m: symbols.append([name,sha,path,ln[:1].decode(),m.group(1).decode()])
            remerge="not_merge"
            if len(parents)==2:
                r=git(repo,"show","--format=","--remerge-diff",sha,check=False)
                remerge=str(r.returncode)+":"+hashlib.sha256(r.stdout).hexdigest()
                if r.returncode: errors.append([name,sha,"remerge-diff",r.returncode])
            elif len(parents)>2: remerge="unsupported_octopus"
            rows.append([name,sha," ".join(parents),";".join(pids),remerge])
            if len(parents)==1 and pids[0]: candidates.setdefault(pids[0],[]).append((name,sha))
        for name,remote,sha in PINS:
            if name=="Serein":
                history=set(git(repo,"rev-list",sha).stdout.decode().split())
            else:
                mb=git(repo,"merge-base","--all",upstream,sha).stdout.decode().split()
                history=set(git(repo,"rev-list",sha,"--not",upstream).stdout.decode().split())
                for m in mb:
                    r=git(repo,"range-diff",m+".."+upstream,m+".."+sha,check=False)
                    (out/(name+"-"+m[:12]+"-range-diff.txt")).write_bytes(r.stdout+r.stderr)
                    if r.returncode: errors.append([name,sha,"range-diff",r.returncode])
                cherry=git(repo,"log","--left-right","--cherry-pick","--no-merges","--format=%m%H",upstream+"..."+sha).stdout
                (out/(name+"-cherry.txt")).write_bytes(cherry)
                observed=expected[name]
                reach.append([name," ".join(mb),len(history),len(observed),len(history&observed),len(observed-history),len(history-observed)])
                writecsv(out/(name+"-set-difference.csv"),["side","sha"],[["ledger_only",s] for s in sorted(observed-history)]+[["git_only",s] for s in sorted(history-observed)])
            for s in sorted(history): scan(name,s)
        writecsv(out/"commit-patch-ids.csv",["repo","sha","parents","per_parent_patch_id","remerge_exit_and_hash"],rows)
        writecsv(out/"parent-child-blobs.csv",["repo","sha","parent","path","before_blob","after_blob","status"],pairs)
        writecsv(out/"rust-symbol-cues.csv",["repo","sha","diff_path","direction","declaration_cue_NOT_AST"],symbols)
        writecsv(out/"patch-id-candidates.csv",["patch_id","repo","sha"],[[p,n,s] for p,items in candidates.items() if len(items)>1 for n,s in items])
        writecsv(out/"coverage.csv",["repo","merge_bases","git_unique","ledger","intersection","ledger_only","git_only"],reach)
        writecsv(out/"errors.csv",["repo","sha","step","exit"],errors)
        (out/"status.json").write_text(json.dumps({"status":"MECHANICAL_ONLY","semantic_comparison":"NOT_DONE","errors":len(errors),"git_version":git(repo,"--version").stdout.decode().strip()},indent=2))
        if errors or any(r[-2] or r[-1] for r in reach): raise SystemExit(2)
if __name__=="__main__": main()
