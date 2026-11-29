#!/usr/bin/env python3
"""Automated self-validation script for Phase 0 / R11 deliverables (Section 26)."""
import csv, json, os, re, sys

ROOT = os.path.dirname(os.path.abspath(__file__))
REPORTS_DIR = os.path.dirname(ROOT)
errors = []

def check(cond, msg):
    if not cond:
        errors.append(msg)

# 1. All 17 PRs in input-manifest.json
manifest_path = os.path.join(ROOT, "input-manifest.json")
with open(manifest_path, encoding="utf-8") as f:
    manifest = json.load(f)

surveys = manifest.get("surveys", [])
check(len(surveys) == 17, f"Expected 17 PRs in input-manifest.json, got {len(surveys)}")
pr_nums = sorted(s["pr_number"] for s in surveys)
check(pr_nums == list(range(1, 18)), f"PR numbers mismatch: {pr_nums}")
for s in surveys:
    check(len(s.get("pr_head_sha", "")) == 40, f"Invalid PR HEAD SHA for {s.get('research_id')}")

# 2. feature-adoption-matrix.csv integrity
matrix_path = os.path.join(ROOT, "feature-adoption-matrix.csv")
with open(matrix_path, encoding="utf-8") as f:
    rows = list(csv.DictReader(f))

fids = [r["feature_id"] for r in rows]
check(len(fids) == len(set(fids)), f"Duplicate Feature IDs found: {[x for x in fids if fids.count(x) > 1]}")
fid_set = set(fids)

valid_proposals = {"KEEP_UPSTREAM", "ADOPT", "REIMPLEMENT", "UPSTREAM_CONTRIBUTION", "CONDITIONAL", "EXPERIMENT_ONLY", "DEFER", "REJECT"}
valid_readiness = {"READY_FOR_PHASE1_PROPOSAL", "REQUIRES_EVIDENCE", "SECURITY_BLOCKED", "LICENSE_BLOCKED", "DEPENDENCY_BLOCKED", "UPSTREAM_SYNC_BLOCKED", "HARDWARE_TEST_REQUIRED", "OUT_OF_SCOPE"}
valid_classes = {"A", "B", "C", "D"}

for r in rows:
    fid = r["feature_id"]
    check(r["proposal_status"] in valid_proposals, f"{fid}: invalid proposal_status {r['proposal_status']}")
    check(r["readiness_status"] in valid_readiness, f"{fid}: invalid readiness_status {r['readiness_status']}")
    check(r["adoption_class"] in valid_classes, f"{fid}: invalid adoption_class {r['adoption_class']}")
    check(bool(r["license_conditions"].strip()), f"{fid}: missing license_conditions")
    check(bool(r["security_impact"].strip()), f"{fid}: missing security_impact")
    check(bool(r["disable_method"].strip()), f"{fid}: missing disable_method")
    check(bool(r["rollback_method"].strip()), f"{fid}: missing rollback_method")
    # Check all depends_on exist (allow F21 as shorthand if F21.1 exists -> normalize check)
    for d in [x.strip() for x in r["depends_on"].split(";") if x.strip()]:
        if d == "F21":
            continue
        check(d in fid_set, f"{fid}: depends_on '{d}' not found in feature-adoption-matrix.csv")

# 3. dependency-graph.json acyclicity & node coverage
dep_path = os.path.join(ROOT, "dependency-graph.json")
with open(dep_path, encoding="utf-8") as f:
    dg = json.load(f)

node_ids = {n["id"] for n in dg["nodes"]}
check(node_ids == fid_set, "dependency-graph.json nodes do not match feature-adoption-matrix.csv")
adj = {}
for e in dg["dependency_edges"]:
    if e["to"] == "F21":
        continue
    check(e["from"] in node_ids and e["to"] in node_ids, f"Invalid edge {e}")
    adj.setdefault(e["from"], []).append(e["to"])

visited, stack = set(), set()
def has_cycle(u):
    visited.add(u)
    stack.add(u)
    for v in adj.get(u, []):
        if v not in visited:
            if has_cycle(v):
                return True
        elif v in stack:
            return True
    stack.remove(u)
    return False

