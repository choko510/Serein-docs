# R16 追補: crypto-bigint >=0.7.6 T01検証・DeepFilterNet重み許諾(B17)・B18置換確認

- **関連**: R16 (`7b6a6f68`), BLK-02 / BLK-03 / BLK-06, F21.1 / F21.3 / F10, Phase 1/3/7
- **目的**: 採用候補に直結する未解決検証のみを最小コストで閉じる（非採用技術・全fork網羅の再調査は禁止）。

## 実施内容
1. `crypto-bigint >=0.7.6` / `hpke-rs 0.8.1` / `davey` 更新ブランチ候補に対し、DAVE KAT・MLS rekey・strict `cargo-audit`/`cargo-deny` 0脆弱性を検証する。
2. Serein上流に含まれるDeepFilterNet重み・ランタイムの原典ライセンスとSHA-256 manifestを確定する (B17)。
3. B18（Discord通知音）の該当ファイル一覧を確定し、置換対象manifestを出力する。

## 完了条件
T01合格証跡＋B17/B18対象ファイルSHA-256・ライセンス閉包表。
