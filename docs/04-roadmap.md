> 初期ロードマップ（歴史資料）。最新の実装順序・Phase 1〜11のゲートは [現行設計](00-current-plan.md) と [R11-D/1 canonical plan](../research/reports/R11/canonical-plan.json) が優先。Phase 1は人間承認済み。実装・日常検証については [ADR-DEV-001](adr/ADR-DEV-001-practical-development.md) が優先。 [R25差分案](../research/reports/R25-delta-synthesis.md) は未承認・入力統合済み（部分証拠）。

# ロードマップ・品質ゲート

以下は初期Phase 0の歴史的ロードマップ。現行はPhase 1承認済み。未承認の追加候補を実装許可と解釈しない。

| Phase | 作業 | 出口条件 |
|---|---|---|
| 0 | 5 repo と追加 fork、機能、依存、ライセンスの調査 | 固定 SHA、調査票、重複統合、優先順位、未解決事項 |
| 1 | upstream-first 基盤の PoC | baseline build、feature-off 基準一致、実装 repo 承認 |
| 2 | 同期・パッチ運用 | 歴史的同期2回、競合レポート、rollback 試験 |
| 3 | 必要最小限の拡張境界 | API contract、移植 PoC、既存 SDK 優先 |
| 4 | 性能計測基盤 | 再現可能 baseline、OS別指標、回帰判定 |
| 5 | 低メモリ設計 | 計測で利益を証明、上流追従を維持 |
| 6 | NuSerein 機能 | 機能毎の採用 ADR・回帰・off 試験 |
| 7 | Nivra 機能 | 通信保護・暗号・権限境界・障害復旧 |
| 8 | dsrp / Mod | カタログ証拠、各設定の動作、SDK 安全性 |
| 9 | 統合・品質・配布 | 全OS宣言範囲、署名/ライセンス、性能、更新/rollback |

Phase 5–8 のうち独立部分は Phase 1–4 のゲート後に並列化できる。依存する schema、core、hook を無断で同時変更しない。

## 採用ゲート
ソースと固定 SHA、上流重複調査、ライセンス/帰属、実際の動作、変更範囲と依存、性能コスト、セキュリティ、feature-off、同期/rollback、試験根拠。満たさない場合は defer/reject の理由を記録。最終承認は人間。

## リリースゲート
上流セキュリティ修正の確認、回帰テスト、設定移行、依存監査、SBOM/notice、配布物 provenance と署名方針、全子プロセスを含む性能、長時間試験、サポートOSの検証。実際のサービス試験なしに完全互換を主張しない。

