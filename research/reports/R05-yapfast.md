# R05 — YapFast memory and performance architecture audit

- 状態: IN_PROGRESS / partial static evidence (Draft)
- 担当: R05 / 2026-11-28 JST
- Serein-docs base: `c321cce7e4d43b47a4ad2f8b11134ea1d1dadfec` (main)
- 各対象 main 固定 SHA:

| Repo | SHA | recursive tree の blob 数 |
|---|---|---:|
| YapFast | [cfa11e7cad4849dd4b29307ef862ac4216deb6c7](https://github.com/yapfast/yapfast/tree/cfa11e7cad4849dd4b29307ef862ac4216deb6c7) | 6154 (tree entries 6347) |
| Serein | [6d1fa13f776545492a0250ca3973c54890d8a286](https://github.com/ViceVerse-cz/Serein/tree/6d1fa13f776545492a0250ca3973c54890d8a286) | 1908 |
| NuSerein | [d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3](https://github.com/MCShotty/NuSerein/tree/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3) | 1837 |
| Nivra | [53f89bf4f7e2a64f3d57093ab505716ac163ae37](https://github.com/vitorhubdev/Nivra/tree/53f89bf4f7e2a64f3d57093ab505716ac163ae37) | 1424 |

YapFast は別系統として扱い共通祖先を仮定しない。Serein 派生同士の merge-base は未取得（R02/R03 へ委譲）。docs の README, AGENTS, charter, upstream strategy, performance, research README, template を読了。初回 issues/pulls 各100件取得は空、branches に R02 のみ別担当として存在。共有台帳・本体未変更。手段: GitHub API GET branches/main, git/trees/<tree>?recursive=1, SHA 固定 contents/fetch_file（選択した Rust ソース・manifest・文書の全文取得または指定範囲から抽出）。ローカル checkout、cargo 実行、依存展開、全シンボル精査は not run。以下の CODE は読んだ範囲の実装、DOC は作者の説明、実測値は外部報告のみ。全ソース読了・EVIDENCE_READY は主張しない。第二次精査では下記追補の範囲を追加取得した。

## 要約

YapFast の優位は単なる Rust 化ではない。既に Rust ネイティブな Serein に効く可能性があるのは、UI GPU を起動しない構成、重い映像処理の寿命を別プロセスで閉じる構成、画面に必要な画素だけを保持する構成、状態の再利用、フォントの遅延ロードである。個別寄与は未測定。30 MB は 0.2.0 Linux の作者測定で、現行 0.4.1 や Windows の保証ではない。

Serein 自体が resident 履歴、byte budget、仮想表示、フォント/texture 診断を備える。従って同等設計を新規に二重実装するのは逆効果。まず上流の予算を観測し、変更を既存境界に限定する。NuSerein のディスク 3 GB ceiling は RAM 3 GB を意味しない。Nivra は egui/wgpu の別 revision と feature 選択を持つが、その差の実測寄与は未確認。

## workspace / 起動

| package | 責務・主要依存（静的確認） |
|---|---|
| yapfast (root) | CLI、tray、通知、single instance、更新、desktop。desktop+discord default、Matrix optional。reqwest/rustls、winit、image 等 |
| yapfast-core | UI 非依存 Application、セッション、ネットワーク、音声・映像。tokio、image、resvg、memmap2、libDF/tract、x264、FFmpeg、LiveKit。Matrix SDK optional |
| yapfast-discord | HTTP/gateway/voice、account snapshot、disk cache。reqwest/rustls、tokio-tungstenite、serde、zlib、webrtc-sys、davey、暗号/keyring |
| yapfast-iced | window/controller、timeline、media。iced 0.14 tiny-skia+wgpu、winit、bytes、pulldown-cmark |
| yapfast-iced-kit | 共通 UI controls/virtual rows/font/renderer。iced、cosmic-text 経由、resvg |
| testing/hosts | test tray/recorder (DOC、manifest詳細未確認)。製品常駐プロセスに含めない |

根拠: [Cargo.toml:1-69](https://github.com/yapfast/yapfast/blob/cfa11e7cad4849dd4b29307ef862ac4216deb6c7/Cargo.toml#L1-L69), [crates/yapfast-core/Cargo.toml:20-99](https://github.com/yapfast/yapfast/blob/cfa11e7cad4849dd4b29307ef862ac4216deb6c7/crates/yapfast-core/Cargo.toml#L20-L99), [crates/yapfast-discord/Cargo.toml:17-56](https://github.com/yapfast/yapfast/blob/cfa11e7cad4849dd4b29307ef862ac4216deb6c7/crates/yapfast-discord/Cargo.toml#L17-L56), [crates/yapfast-iced/Cargo.toml:16-48](https://github.com/yapfast/yapfast/blob/cfa11e7cad4849dd4b29307ef862ac4216deb6c7/crates/yapfast-iced/Cargo.toml#L16-L48), [crates/yapfast-iced-kit/Cargo.toml:16-43](https://github.com/yapfast/yapfast/blob/cfa11e7cad4849dd4b29307ef862ac4216deb6c7/crates/yapfast-iced-kit/Cargo.toml#L16-L43), [docs/architecture.md:3-26](https://github.com/yapfast/yapfast/blob/cfa11e7cad4849dd4b29307ef862ac4216deb6c7/docs/architecture.md#L3-L26). 依存 lock 全件・OS別 feature closure は未確認。

通常は root→BackgroundRuntime (Tokio network worker 2本)→iced daemon。iced の executor も同 runtime を借りる。別に blocking pool、OS/driver、音声スレッド等があり得るため「総スレッド2本」ではない。worker mode は main の通常初期化前に分岐。UI は Action→Application→Effect→backend→Event を受け更新。起動時 restore と tray 起動条件が存在。Serein は desktop app+client-core/discord-gateway/discord-voice/model/session-cache/local-store/ui/platform/extensions 等の分割、eframe/wgpu、Tokio を利用。UI・状態境界が異なるため直接置換しない。

## 証拠台帳

| ID | SHA固定根拠 | 確認事実 | 水準 |
|---|---|---|---|
| E01 | [src/main.rs:70-150](https://github.com/yapfast/yapfast/blob/cfa11e7cad4849dd4b29307ef862ac4216deb6c7/src/main.rs#L70-L150), [crates/yapfast-core/src/runtime.rs:11-70](https://github.com/yapfast/yapfast/blob/cfa11e7cad4849dd4b29307ef862ac4216deb6c7/crates/yapfast-core/src/runtime.rs#L11-L70) | worker早期分岐、network 2 threads | CODE |
| E02 | [crates/yapfast-iced/src/lib.rs:230-315](https://github.com/yapfast/yapfast/blob/cfa11e7cad4849dd4b29307ef862ac4216deb6c7/crates/yapfast-iced/src/lib.rs#L230-L315), [crates/yapfast-iced-kit/src/renderer.rs:13-24](https://github.com/yapfast/yapfast/blob/cfa11e7cad4849dd4b29307ef862ac4216deb6c7/crates/yapfast-iced-kit/src/renderer.rs#L13-L24) | 起動時 renderer 選択、GPU失敗時CPU再起動、daemon | CODE |
| E03 | [docs/building.md:103-136](https://github.com/yapfast/yapfast/blob/cfa11e7cad4849dd4b29307ef862ac4216deb6c7/docs/building.md#L103-L136) | vendor renderer/shaper/network patch 説明 | DOC |
| E04 | [crates/yapfast-core/src/stream_worker.rs:1644-1870](https://github.com/yapfast/yapfast/blob/cfa11e7cad4849dd4b29307ef862ac4216deb6c7/crates/yapfast-core/src/stream_worker.rs#L1644-L1870), [crates/yapfast-core/src/stream_worker.rs:2015-2033](https://github.com/yapfast/yapfast/blob/cfa11e7cad4849dd4b29307ef862ac4216deb6c7/crates/yapfast-core/src/stream_worker.rs#L2015-L2033) | 自プロセスの別起動、pipe、停止/kill/wait | CODE |
| E05 | [crates/yapfast-core/src/frames.rs:208-316](https://github.com/yapfast/yapfast/blob/cfa11e7cad4849dd4b29307ef862ac4216deb6c7/crates/yapfast-core/src/frames.rs#L208-L316) | mmap、3 slot、需要サイズ、latest frame | CODE |
| E06 | [crates/yapfast-discord/src/service/publisher.rs:13-61](https://github.com/yapfast/yapfast/blob/cfa11e7cad4849dd4b29307ef862ac4216deb6c7/crates/yapfast-discord/src/service/publisher.rs#L13-L61), [crates/yapfast-discord/src/service/tracker.rs:38-78](https://github.com/yapfast/yapfast/blob/cfa11e7cad4849dd4b29307ef862ac4216deb6c7/crates/yapfast-discord/src/service/tracker.rs#L38-L78) | watch/Arc、100ms合流、共有オブジェクト | CODE |
| E07 | [crates/yapfast-core/src/discord_text/channels.rs:6-43](https://github.com/yapfast/yapfast/blob/cfa11e7cad4849dd4b29307ef862ac4216deb6c7/crates/yapfast-core/src/discord_text/channels.rs#L6-L43), [crates/yapfast-iced/src/pictures.rs:94-111](https://github.com/yapfast/yapfast/blob/cfa11e7cad4849dd4b29307ef862ac4216deb6c7/crates/yapfast-iced/src/pictures.rs#L94-L111) | 8 MiB LRU、共有画素 | CODE |
| E08 | [crates/yapfast-iced/src/animated.rs:32-79](https://github.com/yapfast/yapfast/blob/cfa11e7cad4849dd4b29307ef862ac4216deb6c7/crates/yapfast-iced/src/animated.rs#L32-L79), [crates/yapfast-iced/src/animated.rs:105-141](https://github.com/yapfast/yapfast/blob/cfa11e7cad4849dd4b29307ef862ac4216deb6c7/crates/yapfast-iced/src/animated.rs#L105-L141) | animation cache 予算/可視性 | CODE |
| E09 | [crates/client-core/src/resident.rs:13-21](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/client-core/src/resident.rs#L13-L21), [crates/session-cache/src/lib.rs:5-31](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/session-cache/src/lib.rs#L5-L31) | 上流履歴予算 | CODE |
| E10 | [crates/ui/src/memory.rs:68-121](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/memory.rs#L68-L121), [apps/desktop/src/avatars.rs:22-29](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/avatars.rs#L22-L29) | 既存計測とdecode上限 | CODE |
| E11 | [crates/model/src/cache_preferences.rs:4-14](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/crates/model/src/cache_preferences.rs#L4-L14), [crates/local-store/src/cache_budget.rs:95-130](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/crates/local-store/src/cache_budget.rs#L95-L130) | disk ceiling/予約 | CODE |
| E12 | [docs/measurements/README.md:3-66](https://github.com/yapfast/yapfast/blob/cfa11e7cad4849dd4b29307ef862ac4216deb6c7/docs/measurements/README.md#L3-L66) | 作者測定・条件差 | DOC (external reported) |
| E13 | [Cargo.toml:1-13](https://github.com/yapfast/yapfast/blob/cfa11e7cad4849dd4b29307ef862ac4216deb6c7/Cargo.toml#L1-L13), [Cargo.toml:1-27](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L1-L27), [Cargo.toml:1-26](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/Cargo.toml#L1-L26), [Cargo.toml:1-26](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/Cargo.toml#L1-L26) | GPL-3.0-or-later 対 MIT OR Apache-2.0 宣言 | CODE (manifest) |

## 採否案・引継ぎ

CSVの順に、P0 計測/fixture、P1 画素とキューの生存期間・非表示停止・フォント、P2 状態・ディスク・GPU予算、P3 worker、P4 CPU renderer PoC を推奨。設計参照の独立実装を基本とし、GPLコード直接移植は提案しない。GPLv3 の配布条件（対応ソース提供、notice、ライセンス等）と Apache-2.0/MIT の組み合わせは R06 で個別確認。IPCだけで派生物問題が解消するとは判断しない。R08 に測定仕様、R09 に worker threat model、R07 に同期 replay を引き継ぐ。全候補は未承認・実装なし。採用は ADR。詳細: [rendering](R05/rendering.md), [memory ownership](R05/memory-ownership.md), [process](R05/process-architecture.md), [cache](R05/cache-strategy.md), [candidates](R05/optimization-candidates.csv), [benchmark](R05/benchmark-evidence.md)。

未解決: full dependency/allocator、vendor patch 実コード、全 task/IPC の終了経路、全 fork の最新差分・実測、完全なライセンス台帳、Windows/macOS GPU・日本語/IME、release fixture 実行。いずれも not run または未確認。

## 第二次精査（追補）

[反証台帳 D01–D25](R05/deep-audit.md) と [全依存集計](R05/dependency-audit.md) を追加。4リポジトリの最新main再確認でSHA変化なし。YapFast blob数は6,154（tree entries6,347）と確定。全4 repoの11,323 blobsをtree inventory化し、Cargo.lock全3,733 entriesを記録。これは内容読了ではない。重要な修正: Sereinは既にLinux/glibc allocator tuning、画像/texture idle eviction、GPU video in-place更新、media thread teardownを持つ。NuSereinは既にLavaSR process supervisorを持つ。YapFast workerの停止期限はpipe書込み/mutex取得を含まない。worker自身のTLSは初期化される。候補の採用はこれらの重複と異常終了リスクの反証を踏まえて再評価する。ローカル cargo/rustcなし、GitHub DNS失敗を実際に確認。実測/全ソース監査は未完了のため IN_PROGRESS。

## 第二次精査の最終整理

[ソースカバレッジ](R05/source-coverage.md): 全文取得＋機械的索引 50ファイル（54,445 split lines）、最終取得失敗0。初回の一過性エラーは記録済み。全11,323 blobと全3,733 lock entryの目録と区別する。証拠25件（D01–D25）、候補22件（P00–P21）。以下の優先順位は旧ロードマップを上書きする採否案であり、採用確定ではない。

| 段階 | 優先候補 | 進むための条件 |
|---|---|---|
| 0 | P00/P21 計測基盤と指標の統一 | 固定fixture・全子プロセス・GPU・5回反復・raw sample |
| 1 | P01–P06/P14/P18 既存予算・idle eviction・GPU/allocator の残余を検証 | 既存経路のallocation/retentionを数値で特定、同等実装の重複禁止 |
| 2 | P07/P15/P20 WS/pool/D3D11 staging | 既存実装差・回帰の証拠、局所patchで済むこと |
| 3 | P08–P10/P16/P19 worker | NuSerein supervisor比較、既存teardown後の残余、fault/IPC/security gate |
| 4 | P11/P17/P12 tray destroy・CPU backend | 段階1–3で目標未達かつ上流追従の追加費用を正当化する実測 |
| 対象外 | P13 iced全面移行 | 初期開発では採用しない |

### 実機試験の受入条件（提案）

各最適化を一つずつ feature on/off で比較する。合成fixtureとrelease/同一driver、CPU/GPU backend・表示寸法を固定。baseline、steady、peak、終了60秒後を比較し、中央値・IQR・全サンプルを保存。改善が測定ノイズ内なら採用しない。通常チャットの100MB以下・Idle30–50MBは未保証。10%の回帰警戒は旧共通方針のまま暫定、絶対差・ノイズも考慮。CPU、frame/input p95、音声underrun/jitter、起動/復帰、通知、IME、権限、cache削除、同期replayを同時ゲートにする。プロセス分離は親強制終了、spawn直後失敗、pipe stall、子異常終了、mapping検証、100回起動終了の全ケースで残存子なしを要求。計測・試験結果は not run。R06/R07/R08/R09の最終承認を待つ。
