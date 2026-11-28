#!/usr/bin/env python3
"""Read-only public GitHub census. Never checks out or executes candidate code."""
import csv, datetime as dt, hashlib, json, os, pathlib, re, subprocess, sys, time
from collections import defaultdict, deque
from urllib.request import Request, urlopen
from urllib.error import HTTPError, URLError

ROOT = "ViceVerse-cz/Serein"
PIN = "6d1fa13f776545492a0250ca3973c54890d8a286"
R10 = "dc9baefda3e62f186c89b9ebeb909015e507d342"
OUT = pathlib.Path(sys.argv[1]).resolve()
OUT.mkdir(parents=True, exist_ok=True)
RAW = OUT / "raw"
RAW.mkdir(exist_ok=True)
GIT = OUT.parent / "r14-objects.git"
ERRORS = []
requests = 0
started = dt.datetime.now(dt.timezone.utc).isoformat()
TOKEN = os.environ.get("GH_TOKEN", "")
def fail(stage, target, reason):
    ERRORS.append(dict(stage=stage, target=target, reason=str(reason)[:1000]))
def api(path, record_error=True):
    global requests
    url = "https://api.github.com" + path
    headers = {"Accept":"application/vnd.github+json", "X-GitHub-Api-Version":"2022-11-28", "User-Agent":"serein-r14-census"}
    if TOKEN: headers["Authorization"] = "Bearer " + TOKEN
    requests += 1
    try:
        with urlopen(Request(url, headers=headers), timeout=40) as r:
            data = r.read()
            (RAW / (str(requests).zfill(5)+".json")).write_bytes(data)
            with (RAW / "requests.jsonl").open("a") as f:
                f.write(json.dumps({"file":str(requests).zfill(5)+".json","path":path,"status":r.status,"link":r.headers.get("Link","")})+"\n")
            return json.loads(data), r.headers.get("Link","")
    except (HTTPError, URLError, TimeoutError, ValueError) as e:
        if record_error: fail("api",path,e)
        with (RAW / "failed-requests.jsonl").open("a") as f:
            f.write(json.dumps({"path":path,"error":str(e)})+"\n")
        return None, ""
def pages(path):
    page=1; result=[]; seen=set()
    while True:
        sep="&" if "?" in path else "?"
        data,link=api(f"{path}{sep}per_page=100&page={page}")
        if not isinstance(data,list): return result,False
        fingerprint=hashlib.sha256(json.dumps(data,sort_keys=True).encode()).hexdigest()
        if fingerprint in seen:
            fail("pagination",path,"repeated page"); return result,False
        seen.add(fingerprint); result.extend(data)
        if 'rel="next"' not in link: return result,True
        page+=1
def csvout(name, header, rows):
    with (OUT/name).open("w",newline="",encoding="utf-8") as f:
        w=csv.writer(f);w.writerow(header);w.writerows(rows)
def git(*args, timeout=180, check=True):
    return subprocess.run(["git","--git-dir="+str(GIT),*args],capture_output=True,text=True,encoding="utf-8",errors="replace",timeout=timeout,check=check)
def exists(sha):
    return git("cat-file","-e",sha+"^{commit}",check=False).returncode==0
def ancestor(a,b):
    r=git("merge-base","--is-ancestor",a,b,check=False)
    if r.returncode not in (0,1): raise RuntimeError(r.stderr)
    return r.returncode==0
def fetch(repo, refs):
    if not re.fullmatch(r"[\w.-]+/[\w.-]+",repo): raise ValueError("invalid repo")
    git("-c","protocol.file.allow=never","fetch","--no-tags","--no-write-fetch-head","https://github.com/"+repo+".git",*refs,timeout=600)
def patchids(rev_args):
    # No external diff or textconv; candidate trees are never executed.
    p=subprocess.Popen(["git","--git-dir="+str(GIT),"log","--no-merges","--format=medium","--no-ext-diff","--no-textconv","-p",*rev_args],stdout=subprocess.PIPE,stderr=subprocess.DEVNULL)
    try:
        q=subprocess.run(["git","patch-id","--stable"],stdin=p.stdout,capture_output=True,text=True,timeout=900,check=True)
        p.stdout.close()
        if p.wait(timeout=30): raise RuntimeError("git log failed")
        return {commit:patch for patch,commit in (line.split() for line in q.stdout.splitlines())}
    finally:
        if p.poll() is None: p.kill(); p.wait()
