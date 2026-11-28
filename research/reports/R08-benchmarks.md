# R08 — Reproducible Performance Benchmark Design

- 状態: IN_PROGRESS / Draft（設計案、実測未実施）
- 担当 / 日付: R08 / 2026-11-28
- docs base: c321cce7e4d43b47a4ad2f8b11134ea1d1dadfec
- 対象: default HEAD を GitHub commits/HEAD で固定。branch 名・fork merge-base は未取得（履歴比較は R01–R05/R07 の範囲）。
- Serein: [6d1fa13f776545492a0250ca3973c54890d8a286](https://github.com/ViceVerse-cz/Serein/tree/6d1fa13f776545492a0250ca3973c54890d8a286)
- NuSerein: [d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3](https://github.com/MCShotty/NuSerein/tree/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3)
- Nivra: [53f89bf4f7e2a64f3d57093ab505716ac163ae37](https://github.com/vitorhubdev/Nivra/tree/53f89bf4f7e2a64f3d57093ab505716ac163ae37)
- dsrp: [f5a8dfec0dfbfd345ad94dac980251783d90ac61](https://github.com/projecthorizon993/dsrp/tree/f5a8dfec0dfbfd345ad94dac980251783d90ac61)
- YapFast: [cfa11e7cad4849dd4b29307ef862ac4216deb6c7](https://github.com/yapfast/yapfast/tree/cfa11e7cad4849dd4b29307ef862ac4216deb6c7)
- Vesktop: [8852d202a23f7eb0b977e0644f728113362ce655](https://github.com/Vencord/Vesktop/tree/8852d202a23f7eb0b977e0644f728113362ce655)
- 取得範囲: recursive tree 全6件（truncated=false）、総 entry 数 Serein 2252、NuSerein 2143、Nivra 1647、dsrp 1443、YapFast 6347、Vesktop 239。名前による候補抽出と主要ファイルの抜粋確認。全テスト本文・全PR・CI実行ログ・リリースバイナリは未監査。
- 手法: GitHub REST GET commits/HEAD, git/trees/{sha}?recursive=1、固定 SHA のファイル読取。README/AGENTS/charter/upstream/performance/research/template 確認。R08 Issue/PR 検索は空。実行環境は GitHub connector、ビルド・実機測定なし。
- 関連: R01–R05, R06 (license), R07 (sync), R09 (isolation), R11/R12.

## 要約
本家の reducer replay を土台に残し、外部の計測 harness と fixture adapter を追加する。UI レンダリングや GPU のために本家 state/store を書き換えない。性能比較は同一機能・同一負荷・同一環境を満たした場合のみ。内部 retained bytes、プロセス private resident/commit、GPU allocation を別軸とする。平均メモリだけで採用しない。機能の不成立・画質低下・音声欠落は低メモリの成功ではない。

## 証拠台帳
| ID | 固定証拠 | 確認事項 | 水準 |
|---|---|---|---|
| E01 | [Serein: tools/replay-bench/src/main.rs L6-L55](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/tools/replay-bench/src/main.rs#L6-L55) / [Serein: tools/replay-bench/src/main.rs L58-L173](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/tools/replay-bench/src/main.rs#L58-L173) | 10万 event reducer、wide channels、navigation。retained estimate と時間、RSS/UIを除外 | CODE |
| E02 | [Serein: tools/replay-bench/src/soak.rs L74-L223](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/tools/replay-bench/src/soak.rs#L74-L223) / [Serein: tools/replay-bench/src/main.rs L6-L18](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/tools/replay-bench/src/main.rs#L6-L18) | row/byte pressure、logout cycle。1–3600秒制限、24h native soak ではない | CODE |
| E03 | [Serein: .github/workflows/ci.yml L43-L65](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/.github/workflows/ci.yml#L43-L65) / [Serein: crates/ui/tests/startup_memory.rs L1-L71](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/tests/startup_memory.rs#L1-L71) | cargo replay / soak 5、font/emoji component と egui batch（window/GPUなし） | CODE |
| E04 | [Serein: apps/desktop/tests/fixtures/README.md L1-L69](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/tests/fixtures/README.md#L1-L69) / [Serein: docs/performance.md L1-L32](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/docs/performance.md#L1-L32) | synthetic audio/video/HEIC の生成手順。Windows demo の WorkingSet64 / Private Bytes は短時間2回、raw archive除去済み | DOC |
| E05 | [NuSerein: scripts/compare-replay.py L69-L153](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/scripts/compare-replay.py#L69-L153) / [NuSerein: .github/workflows/ci.yml L26-L58](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/.github/workflows/ci.yml#L26-L58) | immutable base/checkpoint、build isolation、3 OS比較 artifact。nightly自動選択は固定必須 | CODE |
| E06 | [NuSerein: scripts/profile-native-ui.py L76-L161](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/scripts/profile-native-ui.py#L76-L161) / [NuSerein: scripts/profile-native-ui.py L180-L239](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/scripts/profile-native-ui.py#L180-L239) | demo UI metrics、RSS、helper peak、allocation 診断。個別 peak の足し算不可、Linux preload 診断は acceptance と分離 | CODE |
| E07 | [NuSerein: .github/workflows/ci.yml L159-L164](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/.github/workflows/ci.yml#L159-L164) / [NuSerein: .github/workflows/ci.yml L237-L240](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/.github/workflows/ci.yml#L237-L240) | native encode test と replay/loading/120s soak。実機GPUと同義ではない | CODE |
| E08 | [Nivra: .github/workflows/ci.yml L40-L76](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/.github/workflows/ci.yml#L40-L76) / [Nivra: docs/pr-evidence/release-1.0.15/replay-after.json L1-L12](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/docs/pr-evidence/release-1.0.15/replay-after.json#L1-L12) | nextest/replay/5s soak。warmup+5回の historical reducer artifact、アプリRSSではない | CODE / DOC |
| E09 | [Nivra: docs/streaming-performance-audit-1.0.22.md L1-L79](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/docs/streaming-performance-audit-1.0.22.md#L1-L79) | H264/Opus、GPU readback と CPU conversion のソース監査。性能改善率は未測定 | DOC |
| E10 | [dsrp: .github/workflows/ci.yml L62-L74](https://github.com/projecthorizon993/dsrp/blob/f5a8dfec0dfbfd345ad94dac980251783d90ac61/.github/workflows/ci.yml#L62-L74) / [dsrp: docs/performance.md L1-L70](https://github.com/projecthorizon993/dsrp/blob/f5a8dfec0dfbfd345ad94dac980251783d90ac61/docs/performance.md#L1-L70) | replay/5s soak。macOS footprint と RSS の差、texture accounting と実VRAMの区別。live snapshot は build SHA 不明 | CODE / DOC |
| E11 | [YapFast: docs/measurements/README.md L3-L80](https://github.com/yapfast/yapfast/blob/cfa11e7cad4849dd4b29307ef862ac4216deb6c7/docs/measurements/README.md#L3-L80) | 公開30MB idle/113MB share は private-anonymous 等、1080p30、異なるアカウント/viewport/renderer、Vesktop 1回。raw private | DOC |
| E12 | [YapFast: scripts/measure-process L1-L81](https://github.com/yapfast/yapfast/blob/cfa11e7cad4849dd4b29307ef862ac4216deb6c7/scripts/measure-process#L1-L81) / [YapFast: testing/measure_scroll.py L54-L147](https://github.com/yapfast/yapfast/blob/cfa11e7cad4849dd4b29307ef862ac4216deb6c7/testing/measure_scroll.py#L54-L147) / [YapFast: testing/measure_connected.py L28-L168](https://github.com/yapfast/yapfast/blob/cfa11e7cad4849dd4b29307ef862ac4216deb6c7/testing/measure_connected.py#L28-L168) | Linux単一PID PSS/RSS、CPU one-core、private Weston/null audio/local fixture。全process scopeへ拡張要 | CODE |
| E13 | [Vesktop: .github/workflows/test.yml L13-L42](https://github.com/Vencord/Vesktop/blob/8852d202a23f7eb0b977e0644f728113362ce655/.github/workflows/test.yml#L13-L42) | pnpm test/build。共通性能ゲートは対象tree/読取CIに未発見（不存在の証明ではない） | CODE |

上記 CODE はソースを読んだ水準、DOC は著者の報告を確認した水準。R08 自身の TEST/MEASURED はゼロ。Serein の performance.md は多数の個別比較を含むが全2148行の精査ではない。

## 比較・再利用
| 対象 | 再利用案 | 限界 / 分類 |
|---|---|---|
| Serein | 既存 cargo replay/soak と synthetic media; 拡張SDK benchmark・診断 crate は tree で所在確認、詳細は要読取 | A 外部 wrapper、B 最小 fixture hook |
| NuSerein | compare-replay の provenance/反復と native UI script の考え方; native_metrics fixture は所在確認 | A 独立 collector。nightly固定、プロセス同期集計、計測build分離 |
| Nivra | replay JSON 変換、encoder/decoder 実backend確認; platform diagnostics、PROTECT sustained test は所在確認のみ | A/B、実VPN・実サービスは使わない |
| dsrp | inherited replay、mod off/on 負荷差、texture expiry の試験発想 | A/B、全modの実装検証はR04 |
| YapFast | fake Discord / private display / audio sink / scroll/tray/background/voice harness の発想 | A 独立実装を優先。Matrix fixture と Discord fixtureを同一視しない。GPL/素材/依存は R06 確認までコピーしない |
| Discord / Vesktop | 配布版・build・設定を固定した別 observational lane | synthetic endpointが使える証拠なし。公式は closed source、Vesktopは代理値であり公式の測定ではない。承認なし実アカウント禁止、比較不能は N/A |

YapFast公開値の CPU 0.015% は全24 logical CPU を100%とするため、同じ観測なら one-core換算0.36%。Sereinの one-core CPU や本計画の1% と単純比較しない。YapFast公開値の30MBは Windows PWS / Linux PSS そのものではない。4K・1080p60 の裏付けに1080p30を使わない。Nivra監査のBGRA 4K60 約1.99GB/s はフレーム量の計算であり測定された帯域ではない。dsrp公開文書の footprint 382MiB/RSS 70.5MiB は同一 snapshot の異種指標でありクライアント間の順位付けには不適。

## 成果物 / 試験
- [scenarios](R08/scenarios.md)
- [measurement protocol](R08/measurement-protocol.md)
- [memory budget](R08/memory-budget.md)
- [CI gates](R08/ci-performance-gates.md)
- [result schema](R08/result-schema.json)

既存コマンドは実行候補のみ。ローカル clone/build、native test、synthetic replay、24h、Windows GPU、音声実機、実アカウント、CI実行は not run。JSON Schema は設計であり validator と collector 未実装。外部コードの実行・本体変更・マージなし。

## 採否案・引継ぎ
A: 外部 bench runner/fixture/collectors、固定比較契約を採用候補。B: 不可欠な offline injection・ready/frame markers の薄い test-only hook を候補。C/D: 測定だけを目的に stateやUIを全面変更する案は reject。hook は upstream SDK を優先、無効時の本番挙動同一を確認、上流に同等機能が入れば削除。独立 harness は製品から資格情報を受け取らず、fixture-only loopback、ログは合成IDと集計値のみ、artifact hash・ライセンス帰属を管理する。R06/R09レビュー、R07四点比較、R11/R12統合と承認済ADRまでは確定しない。24h native実行、外部 clientの同等fixture対応、runner整備と初回baseline取得が残る。

## Second pass (2026-11-28)
[Deep source and exact-HEAD CI audit](R08/deep-audit.md), [acceptance contract](R08/acceptance-contract.md), [synthetic test evidence](R08/contract-test-evidence.json). All six HEADs unchanged. R08 adds no client implementation. Corrections to earlier matrix: Nivra has a Windows comparison script (commit, not resident), YapFast scroll/voice measurements are not all-process by default, and NuSerein exact-head CI cancelled. The total tree count is 14,071 entries, not 12,175. Historical docs/CI are not R08 app measurements. New decision schema separates individual trial from aggregate gate; consult the acceptance contract for precedence over older examples.
