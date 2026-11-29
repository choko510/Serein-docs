# R11-B — 改訂設計（未承認）

正本: [canonical-plan.json](canonical-plan.json)。R12 #19 固定監査 SHA: `b92ddc4950bd2da01876ff070314362a89055cb9`。この文書は設計契約であり、実装・試験の合格・ADR承認を意味しない。

## Mandatory S baseline
PR-103: pinned/current advisory DB、root/auxiliary target graph、crypto-bigint 0.5.5 advisoryの正確な固定範囲とNu vendor provenance、hpke-rs/p256/elliptic-curve/davey/openmls/MSRVの連動を検証。>=0.7.6は候補条件であってPASSではない。DAVE known-answer、MLS epoch/rekey/replay、nonce、zeroization、interop、constant-time assurance。audit/denyの実脆弱性・yanked・license/source・CLI/DB/network失敗を別分類。ignore禁止。
PR-106: OS資格情報ストア、不可時session-only、平文/同ファイル鍵fallback禁止、logout journalと世代fence(T06)。
PR-107: account/cache/durable cleanup (T11)。PR-402: typed redaction all sinks、stderr/panic/ZIP filename sentinel(T05)。
PR-1101: signature、channel/OS/arch/size/digest/expiry、rollback floor、pre-extraction safety(T10)。
F11 PROTECTはDEFER、tri-state fail closed、DNS/IPv6/all egress未実証のまま採用不可。WASM permission revokeは直前再検証(T07)、native同一process全権限として審査。translation brokerは明示同意/限定送信/取消、IPC peer/bounds/orphan(T08/T09)、download path/redirect/rate/permission(T12)を個別試験。実service試験は承認済隔離以外禁止。すべての実行証拠は未取得のものをNOT_RUNとして維持。