def main():
    root,_=api("/repos/"+ROOT)
    if not root: raise RuntimeError("root metadata unavailable")
    rootid=root["id"]; discovered={}; visited=set(); queue=deque([(rootid,ROOT)]); fork_lists={}; root_first_ids=set(); missing=[]
    while queue:
        pid,parent=queue.popleft()
        if pid in visited: continue
        visited.add(pid)
        # ID endpoint survives rename and avoids a name race.
        items,ok=pages("/repositories/"+str(pid)+"/forks?sort=oldest")
        fork_lists[pid]=ok
        if pid==rootid: root_first_ids={r["id"] for r in items}
        for item in items:
            rid=item["id"]; name=item["full_name"]
            if rid==rootid: continue
            if rid not in discovered:
                discovered[rid]=item
                queue.append((rid,name))
    # Full metadata establishes parent/source (list nesting is not authoritative).
    repos=[]; refs=[]; branch_ok={}
    for rid,item in sorted(discovered.items()):
        name=item["full_name"]; meta,_=api("/repositories/"+str(rid),record_error=False)
        if not meta: meta,_=api("/repos/"+name,record_error=False)
        if not meta or meta.get("id")!=rid:
            fail("metadata",name,"missing or changed repository ID "+str(rid)); missing.append((rid,name,"inaccessible",None,None,item.get("default_branch",""),"",False)); continue
        name=meta["full_name"]
        source=(meta.get("source") or {}).get("id"); parent=(meta.get("parent") or {}).get("id")
        relation="direct" if source==rootid and parent==rootid else "indirect" if source==rootid and parent else "unverified"
        if relation=="unverified": fail("relation",name,"source/parent not verified")
        branches,ok=pages("/repositories/"+str(rid)+"/branches")
        branch_ok[name]=ok
        branch_map={b["name"]:b["commit"]["sha"] for b in branches}
        default=meta["default_branch"]; head=branch_map.get(default,"")
        if not head: fail("default",name,default)
        repos.append((rid,name,relation,parent,source,default,head,ok))
        if relation!="unverified":
            refs.extend((rid,name,b,sha,b==default) for b,sha in sorted(branch_map.items()))
    csvout("census.csv",["repository_id","repo","relation","parent_id","source_id","default_branch","head_sha","branch_pages_complete"],repos+missing)
    csvout("refs.csv",["repo_id","repo","branch","sha","default"],refs)
    root_end,_=api("/repos/"+ROOT)
    root_again,root_again_ok=pages("/repos/"+ROOT+"/forks?sort=oldest")
    end_ids={r["id"] for r in root_again}
    if not root_again_ok or end_ids!=root_first_ids or root.get("forks_count")!=(root_end or {}).get("forks_count"):
        fail("drift",ROOT,"root population changed or repeat incomplete")
    prs,prs_ok=pages("/repos/"+ROOT+"/pulls?state=all&sort=created&direction=asc")
    subprocess.run(["git","init","--bare",str(GIT)],check=True,capture_output=True)
    # All advertised upstream heads/tags, not PR refs; main pin checked separately.
    fetch(ROOT,["+refs/heads/*:refs/upstream/heads/*","+refs/tags/*:refs/upstream/tags/*"])
    if not exists(PIN): fetch(ROOT,[PIN])
    # Snapshot all upstream refs separately; annotated tags peel to commits.
    if not exists(PIN): raise RuntimeError("pinned upstream unavailable")
    upstream_refs=git("for-each-ref","--format=%(refname) %(objectname)","refs/upstream").stdout
    (RAW/"upstream-refs.txt").write_text(upstream_refs)
    upstream_tips=[]
    for line in upstream_refs.splitlines():
        ref,sha=line.split()
        if exists(sha): upstream_tips.append(git("rev-parse",sha+"^{commit}").stdout.strip())
    upstream_tips=list(dict.fromkeys([PIN,*upstream_tips]))
    upstream_commits=set(git("rev-list",*upstream_tips,timeout=600).stdout.splitlines())
    main_commits=set(git("rev-list",PIN,timeout=600).stdout.splitlines())
    (RAW/"upstream-commits.txt").write_text("\n".join(sorted(upstream_commits))+"\n")
    upstream_patches=set(patchids(upstream_tips).values())
    main_patches=set(patchids([PIN]).values())
    merged=defaultdict(list)
    for p in prs:
        if p.get("merged_at") and p.get("merge_commit_sha") in main_commits:
            h=(p.get("head") or {}).get("sha")
            if h: merged[h].append(p["number"])
    grouped=defaultdict(list)
    for ref in refs: grouped[ref[3]].append(ref)
    missing_by_repo=defaultdict(list)
    for sha,rows in grouped.items():
        if not exists(sha): missing_by_repo[rows[0][1]].append(sha)
    for repo,shas in missing_by_repo.items():
        for i in range(0,len(shas),25):
            try: fetch(repo,shas[i:i+25])
            except (subprocess.SubprocessError,ValueError) as e:
                fail("fetch",repo,type(e).__name__)
    rows=[]; candidates=[]; patch_cache={}
    for sha,members in sorted(grouped.items()):
        rep=members[0]; status="uncompared"; ahead=behind=0; base=""; files=""; unique=""; equivalent=""; merge_ids=";".join(map(str,merged.get(sha,[])))
        try:
            if not exists(sha): raise RuntimeError("commit unavailable")
            if sha in main_commits: status="main_reachable"
            elif sha in upstream_commits: status="other_upstream_ref_reachable_not_main"
            else:
                mb=git("merge-base",PIN,sha,check=False)
                if mb.returncode==1: status="unrelated_history"
                elif mb.returncode: raise RuntimeError(mb.stderr)
                else:
                    base=mb.stdout.strip()
                    behind,ahead=map(int,git("rev-list","--left-right","--count",PIN+"..."+sha).stdout.split())
                    delta=git("diff","--no-ext-diff","--no-textconv","--name-only","-z",base,sha).stdout
                    (RAW/(sha+".files.txt")).write_text(delta)
                    files=len([x for x in delta.split("\0") if x])
                    commits=git("rev-list",sha,"--not",PIN).stdout.splitlines()
                    todo=[x for x in commits if x not in patch_cache]
                    # Cache per commit, avoid repeated work for shared histories.
                    for i in range(0,len(todo),100):
                        for x in todo[i:i+100]:
                            d=patchids(["--no-walk",x])
                            patch_cache[x]=d.get(x)
                    ids=[patch_cache[x] for x in commits]
                    unique=sum(x is not None and x not in upstream_patches for x in ids)
                    equivalent=sum(x is not None and x in main_patches for x in ids)
                    other_equivalent=sum(x is not None and x in upstream_patches and x not in main_patches for x in ids)
                    unknown=sum(x is None for x in ids)
                    status="graph_delta_review" if unique or unknown or other_equivalent else "patch_equivalent_review"
                    if merge_ids: status+="_merged_pr_head"
                    candidates.append((sha,rep[1],rep[2],ahead,files,unique,equivalent,other_equivalent,unknown,status,merge_ids))
        except (RuntimeError,ValueError,subprocess.SubprocessError) as e:
            fail("compare",sha,type(e).__name__+": "+str(e)[:250]); status="uncompared"
        rows.append((sha,rep[1],rep[2],len(members),sum(x[4] for x in members),status,ahead,behind,base,files,unique,equivalent,merge_ids))
    csvout("unique-heads.csv",["sha","repo","branch","ref_count","default_count","status","ahead_main","behind_main","merge_base","full_file_count","unique_patch_count","equivalent_patch_count","merged_pr_ids"],rows)
    csvout("unmerged-candidates.csv",["sha","repo","branch","ahead","full_file_count","unique_patches","equivalent_main_patches","equivalent_other_upstream_patches","unclassified_commits","status","merged_pr_ids"],candidates)
    complete=not ERRORS and all(fork_lists.values()) and all(branch_ok.values()) and prs_ok
    return dict(state="MECHANICAL_COMPLETE_SEMANTIC_REVIEW_PENDING" if complete else "PARTIAL",official_census_complete=all(fork_lists.values()) and not any(e["stage"] in ("api","metadata","relation","drift","pagination") for e in ERRORS),root_listing_unique_ids=len(root_first_ids),root_repeat_unique_ids=len(end_ids),root_listing_stable=end_ids==root_first_ids,inaccessible_ids=[r[0] for r in missing],root_start_count=root.get("forks_count"),root_end_count=(root_end or {}).get("forks_count"),repository_ids=len(discovered),direct=sum(r[2]=="direct" for r in repos),indirect=sum(r[2]=="indirect" for r in repos),branch_refs=len(refs),unique_heads=len(grouped),compared=sum(r[5]!="uncompared" for r in rows),uncompared=sum(r[5]=="uncompared" for r in rows),upstream_commits=len(upstream_commits),upstream_prs=len(prs),merged_pr_heads_reachable=len(merged),candidates=len(candidates),head_status=dict(__import__("collections").Counter(r[5] for r in rows)),full_diffs_ge300=sum(int(r[4])>=300 for r in candidates),fork_endpoints_complete=sum(fork_lists.values()),fork_endpoints_attempted=len(fork_lists),branch_endpoints_complete=sum(branch_ok.values()),pr_pages_complete=prs_ok)

try:
    summary=main()
except Exception as e:
    fail("fatal","runner",type(e).__name__+": "+str(e)[:500])
    summary={"state":"PARTIAL_FATAL","official_census_complete":False}
finally:
    summary.update(started=started,ended=dt.datetime.now(dt.timezone.utc).isoformat(),r10_sha=R10,upstream_main_sha=PIN,requests=requests,errors=ERRORS)
    (OUT/"coverage.json").write_text(json.dumps(summary,indent=2)+"\n")
    with (OUT/"SHA256SUMS").open("w") as f:
        for p in sorted(OUT.rglob("*")):
            if p.is_file() and p.name!="SHA256SUMS":
                f.write(hashlib.sha256(p.read_bytes()).hexdigest()+"  "+str(p.relative_to(OUT))+"\n")
    print(json.dumps(summary,ensure_ascii=False))
sys.exit(1 if ERRORS else 0)
