# R09 — Round 2 source-path review

Date: 2026-11-28 JST. 対象はRound 1と同じ5固定HEAD。全source runtime/全履歴監査とは異なる。外部サービス/アカウントへの試験は行わない。

## 証拠水準

E25–E55は取得したソースの該当行の静的観測。テスト定義は実行結果でない。全文が返ったファイルも全行の意味解析を保証しない。CONFIRMED_PATH/CONFIG/LOCK_RANGEは経路・設定・版範囲の確認であって攻撃実証ではない。HYPOTHESISは成立条件未確認。Round 1の指摘をこの文書で補足・反証する。

| ID | 固定リンク | 観測 |
|---|---|---|
| E25 | [Serein/crates/platform/src/lib.rs:322–391](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/src/lib.rs#L322-L391) | fallback only NoStore; pre-write stale marker and old file retirement; locked/refused native write fails. |
| E26 | [NuSerein/crates/platform/src/lib.rs:188–249](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/crates/platform/src/lib.rs#L188-L249) | explicit enabled fallback after any keyring error; existing fallback refreshed, stale marker checked, logout marker before native deletion. |
| E27 | [NuSerein/crates/platform/src/plaintext_login.rs:1–37](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/crates/platform/src/plaintext_login.rs#L1-L37) | default false opt-in; keep directory when disabled for cleanup. |
| E28 | [Serein/crates/client-core/src/auth.rs:116–179](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/client-core/src/auth.rs#L116-L179) | Zeroizing secret, redacted Debug; test definition for header injection. |
| E29 | [NuSerein/apps/desktop/src/connection/session.rs:181–340](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/apps/desktop/src/connection/session.rs#L181-L340) | expected_user and READY user validation, generation and epoch in emitted events. |
| E30 | [NuSerein/crates/discord-api/src/http.rs:235–389](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/crates/discord-api/src/http.rs#L235-L389) | bounded cooldown, permits, sensitive auth, ambiguous write failure; MFA resumed with current client. |
| E31 | [NuSerein/crates/discord-api/src/http.rs:390–507](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/crates/discord-api/src/http.rs#L390-L507) | response body bounded, zeroized buffer, unauthorized stop, one MFA replay; no assertion about remaining branches. |
| E32 | [Nivra/crates/model/src/protect.rs:1–29](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/crates/model/src/protect.rs#L1-L29) | scope containment exact or Complete; Complete precedes login. |
| E33 | [Nivra/crates/discord-api/src/lib.rs:156–158](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/crates/discord-api/src/lib.rs#L156-L158) | REST complete proxy. |
| E34 | [Nivra/crates/discord-gateway/src/lib.rs:1378–1378](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/crates/discord-gateway/src/lib.rs#L1378-L1378) | Gateway websocket complete route. |
| E35 | [Nivra/crates/discord-voice/src/transport.rs:475–819](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/crates/discord-voice/src/transport.rs#L475-L819) | voice websocket including reconnect; Datagram Voice. |
| E36 | [Nivra/crates/discord-voice/src/transport.rs:1426–1737](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/crates/discord-voice/src/transport.rs#L1426-L1737) | stream websocket and Datagram Streams. |
| E37 | [Nivra/apps/desktop/src/avatars.rs:839–843](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/apps/desktop/src/avatars.rs#L839-L843) | avatars Complete route. |
| E38 | [Nivra/apps/desktop/src/downloads.rs:717–724](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/apps/desktop/src/downloads.rs#L717-L724) | preview singleton client with Videos route. |
| E39 | [Nivra/apps/desktop/src/uploads.rs:99–103](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/apps/desktop/src/uploads.rs#L99-L103) | uploads Videos route. |
| E40 | [Nivra/apps/desktop/src/updater.rs:529–545](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/apps/desktop/src/updater.rs#L529-L545) | updater explicit no_proxy and restricted redirects. |
| E41 | [Nivra/apps/desktop/src/main.rs:2765–2860](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/apps/desktop/src/main.rs#L2765-L2860) | complete route teardown waits; partial route keeps session; pending work checked. |
| E42 | [Nivra/crates/protect/src/lib.rs:432–511](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/crates/protect/src/lib.rs#L432-L511) | Datagram captures epoch, ensures current; direct path exists only when profile absent; packet-level coverage not proven. |
| E43 | [Nivra/crates/platform/src/diagnostics.rs:130–164](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/crates/platform/src/diagnostics.rs#L130-L164) | env-flag debug_line stderr emits raw message; ultra file redacts message. |
| E44 | [Nivra/crates/platform/src/diagnostics.rs:250–376](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/crates/platform/src/diagnostics.rs#L250-L376) | normal logs redacted, export bound; scope/caller/ZIP not fully traced. |
| E45 | [Nivra/apps/desktop/src/protect_profiles.rs:420–490](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/apps/desktop/src/protect_profiles.rs#L420-L490) | remember callback forget does not return result; cleanup failure may be hidden, retry journal not proven. |
| E46 | [Serein/apps/desktop/src/extensions.rs:532–563](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L532-L563) | gate checks before/after execution and grant checks on selected outputs. |
| E47 | [Serein/apps/desktop/src/extensions.rs:213–231](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L213-L231) | starter package checksum/size and grants initialized from manifest; consent path not established. |
| E48 | [Serein/apps/desktop/src/extension_bridge.rs:446–529](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L446-L529) | bounded message event queues; host lifecycle still requires audit. |
| E49 | [NuSerein/crates/platform/src/video/ffmpeg.rs:20–75](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/crates/platform/src/video/ffmpeg.rs#L20-L75) | pixel and unit bounds plus memory estimate, not whole-process budget proof. |
| E50 | [NuSerein/crates/platform/src/video/ffmpeg/decode.rs:54–80](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/crates/platform/src/video/ffmpeg/decode.rs#L54-L80) | reject empty/oversize unit at decoder interface. |
| E51 | [YapFast/crates/yapfast-discord/src/cache/sealed.rs:128–220](https://github.com/yapfast/yapfast/blob/cfa11e7cad4849dd4b29307ef862ac4216deb6c7/crates/yapfast-discord/src/cache/sealed.rs#L128-L220) | chunk AEAD authentication with empty AAD; login header read separately; scope/key separation need verification. |
| E52 | [YapFast/crates/yapfast-discord/src/cache.rs:629–750](https://github.com/yapfast/yapfast/blob/cfa11e7cad4849dd4b29307ef862ac4216deb6c7/crates/yapfast-discord/src/cache.rs#L629-L750) | token-derived login ownership, relabel on refresh, key/login read independently, no-key skip. |
| E53 | [YapFast/src/update/install.rs:415–461](https://github.com/yapfast/yapfast/blob/cfa11e7cad4849dd4b29307ef862ac4216deb6c7/src/update/install.rs#L415-L461) | verify signed manifest before asset checksum/install; platform-specific rename; rollback not proven. |
| E54 | [Nivra/crates/platform/src/lib.rs:79–124](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/crates/platform/src/lib.rs#L79-L124) | native session credential functions; no plaintext path in selected functions. |
| E55 | [dsrp/crates/platform/src/lib.rs:147–260](https://github.com/projecthorizon993/dsrp/blob/f5a8dfec0dfbfd345ad94dac980251783d90ac61/crates/platform/src/lib.rs#L147-L260) | native session credential functions; no plaintext path in selected functions. |

## 1. 認証とセッション

Serein: E25で、構成済みfallback directoryがあれば古い平文entryをretireしstale markerを立ててからnative write。NoStoreのみ平文保存に降格し、locked/denied等はエラーにする。E28はZeroizingとDebugのredactionを備える。NuSerein: E26/E27ではfallback既定false・明示opt-inという利点があるが、有効時はnative保存のあらゆるerrorに対して平文保存へ進む。SereinのNoStore限定とNuSereinのopt-inを両立する方針を提案（既定はsession-onlyまたはkeyring）。Nivra/dsrpは選択したnative session関数に平文保存経路が見えない（E54/E55）。YapFastのLinux file fallbackはE22を参照。全repoでOS keyringの保証範囲、native provider、token copy lifetime、remote auth、更新移行と全消去は別途必要。
NuSereinはE29でexpected_userとREADYの照合、世代つきイベントを確認。古いイベントが全受信箇所で拒否されるかは未証明。R09-18は不明からE25による条件の特定へ進展しR09-20で具体化。

## 2. Discord protocol

E30/E31でNuSereinのREST入場制御、秘密header、bounded response、未知write結果のAmbiguous扱い、限定されたMFA replay、401停止を確認。MFAは正規認証の維持を前提とし制限回避を扱わない。全429分岐、request route epoch、Gateway resume・sequence・permission更新、Voice/DAVE key lifetime/暗号downgradeを実証していない。Serein baselineのGateway圧縮制限はE05。全forkについて再試行・timeoutの性質が一致するとは主張しない。

## 3. PROTECT call-site coverage

| 経路 | Nivra scope | 根拠 | 判定 |
|---|---|---|---|
| REST | Complete | E33 | code-linked |
| Gateway | Complete | E34 | code-linked |
| avatars | Complete | E37 | code-linked |
| preview/download | Videos | E38; downloads.rs 202–205,1319–1322,1420–1423,1520–1523 | code-linked, pool/epoch open |
| attachment upload | Videos | E39 | code-linked |
| voice/camera signaling/UDP | Voice | E35 | code-linked, camera shared path not fully verified |
| screen stream signaling/UDP | Streams | E36 | code-linked |
| updater | explicit no_proxy | E40 | confirmed separate direct route; not proof of token disclosure |
| WireGuard bootstrap DNS | system | E12 | documented exception |
| translation/Spotify/other external feature | unknown | no claim | untraced |
| diagnostics/export | local paths identified | E43/E44 | external sending/ZIP untraced |

Scope containment E32 means partial routes do not include other scopes by design. Complete is not OS VPN. E41 confirms complete change queues teardown and waits; partial changes keep the session and use route-generation mechanisms; E42 confirms UDP epoch checks. These counter the broad R09-04 concern but do not close it. The retained preview client E38 is an explicit review target; no direct-leak claim without fixture. E40 directly answers R09-11 for the updater. Route design must distinguish explicit exclusions from leaks, including direct updater exception and endpoint bootstrap DNS. Use only mock services, fake transports, local DNS/packet counters with network blocked.

Remembered profiles E45 plus platform chunks E15: explicit cleanup errors are not always propagated. No proof secret remains on a particular failure; fake backend and restart journal test mandatory. Network key deletion must be distinct from deleting public profile metadata.

## 4. Extension trust

E46 confirms positive grant checks and gate before/after selected WASM invocation; E47 confirms starter package checksum and length checks but not publisher signature/consent; E48 confirms bounded message queue. Extend host tests to verify per-account grants, revoke during worker completion, resource limits across modules, deleted-message retention consent, credential-free snapshots, package update key continuity and crash/teardown. Native mods remain trusted-process code. Catalog status is not runtime isolation. Do not port warning suppression or unauthorized access features.

## 5. Media/input and reliability

E49/E50 show NuSerein FFmpeg API limits on coded pixels and unit sizes, with memory estimates. They do not bound native allocations or concurrent workers globally. Require decoder/encoder/FFI budget, safe library loading, cancellation and join, invalid media rejection, timeouts, font/image/GIF/clipboard/IPC limits. Other codecs/platforms are not covered by these two files. No build or fuzz executed.

## 6. Privacy and data lifecycle

E43 is a confirmed conditional raw stderr path; E44 demonstrates redaction and bounded logs/export on separate path. No actual credential in stderr demonstrated. Unify all sinks, test synthetic marker at each caller, keep export explicit and scrub scope strings, stacktrace, URL query and metadata. Nivra diagnostic ZIP and translation remain untraced. Serein diagnostics source has bounded queue/ring/file sizes (crates/diagnostics/src/lib.rs:25–38). YapFast logging has 4 MiB rotation threshold (crates/yapfast-core/src/logging.rs:35–74); no global redaction guarantee. YapFast E51/E52 chunk encryption is a useful design candidate but owner metadata authentication, key separation, atomic login/key snapshots and cache refresh/erase need verification. Do not infer exploitability from header design alone. NuSerein persistent cleanup E08 remains useful with WAL/backup/TTL tests.

## 7. Dependency and release

D06: fixed RustSec database and 15 specific advisory IDs independently checked; see dependency-security.md. NuSerein crypto-bigint meets patched version range; dsrp matches 7 affected advisory IDs (TLS family overlaps) and Nivra 3. Serein appears to have stale root-lock exclusions; inspect fuzz/extension/SDK locks before removing. No version comparison alone proves executable attack or whole dependency safety. E53 confirms YapFast signed sums verify before asset checksum/install; ensure safe path, trust key rotation, downgrade, crash rollback and OS permissions. No runtime release validation.

## 8. Upstream ancestry and security retention

GitHub compare against Serein HEAD: NuSerein merge-base d9d87471f0ea2190da3f90db815e115045461703, ahead 636/behind 288; Nivra 56ad4471ab81fd2003f19e1feb5880b18da89a0c, ahead 477/behind 604. Both diverged. Compare API returned 300 file entries (cap), not all history. dsrp cross-repo compare 404, merge-base unknown; YapFast independent. Direct endpoint tree inventory can identify path/blob differences but cannot establish ancestry, equivalent fixes, or cherry-picks. Require security fix lineage (upstream commit→local patch→test) for every accepted change. Do not transplant entire Cargo.lock or auth/network code.

## 9. Completion and boundaries

This round adds 31 source evidence records and 10 findings (28 total in CSV; some observations overlap and are not independent vulnerabilities). R09-26 counts advisory IDs, not independent defects. No confirmed P0 exploit. No actual services, real accounts, secret collection, external repository writes, implementation or merge. Local container network DNS cannot resolve github.com; cargo and cargo-audit executables not found. Hence checkout/build/cargo audit/fuzz/packet tests not run. GitHub connector permits fixed-source inspection. See coverage.md and source-inventory.csv for exact inventory scope, remaining verification, and next owner. R09 remains IN_PROGRESS / static evidence expanded; EVIDENCE_READY and phase acceptance not claimed.

## 9.1 — Targeted follow-up to priority-source scan (E63–E69)

304/304 selected paths retrieved; 172882 split-line records; 0 retrieval errors. Inventory identity/order check PASS; see [source-screen-summary.md](source-screen-summary.md). Lexical indicators are not semantic proofs. Zero explicit TLS-bypass regex matches is not a certificate-validation guarantee. Follow-up CODE observations:

| Evidence | Source (fixed SHA) | Observation / limitation |
|---|---|---|
| E63 | Serein updater_install.rs [592-L698](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/updater_install.rs#L592-L698) | Entry-count/size checks, encrypted/symlink rejection, checked size accumulation and cancel checks in custom staged unpack path. Not a blanket ZIP-crate mitigation; validate all entry methods and update artifacts with offline fixtures. |
| E64 | NuSerein updater_install.rs [605-L714](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/apps/desktop/src/updater_install.rs#L605-L714) | Entry-count/size checks, encrypted/symlink rejection, checked size accumulation and cancel checks in custom staged unpack path. Not a blanket ZIP-crate mitigation; validate all entry methods and update artifacts with offline fixtures. |
| E65 | Nivra updater_install.rs [542-L650](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/apps/desktop/src/updater_install.rs#L542-L650) | Entry-count/size checks, encrypted/symlink rejection, checked size accumulation and cancel checks in custom staged unpack path. Not a blanket ZIP-crate mitigation; validate all entry methods and update artifacts with offline fixtures. |
| E66 | dsrp updater_install.rs [607-L710](https://github.com/projecthorizon993/dsrp/blob/f5a8dfec0dfbfd345ad94dac980251783d90ac61/apps/desktop/src/updater_install.rs#L607-L710) | Entry-count/size checks, encrypted/symlink rejection, checked size accumulation and cancel checks in custom staged unpack path. Not a blanket ZIP-crate mitigation; validate all entry methods and update artifacts with offline fixtures. |
| E67 | Serein crypto.rs [25-L32](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-voice/src/crypto.rs#L25-L32) [88-L108](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-voice/src/crypto.rs#L88-L108) [492-L495](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-voice/src/crypto.rs#L492-L495); NuSerein crypto.rs [25-L32](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/crates/discord-voice/src/crypto.rs#L25-L32) [93-L113](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/crates/discord-voice/src/crypto.rs#L93-L113) [468-L471](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/crates/discord-voice/src/crypto.rs#L468-L471); Nivra crypto.rs [27-L34](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/crates/discord-voice/src/crypto.rs#L27-L34) [88-L108](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/crates/discord-voice/src/crypto.rs#L88-L108) [462-L465](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/crates/discord-voice/src/crypto.rs#L462-L465); dsrp crypto.rs [25-L32](https://github.com/projecthorizon993/dsrp/blob/f5a8dfec0dfbfd345ad94dac980251783d90ac61/crates/discord-voice/src/crypto.rs#L25-L32) [86-L106](https://github.com/projecthorizon993/dsrp/blob/f5a8dfec0dfbfd345ad94dac980251783d90ac61/crates/discord-voice/src/crypto.rs#L86-L106) [448-L451](https://github.com/projecthorizon993/dsrp/blob/f5a8dfec0dfbfd345ad94dac980251783d90ac61/crates/discord-voice/src/crypto.rs#L448-L451) | Four related clients use XChaCha20Poly1305 RTP protection, explicit nonce exhaustion errors, private/public signing identity zeroize on Drop, DAVE recovery limit. This is a positive baseline to preserve, not proof of nonce uniqueness across key/connection lifetimes, replay rejection, all key buffers erased, or DAVE interop. |
| E68 | [dsrp updater_install.rs L201–L217](https://github.com/projecthorizon993/dsrp/blob/f5a8dfec0dfbfd345ad94dac980251783d90ac61/apps/desktop/src/updater_install.rs#L201-L217), [Serein L201–L204](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/updater_install.rs#L201-L204) | dsrp missing notice/license files in existing Windows install warn rather than block, unlike baseline check. This is existing-install validation only; newly staged package still checks files (dsrp L723–L728). Preserve baseline or make portable exception explicit with R06 approval. |
| E69 | [YapFast stream_worker.rs L1819–L1841](https://github.com/yapfast/yapfast/blob/cfa11e7cad4849dd4b29307ef862ac4216deb6c7/crates/yapfast-core/src/stream_worker.rs#L1819-L1841), [L2025–L2034](https://github.com/yapfast/yapfast/blob/cfa11e7cad4849dd4b29307ef862ac4216deb6c7/crates/yapfast-core/src/stream_worker.rs#L2025-L2034) | Worker subprocess spawn and reports thread; bounded wait before kill/wait in stop path. Not proof of all report-thread joins, descendant-process cleanup, IPC authentication or crash cleanup. |

Preserve known positive checks during porting. In G03, use local deterministic crypto vectors and fake key epoch transitions, duplicate/reordered packets, exhaustion and reconnect. In G10 use synthetic signed packages with malformed/oversized archive metadata and entries, failure injection at staging/handoff/rollback, and assert no writes beyond stage and no unverified installation. In G06 assert parent/child/report thread retirement and bounded IPC under synthetic cancel/exit/error. No real services, binaries or exploit testing performed. E63–E69 are static evidence only.
