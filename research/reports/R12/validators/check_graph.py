#!/usr/bin/env python3
"""Independent R11 graph check; rejects dangling IDs. Proposed reproduction."""
import csv
import json
import sys
from pathlib import Path

def rows(path):
    with path.open(encoding="utf-8-sig", newline="") as f:
        return list(csv.DictReader(f))

def split(value):
    return [s.strip() for s in value.split(";") if s.strip() and s.strip() != "N/A"]

def check(nodes, edges):
    errors = []
    ids = set(nodes)
    if len(ids) != len(nodes):
        errors.append("duplicate node")
    seen = set()
    adj = {n: [] for n in nodes}
    for a, b in edges:
        if a not in ids or b not in ids:
            errors.append(f"unknown endpoint: {a}->{b}")
            continue
        if a == b:
            errors.append(f"self loop: {a}")
        if (a, b) in seen:
            errors.append(f"duplicate edge: {a}->{b}")
        seen.add((a, b))
        adj[a].append(b)
    state = {}
    def dfs(n):
        if state.get(n) == 1:
            return True
        if state.get(n) == 2:
            return False
        state[n] = 1
        if any(dfs(v) for v in adj[n]):
            return True
        state[n] = 2
        return False
    if any(dfs(n) for n in nodes):
        errors.append("cycle")
    return errors

def self_test():
    nodes = ["A", "B", "C"]
    edges = [("B", "A"), ("C", "B")]
    assert not check(nodes, edges)
    for bad in [edges+[("A", "F21")], edges+[("X", "A")],
                edges+[edges[0]], edges+[("A", "A")], edges+[("A", "C")]]:
        assert check(nodes, bad)
    assert check(nodes+["A"], edges)

def main(root):
    self_test()
    g = json.loads((root/"dependency-graph.json").read_text(encoding="utf-8"))
    m = rows(root/"feature-adoption-matrix.csv")
    p = rows(root/"pr-plan.csv")
    nodes = [n["id"] for n in g["nodes"]]
    edges = [(e["from"], e["to"]) for e in g["dependency_edges"]]
    errors = check(nodes, edges)
    mids = [r["feature_id"] for r in m]
    medges = [(r["feature_id"], d) for r in m for d in split(r["depends_on"])]
    if set(nodes) != set(mids) or len(mids) != len(set(mids)):
        errors.append("matrix node mismatch")
    if set(edges) != set(medges) or len(medges) != len(set(medges)):
        errors.append("matrix edge mismatch or duplicate")
    if g["node_count"] != len(nodes):
        errors.append("node count mismatch")
    if g["edge_count"] != len(edges)+len(g["conflict_and_coupling_edges"]):
        errors.append("edge count mismatch")
    errors += check([r["pr_id"] for r in p], [(r["pr_id"], d) for r in p for d in split(r["depends_on_prs"])])
    for r in p:
        for fid in split(r["feature_ids"]):
            if fid not in set(mids):
                errors.append(f"unknown feature in PR: {fid}")
    print(json.dumps({"errors":errors},ensure_ascii=False,indent=2))
    return bool(errors)
if __name__ == "__main__":
    sys.exit(main(Path(sys.argv[1])))
