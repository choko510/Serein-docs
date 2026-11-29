# R05 — Process architecture

## YapFast の確認

[src/main.rs:70-133](https://github.com/yapfast/yapfast/blob/cfa11e7cad4849dd4b29307ef862ac4216deb6c7/src/main.rs#L70-L133) の worker mode は通常 UI/TLS/runtime より前。[crates/yapfast-core/src/runtime.rs:11-70](https://github.com/yapfast/yapfast/blob/cfa11e7cad4849dd4b29307ef862ac4216deb6c7/crates/yapfast-core/src/runtime.rs#L11-L70) は network runtime 2 threads と task drop abort の設計。[crates/yapfast-iced/src/lib.rs:335-361](https://github.com/yapfast/yapfast/blob/cfa11e7cad4849dd4b29307ef862ac4216deb6c7/crates/yapfast-iced/src/lib.rs#L335-L361) は iced executor が共用 runtime を使用。常駐全スレッド・blocking pool は未集計。
[crates/yapfast-core/src/stream_worker.rs:1644-1870](https://github.com/yapfast/yapfast/blob/cfa11e7cad4849dd4b29307ef862ac4216deb6c7/crates/yapfast-core/src/stream_worker.rs#L1644-L1870) の Worker::share/glance/watch/play → start(job) は同じ実行ファイルを子起動し、stdin/stdout pipes で制御・報告。unbounded report receiver があるので report flood と blocking pipe は要検証。[crates/yapfast-core/src/stream_worker.rs:437-487](https://github.com/yapfast/yapfast/blob/cfa11e7cad4849dd4b29307ef862ac4216deb6c7/crates/yapfast-core/src/stream_worker.rs#L437-L487) は stdin reader thread、stop/EOF で停止フラグ。[crates/yapfast-core/src/stream_worker.rs:1948-2033](https://github.com/yapfast/yapfast/blob/cfa11e7cad4849dd4b29307ef862ac4216deb6c7/crates/yapfast-core/src/stream_worker.rs#L1948-L2033) は exit status と Drop: stop、try_wait、kill、wait。正常終了以外の全経路で worker 回収、grandchild cleanup、親 kill 時の完全保証は未確認。起動途中 failure の handle ownership も追加監査対象。自動再起動保証はない。
[crates/yapfast-core/src/frames.rs:26-58](https://github.com/yapfast/yapfast/blob/cfa11e7cad4849dd4b29307ef862ac4216deb6c7/crates/yapfast-core/src/frames.rs#L26-L58) と [crates/yapfast-core/src/frames.rs:208-316](https://github.com/yapfast/yapfast/blob/cfa11e7cad4849dd4b29307ef862ac4216deb6c7/crates/yapfast-core/src/frames.rs#L208-L316) は mmap file、3 slots、atomic middle/front、latest frame、UI desired dimensions、pause。Windows delete-on-close、unlink。共有 map の RGBA は pipe に巨大 JSON を流さず読めるが capture/convert/GPU upload は別コピー。[crates/yapfast-core/src/stream_worker.rs:1477-1496](https://github.com/yapfast/yapfast/blob/cfa11e7cad4849dd4b29307ef862ac4216deb6c7/crates/yapfast-core/src/stream_worker.rs#L1477-L1496) に plane copy。zero-copy end-to-end ではない。

作者は screen sharing 子約73 MB / 合計113 MBと報告、NVENC の shared mapping 約21 MBは集計外（[docs/measurements/README.md:31-60](https://github.com/yapfast/yapfast/blob/cfa11e7cad4849dd4b29307ef862ac4216deb6c7/docs/measurements/README.md#L31-L60) DOC）。終了後の回復の直接測定は未取得。通常VC、全AI音声が別プロセスとは断定不可。DeepFilter model 8MB を組込む宣言は [crates/yapfast-core/Cargo.toml:36-40](https://github.com/yapfast/yapfast/blob/cfa11e7cad4849dd4b29307ef862ac4216deb6c7/crates/yapfast-core/Cargo.toml#L36-L40)、実際の推論 heap と model resident は別。

## Serein 提案（独立実装、未承認）

- Stream Worker: 既存 discord-voice の capture/encode/decode の重い処理から抽出する PoC。親は認証/voice session/control を保持し、鍵・接続情報を必要最小に scope。1 worker/active stream or pool は同時視聴測定で選ぶ。最初は screen capture/encode 単体。終了・switch・device loss で join/kill。C/D。
- Media Worker: 動画 decoder の高水位/FFmpeg lifetime を親から切る。小画像全てを外部化すると IPC cost と追加 runtime が悪化するので重い動画だけ先行。C。
- AI Audio Worker: optional model が初回利用まで不在、終了後 unload/terminate。real-time audio は期限と ring buffer を持つ。通常VCを安易に分割しない。CPU/GPU transfer、underrun、p95/p99 jitter、fallback を測る。B/C→Dの場合 defer。
- 最小限の adapter: start(config), stop(generation), latest frame, stats, fault。既存 codec API を利用し、core protocol/state の分割を禁止。feature-off は現行in-process実装、data format 共通・永続 migration 不要。汎用修正は upstream PR を検討。

## IPC contract と threat model（案）

Control は length-limited versioned frames、request ID+generation、bounded channels、timeout、state machine Idle→Starting→Running→Stopping→Exited/Failed。古い report/IPC session を受理しない。frame buffer は size/stride/format/slot index 検証、checked arithmetic、read-only consumer 可能性、2/3 slots、latest-wins で過負荷時 drop。1080p RGBA×3 は23.73MiBの payload、I420なら概ね8.90MiB（stride等除外）。同時 stream 数に比例。audio は bounded SPSC ring・deadline、control は reliable。mapping の producer crash/torn metadata、parent death、再接続を検証。
Windows: job object kill-on-close + handle allowlist、private ACL、親終了/restart/child hang。Linux: parent-death signal または supervisor と race対策、private runtime dir、FD/permissions、macOS: supervisor/pipe EOF と permissions。これらは提案であり YapFast 実装済みとはしていない。spawn 前後の失敗は RAII で kill+reap、退出後 mapping/temporary file の所有権解放、GPU lease release、重複起動禁止。ログはトークン・鍵・映像・個人データ非出力。権限境界は process separation だけで sandbox とは呼ばない。既存の暗号やサービス制限を緩めない。

## Gate

synthetic frame/audio、codec 切替、stop while busy、IPC flood/oversized、child crash、parent kill、permission revoke、100回 start/stop、配信終了60秒後の子数・私有/共有メモリ・GPU回復を計測。合計 process tree を比較し、子だけのメモリ削減を成功としない。通常VC fallback が無音/切断を生まない。終了不能 workerは feature off。R09/R08/R07 と共同 ADR。試験 not run。

## 第二次精査: 終了境界とNuSerein既存worker

D07–D14/D20/D21を[反証台帳](deep-audit.md)参照。workerの通常UI/runtime起動はないが自身でTLSを開始する。spawn後の初期化失敗でRAII Workerがまだ存在しない経路、stop書込み/mutexが2秒期限外、unbounded report/control、shared index validationが重要な反証。現時点では脆弱性の実証ではない。独立実装のacceptanceに spawn failure / pipe stall / poison / corrupt map / parent hard kill / child crash / stale report を追加。Serein既存media-thread accountingと5秒待ち、GPU更新/解放の残余を測る。NuSerein LavaSRのProcess guard・bounded channels・generation・deadlineを参考比較に格上げし、新規AI worker基盤の重複を避ける。
