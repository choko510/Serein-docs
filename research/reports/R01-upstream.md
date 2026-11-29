# R01 — Serein Upstream Architecture Audit

- 状態: IN_PROGRESS（非vendor Rust全件台帳・全履歴ID・依存台帳完了。独立試験とrelease阻害の再現は未完。Draft）
- 担当 / 日付: R01 / 2026-11-28 JST
- 対象: https://github.com/ViceVerse-cz/Serein / main / [6d1fa13f776545492a0250ca3973c54890d8a286](https://github.com/ViceVerse-cz/Serein/commit/6d1fa13f776545492a0250ca3973c54890d8a286)
- 管理側基準: [c321cce7e4d43b47a4ad2f8b11134ea1d1dadfec](https://github.com/choko510/Serein-docs/commit/c321cce7e4d43b47a4ad2f8b11134ea1d1dadfec)
- 比較 base / merge-base: fork比較なし（R01は上流単体）。履歴窓の下端親は 8b2c993b9b6a504926c0048a7d2ddc74869489de。
- 範囲: 固定tree 1908 blobs、非vendor Rust 606/606 の取得/SHA照合・機械走査、全47 manifests/4 locks、到達可能1215 commit metadata、17主要path履歴、直近30commit差分、全6 workflows・上流CI結果、31 egui patches、主要実装のコード精査。全関数の意味論監査・全履歴差分・target解決・独立試験は未完。
- 方法: GitHub API GET branches/main, git/trees/<tree>?recursive=1, commits?sha=<HEAD> の全ページ、path別履歴の全ページ、直近30 commits/<SHA>、SHA指定のファイル取得、Actions runs/jobs/logs確認。行番号は取得したUTF-8ソースを改行分割し1始まりで計数。ローカル git ls-remote は DNS 解決失敗、clone/buildなし。実行環境はChatGPTのGitHub接続とLinux作業環境。
- 関連: F01/F02/F10/F17–F23、R02–R09/R11。管理側README、AGENTS、docs/01–04、research/README・features・reports/README、templates/research、PR template確認。開始時Issue/PRなし、書き込み直前にはR02/R03のブランチあり、R01重複なし。

## 追加精査（最新版・以降の一次報告に優先）

**[R01 audit-v2.md](R01/audit-v2.md)** に、全件台帳・長期churn・メディア/OS・SDK信頼境界・CI実績を統合した。一次報告の未確認記述は当時の記録として残すが、現在の到達範囲・判断はaudit-v2および以下を参照する。

- [全非vendor Rust走査](R01/source-scan/README.md): 606/606、blob SHA不一致・欠落0、408206 split lines、15164宣言候補。意味論・AST完全性は未証明。
- [固定tree](R01/inventory.md) / [ファイル台帳](R01/file-inventory.csv): 1908 blobs、926 Rust（vendor 320を含む）、735対象pathを台帳化。
- [全コミットID](R01/upstream-commits.csv): 1215、merge 19。全差分取得ではない。
- [90日主要path](R01/churn-90d.md) / [続頁](R01/churn-pagination.md) / [最終頁](R01/churn-final-pages.md): UI lib 414、desktop main 337、timeline 220、core lib 190、REST lib 115、Gateway lib 103。17 pathでページネーション完了。
- [関数候補](R01/function-hotspots.md): 直近30commit・182 Rust file/commit pairs、608 diff hunks、426は関数名なし。ASTによる正確な全履歴頻度は未完。
- [通信](R01/communication-symbols.md)、[SDK](R01/extension-symbols.md)、[信頼境界](R01/trust-boundaries.md)、[メディア](R01/media-symbols.md): 主要経路の精査を拡張。SDKのApply再認可、storage/取消、media終了、OS別credentialを記載。
- [manifest](R01/manifests-root.md) / [追加](R01/manifests-extra.md) / [plugin](R01/manifests-plugins.md) / [lock](R01/lock-analysis.md): 全47 Cargo.toml、4 lock。root lock 889 packages、2976 literal refs。extensions hostのSDKはdev-dependencyであり実行時直接リンクではない。
- [vendor由来](R01/vendor-notes.md)、[egui patch 1](R01/vendor-egui-patches-1.md)、[egui patch 2](R01/vendor-egui-patches-2.md): 31 patchを取得/SHA照合、由来・対象・削除条件を記録。再適用未実施。
- [CI構成](R01/quality-platform-index.md)、[CI実績](R01/ci-observed.md)、[release阻害](R01/ci-release-blocker.md): 固定SHAの通常CIとNixは成功、nightlyはmacOS Gateway recovery合成テスト1件失敗。前日同一SHAでは成功。原因・独立再現は未確定。release-readyとはしない。

**採否案**: SDK/theme、狭いadapter、汎用上流PRの順。UI/Core/transport/vendor全面差替えを避ける。複数視聴は単一active.watching・lifetime・権限・予算の構造変更として別ADR。上流のLinux allocator tuning・GPU memory hint・画像/描画予算・memory diagnosticsを先に再利用し、性能改善は独立実測で判定する。

**残課題**: ローカルGit DNSエラーのため独立build/test/fuzz/replay/soak/計測・全履歴AST差分・target/feature解決は未実施。全vendor第三者Rust逐行・全関数の意味論・ライセンスclosureは未完。Discord liveは未承認につき実施しない。R01はIN_PROGRESS、Draft維持。上流CI既存結果をR01の自前試験成功に読み替えない。

## 要約（一次報告）

**事実**: Rust/egui/eframeのデスクトップホストがCoreの状態を所有し、REST/Gatewayは独立crate、永続化はSQLite、OS統合はplatformに配置される。ただしUIはCoreの可変参照を直接受け取るため、完全なUI/Core独立ではない。SDKは別workspaceにあり、Wasmiによるimportなしの使い捨て実行を行う。既存の画像予算、描画のみのパス、RAM履歴上限、replay/fuzzが存在する。

**提案**: A（外部WASM/theme）→ B（狭いadapter）→ C（上流への汎用PR）→ D（構造変更）の順に検討。既存SDKの契約を第一境界とし、UI/core/voice/GPUの全面置換は保留する。SDKの存在は全Mod移植可能の証明ではない。パッチ予算を守るための過剰な抽象化も避ける。

## 証拠台帳・全体構造

DOC=上流説明、CODE=ソース確認（選択範囲）、LEXICAL=機械走査、HISTORY=API履歴、UPSTREAM CI=本家既存runの観測、TEST=独立実行結果、MEASURED=独立実測。本監査で独立TEST/MEASUREDはない。以下のソースリンクは固定SHA。

| ID | 根拠・symbol | 確認事項 | 水準 |
|---|---|---|---|
| E01 | [Cargo.toml:1–28](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L1-L28) | workspace、default desktop、Rust 1.99、edition 2024、MIT OR Apache-2.0、Tokio/egui | CODE |
| E02 | [Cargo.toml:63–70](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L63-L70) / [Cargo.toml:229–258](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L229-L258) | release fat LTO/strip、vendor patches（egui、davey、HPKE、wry、GPU等） | CODE |
| E03 | [apps/desktop/src/main.rs:615–648](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/main.rs#L615-L648) main / [apps/desktop/src/main.rs:1743–1790](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/main.rs#L1743-L1790) Desktop::new | eframe起動、フォント・絵文字初期化、Tokio 2 workers、資格情報・cache worker、State | CODE |
| E04 | [crates/client-core/src/lib.rs:79–100](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/client-core/src/lib.rs#L79-L100) Command / [crates/client-core/src/lib.rs:479–500](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/client-core/src/lib.rs#L479-L500) Event / [crates/client-core/src/lib.rs:733–750](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/client-core/src/lib.rs#L733-L750) Envelope / [crates/client-core/src/lib.rs:776–855](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/client-core/src/lib.rs#L776-L855) State / [crates/client-core/src/lib.rs:2686–2710](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/client-core/src/lib.rs#L2686-L2710) State::apply | command/event reducer、generation不一致拒否、startup予算 | CODE |
| E05 | [crates/ui/src/lib.rs:5380–5385](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/lib.rs#L5380-L5385) MessagingUi::show / [apps/desktop/src/main.rs:7098–7115](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/main.rs#L7098-L7115) | UIが &mut State を受け Vec<Command> を返す | CODE |
| E06 | [apps/desktop/src/connection.rs:245–300](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/connection.rs#L245-L300) Connection::start / [apps/desktop/src/connection.rs:415–420](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/connection.rs#L415-L420) / [apps/desktop/src/connection.rs:466–475](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/connection.rs#L466-L475) / [apps/desktop/src/connection.rs:1268–1298](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/connection.rs#L1268-L1298) | bounded channel、gateway task、別write worker、reliable events | CODE |
| E07 | [apps/desktop/src/main.rs:5133–5158](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/main.rs#L5133-L5158) Desktop::poll / [apps/desktop/src/main.rs:5661](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/main.rs#L5661) / [apps/desktop/src/main.rs:6243–6281](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/main.rs#L6243-L6281) | worker結果のUI側消費、paint-onlyとlogicの分離 | CODE |
| E08 | [docs/architecture.md:12–35](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/docs/architecture.md#L12-L35) | UI thread owner、queue budgets、scope、借用保存に関する設計説明（現行コードとの全面照合未実施） | DOC |

### Cargo workspaceとcrate台帳

root workspaceは apps/desktop、crates/*、tools/*。以下18 members（1 desktop、14 crates、3 tools）は固定treeとmanifestから確認した。依存列は直接の内部依存（任意・dev依存も含む場合を明示）。Cargo metadataでfeature/target別に解決していないため完全な解決グラフではない。

| member | 役割 | 内部依存 / 根拠 |
|---|---|---|
| apps/desktop (serein) | composition root、native host | diagnostics, extensions, discord-voice, ui, model, client-core, discord-api, discord-gateway, discord-protocol, platform, local-store, test-support (optional/dev) [apps/desktop/Cargo.toml:16–35](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/Cargo.toml#L16-L35) |
| client-core | 状態、許可、command/event reducer | model, session-cache [crates/client-core/Cargo.toml:8–9](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/client-core/Cargo.toml#L8-L9) |
| model | domain types | [crates/model/Cargo.toml:1–8](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/model/Cargo.toml#L1-L8) |
| discord-protocol | wire DTO/decoder | model [crates/discord-protocol/Cargo.toml:8–9](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-protocol/Cargo.toml#L8-L9) |
| discord-api | REST、login | model, client-core, discord-protocol [crates/discord-api/Cargo.toml:8–10](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/Cargo.toml#L8-L10) |
| discord-gateway | WebSocket session/signaling | model, client-core, discord-protocol [crates/discord-gateway/Cargo.toml:8–10](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-gateway/Cargo.toml#L8-L10) |
| discord-voice | RTP/音声/映像/DAVE | client-core, model, platform, deepfilternet [crates/discord-voice/Cargo.toml:8–28](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-voice/Cargo.toml#L8-L28) |
| deepfilternet | 音声ノイズ抑制 | [crates/deepfilternet/Cargo.toml:1–8](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/deepfilternet/Cargo.toml#L1-L8) |
| session-cache | RAM timeline | model [crates/session-cache/Cargo.toml:8](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/session-cache/Cargo.toml#L8) |
| local-store | SQLite | diagnostics, model [crates/local-store/Cargo.toml:12–13](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/local-store/Cargo.toml#L12-L13) |
| platform | OS native adapter | client-core, model [crates/platform/Cargo.toml:12–14](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/Cargo.toml#L12-L14) |
| extensions | native extension host contract/runtime | SDK path依存の区分はmanifest確認要、wasmi 2.0.0 [crates/extensions/Cargo.toml:8–15](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/Cargo.toml#L8-L15) |
| diagnostics | 診断 | [crates/diagnostics/Cargo.toml:1–8](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/diagnostics/Cargo.toml#L1-L8) |
| ui | egui presentation | diagnostics, extensions, model, client-core; test-support dev [crates/ui/Cargo.toml:12–31](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/Cargo.toml#L12-L31) |
| test-support | synthetic fixtures | model, client-core [crates/test-support/Cargo.toml:8–9](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/test-support/Cargo.toml#L8-L9) |
| replay-bench | synthetic replay/soak | client-core, model, test-support [tools/replay-bench/Cargo.toml:8–10](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/tools/replay-bench/Cargo.toml#L8-L10) |
| tray-debug | tray検証 | platform [tools/tray-debug/Cargo.toml:10](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/tools/tray-debug/Cargo.toml#L10) |
| xtask | build/test/package orchestration | client-core, model, test-support [tools/xtask/Cargo.toml:8–10](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/tools/xtask/Cargo.toml#L8-L10) |

追加の製品側workspace:
- [extensions/Cargo.toml:1–27](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/extensions/Cargo.toml#L1-L27): SDK + 7 plugins（message-delete-protector, custom-rpc, api-proxy, offline-composer-tools, text-commands, view-raw-message, external-search-tools）。名前の存在を機能・安全性の保証としない。
- [examples/extensions/Cargo.toml:1–16](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/examples/extensions/Cargo.toml#L1-L16): 6 examples（message-counter, app-toolbox, guild-inspector, conversation-inspector, app-actions, rgb-cycle）。
- [fuzz/Cargo.toml:12–34](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/fuzz/Cargo.toml#L12-L34): separate serein-fuzz、decode/state-transitions。
- vendorには第三者manifestも存在する（egui family、davey、wry、hpke-rs、gpu-allocator、smithay-clipboard）。rootのpatchとしての関係はE02、各vendor内workspaceの詳細は未監査。vendorを独自機能の拡張境界にしない。

### 依存関係図（主要直接辺、矢印=依存先）

```mermaid
flowchart TD
 Desktop[serein desktop] --> UI[ui]
 Desktop --> Core[client-core]
 Desktop --> REST[discord-api]
 Desktop --> GW[discord-gateway]
 Desktop --> Voice[discord-voice]
 Desktop --> DB[local-store]
 Desktop --> Ext[extensions host]
 Desktop --> OS[platform]
 Desktop --> Model[model]
 Desktop --> Proto[discord-protocol]
 Desktop --> Diag[diagnostics]
 UI --> Ext
 UI --> Core
 UI --> Model
 UI --> Diag
 REST --> Core
 REST --> Proto
 REST --> Model
 GW --> Core
 GW --> Proto
 GW --> Model
 Proto --> Model
 Core --> RAM[session-cache]
 Core --> Model
 RAM --> Model
 Voice --> Core
 Voice --> Model
 Voice --> OS
 Voice --> DF[deepfilternet]
 OS --> Core
 OS --> Model
 DB --> Model
 DB --> Diag
 Test[test-support] --> Core
 Test --> Model
 Replay[replay-bench / xtask] --> Test
 Replay --> Core
 Replay --> Model
 Tray[tray-debug] --> OS
 Plugin[separate WASM plugin] --> SDK[extension SDK]
 SDK -. JSON ABI .-> Ext
```

SDKの矢印はwire契約であってnativeのruntime linkではない。test/dev/feature条件とvendor辺の省略あり。

### 起動・データフロー

```mermaid
flowchart TD
 M[main / eframe run_native] --> N[Desktop new: UI, runtime, cache, credentials]
 N --> U[UI thread: State and MessagingUi]
 U -->|Command| C[Connection start / bounded queues]
 C --> R[REST / serial write worker]
 C --> G[Gateway task]
 R -->|HTTP| D[Discord]
 G <-->|WebSocket| D
 R -->|Event| Q[reliable event queue]
 G -->|Event| Q
 Q -->|generation Envelope| P[Desktop poll / Core apply]
 P --> U
 U <-->|scoped operations/results| S[cache worker / SQLite]
 U -->|permission-scoped snapshot| B[extension bridge]
 B --> W[ExtensionHost / Wasmi]
 W -->|validated JSON| B
 B -->|native panel or approved action| U
 U <-->|media controls/status| V[voice host / media workers]
 V <-->|signaling and encrypted media| D
 V --> F[paint-only presenter]
```

E03–E07、E09–E22を参照。概略図であり、直接の全呼出し・スレッド数・キュー順序を保証するものではない。CoreはUIスレッドに置き、workerから直接変更しないという説明はE08。UIが可変Stateに依存する現状から、全面的なUI差替えは薄いadapterでは済まないと判断する。

## Discord通信・データ管理

| ID | サブシステム、主要symbol/公開API | 事実・境界 | 水準 |
|---|---|---|---|
| E09 | [crates/discord-api/src/lib.rs:491–532](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/lib.rs#L491-L532) DiscordApi::new/with_proxy / [crates/discord-api/src/lib.rs:551–601](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/lib.rs#L551-L601) / [crates/discord-api/src/lib.rs:655–700](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/lib.rs#L655-L700) request系 / [crates/discord-api/src/lib.rs:1337–1378](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/lib.rs#L1337-L1378) execute_write/execute | REST client、共有cooldown、4 permits、typed command dispatcher。route/endpoint全量未監査 | CODE |
| E10 | [crates/discord-api/src/admission.rs:16–17](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/admission.rs#L16-L17) / [crates/discord-api/src/admission.rs:127–183](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/admission.rs#L127-L183) Admission::acquire / [crates/discord-api/src/admission.rs:182–240](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/admission.rs#L182-L240) Ticket::feedback/hold/drop / [crates/discord-api/src/lib.rs:1059–1080](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/lib.rs#L1059-L1080) | 128 entry上限、route admission、429/cooldown。安全な制限を維持し、独自並列送信を避ける | CODE |
| E11 | [crates/discord-gateway/src/lib.rs:57–90](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-gateway/src/lib.rs#L57-L90) Reconnect/close_action / [crates/discord-gateway/src/lib.rs:377–425](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-gateway/src/lib.rs#L377-L425) ResumeState/Heartbeat / [crates/discord-gateway/src/lib.rs:1468–1514](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-gateway/src/lib.rs#L1468-L1514) run_with_activity_recovery / [crates/discord-gateway/src/lib.rs:1541–1640](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-gateway/src/lib.rs#L1541-L1640) run_recoverable/run_session | Gateway復旧状態と接続ループ。close code/Resume全分岐、compression条件の精読は未完 | CODE |
| E12 | [crates/discord-protocol/src/lib.rs:78–90](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-protocol/src/lib.rs#L78-L90) decode/decode_gateway / [crates/discord-protocol/src/lib.rs:655–685](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-protocol/src/lib.rs#L655-L685) Ready / [crates/discord-protocol/src/lib.rs:860–913](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-protocol/src/lib.rs#L860-L913) MessageDto / [crates/discord-protocol/src/lib.rs:1092](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-protocol/src/lib.rs#L1092) into_model | wire/model変換、Gateway用decoder。通信DTOを派生版で複製しない | CODE |
| E13 | [crates/client-core/src/auth.rs:8–50](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/client-core/src/auth.rs#L8-L50) AuthState/Failure / [crates/client-core/src/auth.rs:116–145](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/client-core/src/auth.rs#L116-L145) SessionSecret / [apps/desktop/src/credentials.rs:40–95](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/credentials.rs#L40-L95) Store::start / [apps/desktop/src/main.rs:1780–1785](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/main.rs#L1780-L1785) | Zeroizing、credential worker、任意plaintext login経路の存在。暗号化保存を一律保証しない | CODE |
| E14 | [crates/client-core/src/permissions.rs:655–781](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/client-core/src/permissions.rs#L655-L781) State::permission/can_view/can_read_history/can_send/can_stream / [crates/client-core/src/permissions.rs:921–1030](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/client-core/src/permissions.rs#L921-L1030) | 操作・閲覧許可のCore側API。サーバー最終判定を置換しない | CODE |
| E15 | [crates/discord-voice/src/lib.rs:1–39](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-voice/src/lib.rs#L1-L39) / [crates/discord-voice/src/transport.rs:341–396](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-voice/src/transport.rs#L341-L396) run/run_with_identity/run_inner / [crates/discord-voice/src/crypto.rs:366–415](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-voice/src/crypto.rs#L366-L415) / [crates/discord-voice/src/crypto.rs:517–528](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-voice/src/crypto.rs#L517-L528) / [crates/discord-voice/src/crypto.rs:598–684](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-voice/src/crypto.rs#L598-L684) | native media公開facade、MLS/DAVE関連group transition。暗号の正しさ・相互運用は未検証 | CODE |
| E16 | [crates/discord-voice/src/transport.rs:1345–1391](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-voice/src/transport.rs#L1345-L1391) run_stream/watch_stream / [apps/desktop/src/voice.rs:366–439](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/voice.rs#L366-L439) Voice / [apps/desktop/src/voice.rs:2033](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/voice.rs#L2033) / [crates/discord-voice/src/lib.rs:11–37](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-voice/src/lib.rs#L11-L37) | stream送受信、camera/screen/video modules、hostのpresenter。複数視聴の同時動作上限は未確認 | CODE |
| E17 | [crates/discord-voice/src/audio.rs:164–210](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-voice/src/audio.rs#L164-L210) Audio::start/preview / [crates/discord-voice/src/audio.rs:497–577](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-voice/src/audio.rs#L497-L577) shutdown/set_processing/set_gain | audio workerとdevice readiness/controls、既存抑制処理。実デバイス・DSP負荷未測定 | CODE |
| E18 | [crates/session-cache/src/lib.rs:1–35](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/session-cache/src/lib.rs#L1-L35) Timeline / [crates/session-cache/src/lib.rs:163–180](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/session-cache/src/lib.rs#L163-L180) retained_bytes / [crates/session-cache/src/lib.rs:341–383](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/session-cache/src/lib.rs#L341-L383) seed_cache/finish_page/patch | active timeline 500 messages/4 MiB、patch/tombstone reconciliation、retained_bytesはRSSではない | CODE |
| E19 | [crates/local-store/src/lib.rs:371–393](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/local-store/src/lib.rs#L371-L393) LocalStore::open / [crates/local-store/src/lib.rs:707–762](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/local-store/src/lib.rs#L707-L762) / [apps/desktop/src/cache.rs:150–181](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/cache.rs#L150-L181) HistorySafety / [apps/desktop/src/cache.rs:332–340](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/cache.rs#L332-L340) Cache::start | SQLite WAL、secure_delete、account/channel keys、専用worker、16-slot command/result queues、epoch fence。DB暗号化は証明なし | CODE |
| E20 | [docs/voice.md:1–11](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/docs/voice.md#L1-L11) / [docs/voice.md:68–85](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/docs/voice.md#L68-L85) | upstream自身のlive未検証記載、native call候補とreleaseの説明 | DOC |

OS固有コード: platform/src/{hotkeys,tray,window_effects,video,startup} と discord-voice/src/{camera,screen,video_encode_*} に tree 上分離される。E15のcfgはmacOS/Windows/Linuxのencoder facadeを示す。OS実装の網羅性・ドライバ互換は未検証。認証UIではWryが使われるという上流説明（E08）とvendor override（E02）あり。native_login/sign_in、login REST/remote_auth、keyringの全分岐はR09と追補で確認。第三者サービス制限や認証・権限回避は対象外。

## Extension SDK と権限境界

| ID | 根拠・symbol | 事実 | 水準 |
|---|---|---|---|
| E21 | [extensions/sdk/src/lib.rs:47–103](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/extensions/sdk/src/lib.rs#L47-L103) API_VERSION/Invocation/TickInvocation/EventInvocation / [extensions/sdk/src/lib.rs:137–166](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/extensions/sdk/src/lib.rs#L137-L166) Output/storage / [extensions/sdk/src/lib.rs:240–249](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/extensions/sdk/src/lib.rs#L240-L249) dispatch | Rust SDK v1、typed JSON ABI、storage JSON | CODE |
| E22 | [crates/extensions/src/runtime.rs:7–44](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/runtime.rs#L7-L44) module/engine / [crates/extensions/src/runtime.rs:63–84](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/runtime.rs#L63-L84) instantiate/invoke / [crates/extensions/src/runtime.rs:88–148](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/runtime.rs#L88-L148) | Wasmi、importを全拒否、start禁止、16 MiB linear memory、10M fuel、1 memory/table/instance、recursion 128、fresh instance、I/O検証 | CODE |
| E23 | [crates/extensions/src/lib.rs:31–44](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L31-L44) / [crates/extensions/src/lib.rs:95–166](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L95-L166) Capability / [crates/extensions/src/lib.rs:208–244](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L208-L244) Surface/Manifest / [crates/extensions/src/lib.rs:724–763](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L724-L763) Output / [crates/extensions/src/lib.rs:1330–1335](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L1330-L1335) Output::validate | package 16 MiB、module 4 MiB、I/O 256 KiB、storage 1 MiB、8 plugins、64 panel elements、tick min 250 ms。契約範囲外は独自API扱い | CODE |
| E24 | [apps/desktop/src/extensions.rs:370–435](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L370-L435) ExtensionHost::submit/poll/cancel / [apps/desktop/src/extensions.rs:1085–1113](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L1085-L1113) validate_grants/manifest_scope | generation cancellation、queue上限4、要求capabilityへの同意、account scopeとdevice proxy例外 | CODE |
| E25 | [crates/extensions/src/app.rs:8–31](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L8-L31) AppSnapshot/MAX_HOST_EFFECTS / [apps/desktop/src/extension_app.rs:373](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_app.rs#L373) snapshot / [apps/desktop/src/extension_app.rs:944](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_app.rs#L944) query_snapshot / [apps/desktop/src/extension_events.rs:33–102](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_events.rs#L33-L102) Candidate::capture/admit | app snapshot 64 KiB、messages 50、details 20、effect最大1、イベント境界。全projectionの漏えい検査は未実施 | CODE |
| E26 | [apps/desktop/src/extension_bridge.rs:110–112](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L110-L112) / [apps/desktop/src/extension_bridge.rs:239–275](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L239-L275) / [apps/desktop/src/extension_bridge.rs:377](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L377) app_events / [apps/desktop/src/extension_bridge.rs:503–537](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L503-L537) message_event/cancel_stale_message_events / [apps/desktop/src/extension_bridge.rs:619](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L619) tick / [apps/desktop/src/extension_bridge.rs:1803](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L1803) apply_invoked | event queue 32/64 KiB、100ms間隔、interface/theme/start screen、scope管理 | CODE |
| E27 | [crates/extensions/src/interface_ui.rs:13–28](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/interface_ui.rs#L13-L28) / [crates/extensions/src/interface_ui.rs:160–186](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/interface_ui.rs#L160-L186) InterfaceUi::validate / [crates/ui/src/lib.rs:5352–5373](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/lib.rs#L5352-L5373) MessagingUi::set_interface_tweaks/set_plugin_interface | declarative UI tree（512 nodes）・interface tweaks、任意egui callbackではない | CODE |
| E28 | [docs/extension-sdk-overview.md:3–35](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/docs/extension-sdk-overview.md#L3-L35) / [docs/extension-sdk-overview.md:37–68](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/docs/extension-sdk-overview.md#L37-L68) / [docs/extension-sdk-overview.md:97–106](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/docs/extension-sdk-overview.md#L97-L106) | preview表記、capability/Apply、eventから副作用不可、snapshotはloaded data、host-mediated action | DOC |

SDKが提供する面は panel/message/composer/context menus/activation/event/tick 等（E23/E28）。永続化は別grantのJSON値、任意FS・socketを持たない（E21/E22/E28）。hostにstorage/queue/bridgeがあることは実装確認済みだが、保存の暗号化・atomicity・全effectの再認可は未確認。WASM制限はプロセス全体のRSS上限でもwall-clock deadlineでもない。Preview SDKの記述が残るため、API_VERSION=1を長期ABI安定保証とみなさない。既存API proxyの詳細はR09、通信ポリシーを弱める変更は非採用。

## 上流追従性・履歴

観測窓: HEADから最初の30 commits（全て単一parent、2026-11-23 15:22:50Z〜11-27 16:05:36Z）。各commitのfiles配列を取得、1 commit内で同一groupを1回カウント。docs、locale、vendorも含む。最大files配列59、API既定page上限未満。リネーム前path、関数単位、より長期の履歴は未分析。下表はこの短期サンプルであり、上流全履歴の頻度ではない。

| group | 変更を含むcommit数 / 30 |
|---|---:|
| crates/ui | 20 |
| apps/desktop | 18 |
| docs | 19 |
| crates/discord-voice | 4 |
| crates/platform | 4 |
| crates/client-core | 3 |
| crates/model | 3 |
| crates/local-store | 2 |
| crates/discord-protocol | 2 |
| crates/discord-gateway | 1 |
| crates/discord-api | 1 |
| crates/session-cache | 1 |
| vendor | 3 |

主要ファイル集計: ui/src/lib.rs 9、desktop/src/main.rs 8、ui/src/mentions.rs 4、ui/src/profiles.rs 4。これらはソース配置の変更を避けるべき候補。extension hostのcore crateはこの窓では目立たないがdesktop/src/extensions.rsは1回変更され、UI側interfaceも変化しているためSDKの低変動を長期保証しない。

主要変更の根拠（コミット固定）:
- [6d1fa13f7765](https://github.com/ViceVerse-cz/Serein/commit/6d1fa13f776545492a0250ca3973c54890d8a286) name_styles/Twemoji、[c37716c7f587](https://github.com/ViceVerse-cz/Serein/commit/c37716c7f5876cf6dfcf2d1fafcf71c6def2c9d7) profile viewer、[0859ea8813db](https://github.com/ViceVerse-cz/Serein/commit/0859ea8813db2e887f8d4dfb1cd643a9457101f2) keybinds、[5879d6ca3615](https://github.com/ViceVerse-cz/Serein/commit/5879d6ca36153a3938efd69eda767395b8bef5d6) pinned DMs。
- [d3e6b8884af7](https://github.com/ViceVerse-cz/Serein/commit/d3e6b8884af739f5ad825903b4fb58d467a3e2f3) screen recovery + permissions/voice、[80930055f043](https://github.com/ViceVerse-cz/Serein/commit/80930055f043c5e938a05898ad7df3c9b7342c12) cache resync（desktop main）。
- [6f24b4719872](https://github.com/ViceVerse-cz/Serein/commit/6f24b471987201e5bfcdbcf0368ef0c3b08e91f7) Vulkan/paint-only/video/font optimization、18 files。[16b235feb309](https://github.com/ViceVerse-cz/Serein/commit/16b235feb309d6cf6071d19dfd939ea9af18b73f) paint-only media、25 files、egui vendorにも変更。
- [e5fe9f0b58a5](https://github.com/ViceVerse-cz/Serein/commit/e5fe9f0b58a53237a338aca36351d6325420199e) username search、59 files、core/model/protocol/DB/UI/fuzz横断。単一機能の変更でも横断競合が発生し得る。
- [4ab001dde92d](https://github.com/ViceVerse-cz/Serein/commit/4ab001dde92df18dbe064c2779e28b45b45b3070) Gateway decodeとextension theme cap、[a8a3fed77fed](https://github.com/ViceVerse-cz/Serein/commit/a8a3fed77fed3e35d754a864cfea52c454d91a34) text contrast/vendor。
- [279a1b9c8d48](https://github.com/ViceVerse-cz/Serein/commit/279a1b9c8d481b4d67bf4b6ab0a95860f8080ff0) Intel OpenGL title bar、[0c1c281c59f7](https://github.com/ViceVerse-cz/Serein/commit/0c1c281c59f73ee58bb7c58f4d91578a8bdb7889) Wayland close。
- 監査窓の全SHAとRustファイル数は補助台帳に追記する。頻繁に変更される関数の実測ランキングは未実施。State::apply、MessagingUi::show、Desktop::logic、Connection::startは規模・役割からの候補であって頻度測定ではない。

| 領域 | 判定 / 提案 | 根拠 |
|---|---|---|
| UI/lib, desktop/main, timeline | 独自直接変更回避、UI置換D保留 | E03–07、履歴 |
| SDK JSON、theme、context/menu/panel | 比較的低侵襲なA、契約試験必須 | E21–28 |
| voice facade/Controls、diagnostics、platform OS adapter | B候補、native crateは内部APIのため互換保証なし | E15–17 |
| キャッシュ予算、描画wake、IME・アクセシビリティ | 汎用PR候補、局所C、機能off・計測必須 | E07/E18/E19/E29–31 |
| REST/Gateway/auth/permissions/DAVE/DB schema | 高リスク、上流維持。独自の状態/transportを複製しない | E09–20 |
| vendor egui/GPU/crypto | 高リスク、上流パッチと競合。全面forkを避ける | E02、履歴 |

## 技術的負債・性能（F10/F17–20/F23）

| ID | 固定ソース | 確認事実・検討 |
|---|---|---|
| E29 | [apps/desktop/src/avatars.rs:22–29](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/avatars.rs#L22-L29) / [apps/desktop/src/avatars.rs:303–311](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/avatars.rs#L303-L311) / [crates/ui/src/avatars.rs:16–60](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/avatars.rs#L16-L60) | encoded上限2/16/32 MiB、queue 1024、results 128 MiB、animation 128 MiB、texture 64 MiB、emoji texture 16 MiB、idle 60s。異なるbudgetを単純合算しRSSとしない |
| E30 | [apps/desktop/src/main.rs:615–648](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/main.rs#L615-L648) / [apps/desktop/src/gpu.rs:16–89](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/gpu.rs#L16-L89) / [apps/desktop/src/main.rs:6243–6281](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/main.rs#L6243-L6281) | GPU renderer設定は起動時。既存paint-onlyでメディア更新、logicと別経路。CPU renderer導入は既存API差分を比較 |
| E31 | [crates/ui/src/fonts.rs:418–429](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/fonts.rs#L418-L429) / [crates/ui/src/fonts.rs:766](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/fonts.rs#L766) install / [crates/ui/src/fonts.rs:881](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/fonts.rs#L881) install_cjk / [apps/desktop/src/tray_window.rs:86–137](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/tray_window.rs#L86-L137) | CJK compressed fonts、組込fonts、tray状態遷移。非表示中の実描画停止・GPU解放は未確認 |
| E32 | [docs/performance.md:108–163](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/docs/performance.md#L108-L163) / [docs/architecture.md:27–43](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/docs/architecture.md#L27-L43) | 上流のdisk partition、off-screen expiry、borrow保存に関する説明。計測値ではない |

treeのblob size上位例（サイズはファイルbyte、LOC/RSSではない）:
- ui/src/lib.rs 390,758 bytes / 12,046 split lines、ui/src/timeline.rs 354,097、ui/src/voice.rs 215,702、ui/src/markdown.rs 209,652。
- desktop/src/main.rs 272,740 / 8,289 split lines、connection.rs 155,516、avatars.rs 119,917、voice.rs 111,392。
- gateway/src/lib.rs 209,410、client-core/src/lib.rs 197,910、local-store/src/lib.rs 145,827、discord-api/src/lib.rs 142,235、voice/transport.rs 140,432。各pathは crates/<crate>/src または apps/desktop/src。固定tree: [3f7b8cde8c3ad1b07652fa1f9780dee9eff2d300](https://api.github.com/repos/ViceVerse-cz/Serein/git/trees/3f7b8cde8c3ad1b07652fa1f9780dee9eff2d300?recursive=1)。

仮説（未実測）:
1. 画像workerのencoded/decoded/result、UI側CPU画像・GPU textureの寿命差がpeakを作る可能性。idle expiry既存のためまず同一fixtureでCPU/GPU/allocatorを分離測定。値の単純加算禁止。
2. State::apply/TimelineとUI projectionを中心にclone allocationをprofileする。[crates/session-cache/src/lib.rs:9–17](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/session-cache/src/lib.rs#L9-L17) の roles.to_vec/nick.to_owned は具体的clone箇所だが、必要な所有権確保であり不要とは判定できない。全clone棚卸し・state重複の検証は未完。
3. 起動時GPU/フォントとメディア開始時GPUの初期化を分離できるか比較。既存の描画のみパスとupstream #1175/#1113の修正を先に計測。全面iced移行・vendor書換はdefer。
4. audio shutdown APIは存在するがthread/process寿命・GPU解放・DeepFilterNet model retentionを実測するまでworker分離を採用しない。トレイ中の通知、音声、再表示時の入力遅延を合わせて試験。
5. SQLite migrationを加える前にRAM window/DB cache/画像予算の調整で利益を得られるか試す。権限喪失、ログアウト、resyncで古い履歴を再表示しない。

## 機能・変更単位の判定（提案）

| Feature | 上流同等実装 | 依存・競合 | A–D | 提案 | 根拠 |
|---|---|---|---|---|---|
| F02 theme/パネル/loaded data inspector | あり | SDKのみ | A | adopt候補、契約試験 | E21–28 |
| F15/16 draft整形・テキストコマンド・context menu | あり（個別同等性未確認） | SDK Surface/Capability | A | reimplement候補 | E21–28 |
| F16 外部翻訳 | unrestricted networkなし | hostへの安全な明示操作が必要 | B/C | defer、同意/最小化設計後 | E22/E28 |
| F15 arbitrary native mods/render callbacks | SDKで任意実行不可 | UI/core改変 | D | reject初期方式 | E22/E27 |
| F01 REST/Gateway/auth/DAVE | 既存 | 上流通信・セキュリティ | C | upstream維持、汎用修正のみ | E09–17 |
| F10 noise suppression | 既存audio API | 音声worker、依存/モデルlicense | B/C | 比較後、重複ならreject | E17 |
| F12 多重配信/PiP | stream facadeあり、複数は未確認 | media lifecycle/UI | C/D | defer | E16/E30 |
| F17 GPU遅延/CPU backend | paint-only/renderer選択あり | eframe/vendor | C/D | defer、低侵襲測定優先 | E02/E30 |
| F18 worker寿命/IPC | worker/teardownあり | 新IPCはコピー/権限リスク | B/C | defer、寿命測定 | E06/E17/E19 |
| F19 履歴/画像 | bounded cacheあり | cache/reducer/schema | C | existing tune優先 | E18/E19/E29 |
| F20 日本語/CJK | 組込CJK・IMEテストsymbolあり | ui/fonts、native input | C | upstream汎用改善候補 | E31、[crates/ui/src/lib.rs:8051](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/lib.rs#L8051) |
| F21/22/23 品質・同期 | CI/replay/fuzzあり | CI設定・fixture | A/B | 再利用候補 | E33–35 |

候補横断の条件: extensionの独立packageに機能ID/固定SDK SHA/必要grant/データscope/保存・削除/無効化試験を記録。offはpackage disable/uninstall、標準UI・通信への差分なしを確認。native adapterは独自crateで持ち、必要な上流hookのみ小さく追加、default-offを比較。ネットワーク・秘密情報・権限はhostに残し、独自コードに資格情報を渡さない。MIT/Apache宣言（E01）以外に素材、モデル、vendor、fork由来licenseの確認が必要（R06）。上流が同等機能を出した場合はadapter/patch削除、DB変更はmigration/rollback試験まで不可。採否はADRで別承認。

## CI/CD・品質基盤

| ID | 根拠 | 確認内容 |
|---|---|---|
| E33 | [.github/workflows/ci.yml:14–20](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/.github/workflows/ci.yml#L14-L20) / [.github/workflows/ci.yml:43–70](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/.github/workflows/ci.yml#L43-L70) | native matrix macOS, Windows, Windows ARM, Ubuntu。native jobはDraft PR除外。xtask check、typing targeted tests、login-handoff、Linux package regression。replay/5秒soak/packageはPR以外 |
| E34 | [.github/workflows/ci.yml:95–109](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/.github/workflows/ci.yml#L95-L109) / [.github/workflows/ci.yml:110–145](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/.github/workflows/ci.yml#L110-L145) / [.github/workflows/ci.yml:145–175](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/.github/workflows/ci.yml#L145-L175) | SDK fmt/test/clippy、wasm32 build、sdk_check/legacy_sdk_check、cargo audit、license policy、fuzz |
| E35 | [tools/replay-bench/src/main.rs:4–16](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/tools/replay-bench/src/main.rs#L4-L16) / [tools/replay-bench/src/main.rs:58–88](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/tools/replay-bench/src/main.rs#L58-L88) / [tools/replay-bench/src/main.rs:186](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/tools/replay-bench/src/main.rs#L186) / [tools/replay-bench/src/main.rs:288–292](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/tools/replay-bench/src/main.rs#L288-L292) | replay/soak、wide-channel/navigation/hover/ACK synthetic workloads。性能基準を再利用する候補 |
| E36 | [.github/workflows/release.yml:27–68](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/.github/workflows/release.yml#L27-L68) / [.github/workflows/release.yml:81–144](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/.github/workflows/release.yml#L81-L144) / [.github/workflows/release.yml:151–209](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/.github/workflows/release.yml#L151-L209) | release準備、Mac signing、Windows package、Linux reusable workflow、publish/repositories。実配布物の検証は未実施 |

packaging tree: Windows/macOS、Linux appimage/aur/flatpak/nix/repositories等。別workflow linux-packages/nix/package-repositories/extension-catalogが存在。配布方式の各script・OS version/arch・署名/更新rollbackを全確認したわけではない。root release buildとvendor patchesを最初に維持する。Draft CIを成功扱いせず、同期専用branchでnative/replay/SDK/security gatesを実行する設計をR07/R08へ提案。上流のworkflow結果はこの監査では取得していない。

## 比較と代替案

最小案: upstream source layoutとCargo.lockを維持し、別workspaceのSDK pluginsを同一ABIでbuild、配布のみ独自化（A）。Native必要時は小さいhookを上流に提案し、専用crateで機能を保持（B/C）。UI全面交換・新transport・DB刷新（D）は、上流同期の競合、権限/履歴再実装、OS互換、IMEを同時に抱えるため当面保留。Aで実現できない機能がある点が代償。SDK契約試験で古いpackageとの互換、revocation、scope、storage、invalid outputを確認し、適用できない場合は停止する。

## 試験と再現手順（独立実行。上流既存実績は追加精査を参照）

| 検証 | 再現・期待 | 今回 |
|---|---|---|
| commit/tree | GitHub API branches/main、recursive tree、commits | 実施（取得確認、テストではない） |
| native | git checkout 6d1fa13f776545492a0250ca3973c54890d8a286; cargo xtask check; cargo check --locked -p serein --bin serein --no-default-features | not run |
| protocol/reducer | cargo test --locked -p discord-gateway -p discord-protocol -p discord-api -p client-core -p session-cache | not run |
| SDK | cargo test --manifest-path extensions/Cargo.toml --workspace --locked; cargo test --locked -p extensions --test app_contract --example manifest_check; legacy SDK CI参照 | not run |
| fuzz | cargo xtask fuzz | not run |
| replay/soak | cargo replay; cargo replay --soak 5; 別途24h soak | not run |
| supply chain | cargo audit --deny warnings; cargo xtask licenses | not run |
| platform/package | cargo xtask package; E33/E36 matrix | not run |
| memory/frame/audio | R08の固定fixture、同一PC、各5回、全process+GPU、idle/chat/image/tray/VC/stream/exit | not run |
| sync/rollback | R07で歴史的2回のreplay、feature-on/off、conflict/scope/security gate | not run |
| Discord live | 明示承認前は禁止 | not run |

上流のテストsymbol存在例: [crates/discord-gateway/src/lib.rs:3461](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-gateway/src/lib.rs#L3461) local_socket_identify_ack_drop_resume_and_invalid_session、[crates/discord-api/src/lib.rs:4051](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/lib.rs#L4051) rate_limited_sends_wait_and_resend_with_the_same_nonce、[apps/desktop/src/extensions.rs:1990](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L1990) message_event_worker_requires_grants_serializes_storage_and_rejects_cancelled_jobs。存在のみ確認、passを主張しない。

## 未解決・反証（一次報告時点。現在の範囲は追加精査を参照）

- ローカルgit/DNS不可。全履歴/関数単位のchurn、全Cargo metadata、全API/symbol台帳、全vendor workspace、license closure未完。短期間30件は活動量・偏りの参考で長期安定性の証明ではない。
- architecture.mdにはgeneric pluginなしとの古い記述（[docs/architecture.md:23](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/docs/architecture.md#L23)）がある一方、現行SDK/Wasmiコードは存在する。preview文言も残る。文書と実装を同一視しない。
- Gateway compression/REST proxy/authの全経路、SDK effect毎のpermission再認可・storage migration、audio/stream teardown、OS cfg、memory pressure、updater署名、複数視聴の実態は要追補。
- 独立crateに置くだけではCore依存の変更から保護されない。SDK versionとCargo public APIの実互換を測定すること。上流同期7日目標や30 files/2000 lines警戒値を達成したとの主張なし。
- メモリ削減・性能向上、完全互換、安全性・利用規約適合、build成功は未証明。上流自身の既存改善を重複移植しない。

## 採否案・引継ぎ

R02/R03/R04: 既存上流機能とF-IDで照合。SDKで足りる場合は元forkのUI/transport差分を取り込まない。R05/R08: E18/E29–32、#1175/#1113と既存replayを比較baselineにし、同じ条件の実測で低メモリ案を選ぶ。R06: license/assets/model/vendor closure。R09: credential、permission、SDK、media、proxyの信頼境界再監査。R07: SDK package外置き＋必要最小hookのpatch stackを過去2時点で検証、churn長期集計とrollback。R11: A/B/C/Dを横断判定。R12: 独立反証。R01は採用・実装・マージを行わない。未完のためEVIDENCE_READYへの昇格は保留。
