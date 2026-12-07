# R21 — NuSerein Incremental Audit and CPU/RAM/VRAM Optimization Review

Status: **PARTIAL / INVENTORY_COMPLETE / SELECTED_STATIC_REVIEW / DRAFT**. 2026-12-08 JST. Not full semantic/security closure or measured client optimization. Fixed docs dec7fd937d0ca01c84bb906f16ee219834d5e585, Nu old d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3, new a72640b9d1c7d595d956e68fc990b187f58950b8, upstream e1b6e32facf34e40e3647d4df590e64d88073670. Prior R02/R05/R15/R16/R17 and R11 matrix selected entries reviewed; AGENTS/current plan/ADR-DEV-001 govern. Prior snapshot originals untouched.

45 commits, 6 PRs #53–58, net 418 files (93 added, 325 modified, 0 deleted), no behind. Full recursive trees nontruncated (old 1837, new 1930, latest upstream 1883 leaves); 184 upstream absent paths, 233 differing same path, 1 identical. File path comparison is not semantic equivalence. #53 was already open in R02, now merged. #55 closed without direct merge, GIF commits integrated #58. v1.1.0 published Dec 6 17:10 UTC. Local git DNS failed; API complete net file delta but not full Git checkout, full per-commit patch inspection or cross-fork merge-base refresh.

## Findings
- Strongest local candidates: notification worker 10Hz→blocking wake, static texture deadline gating, profile effect spin removal, portal retry, CPU background pixel ownership. These are narrowly scoped; do not infer total CPU/RAM savings.
- #56 described 48/64 MiB animation/inline caps, final [avatars](https://github.com/MCShotty/NuSerein/blob/a72640b9d1c7d595d956e68fc990b187f58950b8/crates/ui/src/avatars.rs#L26) / [media](https://github.com/MCShotty/NuSerein/blob/a72640b9d1c7d595d956e68fc990b187f58950b8/crates/ui/src/avatars/media.rs#L24) both 96 MiB vs upstream 128. #58 follow-up avoids GIF thrash. Cap is not resident memory or VRAM. #56 Box retained estimate -58.6% not RSS. #57 SQLite 2.62× synthetic in-memory save, not disk; member validation +7.6%, navigation +2.9% possible regression. Stacked deltas not additive.
- Security #53 author claim 62 findings fixed; independent closure not asserted. R16 remains applicable. Native discovery dropped; do not port excluded features. No live Discord verification.
- Full commit subjects and PR list exact; feature groups selected from PR and subject, not all individual hunks. Current upstream overlap includes selected source markers; no claim of absent feature merely from absent file. GPU and DSP paths differ and need backend review. R17 synthetic control not app baseline.

## Artifacts
[commit-delta](R21/commit-delta.csv), [pr-delta](R21/pr-delta.csv), [file-delta](R21/file-delta.csv), [inventory-evidence](R21/inventory-evidence.md), [feature-delta](R21/feature-delta.csv), [CPU](R21/cpu-optimization.csv), [memory](R21/memory-optimization.csv), [benchmark](R21/benchmark-evidence.md), [security](R21/security-delta.md), [overlap](R21/upstream-overlap.csv), [port plan](R21/prioritized-port-plan.md), [PR file inventory](R21/pr-file-delta.csv).

## Remaining research
Full per-commit patches and semantic mapping (especially #53's 381 paths), new upstream equivalents beyond selected markers, precise audit finding evidence and current dependency graph, independent NuSerein/Serein fixture reproduction and Windows process RSS/GPU measurements not run. No formal adoption, product changes, external repo writes or merge. Continue ordinary product development per ADR-DEV-001; treat this as prioritization evidence only.

## Independent synthetic mechanism control
SQLite toy benchmark executed locally: 500 BLOB rows × 7,521 bytes, 200 updates, five alternating pairs with equal final digest; full read median 93.914 ms vs budget-check + changed-row read 10.348 ms. Directional control only, not a reproduction of NuSerein or Serein; see [evidence](R21/benchmark-evidence.md) and [script](R21/synthetic-sqlite.py). No application performance inference.
