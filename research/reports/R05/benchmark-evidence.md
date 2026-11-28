# R05 — Benchmark evidence

## 公開値（作者報告、独立再現なし）

一次資料 [docs/measurements/README.md:3-66](https://github.com/yapfast/yapfast/blob/cfa11e7cad4849dd4b29307ef862ac4216deb6c7/docs/measurements/README.md#L3-L66)、[README.md:52-85](https://github.com/yapfast/yapfast/blob/cfa11e7cad4849dd4b29307ef862ac4216deb6c7/README.md#L52-L85)。

| scenario | YapFast memory MB (作者表記) | Vesktop 1.6.7 MB | YapFast CPU | Vesktop CPU |
|---|---:|---:|---:|---:|
| Idle | 30 | 724 | 0.015% | 0.11% |
| Image heavy | 41 | 706 | 0.008% | 0.17% |
| Call | 44 | 888 | 0.33% | 0.46% |
| 1080p30 share | 113 | 1013 | 1.1% | 2.15% |

x264 software encoding は作者報告126 MB/2.5%。screen worker 約73 MB、NVENC driver shared mapping 約21 MB は除外。2026-10-25/27、NixOS Hyprland、Ryzen 9 9900X (24 logical)、32GB、RTX3090 driver580。YapFast 0.2.0 Linux release（shareは0.2.0後mainの最適化build）、CPU renderer、Vesktop GPU renderer。CPU は全CPU=100%。Vesktop 実アカウント、より多くのguild、各scenario1回。YapFast fake server、5回(1MB以内)、share2回、VC参加者/発話条件も違う。window 1920×1044 vs1920×1080、share時941×1020。memory は各process private anonymous + YapFast window frame、mapped fonts/code と共有memory除外。PSS、Private Bytes、GPU totalとは異なる。作者生ログ/scriptsは private folder と明記。現行SHAの同条件測定ではない。README の Windows起動0.22秒 vs 公式Discord8秒も別環境・別比較である。

この表は最適化候補の存在証拠で、Sereinとの差や寄与率を示さない。公開値30MBを保証/合格基準にしない。作者の ceiling は [docs/measurements/README.md:70-87](https://github.com/yapfast/yapfast/blob/cfa11e7cad4849dd4b29307ef862ac4216deb6c7/docs/measurements/README.md#L70-L87) に別記（idle250MiB等）。

## 再現プロトコル（R08へ）

固定SHA＋Cargo.lock、compiler/version、feature closure、OS/driver、resolution/DPI/refresh、renderer、power mode、GPU encoder/codec、fixture hash、account shape。Windows x64主、Linux別集計。実アカウント無し。YapFast は作者文書 [docs/measurements/README.md:82-99](https://github.com/yapfast/yapfast/blob/cfa11e7cad4849dd4b29307ef862ac4216deb6c7/docs/measurements/README.md#L82-L99) の nix develop path:./nix --command cargo build --locked --profile measure --bin yapfast と scripts/ui-session start --discord --profile measure（synthetic fake server）。shipped absolute values は release profile。Serein/Forks は cargo metadata --locked --format-version 1、cargo tree --locked -e features、cargo build --locked --release --bin <manifest確認後のdesktop target>。replay-bench は存在を tree で確認したのみ、CLI 確定後利用。build/config はコマンド例、実行なし。

各同一条件で cold/warm 最低5回交互順、起動後5分 idle、1秒sample、median/IQR/peak、24h別枠。各 PID/parent/開始時刻を追跡し worker を取り逃がさない。
- Windows: Private Working Set (ETW/perf counter)、Private Bytes (commit) と process tree、GPU engine/dedicated/shared counter、Job/child list。working set と commit を混同しない。
- Linux: /proc/PID/smaps_rollup の Pss, Private_Clean/Dirty, SwapPss、status RssAnon/VmSwap、shared map は PSS と mapping inode で重複を区別。driver/VRAM は vendor/DRM telemetry (利用可否明記)。作者方式も別列で再現。
- macOS (互換試験): physical footprint、GPU利用は利用可能な計測器と制約を記録。
- CPU process tree cumulative CPU time と core換算、FPS/frame p95、input-to-present p95、音声 underrun/p99 latency、起動から操作可能まで、disk I/O。GPU memoryはRAMに単純加算しない。

| workload | 条件 | 結果 |
|---|---|---|
| cold/warm startup + idle | same synthetic account, 5min | not run |
| text/chat | 1000 msgs, 100 guilds, fixed scroll | not run |
| media | 100 still + 100 GIF 別、同サイズ | not run |
| tray/minimize | 5min, notification, restore | not run |
| VC | 4 participants, synthetic audio | not run |
| share/watch | 1080p30/60別、H264、同時1/2 | not run |
| exit/recovery | 60秒後、100 cycles、parent kill | not run |
| soak | 24h, monotonic growth/heap owners | not run |
| replay | upstream 2世代、flag on/off | not run |

## 目標

idle 30–50 MB / 通常100MB以下は aspirational。まず metricをWindows private working set・Private BytesとLinux PSS/privateに分け、lite/full profile、viewport、子プロセス/GPU別予算をADR化。合格値ではない。上流 baseline 未測定のため差分 unknown。回帰10%警戒（絶対差/ノイズも確認）、機能正当性・FPS/latency・CPU/電力・音声 quality 同時合格を要求。結果の生データは匿名 fixture のみ、測定単位を明示。環境未提供のため全新規実測・build/test not run。

## 第二次精査: harnessの差と実行可能性

[反証台帳D25](deep-audit.md) の通り scripts/measure-process は単一PIDでCPU one-core基準、公開表の全process/whole CPUとは異なる。testing/measure_scroll.pyはbuffer submit count（present FPSではない）。testing/measure_tray.pyはwindow open/close/reopen、anon+swap、glibc heap。Serein tools/replay-bench は --soak / --navigation / --wide-channels / --ack-reconciliation を持つ。既存fixtureを活用するがapp全体のRAM/GPU試験とは別。YapFast manifest release thin LTO/codegen1/strip、measureはcodegen256/LTO off/strip false。絶対値比較は release、診断は別profile。Sereinはrelease fat LTO。コンテナで rustc/cargo未導入、git ls-remote DNS失敗。release build、測定、test、sync replayは not run。
