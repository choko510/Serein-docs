# R11-D/1 (R12-F Final Minimal Correction) → R12 Recheck Handoff (Draft / NOT_READY)

- **監査対象元 SHA**: `1f8ae428affed1199d8c250b32096c9489d11225`
- **参照した R12-F 指摘 SHA**: `8923613` ([PR #19](https://github.com/choko510/Serein-docs/pull/19))
- **対象範囲**: 残存Phase 1開始ブロッカー2件 (`R12F-01`, `R12F-02`) および後続昇格ゲート契約1件 (`R12F-03`) の最小是正のみ（新規調査・全般書き換え・本番インフラ実装なし）

## R12-F 最小是正結果
1. **`R12F-01` (Lease Revision CAS & Pending Use Block)**:
   - `acquireLease` で `epoch` および `trusted_context.epoch` を前進させて `commitMutation(store, oldEpoch, nextState)` で確定。再入による古いスナップショットからの二重取得をCASで拒否。
   - `checkLease` に `if (st.pending_tx) return false;` を追加し、`pending_tx` 中は既存leaseの使用も拒否。既存のfencing token / TTL / identity検証を維持。
2. **`R12F-02` (Generation-Start Revision Lower Bound on Evidence)**:
   - `generation_start_epoch` を状態に永続化し、`withdraw` / `restoreNormalProfile` / `prepareNextCandidate` で `candidate_generation` が増加するたびに `generation_start_epoch = nextEpoch` を記録。
   - `authorizeTransition` で再利用証跡の下限を `r.context.epoch >= st.generation_start_epoch` に厳格化。同一スコープでの `restoreNormalProfile` 後も旧世代証跡では M-10 に到達不可としつつ、同一世代内の不変証跡再利用と厳密承認（`epoch`＋`nonce`）を維持。
3. **`R12F-03` (PR-102/PR-201 セキュア昇格ゲート契約＋入力検証)**:
   - `prepareNextCandidate` で許可キー allowlist と形式検証を追加し、供給された `upstream_sha`/`patch_stack_digest`/`manifest_digest`/`target`/`toolchain`/`fixture_digest`/`advisory_db_sha` を検証・反映（未対応入力は拒否）。実リポジトリでの上流同期・PKI・サーバー試験は隔離Phase 1開始前ではなく `PR-102`/`PR-201` 昇格ゲートとして明記。
