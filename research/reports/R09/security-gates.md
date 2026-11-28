# R09 Security gates
状態: proposal / NOT RUN. 必要条件であって採用決定ではない。

## 優先度
P0: 確認された重大資格情報流出、任意コード実行、保護境界の重大な破壊等。直ちにrelease停止/安全な縮退。P1: 重大な権限・通信・データ整合性・依存/同期リスク。未確認の仮説でも該当機能の採用を保留。P2: 制約、限定的な影響、監査/運用改善。条件・期限をADR。P3: 低影響の文書・観測改善。severityは影響想定であり実証状態とは独立。confirmed exploitは今回なし。

| Gate | Fixture/手順（実サービス不使用） | 合格条件 | 失敗時 |
|---|---|---|---|
| G01 credentials | fake keyring timeout/late completion/chunk gap/delete fail、2 account、migration crash | plaintext既定保存なし、旧authority復活0、削除失敗可視化/再試行、sentinel secret log 0 | login persistence/remembered profile off |
| G02 session epoch | fake Gateway replay、reorder/duplicate/resume/switch/logout | old epochのstate更新0、account混入0、permission変更反映 | reconnect/cache patch off |
| G03 protocol | fake REST 429/5xx/lost ACK、TLS invalid cert/redirect、offline voice DAVE vectors | bounded wait、非冪等write blind retry 0、権限再確認、無許可redirectに資格情報0、暗号downgradeなし | affected write/voice off |
| G04 route | local fake proxy/WG peer, transport spies, network namespace firewall、scope matrix、apply/revert/drop/IPv6/DNS | protected禁止経路packet 0、old socket停止、scope外は仕様通り、endpoint DNS例外明示、失敗はblock | protection offか通信停止。暗黙direct禁止 |
| G05 extension | synthetic Wasm imports/fuel/memory/manifest mismatch、grant revoke midflight、forged artifact | deny default、secret snapshot 0、取消後action 0、resource limit、trap隔離、署名/更新検証 | 個別拡張停止 |
| G06 worker | synthetic media/recording fake devices、cancel/revoke/logout、soak | worker retire/join、mic停止、orphan 0、queue/FD/RSSはR08 budget内 | recording/media拡張停止 |
| G07 retention | synthetic accounts、cleanup kill/restart、WAL/cache/export、sentinel logs、fake translation | account境界、削除再表示0、TTL、diagnostics secret 0、外部送信opt-in | history/diagnostics/translation off |
| G08 inputs | bounded fuzz corpus: image/GIF/video/font/decompress/message/URL/clipboard/IPC | no crash/OOM/deadlock、危険警告保持、サイズ/timeout、外部URI明示操作 | parser/extension停止 |
| G09 dependencies | fixed SHA/DB、exceptionあり・なしのaudit/deny、vendor/SBOM | 未評価advisory 0、例外はowner/期限/到達性/承認、lock drift検出 | release停止 |
| G10 distribution | fake signed metadata/hash/tag/channel、modified archive、downgrade、DLL path、workflow lint | 信頼検証失敗でinstall 0、SHA pinned Actions、最小権限、rollback整合 | update/release停止 |
| G11 upstream | upstream過去2組 replay、security fix regression、feature on/off、schema rollback | fix継承、offで安全baseline、未解決P0/P1なし | offending patch撤回 |

## PROTECT matrix
REST/Gateway/avatars/CDN/attachment upload/download/voice signaling/voice UDP/camera/stream/update/translation/diagnosticsを個別にroute ownerとscopeに対応付ける。各scopeでdirect/protectedの期待値を先に定義。local fixturesでprimary failure/reserve failure/route generation変更/timeout/startup unconfirmed/explicit disable/IPv6-only/AAAA/peer endpoint bootstrap DNSを検査。DNS serverの固定・IPv4限定を製品の制約としてUI/文書に明示。パケット監視は隔離環境のみ。実Discord・アカウント・実proxyへの試験なし。

