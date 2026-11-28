# R16 — Security and License Closure
状態: IN_PROGRESS / Draft / ADOPTION_NOT_CLEARED。2026-11-29 JST。製品コード、外部 repo、main、ライセンス、共有台帳は変更しない。

## 結論
推奨 A+C: MIT OR Apache-2.0 の上流本体を保ち、互換性が個別に確立した局所差分と独立実装を採用候補にする。NuSerein の暗号更新は優先度最大、PROTECT・Native Mods・GPL FFmpeg・未許諾素材はゲート閉鎖前の移植不可。別プロセス・WASM は安全境界/技術境界であり、法的独立性を自動的に与えない。最終決定は ADR と配布物の証拠を要求。

## 固定入力
docs main c321cce7e4d43b47a4ad2f8b11134ea1d1dadfec。AGENTS、README、charter、upstream strategy、research README、template を確認。R16 branch/PR検索結果なし。以下は担当PRの取得時点のHEAD（後の更新は別監査）。
- R06 [PR #9](https://github.com/choko510/Serein-docs/pull/9) / [固定HEAD](https://github.com/choko510/Serein-docs/tree/749f71874b06f79365f8b6cf149f6613d488ddd9) 749f71874b06f79365f8b6cf149f6613d488ddd9
- R09 [PR #7](https://github.com/choko510/Serein-docs/pull/7) / [固定HEAD](https://github.com/choko510/Serein-docs/tree/93424630598c96ff921568ae4a686c95e5cbe039) 93424630598c96ff921568ae4a686c95e5cbe039
- R03 [PR #1](https://github.com/choko510/Serein-docs/pull/1) / [固定HEAD](https://github.com/choko510/Serein-docs/tree/f1f247615ec224c5a16594dcc055eb208b474145) f1f247615ec224c5a16594dcc055eb208b474145
- R04 [PR #5](https://github.com/choko510/Serein-docs/pull/5) / [固定HEAD](https://github.com/choko510/Serein-docs/tree/3c6f8a3166b94af908df9ca56d4dec3871c7cf81) 3c6f8a3166b94af908df9ca56d4dec3871c7cf81
- R05 [PR #4](https://github.com/choko510/Serein-docs/pull/4) / [固定HEAD](https://github.com/choko510/Serein-docs/tree/acecc7422b8456d87ca9e3d87d1180f6f7e22a25) acecc7422b8456d87ca9e3d87d1180f6f7e22a25
- R07 [PR #8](https://github.com/choko510/Serein-docs/pull/8) / [固定HEAD](https://github.com/choko510/Serein-docs/tree/4d59f813b5b61fbe9bb225f260ab73febe8d9c10) 4d59f813b5b61fbe9bb225f260ab73febe8d9c10
| project | SHA | root lock blob | occurrences | R16重点行 |
|---|---|---|---:|---:|
| Serein | [6d1fa13f776545492a0250ca3973c54890d8a286](https://github.com/ViceVerse-cz/Serein/tree/6d1fa13f776545492a0250ca3973c54890d8a286) | 4806023f33a6beeec0e9b7ef2992aad8de6d584a | 889 | 23 |
| NuSerein | [d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3](https://github.com/MCShotty/NuSerein/tree/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3) | a9caca7710ebfb0b6695d8099f4973f75f6aa55f | 909 | 29 |
| Nivra | [53f89bf4f7e2a64f3d57093ab505716ac163ae37](https://github.com/vitorhubdev/Nivra/tree/53f89bf4f7e2a64f3d57093ab505716ac163ae37) | 7184cbccf2eb2e5f4c7d9f6dcc1915a8c7e738a1 | 914 | 31 |
| dsrp | [f5a8dfec0dfbfd345ad94dac980251783d90ac61](https://github.com/projecthorizon993/dsrp/tree/f5a8dfec0dfbfd345ad94dac980251783d90ac61) | 1d3fbe09e28dac25e4f836a61f49359d1abf5208 | 881 | 27 |
| YapFast | [cfa11e7cad4849dd4b29307ef862ac4216deb6c7](https://github.com/yapfast/yapfast/tree/cfa11e7cad4849dd4b29307ef862ac4216deb6c7) | 8e757e25f603c5e1da2c9fe6d5379e6021c1ec72 | 1021 | 32 |
ルート 4614 package occurrences を固定ファイルから再取得し、142 重点パッケージ行を抽出した。完全な実解決グラフではない。R06 の8 repo/20 lock 8370 entries と R09 の5 repo/16 lock 5165 occurrences は範囲が異なる。R09 D07固定DB 3eebb903ba6c43f60c57dc0e15fa61eef06231d1 の root / nonroot 台帳を 983 行のゲート台帳へ正規化（重複・情報通知・修正範囲を含む、脆弱性件数ではない）。R06 license matrix を再利用し 40 行に拡張。元CSVの完全再監査ではない。Vencord/Equicord/BetterDiscord の固定SHAと非Rust依存は R06 固定報告参照。

## E01–E06: crypto / dependency
E01: 全5 lock の依存列に DAVE → p256 → elliptic-curve → crypto-bigint。Serein/Nivra/dsrp の discord-voice、YapFast yapfast-discord、NuSerein discord-voice が davey 0.1.4 (path) に依存。OpenMLS provider → HPKE → p256/k256/p384 の別経路もある。lock edges は feature/target 非限定で、関数到達性の証明ではない。
E02: [固定 advisory](https://github.com/rustsec/advisory-db/blob/3eebb903ba6c43f60c57dc0e15fa61eef06231d1/crates/crypto-bigint/RUSTSEC-2026-0387.md) 原文取得（blob a642322bd704a5acfd221e1a61203512b33402cc）、修正版範囲 >=0.7.6。NuSerein 0.7.11 / elliptic-curve 0.14.3 / p256 0.14.0 / hpke-rs 0.8.1、他4は 0.5.5 / 0.13.8 / 0.13.2 / 0.6.1。secret arithmetic のタイミング問題は compiler/CPU/operation 依存。旧4 repo は採用BLOCKED（音声経路に限らず評価）。NuSereinは版条件を満たすが CLEARED ではない。NuSerein openmls_basic_credential/openmls_rust_crypto はpath override、同じ版ラベルでも原典一致を仮定しない。
E03: [Nu HPKE patch](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/vendor/hpke-rs-0.8/SEREIN-PATCH.md) を出発点に davey/provider/p256/HPKE 一体で最小更新、個別 cherry-pick のみでは ABI/API/crypto interop が崩れる可能性。公式 known-answer vectors、MLS epoch change/rekey/replay、nonce exhaustion、zeroization、署名検証、全targetのconstant-time regression を要求。既存R09 E67のnonce上限とDrop消去を維持。独自暗号実装は禁止。
E04: Serein audit ignore のcrypto-bigint は未解消。R09 D06のctutils/webpki/tokio等のstale候補は全lock/feature確認後削除。Nivra tract-nnef とmemmap2旧版は非到達コメントを証明として扱わない。dsrp のTLS関連 advisory はaliasで重複するので個別bug数としない。R09 既存集計（非informational affected ID全lock）Serein 2/Nu 0/Nivra 7/dsrp 19/YapFast 17 は固定DBでの既存結果であり今回のcargo-audit合格ではない。
E05: R07 [run 46158081121 audit job](https://github.com/choko510/Serein-docs/actions/runs/46158081121/job/141019037751) のログ直接確認。cargo-audit 0.22.2、cargo-deny 0.20.2 install PASS、cargo-audit PASS、DB固定SHA一致。対象は R07 試験候補 65bf4ee914d5c79459be4ccffde7287e1c2d8205。gates.pyではcargo-deny installのみ、deny check はない。別のHEAD/例外適用なので R16 の合格にしない。
E06: 研究Actions [run 46168596478](https://github.com/choko510/Serein-docs/actions/runs/46168596478)、collector commit 4cb0789817af2d74210695bfe5fa45b5c724ab35。ローカル git ls-remote DNS失敗、cargo/rustcなし。graph job は Ubuntu 上で target-filtered metadata/tree を6 desktop triplesと補助lockのLinux/WASM、default/no-default/allで取得する。OS実機や最終リンクの証明ではない。各raw JSON/exit/stderr/lock SHA256、license/links/feature/edges をartifactに保持。auditは固定DBのrepo/strict比較、deny policyを試行。tool/install/network failureやtimeoutをPASSにしない。graph 5/5 jobs success、5/5 ZIP digest一致、16 locks / 156 configs / 86,358 graph-comparison rows。詳細は後述。audit jobは観測時点で進行中。

## E07–E14: 重点安全設計
詳細・否定試験は [security-test-evidence.md](R16/security-test-evidence.md)。全て実装試験 NOT RUN。
- PROTECT: 保存intentは Off/On/Unknown の三値、I/O/parse/lock errorをOffへ落とさない。protected scopeの接続はgeneration/route leaseと送信を一体にし、切替は old socket retire ACK を待つ。新規/既存、HTTP pool、UDP、DNS、IPv6、CDN、updater/extension/WebViewを個別棚卸。未知経路は停止。scope外・bootstrap DNSは明示、ユーザーが保護解除を確認した場合だけdirect。
- 診断: typed fields + central redaction、stderr/trace/panic/file/ZIP/filename/metadataまで同一規則、許可リストで合成sentinelを拒否。生のtoken等を受け取らない、export opt-in、サイズ/保存期間制限。
- 資格情報: OS secure store優先。NoStoreでも既定session-only、Locked/Denied/Unavailableでは保存しない。暗号化fallbackの鍵を同じファイルに置かない。明示opt-inでも平文既定を拒否。世代fenceと削除journal、原子的 key/owner snapshot。
- WASM: host capability deny-default、manifest consent+publisher signature、account epoch/revocation、燃料・memory/table/stack/host-call/queueの個別・全体予算、timeout/cancel、side effect直前grant再確認。Native Modsは同一プロセス内全権限として扱い、任意native DLL/FFIは初期不採用。
- 子プロセス: bounded IPC、schema/version/length、local ACL/peer identity、秘密を引数/環境へ載せない、cancel→close pipe→grace→kill process group/job→wait/join。遅延replyは破棄、orphan無し。
- 更新: signature covers artifact hash, size, OS/arch, version/channel, manifest schema, expiry; rollback floor、key rotation/revocation、archive containment/size/symlink、staging & atomic activation。署名前に展開/実行しない。前版へ戻す際もsecurity floor維持。
- cache: account+epoch+schema+record typeをAEAD AAD、鍵はOS store、owner+key snapshot atomic、WAL/backup/export/TTLも分離。logout/revokeでold write/restore禁止。YapFastの表現をコピーせず独立実装。

## ライセンス閉包
[license-closure.csv](R16/license-closure.csv) は file evidence と artifact state を分離。R06原典/notice/patch 調査を再利用し、次の一次ファイルをR16で再確認: [YapFast AGPL vendor](https://github.com/yapfast/yapfast/blob/cfa11e7cad4849dd4b29307ef862ac4216deb6c7/vendor/matrix-rtc-livekit/Cargo.toml), [dsrp generated catalog](https://github.com/projecthorizon993/dsrp/blob/f5a8dfec0dfbfd345ad94dac980251783d90ac61/crates/extensions/src/builtin_plugins/catalog.rs), [Nu FFmpeg recipe](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/packaging/ffmpeg/README.md), [LavaSR provenance](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/assets/licenses/voice/lavasr/PROVENANCE.md). catalog先頭でVencord由来名・説明を明記、独自コードがApache NOTICEを持つだけでは元表現を許諾できない。Nu FFmpegは7.1.5 GPL-2.0-or-later shared librariesを唯一の送信encoderとしてlink、LGPL版へ単純置換できない。YapFast matrix-rtc-livekit はAGPL-3.0-only OR commercial、optional matrix-sdk 等を含む。AGPL含有をGPL一般と同一視しない。YapFastのiced vendor MIT宣言は差分の権利確認が必要。
- A+C: Serein core dual、permissive/MPL対象ファイルの条件付き取り込み、GPL/AGPLコード・カタログ表現はcopyしない。独立実装は機能/公開仕様・自作fixtureから設計し、出典・独立性・類似性レビューを記録。GPL FFmpegなしの上流mediaを保持するか LGPL構成で機能差を測定。GPL plugin 同梱なしを初期案。default offでも同梱は配布。
- B: GPLv3系の組合せを別ADR。Apache-2.0はGPLv3との組合せに適合し得るがGPLv2-onlyとは別、元のpermissiveファイルの許諾は保持。GPLv2-or-laterはv3選択の確認、AGPLv3との組合せは追加条件（ネットワーク利用者への対応ソース提供等）、商用grantは契約者確認。全体を無条件にdualで配布しない。GPL対応ソース・ビルドレシピ・該当するInstallation Informationを揃え、MPL/LGPL/素材/特許/商標条件を別に満たす。
- 別プロセス/IPC/WASM/動的リンクは結合の性質、専用プロトコル、配布単位、共有構造、相互依存、改変・再リンク可否で判断。法的結論は専門家へ。参考: [GNU GPL FAQ](https://www.gnu.org/licenses/gpl-faq.html)、[GNU compatibility](https://www.gnu.org/licenses/license-compatibility.en.html)、[FFmpeg legal](https://ffmpeg.org/legal.html)。
- 全artifact（installer/archive/更新/sidecar/plugin）をunpackしてハッシュとSBOM、実際のnative link mapとconfigure flags、model weights/origin、source archive、LICENSE/NOTICE、OS redistributable entitlement、署名と対応ソースを突合。Apple SDK/Windows runtime/GPU/Linux system libsを区別。R06の14件等の素材/バイナリ調査は未実物確認。配布ゲートは mandatory、未知をdeny。

## 判定・終了条件
[adoption-blockers.md](R16/adoption-blockers.md) の機能別5分類。CLEAREDは調査資料の再利用等の限定操作に限り、製品候補の承認は0。R13実ビルド、R07 replay、R08性能、R11統合、R12独立反証、承認済みADRが必要。未回収audit/deny結果、全依存license original、vendor改変、native実物、モデルgrant、全OS負試験を解消するまで EVIDENCE_READY とはしない。

## 第2次追補 — 依存グラフ実証
[graph receipt](R16/graph-evidence.md) と [全16 lock集計](R16/graph-summary.csv)。全5 graph job success / 5 ZIP SHA-256照合、156 configurations / 468 metadata/tree commands / 0 resolved-only identity。root 142重点行を実解決状態で更新。4 repo旧crypto-bigintは18/18 normal/build tree、Nu新版は18/18、Nivra旧tract-nnefとmemmap2は15/18、YapFast Matrix AGPLはallのみ6/18、x264は18/18。関数到達性と実binaryは未検証。R09の未到達主張を覆すのは依存レベルのみ。旧版の危険な関数が呼ばれるとは断定しない。 
[Nivra startup marker](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/apps/desktop/src/protect_profiles.rs#L318-L328) を直接取得。startup_enabled()はmarker path取得失敗やexists()の判定失敗をfalseへ縮退、set_startup_enabled()はwrite/removeエラーを無視する。Restore::new(bool)にはUnknownを伝える経路がない。P0候補の静的根拠を強化したが、起動時の全call-site・packet leakは未試験。保存intent journalと明示Offの証明、読み込み失敗時の接続停止をB04へ要求。


## Audit execution update
[実行証拠](R16/audit-evidence.md)：16 lock の strict/repo-policy audit を完了（50/47 occurrences）。Serein crypto-bigint と Nivra 2件の除外を実測。初回 deny は CLI エラー、修正版 workflow を別途実行。製品採用ゲートは変更しない。
