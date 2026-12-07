# 性能差分 — PROPOSED

[R22性能](https://github.com/choko510/Serein-docs/blob/43c4ae747f8aa94752b00270d04064a8150f533a/research/reports/R22/performance-delta.md) / [R21測定](https://github.com/choko510/Serein-docs/blob/98c89148448ae545a53d5e82772083ec695ca211/research/reports/R21/benchmark-evidence.md) / [42候補](nuserein-optimization-plan.csv)。#1175/#1212/#1143の上流最適化を利用し、Windows release/demoでCPU/RAM/VRAM・全子process・cold/warm/idle hidden/通常操作を同条件測定。30–50/100/200 MBは暫定目標。

A1: I01通知Condvar、I02静止texture、I03 held effect、I04 D-Bus、I09 bounded retry、M01背景CPU画素解放。個別にwake/stop/restoreを確認。A2: PTT、video/audio idle、lazy atlas、borrowed JSON/zlib、HTTP/Fluent等は対象試験後。B: permission/timeline/member index、SQLite差分保存、Message Box、WASM cache、capは計測後。権限取消、DB atomicity、account isolationを保つ。最終cap96/96MiBは参考、無条件設定変更なし。R21 toy SQLite 5対 93.914→10.348msは製品実測ではない。C/D: shader/FFT/全面状態共有を保留または非採用。YapFast692commitは選択調査でありrenderer/worker移行の証明なし。native NOT_RUN。