## upstream fix優先・撤回基準
共通方針の7日以内は通常同期の暫定目安。提案するsecurity SLA: P0は把握時点で配布停止/縮退判断、P1は1営業日以内にtriage、修正候補を優先し未検証版を公開しない。SLAは未承認。patch ID→upstream fix SHA→対象symbol→regression test→ownerを紐付ける。独自機能と競合する場合 (1) feature flagで安全停止 (2) adapter/patch縮小 (3) 独自patch撤回 (4) upstream修正済みbaselineへrollback/forward fix。設定/credential/schemaを失わないこと。古い脆弱版に戻すrollbackは禁止。feature-offが安全を回復しない場合はバイナリ配布停止。機能価値より安全性を優先。

## CI証拠と受入
PRごとに固定SHA/OS/toolchain/fixture seed/lock hash/advisory DB SHA、実行結果・log redaction、例外期限を保存。not run/skippedをPASSとしない。R08とresource閾値を合意（未合意の数値は測定後ADR）。R07と同期2回、R06とSBOM/配布条件、R12と反証。phase 1前は設計承認のみ、実装・実機テストは別承認。P0/P1の公開報告には秘密・個人データ・攻撃手順を含めない。

## Round 2 targeted fixtures (all NOT RUN)

| gate | fixture | acceptance |
|---|---|---|
| G01-A | fake keyring NoStore/Locked/Denied/Unavailable × opt-in on/off; late save, delete failure, crash restart | NoStore-only with explicit consent if allowed; no plain write for locked/denied; no old login resurrection; pending deletion durable |
| G02-A | synthetic accounts A/B, stale READY/REST events, cache refresh concurrently with switch | epoch/account mismatch ignored, no cross-account data or unbound key/owner snapshot |
| G03-A | fake REST cooldown and oversized/error body, ambiguous write and authorized MFA challenge | no blind retry, bounded wait/body, explicit challenge authorization, expired session stops |
| G04-A | fake local route matrix (REST, Gateway, avatars, files, Voice, Streams, updater, bootstrap DNS) across enable/disable/route switch | correct selected scope, disclosed exclusions, no stale pool/transport beyond acknowledged retirement; fail closed for protected scope |
| G05-A | local WASM with synthetic capabilities, revoke while worker returns, tampered package | no host action after revoke; checksum plus provenance/consent; bounded aggregate budget |
| G06-A | malformed synthetic media metadata, size limit, cancel/close repeatedly | reject, bounded memory, no orphan worker, no unsafe DLL search |
| G07-A | synthetic secret markers to stderr/file/export, cache header/owner tamper and login switch | no marker exported or unredacted; cache account binding, deletion/TTL tests |
| G09-A | fixed DB 3eebb903ba6c, all locks and vendor map, audit with and without exceptions | no unexplained affected ranges, no stale suppression, no informational mislabel; record target reachability |
| G10-A | signed test manifest and artifact, wrong tag/channel/hash/oversize/local path, interrupted install | reject all bad cases, safe rollback and trust rotation |
| G11-A | upstream fix lineage using fixed merge-base and HEAD, feature-off | security fix retained by source and regression test, or remove patch |

Acceptance requires actual offline fixture results; not-run gates cannot be marked PASS. The candidate fixtures are plans only, not test execution or code changes.

## D07/E56–E62 additions

G09: enumerate every tracked Cargo.lock and every other lock type; pin advisory DB, source/registry identity, resolve vendor/git lineage, compare exceptions with no-exception baseline; do not count workspace-name collisions or withdrawn entries; separate informational unsound from vulnerability IDs. G10: release publish requires mandatory security checks for exact source+lock digests and artifact; all tag/dispatch/nightly routes, verify no mutable action references, minimal write permissions, signer/attestation, no stale CI success. G11: source patch provenance, not version label alone. Actual execution NOT RUN.

## Priority-source follow-up (E63–E69)

G03: preserve explicit nonce-exhaustion error and signing identity zeroization; test synthetic key epochs, reconnect, packet reorder/replay and DAVE interop. G06: ensure worker subprocess and reports-thread retirement under cancellation/error, including descendants and bounded IPC. G10: preserve custom archive size/count/cancel/symlink checks; verify all archive paths, stage containment, trust metadata and rollback under fault injection; existing-install notice/license exceptions require explicit R06 approval. 304-file lexical scan is NOT a gate result. All these fixtures NOT RUN.
