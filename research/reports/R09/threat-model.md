# R09 Threat model
状態: proposal / static evidence only. 対象HEADは親報告書参照。

## 資産と主体
資格情報（Discord token/session、proxy password、WireGuard private key、update signing trust）、メッセージ/添付/音声映像/履歴/診断、account/permission状態、実行環境・配布物・上流更新経路。攻撃主体は不正入力送信者、悪意ある拡張、同一端末の低信頼プロセス、悪意あるproxy/peer、改変された配布経路、依存・CI侵害。root/admin侵害への完全防御は非目標。Discordのサービス制限・権限回避は非目標。

## 信頼境界
```text
[OS keyring] <-> [trusted desktop / account epoch]
                         |-> [REST/Gateway] -> [route policy] -> [TLS/remote]
                         |-> [voice/camera/stream UDP] -> [route policy]
                         |-> [media workers / cache / diagnostics]
                         |-> [minimal snapshot + grant epoch] -> [untrusted Wasm]
                         |-> [native built-in = trusted code, not sandbox]
                         |-> [external services, only explicit consent]
[release metadata + artifact] -> [signature/hash/channel/version verification] -> [installer]
[upstream signed/verified provenance + patch stack] -> [sync gate] -> [release]
```
network policyはOS全体VPNを意味しない。Completeの範囲・除外を列挙し、endpoint bootstrap DNS・update・外部翻訳を別分類。scope offで保護対象の通信を暗黙許可しない。native code/FFIはプロセス権限を持ち得る。Wasm importなしでもhost snapshotやoutput actionから情報流出し得る。

| Threat | STRIDE | 資産/境界 | 想定影響 | 予防/検証 |
|---|---|---|---|---|
| T01 credential storage/late write | I/T | keyring↔session | logout後復活、機密露出 | G01 |
| T02 stale event/account switch | T/E | gateway↔state | 異アカウント混入 | G02 |
| T03 duplicate mutation/429 | T/D | REST↔remote | 重複更新、rate limit | G03 |
| T04 route transition/peer outage | I/D | scope↔network | 禁止direct、DNS露出 | G04 |
| T05 malicious extension/revocation | E/I/T | host↔Wasm/native | 権限越境、データ流出 | G05 |
| T06 decoder/worker exhaustion | D/T | media/IPC↔worker | hang、OOM、orphan | G06/G08 |
| T07 retention/export | I/R | cache/log↔disk/export | 予期せぬ保持/送信 | G07 |
| T08 forged update/dll/dependency | S/T/E | distribution↔execution | code execution | G09/G10 |
| T09 security patch divergence | T/D | upstream↔patch stack | 修正喪失、保守停止 | G11 |
| T10 voice/DAVE downgrade | I/T | encrypted media↔peer | 機密性/整合性低下 | G03 |
| T11 external URL/clipboard | S/I/E | message↔OS | 意図しない操作 | G08 |

## 不変条件
I1 tokenは許可された宛先へだけ、ログ/診断/extensionへ出さない。I2 account epoch変更時旧イベント/queued actionを拒否。I3 protected scope内はroute不明/障害/世代不一致なら停止。I4 権限はhostで実行直前に確認し、取消後は既存leaseを退役。I5 resource budgetは個別だけでなく全worker合計に課す。I6 logoutとeraseの違いを明示、消去は再起動後も成立。I7 配布物は信頼済みmetadataとhashでbind。I8 feature-offとrollbackでもsecurity fixを失わない。

## Nivra重点
E11 route_snapshot/ensure_scope_currentは局所的な世代対策。HTTP in-flightはhost退役が前提のためcall graph未確認。E12/E13 IPv4のみ、固定resolver、endpoint DNS例外は確認済み制約。E14 local inlet認証と上限は確認済みだが全listener lifetime・process境界の実証なし。E15 chunk欠落/削除失敗は仮説（上位の整合性検証未確認）。E16 startup deadline・失敗時のUIは別途fixture。R03と重複せず、経路証明と採用阻害条件を担当する。

## Round 2 boundary refinements

- T01 credential authority: directory metadata, native credential backend and stale tombstone are separate authorities. Require opt-in plus NoStore-only fallback if explicitly allowed; disabled means no plaintext persistence and cleanup still works. Serein E25/NuSerein E26/E27.
- T04 route boundary: Complete scoped to Discord traffic, not updater or bootstrap DNS by default. Explicit exception register and route-generation/client-pool retirement. E32–E42.
- T07 diagnostics: stderr may bypass file redactor (E43); export and stderr are independent sinks. Local synthetic secret markers only.
- T07 cache: login header and AEAD authenticated data are separate (E51/E52); test account key separation and refresh/switch atomicity before import.
- T08 dependency: advisory affected version != reachable exploit; package absence != protocol security. D06 distinguishes stale suppression, fixed version, informational and affected range.
