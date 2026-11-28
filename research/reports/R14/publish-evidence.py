#!/usr/bin/env python3
"""Validate raw runner evidence and publish only compact R14 research tables."""
import csv, json, hashlib, pathlib, sys, collections, re

evidence, old, dest = map(pathlib.Path, sys.argv[1:4])
run_id, artifact_id, digest = sys.argv[4:7]
assert re.fullmatch(r"[0-9]+",run_id) and re.fullmatch(r"[0-9]+",artifact_id)
assert re.fullmatch(r"[0-9a-f]{64}",digest)
def read(path):
    with path.open(newline="",encoding="utf-8") as f: return list(csv.DictReader(f))
def write(path, rows, fieldnames=None):
    assert rows or fieldnames
    with path.open("w",newline="",encoding="utf-8") as f:
        w=csv.DictWriter(f,fieldnames=fieldnames or list(rows[0]),lineterminator="\n");w.writeheader();w.writerows(rows)
manifest={}
for line in (evidence/"SHA256SUMS").read_text().splitlines():
    h,name=line.split("  ",1)
    p=pathlib.PurePosixPath(name)
    assert not p.is_absolute() and ".." not in p.parts and name not in manifest
    assert re.fullmatch(r"[0-9a-f]{64}",h)
    assert hashlib.sha256((evidence/name).read_bytes()).hexdigest()==h
    manifest[name]=h
assert set(manifest)=={str(p.relative_to(evidence)) for p in evidence.rglob("*") if p.is_file() and p.name!="SHA256SUMS"}
cov=json.loads((evidence/"coverage.json").read_text())
assert cov["r10_sha"]=="dc9baefda3e62f186c89b9ebeb909015e507d342"
assert cov["upstream_main_sha"]=="6d1fa13f776545492a0250ca3973c54890d8a286"
repos=read(evidence/"census.csv"); heads=read(evidence/"unique-heads.csv"); candidates=read(evidence/"unmerged-candidates.csv"); refs=read(evidence/"refs.csv")
assert len(repos)==len({r["repository_id"] for r in repos})==cov["repository_ids"]
assert len(heads)==len({r["sha"] for r in heads})==cov["unique_heads"]
assert len(refs)==cov["branch_refs"]
assert {r["sha"] for r in refs}=={r["sha"] for r in heads}
assert len(candidates)==cov["candidates"] and {r["sha"] for r in candidates}<={r["sha"] for r in heads}
assert sum(int(r["ref_count"]) for r in heads)==len(refs)
assert len({(r["repo_id"],r["branch"]) for r in refs})==len(refs)
assert {r["repo_id"] for r in refs}<={r["repository_id"] for r in repos}
old_heads={r["head_sha"]:r for r in read(old/"branch-sha-inventory.csv")}
old_repos={r["repo_url"].removeprefix("https://github.com/").lower() for r in read(old/"fork-inventory.csv") if r["relation"].startswith(("direct","indirect"))}
new_heads={r["sha"] for r in heads}-set(old_heads)
removed_heads=set(old_heads)-{r["sha"] for r in heads}
new_repos=[r for r in repos if r["repo"].lower() not in old_repos]
capped={s for s,r in old_heads.items() if r["files_returned"]=="300"}
cap_rows=[r for r in heads if r["sha"] in capped]
for r in heads:
    r["r10_status"]=old_heads.get(r["sha"],{}).get("status","new_sha")
    r["r10_files_returned"]=old_heads.get(r["sha"],{}).get("files_returned","")
for r in candidates:
    r["r10_status"]=old_heads.get(r["sha"],{}).get("status","new_sha")
    r["semantic_status"]="source_review_required" if r["sha"] in new_heads else "reuse_R10_semantic_review_pending"
write(dest/"census.csv",repos)
write(dest/"unique-heads.csv",heads)
write(dest/"unmerged-candidates.csv",candidates)
summary=dict(cov)
summary.update(artifact={"run_id":int(run_id),"id":int(artifact_id),"zip_sha256":digest,"manifest_entries_verified":len(manifest),"manifest_sha256":hashlib.sha256((evidence/"SHA256SUMS").read_bytes()).hexdigest()},r10_reconciliation={"new_repository_names":[r["repo"] for r in new_repos],"new_sha_count":len(new_heads),"removed_sha_count":len(removed_heads),"r10_capped_sha_count":len(capped),"r10_capped_sha_present":len(cap_rows),"r10_capped_sha_full_diff":sum(bool(r["full_file_count"]) for r in cap_rows),"r10_capped_sha_missing":sorted(capped-{r["sha"] for r in cap_rows}),"new_heads":[{k:r[k] for k in ("sha","repo","branch","status","full_file_count")} for r in heads if r["sha"] in new_heads]})
summary["semantic_closure"]=False
summary["state"]="PARTIAL_SEMANTIC_REVIEW_PENDING" if not cov["errors"] else "PARTIAL_WITH_ACQUISITION_ERRORS"
(dest/"coverage.json").write_text(json.dumps(summary,ensure_ascii=False,indent=2)+"\n")
print(json.dumps(summary,ensure_ascii=False))
