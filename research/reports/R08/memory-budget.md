# R08 memory budget — aspirational, not measured

単位は decimal MB。30–50/100/200 MB は Windows x64 target tree private working set の steady median に暫定割当。Linux private resident / PSS、mac footprintは別baselineで同一閾値を自動適用しない。Private Bytes / GPU dedicated/sharedも独立gateが必要。30MBはstretch、50MBはlite goal。full-feature idleを別baselineとし、必要な機能を削って達成したと主張しない。100MB/200MBはF-small chat/1080p60 send with S11 を指し、4K/複数streamは別予算。

| CPU-side attributable resident category (MB) | idle lite | chat | 1080p60 + voice |
|---|---:|---:|---:|
| core state/cache | 10 | 22 | 25 |
| UI/fonts/layout | 14 | 23 | 26 |
| network/protocol buffers | 4 | 8 | 12 |
| decoded images/GIF CPU copies | 3 | 19 | 20 |
| audio/mixer/codec host | 2 | 3 | 12 |
| GPU host-side staging/driver private | 3 | 8 | 22 |
| child worker exclusive CPU resident | 2 | 5 | 58 |
| allocator/unknown/headroom | 12 | 12 | 25 |
| **Total** | **50** | **100** | **200** |

これは工学的配分案であり測定/保証ではない。categoryはmain exclusiveとworker exclusiveを分離しworker内部のaudio/image等を二重計上しない。OS private residentとallocator attributionは一致しないのでprofiler categoryは推定、unknown残差を正直に記録。shared mapped memoryは別軸。GPU resource budget initial proposal (separate dedicated / shared caps): idle 32/32MB, chat 128/64MB, 1080p60 256/128MB; feasibility未測定、driver/UMAにより個別baseline。これをCPU予算に足して一つの値にしない。

## Feasibility check
1080p RGBA=8,294,400 B/frame、NV12=3,110,400 B/frame。4K RGBA=33,177,600 B/frame、NV12=12,441,600 B/frame。100×1920×1080 RGBA=829,440,000 B。全画像をdecode保持すれば100MB通常目標は成立しない。visible-window / bounded byte LRU / thumbnail / backpressureが必要。1080p60 BGRA transfer 497,664,000 B/s、4K60 1,990,656,000 B/s（理論量、実測帯域ではない）。software renderはGPU memoryを下げてもCPU/FPS/IME悪化の恐れ。GPU encoderがあってもreadback/stagingがCPU負荷になる。YapFast公開113MBは1080p30かつ異なるmetric、200MB 60fpsを保証しない。Serein E04の短時間WorkingSet64値もPWSではないため目標からの差を算出しない。

## Guardrails (provisional)
- Idle one-core <=1% steady (full machine換算とは別)、idle frame requests continuous不可（通知/animation発生中除く）。
- peak warning: idle/chat/share steady targetの1.5倍、cold-start peak別baseline。private commit、GPU、CPU、frame、audioは同時gate、memory低下で相殺しない。
- S15 60sでworker正常停止、300sで private resident <= paired pre-media steady + max(10MB,10%)、dedicated/sharedはそれぞれ <= pre-media + max(16MB,10%)（測定可能時）。allocator cache残りは理由と長時間slopeを確認。崩壊/終了不能/画質低下はhard fail。
- S17 after 1h warmup、per-cycle release checkpoint slope <=1MB/hour、last hour median <= first eligible hour median + max(20MB,10%)、crash/hang/orphan zero。暫定値、CPU/VRAM slopeも監視しbaseline calibrate。

## Phase 1 adoption conditions
初回5–10 runs per laneで現状を測定し、50/100/200 MBは達成率としてreport-only。達成不能ならprofilerでhotspotsを特定しA/B案を比較、CPU renderer/全面改造はR07の追従性とIME等の同等性を先に検証。baselineが安定しADR承認後にhard capへ昇格。hardware/feature profile/metric変更を理由に数字を横滑りさせない。

## Second-pass feasibility / release interpretation
Idle 30 MB stretch is not a promise. A 1080p60 frame pipeline with three RGBA staging and three NV12 buffers would require 34,214,400 B of pixel storage before allocator/driver overhead, and the location (CPU/GPU/shared) changes attribution. 4K60 equivalent 136,857,600 B. These are arithmetic bounds for the hypothetical six buffers, not measurements. Core replay estimates cannot be counted as OS private resident. Use a resource ledger for cache category ownership, active surface/frame counts, codec/backend and worker lifetime. Explicit full-feature profile includes any always-on diagnostics/extensions; optional disabled profile must not substitute for full. Commit and GPU budgets remain independent and provisional. S15 use same pre/post phase and verify 10 cycles without accumulating workers. S17 compare per-cycle release checkpoints after first hour using Theil–Sen slope in bytes/hour, with raw times and endpoints; do not estimate 24h slope from 5-second replay.
