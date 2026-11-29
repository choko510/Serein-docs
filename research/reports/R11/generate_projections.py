#!/usr/bin/env python3
"""Deterministic, strictly idempotent projection generator from canonical-plan.json (R12D-06/07/08)."""
import csv, json, pathlib

ROOT = pathlib.Path(__file__).resolve().parent
p = json.loads((ROOT / "canonical-plan.json").read_text(encoding="utf-8"))

F = {x["id"]: x for x in p["features"]}
P = {x["id"]: x for x in p["prs"]}
M = {x["id"]: x for x in p["milestones"]}

# 1. Regenerate feature-adoption-matrix.csv canonical columns
fam_path = ROOT / "feature-adoption-matrix.csv"
with open(fam_path, encoding="utf-8", newline="") as f:
    reader = csv.DictReader(f)
    fam_fields = list(reader.fieldnames)
    fam_rows = list(reader)

for r in fam_rows:
    cf = F[r["feature_id"]]
    r["depends_on"] = ";".join(cf["depends_on"])
    if "requirement_ids" in r:
        r["requirement_ids"] = ";".join(cf["requirements"])
    r["related_adr"] = ";".join(cf["adrs"])
    r["proposal_status"] = cf["proposal"]

with open(fam_path, "w", encoding="utf-8", newline="") as f:
    w = csv.DictWriter(f, fieldnames=fam_fields)
    w.writeheader()
    w.writerows(fam_rows)

# 2. Regenerate pr-plan.csv from canonical-plan.json
pr_path = ROOT / "pr-plan.csv"
with open(pr_path, encoding="utf-8", newline="") as f:
    reader = csv.DictReader(f)
    old_pr_fields = list(reader.fieldnames)
    old_prs = {r["pr_id"]: r for r in reader}

pr_fields = list(old_pr_fields)
for extra_col in ("profile_tier", "topic_allowed_paths", "integrator_owned_paths", "postconditions"):
    if extra_col not in pr_fields:
        pr_fields.append(extra_col)

new_pr_rows = []
for q in p["prs"]:
    pid = q["id"]
    base = dict(old_prs.get(pid, {k: "" for k in pr_fields}))
    for k in pr_fields:
        base.setdefault(k, "")
    base["pr_id"] = pid
    base["mode"] = q["mode"]
    base["phase"] = f"Phase {q['phase']}"
    base["profile_tier"] = q.get("profile_tier", "")
    base["title"] = q.get("title", base.get("title", ""))
    base["feature_ids"] = ";".join(q["features"])
    if "adr_ids" in base:
        base["adr_ids"] = ";".join(q.get("adrs", []))
    base["prepare_after"] = ";".join(q["prepare_after"])
    base["depends_on_prs"] = ";".join([d for d in q["integrate_after"] if d in P])
    base["depends_on_milestones"] = ";".join([d for d in q["integrate_after"] if d in M])
    base["acceptance_gate_ids"] = ";".join(q["gates"])
    base["postconditions"] = ";".join(q.get("postconditions", q["gates"]))
    base["shared_resources"] = ";".join(q["resources"])
    base["topic_allowed_paths"] = ";".join(q["topic_allowed_paths"])
    base["integrator_owned_paths"] = ";".join(q["integrator_owned_paths"])
    base["allowed_paths"] = ";".join(q["allowed_paths"])
    new_pr_rows.append(base)

with open(pr_path, "w", encoding="utf-8", newline="") as f:
    w = csv.DictWriter(f, fieldnames=pr_fields, extrasaction="ignore")
    w.writeheader()
    w.writerows(new_pr_rows)

