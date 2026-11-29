# R12 Independent Audit & Adversarial Review Handoff (R11 → R12)

> **R12への役割指示**: R11の設計を肯定・追認するのではなく、**積極的に破綻条件・隠れた前提・上流追従リスク・セキュリティ/ライセンス漏れ・過大見積りを探索し反証すること**。

## 1. 入力となった全17 PRの固定SHA（正本: [`input-manifest.json`](input-manifest.json)）
| ID | PR | HEAD SHA | 対象 / 要点 |
|---|---:|---|---|
| R01 | [#2](https://github.com/choko510/Serein-docs/pull/2) | `0cee2b3a950d6ac353b8157caf160b2a2e6c3d1e` | Serein本家 |
| R02 | [#3](https://github.com/choko510/Serein-docs/pull/3) | `2801dc8153706c615a04025783e824aa747e0801` | NuSerein |
| R03 | [#1](https://github.com/choko510/Serein-docs/pull/1) | `f1f247615ec224c5a16594dcc055eb208b474145` | Nivra |
| R04 | [#5](https://github.com/choko510/Serein-docs/pull/5) | `3c6f8a3166b94af908df9ca56d4dec3871c7cf81` | dsrp/Mods |
| R05 | [#4](https://github.com/choko510/Serein-docs/pull/4) | `acecc7422b8456d87ca9e3d87d1180f6f7e22a25` | YapFast |
| R06 | [#9](https://github.com/choko510/Serein-docs/pull/9) | `749f71874b06f79365f8b6cf149f6613d488ddd9` | Licenses |
| R07 | [#8](https://github.com/choko510/Serein-docs/pull/8) | `5a2eafb50956cc5b6124498f9431feffb283ea3f` | Upstream Sync/R07-B |
| R08 | [#6](https://github.com/choko510/Serein-docs/pull/6) | `2111436dfaaf24090ed30f6ad4e7adcc45a63657` | Benchmarks |
| R09 | [#7](https://github.com/choko510/Serein-docs/pull/7) | `93424630598c96ff921568ae4a686c95e5cbe039` | Security |
| R10 | [#10](https://github.com/choko510/Serein-docs/pull/10) | `dc9baefda3e62f186c89b9ebeb909015e507d342` | Discovery |
| R13 | [#11](https://github.com/choko510/Serein-docs/pull/11) | `0ce803004518a231c573930267ee4256ae4a37c9` | Build Verification |
| R14 | [#14](https://github.com/choko510/Serein-docs/pull/14) | `1d750578e5980d16ef7686bf0a49431e9d9f55a8` | Fork Census |
| R15 | [#15](https://github.com/choko510/Serein-docs/pull/15) | `cfbecf32497eff92f19820decf0036af79ea2066` | Semantic Diff |
| R16 | [#16](https://github.com/choko510/Serein-docs/pull/16) | `7b6a6f68caeb23e6acf9e82915e9fed9965f7649` | Compliance Closure |
| R17 | [#13](https://github.com/choko510/Serein-docs/pull/13) | `79ba790e9d93fba8b6941997e109c06293ddb510` | Memory Measurement |
| R18 | [#12](https://github.com/choko510/Serein-docs/pull/12) | `5392ce5de3bfa296f1cf4d1e8827207841e586cb` | Mod Verification |
| R19 | [#17](https://github.com/choko510/Serein-docs/pull/17) | `5bfca847190c41749d284a7eecd6455ce9f30c16` | Japanese/IME/Fonts |

## 2. 主要成果物と一次資料リンク
- 統合マトリクス: [`feature-adoption-matrix.csv`](feature-adoption-matrix.csv) (48件), [`mod-backlog.csv`](mod-backlog.csv) (22件)
- 矛盾・ブロッカー台帳: [`evidence-conflicts.md`](evidence-conflicts.md) (11件), [`adoption-blockers.csv`](adoption-blockers.csv) (15件)
- 依存グラフ: [`dependency-graph.json`](dependency-graph.json) / [`dependency-graph.md`](dependency-graph.md)
- ADR案: [`adr-proposals/ADR-001.md`](adr-proposals/ADR-001.md) 〜 [`ADR-016.md`](adr-proposals/ADR-016.md) (すべて `PROPOSED` / `CONDITIONAL`)
- 実装・PR計画: [`implementation-plan.md`](implementation-plan.md), [`pr-plan.csv`](pr-plan.csv), [`phase1-prompts/`](phase1-prompts/)

## 3. R12に積極的反証を求める重要仮定・主張
1. **上流追従性の仮定**: 「`ext/` 独立crate＋薄いhook＋exact-tree同期で、hotspot overlap ≤ 25%・同期遅延 ≤ 7日を維持できる」という主張。実際には `crates/ui/src/lib.rs` が `&mut State` を直接受け取るため、IME guard (`F20.1`) や UI Mod hook (`F16.2`) が上流UI改修のたびに意味的競合を起こさないか反証してほしい。
2. **暗号依存更新 (`F21.1`) の波及範囲**: NuSereinの `crypto-bigint 0.7.11` / `hpke-rs 0.8.1` 更新をSerein最新main (`6d1fa13f`) へ最小移植した際、`openmls` / `davey` の非互換や他crateの依存衝突が起きないか。
3. **メモリ予算と方式Aの限界 (`ADR-006`/`ADR-007`)**: `egui/wgpu` を維持したまま非表示画像解放・縮小デコード・repaint抑制だけで、Windows実機での実用的な軽量化（通常≤100MB目標の妥当性含む）にどこまで近づけるか。
4. **ライセンス案 A+C (`ADR-005`) の境界**: 「仕様参照のクリーンルーム独立実装」でVencord/YapFast由来の法的リスクを十分に遮断できるか、またSerein本家付属の `extensions/plugins/` 内GPLプラグインの切り離しに漏れがないか。
5. **Phase 1の並列化 (`Wave 2` 4並列)**: `PR-103` (`Cargo.lock`) と他3 PRが本当に衝突せず独立レビュー・マージ可能か。

## 4. 残るP0/P1候補と未解決リスク
- **P0**: `BLK-01` (人間承認), `BLK-02` (`crypto-bigint 0.5.5` + `url 2.5.8`), `BLK-03` (B18通知音＋B23 SBOM), `BLK-04` (PROTECT fail-open — DEFER済み)。
- **P1**: `BLK-05` (GPL FFmpeg — DEFER), `BLK-06` (DeepFilterNet/LavaSR重み許諾), `BLK-07` (Cache AAD), `BLK-08` (診断redaction), `BLK-09` (macOS/Windows隔離CI), `BLK-10` (Windows実機ベンチ), `BLK-11` (日本語IME 420ケース), `BLK-12` (OS署名/法務)。
