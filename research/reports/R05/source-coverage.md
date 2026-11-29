# R05 — Targeted source coverage

Full-file retrieval and mechanical line-index scanning of selected performance files. This is not semantic review of every line. The line-index columns are 1-based, semicolon-separated; no source code is copied. Regex classes: queue, ownership, memory, GPU, lifecycle. An absent match is not proof of absence; aliases, implicit drops, macros, dependency internals and comments can affect the result. The full Git tree inventory remains separate. The targeted scans supersede TREE_INDEX_ONLY for the exact listed path only. Other paths individually cited in the reports are not counted here.

| Repository | Successful unique paths | Unresolved fetch errors | Lines (split count) |
|---|---:|---:|---:|
| YapFast | 31 | 0 | 28213 |
| Serein | 12 | 0 | 21502 |
| MCShotty/NuSerein | 4 | 0 | 2943 |
| vitorhubdev/Nivra | 3 | 0 | 1787 |
| Total | 50 | 0 | 54445 |

- [YapFast core scan](inventory/targeted-core-scan.csv): 15 success, one transport failure (frames.rs).
- [YapFast UI/cache scan](inventory/targeted-ui-scan.csv): 16 success, includes successful frames.rs retry. Prior failure preserved for audit trace.
- [Serein scan](inventory/targeted-serein-scan.csv): 12 success.
- [NuSerein/Nivra scan](inventory/targeted-forks-scan.csv): results in table.

Attempts at 68-file and 19-file-plus-write single operations hit the connector tool-call cap, so smaller batches were used and only successfully committed results are counted. Further manual review is required for all unexamined code, all vendor/native branches, actual build graph, runtime and licenses. See [deep-audit.md](deep-audit.md) for evidence D01–D25. No test/build run.