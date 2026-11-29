# Open Questions for Human Decision & R12 Review (R11)

1. **製品名・実装リポジトリ**: 正式な製品名およびGitHub実装リポジトリURL（新規作成または既存指定）。
2. **最終ライセンス承認 (`ADR-005`)**: 推奨案 A+C（本体 `MIT OR Apache-2.0` 維持＋GPL/AGPL機能は独立実装）を確定するか、GPLv3切替（案B）を検討するか。
3. **上流固定SHA (`ADR-001`)**: Phase 1開始時点で `6d1fa13f776545492a0250ca3973c54890d8a286` を初期ベースとするか、開始直前の最新検証済みmainへ更新するか。
4. **Windows x64 RTX 4060 Ti 8GB 実機検証環境の用意**: self-hosted GitHub Actions runnerまたは開発者手元実機でのR08ベンチマーク・IME 420ケース・24h soakの実行体制。
5. **配布・コード署名予算 (`ADR-016` / B21)**: Windows Authenticode・macOS Apple Developer notarization・minisign鍵管理の運用体制と法務確認窓口。
6. **正式サポートOS範囲**: Windows x64を最優先としつつ、Windows ARM64 / macOS ARM64 / macOS x64 / Linux (Wayland/X11) のどこまでをリリース必須ゲートにするか。
7. **PROTECT (`F11`) の長期要否**: 初期非採用（DEFER）とした内蔵WireGuard機能を将来Phaseで本当に維持したいか、OS標準VPN＋既存proxyで十分として恒久見送りにするか。
