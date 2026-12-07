# R22 — Serein Upstream Evolution and Architecture Rebaseline

**PARTIAL_STATIC_REBASELINE / DRAFT** — 2026-12-08 JST。Phase 1継続、Phase 0再開なし。固定upstream [e1b6e32facf34e40e3647d4df590e64d88073670](https://github.com/ViceVerse-cz/Serein/tree/e1b6e32facf34e40e3647d4df590e64d88073670), base [6d1fa13f776545492a0250ca3973c54890d8a286](https://github.com/ViceVerse-cz/Serein/tree/6d1fa13f776545492a0250ca3973c54890d8a286), docs [dec7fd937d0ca01c84bb906f16ee219834d5e585](https://github.com/choko510/Serein-docs/tree/dec7fd937d0ca01c84bb906f16ee219834d5e585)。

## Result
144 commits ahead / 0 behind、merge commits 0、explicit revert subject 0（ただしmerged PR #1150/#1237はHEADから除外）。Compare 300 files上限を両端recursive tree（truncated=false）で補完し762 changed pathsを取得。PR検索113 merged records（期間窓、base以前・除外分含む）。旧48 Feature全ID・現行参照PR計画25行を暫定分類。KEEP_UPSTREAM 6 / UPSTREAM_PARTIAL 10 / NEEDS_VERIFICATION 10 / OBSOLETE 6 / STILL_REQUIRED 10 / REDUCE_SCOPE 4 / REPLACE_WITH_SDK 1 / UPSTREAM_NOW_COMPLETE 1。分類は採用決定ではない。

特に #1175は旧baseに既に含まれ、#1212/#1143は新規。2配信、Stage、Windows live source/quality、proxy/DoH/Auto、SDK拡張、日本語全キーが大きな重複除去候補。NVENC #1190 open、crypto旧依存残、PROTECT全経路保証未証明。上流を保持し独自実装の残差のみ扱う。

## Sources and authority
現行 [plan](https://github.com/choko510/Serein-docs/blob/dec7fd937d0ca01c84bb906f16ee219834d5e585/docs/00-current-plan.md), [ADR-DEV-001](https://github.com/choko510/Serein-docs/blob/dec7fd937d0ca01c84bb906f16ee219834d5e585/docs/adr/ADR-DEV-001-practical-development.md), [R11 matrix](https://github.com/choko510/Serein-docs/blob/dec7fd937d0ca01c84bb906f16ee219834d5e585/research/reports/R11/feature-adoption-matrix.csv), [PR plan](https://github.com/choko510/Serein-docs/blob/dec7fd937d0ca01c84bb906f16ee219834d5e585/research/reports/R11/pr-plan.csv)。R01/R07/R11/R12/R15/R16/R17/R18/R19主報告を参照し、R18 priority plan/verified modsとR16 blockersを選択照合。旧ゲートを新規に強制しない。

## Outputs
- [upstream-manifest.json](R22/upstream-manifest.json)
- [commit-delta.csv](R22/commit-delta.csv)
- [file-delta.csv](R22/file-delta.csv)
- [pr-delta.csv](R22/pr-delta.csv)
- [dependency-delta.csv](R22/dependency-delta.csv)
- [architecture-delta.md](R22/architecture-delta.md)
- [sdk-delta.md](R22/sdk-delta.md)
- [performance-delta.md](R22/performance-delta.md)
- [security-delta.md](R22/security-delta.md)
- [feature-rebaseline.csv](R22/feature-rebaseline.csv)
- [pr-plan-rebaseline.csv](R22/pr-plan-rebaseline.csv)
- [obsolete-implementation-plan.md](R22/obsolete-implementation-plan.md)
- [remaining-gaps.md](R22/remaining-gaps.md)

## Limits
全patch・全PR merge SHA・全target依存・全runtimeの監査完了ではない。旧研究/製品コード/共有台帳未変更。詳細はremaining-gaps。Draft維持、main mergeなし。
