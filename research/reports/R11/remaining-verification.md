# Remaining Verification & Prioritized Follow-Up Plan (R11)

R13〜R19に未完了項目が存在しても、非採用領域の全数検証は行わず、**採用候補に直結する残件のみ**を抽出して分類する（完全な台帳は [`adoption-blockers.csv`](adoption-blockers.csv)）。

## ステージ別分類サマリー
- **Phase 1開始阻害 (`PHASE1_START_BLOCKER`)**: `BLK-01`（R12独立監査＋人間によるADR-001/002/005承認）。※技術検証ではなくガバナンス承認。
- **マージ阻害 (`MERGE_BLOCKER`)**:
  - `BLK-02`: `crypto-bigint >=0.7.6` (`F21.1`) 適用後の `T01` DAVE/MLS検証＋strict `cargo-audit`/`cargo-deny` PASS（担当: R16/Phase 1 `PR-103`）。
  - `BLK-09`: ネットワーク隔離環境でのmacOS/Windows製品ビルド＋macOS Gateway 20回反復再現（担当: R13追補）。
- **関連機能実装開始阻害 (`FEATURE_IMPL_BLOCKER`)**:
  - `BLK-04` (`F11` PROTECT B04), `BLK-05` (`F06` GPL FFmpeg B14), `BLK-06` (`F08/F10` モデル重み B17), `BLK-07` (`F04` Cache AAD B13), `BLK-08` (`F13` 診断redaction B05)。
- **リリース阻害 (`RELEASE_BLOCKER`)**:
  - `BLK-03` (B18通知音置換＋B23 SBOM/NOTICE), `BLK-10` (Windows RTX 4060 Ti 85シナリオ＆24h soak), `BLK-11` (日本語IME 420ケース実機試験), `BLK-12` (B21 OS SDK/署名/特許法務確認)。
- **将来検証 (`FUTURE_VERIFICATION`)**: `BLK-13` (`F17.1` CPU renderer PoC), `BLK-14` (R14 404 2件・未精査633 heads・R15 238 parse errors)。
- **非採用のため追加調査不要 (`NO_FURTHER_RESEARCH_REJECTED`)**: `BLK-15` (dsrpカタログB09・任意DLL B08・回避Mod B10・iced/GPUI B16・scratch再利用)。

## 既存担当への追補プロンプト（無意味なR20+は新設しない）
- [`followup-prompts/R13-isolated-native-followup.md`](followup-prompts/R13-isolated-native-followup.md)
- [`followup-prompts/R16-crypto-license-followup.md`](followup-prompts/R16-crypto-license-followup.md)
- [`followup-prompts/R17-windows-hardware-followup.md`](followup-prompts/R17-windows-hardware-followup.md)
- [`followup-prompts/R19-japanese-ime-runtime-followup.md`](followup-prompts/R19-japanese-ime-runtime-followup.md)
