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
# Run 1 predates explicit inaccessible rows. Reconstruct tombstones ONLY
# from authenticated raw root-list evidence, retaining unknown parent/source.
if len(repos)<cov["repository_ids"]:
    observed={r["repository_id"] for r in repos}
    missing={}
    for line in (evidence/"raw"/"requests.jsonl").read_text().splitlines():
        request=json.loads(line)
        if not request["path"].startswith("/repos/ViceVerse-cz/Serein/forks?"): continue
        for item in json.loads((evidence/"raw"/request["file"]).read_text()):
            rid=str(item["id"])
            if rid not in observed:
                missing[rid]={"repository_id":rid,"repo":item["full_name"],"relation":"inaccessible","parent_id":"","source_id":"","default_branch":item.get("default_branch",""),"head_sha":"","branch_pages_complete":"False"}
    assert len(repos)+len(missing)==cov["repository_ids"]
    repos.extend(missing.values())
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
# Path-based categories are screening hints, not proof of source semantics.
def categories(paths):
    groups=set()
    for p in paths:
        p=p.lower()
        if re.search(r"(avatar|image|texture|resample|media_cache|image_cache)",p): groups.add("images")
        if re.search(r"(cache|memory|alloc|perf|bench)",p): groups.add("memory_perf")
        if re.search(r"(audio|microphone|voice|sound)",p): groups.add("audio")
        if re.search(r"(video|nvenc|screen|capture|codec)",p): groups.add("video")
        if re.search(r"(extension|plugin|sdk|decoration)",p): groups.add("sdk_mod")
        if re.search(r"(translat|locale|i18n|\.ftl$)",p): groups.add("translation_localization")
        if re.search(r"(ime|composer|keyboard|keybind|font|winit|egui)",p): groups.add("ime_text_ui")
        if re.search(r"(diagnostic|tracing|logging|crash|watch|reconnect|retry|test)",p): groups.add("diagnostic_stability")
        if re.search(r"(auth|fingerprint|token|captcha|restrict|privacy|session)",p): groups.add("security_review")
        if re.search(r"(design|theme|palette|motion|render|viewport|gpu)",p): groups.add("render_ui")
    return ";".join(sorted(groups)) or "other"
for r in candidates:
    raw=(evidence/"raw"/(r["sha"]+".files.txt")).read_text()
    paths=[p for p in raw.split("\0") if p] if "\0" in raw else [l.split("\t")[-1] for l in raw.splitlines() if l]
    assert len(paths)==int(r["full_file_count"])
    r["path_triage"]=categories(paths)
    r["path_scope"]="packaging_brand_only_possible" if paths and all(p.startswith((".github/","assets/brand/","packaging/","docs/","themes/")) or p in ("README.md","LICENSE","AGENTS.md") for p in paths) else "runtime_or_mixed_review"
    r["r10_status"]=old_heads.get(r["sha"],{}).get("status","new_sha")
    reviewed={
        "febc36bf6117c136cba801a069544f6a0b6918ba":"source_triaged_notification_route",
        "e6bc5285b704570ee103277553218e8eeb29c555":"source_triaged_defer_upload",
        "3b60f1f1bba3c56c49a916bb7dea113a90deaf88":"source_triaged_motion_material",
        "a75239e4aa1c087842e4b904a97730a03173570c":"source_triaged_reject_updater",
        "349003f0e9576dbfeee3b331b06c923e2084fbd0":"source_triaged_desktop_island",
        "5bec49ac23ebe55739480604c3e8edbad3b79dcc":"source_triaged_wait_upstream_nvenc",
        "b5a82bb8d68a3d40a22f01b0a4414df9cb910dde":"source_triaged_resampling",
        "273dbb7ee581cfe71d768a150be80d1089777b52":"source_triaged_microphone",
        "7dae4648d6edd6fd1c508a2519e946d2b0b890a4":"source_triaged_decorations",
        "971708a574e888dfbba30ec3bdebf462f2f79db1":"source_triaged_translation",
        "17a8491f32557816c8b21f0cc58d310d6fb1e6ca":"source_triaged_no_port_tick",
        "2ba2a6c42bdefd95b3fe3c919248de41648d7225":"source_triaged_partial_ime",
        "c205812d38500e87237acff77a5a9c79bb65c305":"source_triaged_partial_cache",
        "1b1aea533aa0578ae0f02241a98c498dd0a6fa27":"source_triaged_defer_gpu",
    }
    r["semantic_status"]=reviewed.get(r["sha"],"source_review_required" if r["sha"] in new_heads else "reuse_R10_semantic_review_pending")
previous=json.loads((dest/"coverage.json").read_text())
previous_id=int(previous.get("artifact",{}).get("run_id",0))
if previous_id>int(run_id) and previous.get("unique_heads",0)>=cov["unique_heads"]:
    print("Newer non-regressed verified evidence already published; no changes")
    sys.exit(0)
if previous_id and cov["unique_heads"]<previous.get("unique_heads",0):
    raise RuntimeError("refuse to replace greater observed head coverage with regression")
write(dest/"census.csv",repos)
write(dest/"unique-heads.csv",heads)
write(dest/"unmerged-candidates.csv",candidates)
summary=dict(cov)
summary.update(artifact={"run_id":int(run_id),"id":int(artifact_id),"zip_sha256":digest,"manifest_entries_verified":len(manifest),"manifest_sha256":hashlib.sha256((evidence/"SHA256SUMS").read_bytes()).hexdigest()},r10_reconciliation={"new_repository_names":[r["repo"] for r in new_repos],"new_sha_count":len(new_heads),"removed_sha_count":len(removed_heads),"r10_capped_sha_count":len(capped),"r10_capped_sha_present":len(cap_rows),"r10_capped_sha_full_diff":sum(bool(r["full_file_count"]) for r in cap_rows),"r10_capped_sha_missing":sorted(capped-{r["sha"] for r in cap_rows}),"new_heads":[{k:r[k] for k in ("sha","repo","branch","status","full_file_count")} for r in heads if r["sha"] in new_heads]})
summary["path_triage_counts"]=dict(collections.Counter(k for r in candidates for k in r["path_triage"].split(";")))
summary["path_scope_counts"]=dict(collections.Counter(r["path_scope"] for r in candidates))
summary["source_triage_counts"]=dict(collections.Counter(r["semantic_status"] for r in candidates))
summary["patch_count_contract"]="main_and_other_ref_separate" if "root_listing_unique_ids" in cov else "first_run_provisional_all_upstream_refs_excluded"
summary["semantic_closure"]=False
summary["state"]="PARTIAL_SEMANTIC_REVIEW_PENDING" if not cov["errors"] else "PARTIAL_WITH_ACQUISITION_ERRORS"
(dest/"coverage.json").write_text(json.dumps(summary,ensure_ascii=False,indent=2)+"\n")
print(json.dumps(summary,ensure_ascii=False))
