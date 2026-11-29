# Acceptance & Quality Gates (R11)

**Phase 1開始条件**、**PRマージ条件**、**製品リリース条件**を明確に分離して管理する。

## 1. Phase 1 開始ゲート（実装リポジトリ作成・起動前）
- [ ] R12独立監査が完了し、致命的な設計破綻がないことを確認済み。
- [ ] 人間による必須ADR承認: `ADR-001` (Serein基盤), `ADR-002` (上流同期), `ADR-005` (最終ライセンス方針)。
- [ ] 製品名および実装リポジトリの決定。
- ※ 注意: `F11` (PROTECT), `F06` (GPL FFmpeg), `F17.1` (CPU renderer), 全937 Modの実機検証は **Phase 1開始条件に含めない**。

## 2. PRマージゲート（全実装PR共通）
- [ ] 対象OSの隔離ビルド・テスト PASS。
- [ ] `feature-off` (`--no-default-features`) で上流基準挙動と一致。
- [ ] 上流2区間replay PASS・保守予算内（`patch-budget.md`）。
- [ ] 厳格 `cargo-audit`（脆弱性0件、ignore禁止）および `cargo-deny` PASS。
- [ ] 該当領域のnegative test（T01–T12、R18 28種mutation等）PASS。
- [ ] 性能影響PRはR08契約で10%超の回帰なし。

## 3. 製品リリースゲート（Phase 11 — 公開配布前）
- [ ] 上流最新セキュリティ修正が48時間〜7日以内に取り込み済み。
- [ ] `B02/B03` (`crypto-bigint >=0.7.6`), `B18` (未許諾通知音置換), `B23` (全OS SBOM/NOTICE/provenance), `B21` (OS署名・法務確認) がすべて **CLEARED**。
- [ ] Windows x64 + RTX 4060 Ti 8GB 実機でのR08 85シナリオ・10+ペア測定および24h soak PASS。
- [ ] 日本語IME 420ケース実機試験（MS-IME / Google日本語入力 / IBus / Fcitx5 / Kotoeri）で誤送信0。
- [ ] `T10` 署名検証・rollback floor・データ移行ロールバック実機確認PASS。
