#!/usr/bin/env python3
"""Verify the immutable Phase 0 source snapshot, not production safety."""
from pathlib import Path
import json, subprocess, sys
root = Path(__file__).resolve().parents[2]
def git(*args):
    return subprocess.check_output(["git", *args], cwd=root)
def load(name):
    return json.loads((root/"research/integration"/name).read_text(encoding="utf-8"))
rows = load("source-files-part1.json") + load("source-files-part2.json")
prs = load("source-prs.json")
assert len(rows)==620 and len({r["destination"] for r in rows})==620
expected = {p["pr"]: p["head"] for p in prs if p["disposition"]=="ARCHIVED_INTEGRATED_SNAPSHOT"}
assert set(expected)==set(range(1,20))-{11}
assert {r["pr"] for r in rows}==set(expected)
actual = {}
for record in git("ls-tree","-r","-z","HEAD").split(b"\0"):
    if record:
        meta, path = record.split(b"\t",1)
        mode, kind, sha = meta.decode().split()
        actual[path.decode()] = (mode,kind,sha)
for row in rows:
    assert row["head"]==expected[row["pr"]]
    assert actual.get(row["destination"])==(row["mode"],"blob",row["sha"]), row
    assert row["source"]==row["destination"] or row["destination"].startswith("research/archive/workflows/")
assert sum(r["source"]!=r["destination"] for r in rows)==24
assert len([n for n in actual if n.startswith(".github/workflows/")])==1
for sha in expected.values():
    subprocess.run(["git","merge-base","--is-ancestor",sha,"HEAD"],cwd=root,check=True)
print(json.dumps({"snapshot_blobs":len(rows),"archived_workflows":24,"integrated_prs":len(expected),"active_exception":11,"head":git("rev-parse","HEAD").decode().strip(),"status":"PASS"},indent=2))
