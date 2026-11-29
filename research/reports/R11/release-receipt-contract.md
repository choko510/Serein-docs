# R11-B — 改訂設計（未承認）

正本: [canonical-plan.json](canonical-plan.json)。R12 #19 固定監査 SHA: `b92ddc4950bd2da01876ff070314362a89055cb9`。この文書は設計契約であり、実装・試験の合格・ADR承認を意味しない。

## Receipt schema
必須 fields: receipt_id, issuer_id, issued_at, expires_at, nonce, policy_version, upstream_sha, previous_main_sha, patch_stack_digest, manifest_digest, selection_digest, candidate_commit_sha, candidate_tree_oid, final_integration_commit_sha, final_integration_tree_oid, approval_target_sha, target, profile, toolchain, fixture_digest, advisory_db_sha, evidence_digest, command_results[{argv,exit,status}], artifact_digests[{name,sha256,size}], gate_id, signature. 人間承認receiptは同じcontextと署名者の権限・役割を持つ。認可済発行者の署名を保護されたtrust rootで検証し、exact context、期限、nonce、未使用、個別exit、digest、scopeを照合。CI successだけでは不可。署名・nonce ledgerの実装は未実証。
M-10は全選択範囲＋必須gate、対象OS、最終commit、配布物のhash。署名済packageをPhase 10に作る。Phase 11はsource/依存/asset/config/package bytesの変更なし。変更時はM-10へ戻り再build・全影響gate再実行・人間再承認。M-11は実際の公開対象artifactのdigest・署名・provenanceを照合して一度だけ承認、再利用しない。
