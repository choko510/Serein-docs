# R09 — Security, Privacy and Reliability Audit

- 状態: IN_PROGRESS / 拡張静的監査済み・実行検証未実施（EVIDENCE_READYではない）
- 担当 / 日付: R09 / 2026-11-28 JST
- 管理repo基準: c321cce7e4d43b47a4ad2f8b11134ea1d1dadfec
- 共通祖先: NuSerein/Nivraは取得、dsrpは比較API 404。YapFastは別系統。fork全履歴や修正継承は未証明。
- 範囲: 5固定HEADの全ツリー、304優先パスの静的スクリーニング（172882 split-line records）、16 Cargo.lock、267 RustSec advisory、35 workflows、個別CODE証拠69件。全ソース精読・全PR監査・ビルド・実行・正式cargo-auditは未実施。
- 使用ツール: GitHub connector get_repo, fetch(branches/main, git/trees/<SHA>?recursive=1), fetch_file(ref=<SHA>), search_branches, fetch(pulls/issues)。行番号は取得したテキスト由来。TEST/MEASUREDなし。
- 関連: R01/R02/R03/R04/R05（実装経路）、R06（配布）、R07（同期）、R08（予算）、R11/R12（採否・反証）。

| 対象 | URL | branch | HEAD | tree entries |
|---|---|---|---|---:|
| Serein | [ViceVerse-cz/Serein](https://github.com/ViceVerse-cz/Serein) | main | `6d1fa13f776545492a0250ca3973c54890d8a286` | 2252 |
| NuSerein | [MCShotty/NuSerein](https://github.com/MCShotty/NuSerein) | main | `d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3` | 2143 |
| Nivra | [vitorhubdev/Nivra](https://github.com/vitorhubdev/Nivra) | main | `53f89bf4f7e2a64f3d57093ab505716ac163ae37` | 1647 |
| dsrp | [projecthorizon993/dsrp](https://github.com/projecthorizon993/dsrp) | main | `f5a8dfec0dfbfd345ad94dac980251783d90ac61` | 1443 |
| YapFast | [yapfast/yapfast](https://github.com/yapfast/yapfast) | main | `cfa11e7cad4849dd4b29307ef862ac4216deb6c7` | 6347 |

## 要約
優先順位は上流追従 > 安定性・セキュリティ > 軽量化 > 機能。確認済みは設計/設定上の観測であり、実サービスへの攻撃可能性を実証したものではない。P0の確認済み脆弱性は0件（未検出は不存在を意味しない）。findings.csvには38件の設計観測・設定差・未実証仮説等を記録（初回18件から拡張）。P1は採用ゲートの優先度であり、仮説を確定脆弱性として数えない。
- NuSereinのcrypto-bigint 0.7.11、hpke-rs 0.8.1、wasmi 2.0.3は依存改善の有力候補。D07でバージョン範囲を照合済み。ただしvendor差分、DAVE相互運用が必要。
- NivraのPROTECTはscope epoch、起動時fail closed、ローカルWireGuard、bounded workerを持つ候補。完全経路証明が未完了。IPv4限定、固定DNS、endpoint DNS例外を設計要件として明示。
- SereinのWasm import拒否とfuel/limitを保全。dsrpのnative built-inには同じ隔離を仮定しない。
- YapFastの署名済み更新メタデータは設計参考。Linux private file fallbackを既定の資格情報保存として移植しない。

## 証拠台帳
DOC=説明/コメント・カタログ、CODE=該当実装/設定の静的確認。テスト定義の存在はTESTではない。D01–D05はdependency-security.md。

| ID | SHA固定のURL・path:line | 事実/限界 | 水準 |
|---|---|---|---|
| E01 | [Serein/apps/desktop/src/credentials.rs:49-L90](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/credentials.rs#L49-L90) | account retain と未確認保存の扱い。plaintext_login 呼び出しあり。保存条件の全経路は未追跡 | CODE |
| E02 | [Serein/crates/platform/src/login_keyring.rs:1-L62](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/src/login_keyring.rs#L1-L62) | 有界 native job、timeout、cancelled flag。late write の権威マーカーはコメント、全実装未確認 | CODE |
| E03 | [Serein/crates/extensions/src/runtime.rs:8-L74](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/runtime.rs#L8-L74) | fuel 10M、strict limits、import拒否、store limiter | CODE |
| E04 | [Serein/crates/extensions/src/lib.rs:1116-L1250](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L1116-L1250) | package/catalogサイズ、HTTPS形式、SHA256文字列、manifest capability検証。実際の署名・grant取消は未確認 | CODE |
| E05 | [Serein/crates/discord-gateway/src/compression.rs:27-L68](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-gateway/src/compression.rs#L27-L68) | 圧縮入力・展開出力の上限と保持容量縮小 | CODE |
| E06 | [Serein/crates/discord-api/src/proxy.rs:118-L135](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/proxy.rs#L118-L135) | 明示proxyはno_proxyを設定、AutomaticはNO_PROXYを維持 | CODE |
| E07 | [Serein/apps/desktop/src/updater.rs:447-L458](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/updater.rs#L447-L458) | 更新用clientはno_proxy、timeout、redirect制限。署名・インストール全経路未確認 | CODE |
| E08 | [NuSerein/crates/local-store/src/cache_cleanup.rs:47-L191](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/crates/local-store/src/cache_cleanup.rs#L47-L191) | durable cleanup intent、account分離、128行単位削除 | CODE |
| E09 | [NuSerein/crates/discord-voice/src/audio/recording.rs:62-L153](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/crates/discord-voice/src/audio/recording.rs#L62-L153) | 録音workerのcancel、結果受渡し、Drop。明示操作限定はコメント、caller未確認 | CODE |
| E10 | [NuSerein/crates/discord-api/src/http.rs:28-L86](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/crates/discord-api/src/http.rs#L28-L86) | credential-free client snapshot、route再構成、read deadline/response limit | CODE |
| E11 | [Nivra/crates/protect/src/lib.rs:135-L243](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/crates/protect/src/lib.rs#L135-L243) | scope generation、same-scope reserve、proxy選択、error時無効loopback、scope外はdirect | CODE |
| E12 | [Nivra/crates/protect/src/wireguard.rs:117-L216](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/crates/protect/src/wireguard.rs#L117-L216) | IPv4限定、設定DNS非適用、endpointのsystem lookup、allowed CIDR | CODE |
| E13 | [Nivra/crates/protect/src/wg_engine.rs:38-L54](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/crates/protect/src/wg_engine.rs#L38-L54) | TCP128 UDP32 queue512、固定DNS 1.1.1.1:53 | CODE |
| E14 | [Nivra/crates/protect/src/wg_inlet.rs:20-L160](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/crates/protect/src/wg_inlet.rs#L20-L160) | client上限64、handshake timeout、認証必須 | CODE |
| E15 | [Nivra/crates/platform/src/protect_profiles.rs:8-L58](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/crates/platform/src/protect_profiles.rs#L8-L58) | 8x1024 keyring chunk、欠落中間chunkで読み出し終了、失敗時cleanup結果破棄 | CODE |
| E16 | [Nivra/apps/desktop/src/protect_startup.rs:1-L64](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/apps/desktop/src/protect_startup.rs#L1-L64) | load/restore deadline。Complete/unknownのfail closedはテスト定義あり未実行 | CODE |
| E17 | [Nivra/docs/protect.md:70-L123](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/docs/protect.md#L70-L123) | endpoint例外、IPv4、経路変更、起動時明示解除の仕様 | DOC |
| E18 | [Nivra/.github/workflows/release.yml:161-L207](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/.github/workflows/release.yml#L161-L207) | release-manifests監査、root/fuzz audit、publish依存、tag参照Actions | CODE |
| E19 | [Nivra/.github/release/security-gate.mjs:4-L43](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/.github/release/security-gate.mjs#L4-L43) | 監査command変更/skip/continue-on-error拒否の検査。設定除外の検証は別途必要 | CODE |
| E20 | [dsrp/crates/extensions/src/builtin_plugins/mod.rs:3-L29](https://github.com/projecthorizon993/dsrp/blob/f5a8dfec0dfbfd345ad94dac980251783d90ac61/crates/extensions/src/builtin_plugins/mod.rs#L3-L29) | native built-inの設計説明。カタログは実行経路の証明ではない | CODE |
| E21 | [dsrp/crates/extensions/src/builtin_plugins/catalog.rs:40-L49](https://github.com/projecthorizon993/dsrp/blob/f5a8dfec0dfbfd345ad94dac980251783d90ac61/crates/extensions/src/builtin_plugins/catalog.rs#L40-L49) | 不審ドメイン/ファイル警告除去のカタログ説明のみ | DOC |
| E22 | [YapFast/crates/yapfast-core/src/session/store.rs:111-L209](https://github.com/yapfast/yapfast/blob/cfa11e7cad4849dd4b29307ef862ac4216deb6c7/crates/yapfast-core/src/session/store.rs#L111-L209) | Linux keyring不可時private file。serialized session/passphrase保存。logoutで履歴鍵保持 | CODE |
| E23 | [YapFast/src/update/signature.rs:53-L75](https://github.com/yapfast/yapfast/blob/cfa11e7cad4849dd4b29307ef862ac4216deb6c7/src/update/signature.rs#L53-L75) | minisign、release種別鍵、tag trusted comment | CODE |
| E24 | [NuSerein/crates/model/src/privacy_preferences.rs:33-L158](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/crates/model/src/privacy_preferences.rs#L33-L158) | コンテンツredactionの型。外部送信/保存制御の証明ではない | CODE |

## 8領域の調査結果
| 領域 | 観測 | 残作業 |
|---|---|---|
| 認証 | E01/E02の有界keyring処理、E22のprivate file/保持方針、E15のchunk保存 | 5repoのlogin/logout/switch/remote auth全経路、zeroization、log redaction、update migration |
| 通信 | E05/E06/E10/E11、lock上のDAVE/crypto差 | TLS検証、redirect、rate limit、write不確定時、gateway resume/reorder、voice DAVE vector、permission再検証 |
| PROTECT | E11–E19、IPv4のみ、DNS例外、reserve同scope、endpoint DNS例外 | 全call site/transport owner、route切替時のin-flight teardown、IPv6拒否・UDP DNS/voice、異常系、秘密削除 |
| 拡張 | E03/E04/E20/E21 | manifest対user grant、revoke、native実call site、IPC/外部processの有無と制限、署名/更新 |
| メディア | E05/E09/E13/E14の局所上限 | FFmpeg/DLL、画像/GIF/動画/フォント、clipboard/IPC/URL、cancel/deadlock/orphan、合計予算 |
| 供給網 | D01–D05、E18/E19/E23 | advisory DB固定、全lock/fuzz、vendor、CI実行とpermission、署名/installer、hash/rollback |
| プライバシー | E08/E22/E24 | WAL・診断ZIP・cache・log・翻訳先、TTL・erase、全repoのデータフロー |
| 品質 | threat-model / security-gates / findings | local fixtureを実装し実行、OS別評価、上流同期2回、例外審査 |

## 機能・変更単位の判定
| Feature | 上流同等実装 | 依存/競合 | A–D案 | 提案 | 根拠 |
|---|---|---|---|---|---|
| Wasm隔離保持 | あり | runtime/grant/host | A/B | adopt案: baselineを維持 | E03/E04 |
| 暗号依存更新 | 部分差あり | davey/HPKE/TLS/vendor | C | reimplement候補、独立ADR | D01–D05 |
| PROTECT | SereinのREST proxyと重複、同等性なし | 全egress/voice/updates | B/C | defer、PoC必須 | E06/E11–E19 |
| Native Mods | catalogと実装は別 | core権限/UI/IPC | A/B優先 | 個別審査、警告除去reject | E20/E21 |
| cache cleanup | baseline比較未完 | schema/WAL/account | C | defer、durable intent参考 | E08 |
| 録音 | upstream同等性未確認 | worker/mic permission | B/C | default off、defer | E09 |
| YapFast署名 | upstream同等性未確認 | updater/key rotation | B/C | reimplement候補 | E07/E23 |
| private file fallback | Serein条件未追跡 | credential store | C | reject as default | E01/E22 |

A/Bを優先。ライセンスはR06の承認までコード採用不可。性能はR08の実測まで仮説。独立crate/既存hookに限定し、feature-offで元の安全性に戻せない変更は採用不可。PROTECT障害時は暗黙directではなく通信停止、明示解除のみ。無効化は後退した認証やデータ移行を許容しない。

## 試験と再現
全試験 not run。実アカウント、Discord、実WireGuard peerに対する試験なし。security-gates.mdのfixture手順は将来の検証計画。実行済み操作はGitHubの読み取りと本ドキュメントの作成のみ。

## 未解決・反証
- merge-base、全履歴、既知修正commitとbackport比較が未完。R01–R05/R07に固定SHAで依頼。
- root lock差のみでは到達性・CVE修正判定不可。R06とvendor/配布物確認。D07の固定DB照合は完了、実行到達性と正式cargo-auditは未検証。
- PROTECT scopeに含まれるすべてのtransportの証明なし。R03でcall graph、Phase 7前にG04。
- 設定/コメント/カタログを実証と混同しない。未調査領域を安全判定しない。
- R12に独立反証を依頼。未確認P1はrelease blockであって確定脆弱性ではない。

## 採否案・引継ぎ
[脅威モデル](R09/threat-model.md) / [findings CSV](R09/findings.csv) / [依存監査](R09/dependency-security.md) / [品質ゲート](R09/security-gates.md)。人間承認ADR前の採用・実装・mergeなし。R09単独でPhase 0完了宣言不可。共有台帳は変更しない。

## Round 2 — 追加監査 (2026-11-28)

[詳細証拠 E25–E55・経路別監査](R09/source-path-review.md) / [全ツリー比較・精査残量](R09/coverage.md) / [候補ソース台帳](R09/source-inventory.csv)。同じ固定HEADを使用。RustSec DBを固定し15 advisory IDを手動照合（D06）。NuSerein・Nivraのmerge-base取得。Nivraの主要transport call-siteとupdaterの別経路、NuSereinのfallback opt-in条件、SereinのNoStore限定、WASM grant実行境界、診断stderr経路、YapFast cache/署名更新を追加確認。28 findings（R09-19〜28追加）。初回の記述は履歴として保持、D06と追加報告を最新判定とする。全履歴/全行/全advisory/実行試験は未完了。外部投稿・実装・マージなし。IN_PROGRESSを維持。

## Round 2 extension — dependency and supply-chain closure

D07 now covers all 16 tracked Cargo.lock files, 267 unique RustSec advisories (entire pinned DB exact-name intersection, all retrieved), with machine-readable version ranges and identity correction. Root non-informational affected range counts Serein 1 / NuSerein 0 / Nivra 7 / dsrp 19 / YapFast 17; all Rust locks unique IDs 2 / 0 / 7 / 19 / 17. These are conditional version-range matches, not confirmed exploits or independent CVEs. Informational notices remain separate. No local Cargo runtime; cargo-audit/deny and target graph verification not run. See [dependency-security.md](R09/dependency-security.md#d07--all-tracked-rust-locks--full-name-matched-rustsec-metadata) and [advisory-results.csv](R09/advisory-results.csv).

All 35 GitHub workflow files retrieved and static scan archived; 291 mutable external action refs, 6 full SHA refs and 7 local refs. E56–E62 in [supply-chain-audit.md](R09/supply-chain-audit.md). NuSerein and Serein CI audit but no explicit dedicated security job dependency in inspected release YAML; Nivra explicit audit gate; YapFast cargo-audit block commented. External rulesets, scripts and actual runs not proven. 37 findings total (R09-29–37 added, some overlap); 62 source evidence IDs plus dependency records. Do not promote R09 to EVIDENCE_READY before remaining source and offline validation. All changes are documents; no fixes, external posting or merge.

## Round 2 priority-source screen and targeted closure

[Source-screen summary](R09/source-screen-summary.md), [17 JSON evidence batches](R09/source-scan/): 304/304 paths, 172882 split-line records, 0 retrieval errors; inventory identity/order matched. Lexical only, not full semantic audit. E63–E69 added to [source-path-review.md](R09/source-path-review.md), including existing archive bounds, voice nonce exhaustion and identity zeroize, dsrp existing-install notice/license check relaxation (R09-38), YapFast worker stop path. 38 findings/observations total, 69 source evidence IDs plus D01–D07; not 38 verified vulnerabilities. The report remains IN_PROGRESS. All changes are research documentation, no production implementation or merge. Runtime gates G01–G11 remain NOT RUN; full repository semantic/history audit, native/JS dependencies, actual signed artifact and offline fixtures remain open. Earlier round-specific counts are historical, not current totals.
