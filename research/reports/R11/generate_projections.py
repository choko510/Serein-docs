#!/usr/bin/env python3
"""Deterministic projection generator from canonical-plan.json (R12C-09 / R12C-10)."""
import csv, json, pathlib

ROOT = pathlib.Path(__file__).resolve().parent
p = json.loads((ROOT / "canonical-plan.json").read_text(encoding="utf-8"))

F = {x["id"]: x for x in p["features"]}
P = {x["id"]: x for x in p["prs"]}
M = {x["id"]: x for x in p["milestones"]}
G = {x["id"]: x for x in p["gates"]}
R = {x["id"]: x for x in p["resources"]}

# 1. Regenerate feature-adoption-matrix.csv canonical columns (preserving existing prose columns)
fam_path = ROOT / "feature-adoption-matrix.csv"
with open(fam_path, encoding="utf-8", newline="") as f:
    reader = csv.DictReader(f)
    fam_fields = list(reader.fieldnames)
    fam_rows = list(reader)

for r in fam_rows:
    fid = r["feature_id"]
    cf = F[fid]
    r["depends_on"] = ";".join(cf["depends_on"])
    if "requirement_ids" in r:
        r["requirement_ids"] = ";".join(cf["requirements"])
    r["related_adr"] = ";".join(cf["adrs"])
    r["proposal_status"] = cf["proposal"]

with open(fam_path, "w", encoding="utf-8", newline="") as f:
    w = csv.DictWriter(f, fieldnames=fam_fields)
    w.writeheader()
    w.writerows(fam_rows)

# 2. Regenerate pr-plan.csv from canonical-plan.json (including PR-108, PR-902, split topic/integrator paths)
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
    base["purpose"] = q.get("purpose", base.get("purpose", ""))
    base["feature_ids"] = ";".join(q["features"])
    if "adr_ids" in base:
        base["adr_ids"] = ";".join(q.get("adrs", []))
    base["prepare_after"] = ";".join(q["prepare_after"])
    dep_prs = [d for d in q["integrate_after"] if d in P]
    dep_ms = [d for d in q["integrate_after"] if d in M]
    base["depends_on_prs"] = ";".join(dep_prs)
    base["depends_on_milestones"] = ";".join(dep_ms)
    base["acceptance_gate_ids"] = ";".join(q["gates"])
    base["postconditions"] = ";".join(q.get("postconditions", q["gates"]))
    base["shared_resources"] = ";".join(q["resources"])
    base["topic_allowed_paths"] = ";".join(q["topic_allowed_paths"])
    base["integrator_owned_paths"] = ";".join(q["integrator_owned_paths"])
    base["allowed_paths"] = ";".join(q["allowed_paths"])
    if not base.get("forbidden_paths"):
        base["forbidden_paths"] = ";".join(q.get("forbidden_paths", []))
    if not base.get("new_crates"):
        base["new_crates"] = ";".join(q.get("new_crates", [])) or "なし"
    new_pr_rows.append(base)

with open(pr_path, "w", encoding="utf-8", newline="") as f:
    w = csv.DictWriter(f, fieldnames=pr_fields, extrasaction="ignore")
    w.writeheader()
    w.writerows(new_pr_rows)

# 3. Regenerate dependency-graph.json from canonical-plan.json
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

# 4. Regenerate shared-resource-ownership.csv from canonical-plan.json resource_derivation_rules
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
            "short-lived lease: (base_sha, policy_version, manifest_digest, sorted_resources, expiry); fenced on drift",
            "topic branches prepare & run slow CI without holding lock; serial integrator acquires short lease for atomic integration/lockfile update only"
        ])