# 3. Regenerate dependency-graph.json
dg_path = ROOT / "dependency-graph.json"
dg = json.loads(dg_path.read_text(encoding="utf-8"))
dg["schema_version"] = "3.0"
dg["policy_version"] = p["policy_version"]
dg["nodes"] = [
    {"id": f["id"], "mode": f["mode"], "profile_tier": f.get("profile_tier", ""), "proposal": f["proposal"]}
    for f in p["features"]
]
dg["node_count"] = len(dg["nodes"])
dg["dependency_edges"] = [
    {"from": f["id"], "to": d, "type": "hard_dependency"}
    for f in p["features"] for d in f["depends_on"]
]
dg["edge_count"] = len(dg["dependency_edges"])
dg_path.write_text(json.dumps(dg, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")

# 4. Regenerate shared-resource-ownership.csv
sro_path = ROOT / "shared-resource-ownership.csv"
rule_map = {x["resource_id"]: ";".join(x["path_patterns"]) for x in p["resource_derivation_rules"]}
with open(sro_path, "w", encoding="utf-8", newline="") as f:
    w = csv.writer(f)
    w.writerow(["id", "owner", "paths", "lease", "critical_section_policy"])
    for r in p["resources"]:
        rid = r["id"]
        w.writerow([
            rid,
            r["owner"],
            rule_map.get(rid, ""),
            "short-lived token-fenced lease: (base_sha, policy_version, manifest_digest, sorted_resources, expiry > now, fencing_token); fenced on drift or reacquire",
            "topic branches prepare & run slow CI without holding lock; serial integrator acquires atomic lease for integration/lockfile update only"
        ])

# 5. Regenerate milestone-contracts.md
ms_lines = [
    f"# {p['policy_version']} — Milestone Contracts (Generated from canonical-plan.json — 未承認)",
    "",
    f"正本: [`canonical-plan.json`](canonical-plan.json) (`schema_version: {p['schema_version']}`, `policy_version: {p['policy_version']}`)。",
    "本ファイルは `generate_projections.py` により正本から決定論的に自動生成される。直接手編集しない。",
    "",
    "## 6 Milestones（通常プロファイル S1/X）",
    "| ID | Phase | 必須依存 (`requires`) | 必須ゲート (`gates`) | 意味 |",
    "|---|---:|---|---|---|"
]
for m in p["milestones"]:
    ms_lines.append(
        f"| {m['id']} | {m['phase']} | `{'; '.join(m['requires'])}` | `{'; '.join(m['gates'])}` | {m['meaning']} |"
    )

ms_lines += [
    "",
    "## プロファイル別境界 (`U / S0 / S1 / X / M / E`)",
    "- **`U`**: 研究用Pinned Upstream（製品PR 0件・昇格/公開禁止）。",
    "- **`S0`**: `M-03` 必須セキュリティ床（Phase 1–3のみ・Phase 9/11を含めず公開禁止）。",
    "- **`S1`**: 通常製品ベースライン（`S0` + `PR-901` + `PR-1101` + `PR-1102`、任意拡張要求は拒否）。",
    "- **`X`**: 拡張製品（`S1` + 選択された任意/条件付きバンドル。拡張PR選択時のみ `PR-401`/`M-04` を含む）。",
    f"- **`E` (緊急セキュリティリリース)**: `emergency_requires`: `{'; '.join(M['M-10']['emergency_requires'])}` / `emergency_gates`: `{'; '.join(M['M-10']['emergency_gates'])}`（セキュリティ/ライセンス免除0件、通常プロファイル復帰経路必須）。"
]
(ROOT / "milestone-contracts.md").write_text("\n".join(ms_lines) + "\n", encoding="utf-8")

# 6. Update source-to-feature-map.csv: default uncertain rows to COARSE_RELATED / UNVERIFIED_MAPPING (R12D-08, idempotent!)
s2f_path = ROOT / "source-to-feature-map.csv"
with open(s2f_path, encoding="utf-8", newline="") as f:
    reader = csv.DictReader(f)
    s2f_fields = list(reader.fieldnames)
    s2f_rows = list(reader)

for col in ("match_type", "candidate_verification_note"):
    if col not in s2f_fields:
        s2f_fields.append(col)

VERIFIED_EXACT = {"NS-13", "dsrp-Harness", "P00/P21", "P13", "SavageTheUnicorn/SereinModded"}
for r in s2f_rows:
    item = r.get("source_item_id", "")
    if "F09.1" in r.get("mapped_feature_ids", "") and "CONDITIONAL" in r.get("mapping_rationale", ""):
        r["mapping_rationale"] = r["mapping_rationale"].replace("CONDITIONAL admin residuals (F09.1)", "DEFER admin residuals (F09.1, per canonical-plan.json)")
    if item in VERIFIED_EXACT:
        r["match_type"] = "EXACT_SEMANTIC"
        r["candidate_verification_note"] = "Pinned source verified for design synthesis; runtime/rights closure checked at PR implementation gate"
    elif "Nivra-PR127" in item or "dsrp-Catalog" in item:
        r["match_type"] = "PARTIAL_CANDIDATE"
        r["candidate_verification_note"] = "Partial scope only; per-candidate source SHA/path/symbol/rights receipt required before implementation"
    else:
        r["match_type"] = "COARSE_RELATED"
        r["candidate_verification_note"] = "Unverified coarse mapping; exact per-candidate source SHA/path/symbol/contract/rights required before selected implementation (not a Phase 1 start blocker)"

with open(s2f_path, "w", encoding="utf-8", newline="") as f:
    w = csv.DictWriter(f, fieldnames=s2f_fields)
    w.writeheader()
    w.writerows(s2f_rows)

# 7. Idempotently update mod-backlog.csv (R12D-07/08: no duplicate append; memberCount/serverInfo -> NEEDS_RESEARCH)
mb_path = ROOT / "mod-backlog.csv"
with open(mb_path, encoding="utf-8", newline="") as f:
    reader = csv.DictReader(f)
    mb_fields = list(reader.fieldnames)
    mb_rows = list(reader)

TAG = "[R12D-08: scoped separately from PR-801 initial bundle; requires own candidate receipt]"
for r in mb_rows:
    if r["mod_name_or_group"] in ("memberCount", "serverInfo"):
        r["classification"] = "NEEDS_RESEARCH"
        # Strip any prior repeated R12C-10/R12D-08 tags idempotently
        base_note = r["notes"].split(" [R12C-10:")[0].split(" [R12D-08:")[0].strip()
        r["notes"] = f"{base_note} {TAG}"

with open(mb_path, "w", encoding="utf-8", newline="") as f:
    w = csv.DictWriter(f, fieldnames=mb_fields)
    w.writeheader()
    w.writerows(mb_rows)

print("Idempotent projections generated cleanly for", p["policy_version"])
