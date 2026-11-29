# R19 追補: 日本語IME確定Enter誤送信・候補窓位置の実機優先検証

- **関連**: R19 (`5bfca847`), BLK-11, F20.1, Phase 9/10
- **目的**: 採用候補に直結する未解決検証のみを最小コストで閉じる（非採用技術・全fork網羅の再調査は禁止）。

## 実施内容
1. R19の420ケースのうち最優先P0サブセット（Windows MS-IME・Google日本語入力、macOS Kotoeri、Linux IBus/Fcitx5 での変換確定Enter非送信、preedit位置、undo/下書き非混入、チャンネル切替）をSerein実機で実行する。
2. 再現した誤送信・欠落について `ImeCompositionGuard` (`PR-901`) の回帰fixtureを確定する。

## 完了条件
主要5 IMEの実機検証結果表と誤送信再現ログ。