# 5. Regenerate milestone-contracts.md directly from canonical-plan.json (fixes R12C-07/09 stale M-10 table!)
ms_lines = [
    "# R11-C — Milestone Contracts (Generated from canonical-plan.json — 未承認)",
    "",
    f"正本: [`canonical-plan.json`](canonical-plan.json) (`schema_version: {p['schema_version']}`, `policy_version: {p['policy_version']}`)。",
    "本ファイルは `generate_projections.py` により正本から自動生成される。直接手編集しない。",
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
    "## 緊急セキュリティリリースプロファイル E (`M-10` 緊急閉包)",
    f"- **`emergency_requires`**: `{'; '.join(M['M-10']['emergency_requires'])}`（`PR-901` 日本語IME UX・任意UX `PR-902`・任意拡張 `PR-401`/`PR-8xx` を逆閉包で撤回可能）",
    f"- **`emergency_gates`**: `{'; '.join(M['M-10']['emergency_gates'])}`（**セキュリティ・ライセンスゲートの免除は0件**。24h soak・ハードウェア最適化・IME一括ゲートのみ緊急スコープ外とし、通常プロファイル復帰時に再実行する）",
    "- **M-10 → M-11 Artifact不変契約**: `M-10` が確定した `artifact_set_digest` および `final_integration_commit_sha` を `M-11` (`PR-1102`) が1バイトも変更せず照合し、`EV-HUMAN-PUBLISH` を1回限り消費する。"
]
(ROOT / "milestone-contracts.md").write_text("\n".join(ms_lines) + "\n", encoding="utf-8")

# 6. Update source-to-feature-map.csv with typed match_type (R12C-09/10) and fix stale F09.1 conditional text
s2f_path = ROOT / "source-to-feature-map.csv"
with open(s2f_path, encoding="utf-8", newline="") as f:
    reader = csv.DictReader(f)
    s2f_fields = list(reader.fieldnames)
    s2f_rows = list(reader)

if "match_type" not in s2f_fields:
    s2f_fields.append("match_type")
if "candidate_verification_note" not in s2f_fields:
    s2f_fields.append("candidate_verification_note")

for r in s2f_rows:
    item = r.get("source_item_id", "")
    rationale = r.get("mapping_rationale", "")
    # Fix stale F09.1 conditional text (R12C-09)
    if "F09.1" in r.get("mapped_feature_ids", "") and "CONDITIONAL" in rationale:
        r["mapping_rationale"] = rationale.replace("CONDITIONAL admin residuals (F09.1)", "DEFER admin residuals (F09.1, per canonical-plan.json)")
    # Typed match_type (R12C-10)
    if item in ("P01/P02/P04/P06/P14/P18", "34 Change Groups / 76 Equivalence", "B01–B24 Blockers"):
        r["match_type"] = "COARSE_RELATED"
        r["candidate_verification_note"] = "Group-level linkage; per-candidate source SHA/path/symbol/rights receipt required before implementation"
    elif "Nivra-PR127" in item or "MESSAGE-WRITE" in item:
        r["match_type"] = "PARTIAL_CANDIDATE"
        r["candidate_verification_note"] = "Applies specifically to oversize input rejection atomicity in State::apply, not all message write actions"
    elif "dsrp-Catalog" in item:
        r["match_type"] = "PARTIAL_CANDIDATE"
        r["candidate_verification_note"] = "Only explicit clean-room PR-801 contracts (ClearURLs/PinDMs/QuickReply/ImageZoom) scoped; memberCount/serverInfo remain deferred/unscoped until separate candidate receipt"
    else:
        r["match_type"] = "EXACT_SEMANTIC"
        r["candidate_verification_note"] = "Pinned source verified for design synthesis; runtime/rights closure checked at PR implementation gate"

with open(s2f_path, "w", encoding="utf-8", newline="") as f:
    w = csv.DictWriter(f, fieldnames=s2f_fields)
    w.writeheader()
    w.writerows(s2f_rows)

# 7. Scope mod-backlog.csv explicitly for memberCount/serverInfo vs PR-801 (R12C-10)
mb_path = ROOT / "mod-backlog.csv"
with open(mb_path, encoding="utf-8", newline="") as f:
    reader = csv.DictReader(f)
    mb_fields = list(reader.fieldnames)
    mb_rows = list(reader)
for r in mb_rows:
    if r["mod_name_or_group"] in ("memberCount", "serverInfo"):
        r["notes"] = r["notes"] + " [R12C-10: scoped separately from PR-801 initial bundle; requires own candidate receipt]"
with open(mb_path, "w", encoding="utf-8", newline="") as f:
    w = csv.DictWriter(f, fieldnames=mb_fields)
    w.writeheader()
    w.writerows(mb_rows)

print("All projections regenerated cleanly from canonical-plan.json!")