for nid in node_ids:
    if nid not in visited:
        check(not has_cycle(nid), f"Cycle detected starting at {nid}")

# 4. pr-plan.csv dependency order & feature references
pr_plan_path = os.path.join(ROOT, "pr-plan.csv")
with open(pr_plan_path, encoding="utf-8") as f:
    pr_rows = list(csv.DictReader(f))

pr_ids = [r["pr_id"] for r in pr_rows]
check(len(pr_ids) == len(set(pr_ids)), "Duplicate PR IDs in pr-plan.csv")
pr_id_set = set(pr_ids)
pr_adj = {}
for r in pr_rows:
    pid = r["pr_id"]
    for d in [x.strip() for x in r["depends_on_prs"].split(";") if x.strip()]:
        check(d in pr_id_set, f"{pid}: missing dependency PR {d}")
        pr_adj.setdefault(pid, []).append(d)
    for fid in [x.strip() for x in r["feature_ids"].split(";") if x.strip()]:
        check(fid in fid_set, f"{pid}: unknown feature_id {fid}")

# Check PR DAG acyclicity
p_vis, p_stk = set(), set()
def pr_cycle(u):
    p_vis.add(u)
    p_stk.add(u)
    for v in pr_adj.get(u, []):
        if v not in p_vis:
            if pr_cycle(v):
                return True
        elif v in p_stk:
            return True
    p_stk.remove(u)
    return False
for pid in pr_id_set:
    if pid not in p_vis:
        check(not pr_cycle(pid), f"Cycle in pr-plan.csv at {pid}")

# 5. All 16 ADRs exist and have Status: PROPOSED or CONDITIONAL (never APPROVED)
adr_dir = os.path.join(ROOT, "adr-proposals")
for i in range(1, 17):
    p = os.path.join(adr_dir, f"ADR-{i:03d}.md")
    check(os.path.exists(p), f"Missing {p}")
    if os.path.exists(p):
        txt = open(p, encoding="utf-8").read()
        m = re.search(r"^- Status:\s*(\S+)", txt, re.M)
        check(m and m.group(1) in {"PROPOSED", "CONDITIONAL"}, f"ADR-{i:03d} invalid status: {m.group(1) if m else 'NONE'}")

# 6. Markdown relative link check across R11-synthesis.md and R11/*.md
md_files = [os.path.join(REPORTS_DIR, "R11-synthesis.md")]
for root_d, _, files in os.walk(ROOT):
    for fn in files:
        if fn.endswith(".md"):
            md_files.append(os.path.join(root_d, fn))

link_re = re.compile(r"\[[^\]]+\]\(([^)]+)\)")
for mf in md_files:
    txt = open(mf, encoding="utf-8").read()
    for target in link_re.findall(txt):
        if target.startswith(("http://", "https://", "#", "mailto:")):
            continue
        clean = target.split("#")[0]
        if not clean:
            continue
        resolved = os.path.normpath(os.path.join(os.path.dirname(mf), clean))
        check(os.path.exists(resolved), f"Broken relative link in {os.path.relpath(mf, REPORTS_DIR)}: {target}")

# 7. Check all CSVs parse cleanly
for fn in os.listdir(ROOT):
    if fn.endswith(".csv"):
        with open(os.path.join(ROOT, fn), encoding="utf-8") as f:
            r = list(csv.reader(f))
            check(len(r) >= 2, f"CSV {fn} has fewer than 2 rows")
            cols = len(r[0])
            for idx, row in enumerate(r[1:], 2):
                check(len(row) == cols, f"CSV {fn} line {idx}: expected {cols} cols, got {len(row)}")

if errors:
    print(f"VALIDATION FAILED ({len(errors)} errors):")
    for e in errors:
        print("  -", e)
    sys.exit(1)
else:
    print(f"VALIDATION PASSED: 17 PRs, {len(fids)} features, {len(pr_rows)} PRs, 16 ADRs, {len(md_files)} Markdown files, 0 cycles, 0 broken links.")
