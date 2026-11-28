# R07 — Extension boundaries and isolation

状態: proposal。実在の seam と設計候補を区別。E01–E07 は [本報告](../R07-upstream-sync.md)。

## Compatibility Bridge は必要時のみ

既存 SDK は sandbox 内の author API で host の Rust private API ではない。API_VERSION=1、bounded JSON、capability、fresh Wasm、host Apply の記述がある。([SDK](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/extensions/sdk/src/lib.rs#L46-L111), [overview](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/docs/extension-sdk-overview.md#L18-L57), [host](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L95-L160))。SDK API v1 が永続互換とは仮定しない。上流の contract tests と旧 package fixture を使い、preview は個別 pin/opt-in。プラグインは native transport、credentials、render callback の代替ではない。

| 境界 | 実在の起点 | 最小設計・依存方向 | 失敗時 / 受入試験 |
|---|---|---|---|
| Core Events | client-core lib:1、SDK App/Message Events | SDK で許された snapshot を購読。新 hook は generation-tagged bounded DTO、読み取りのみ。state owner は upstream | stale generation/drop、order/reconnect fixture、raw dispatch 非公開 |
| UI | ui egui command、SDK InterfaceUi/Theme/Panel | 宣言的 UI / existing menu。足りない場面のみ view model の局所 adapter | keyboard/IME/accessibility、off で upstream view |
| Renderer | egui/eframe pinned/vendor、platform compositor | 初期 bridge なし。測定で判明した hot path の小さな上流 fix 優先 | pixel/frame/VRAM/IME/device-loss; vendor fork の再fork は原則拒否 |
| Audio Processor | discord-voice audio、deepfilternet | 既存 processor chain を調査後、必要なら frame-in/out + format contract、allocation-free RT。ネット・key 非公開 | underrun, latency, bypass の安全性。privacy 保護が必要なら capture 停止 |
| Media | voice camera/screen/transport、platform/video | lifecycle policy と bounded handle のみ。crypto、decoder owner は upstream | reconnect/teardown/stream generation/OS permissions |
| Network Transport | discord-api/gateway/voice、platform | 原則 bridge なし。test fixture/observer のみ。上流の host-mediated 設定を使用 | TLS/crypto/auth を代替しない。revoke/timeout/permission regression |
| Cache | session-cache Timeline、local-store SQLite | 予算・eviction policy の局所変更に限定、権限・account epoch・tombstone を保つ | cross-account/reset/resync、stale message、migration rollback |
| Diagnostics | diagnostics opt-in | 数値と固定 enum、bounded queue、existing sink。ログに ID/token/path/URL 等を入れない | secret scan、off で新 file/worker なし、overflow |
| Extension | host crates/extensions + extensions/sdk | SDK package + manifest consent、host allowlist。native FFI の追加は defer | denial/invalid/oversize/fuel/trap/revoke、旧 package contract |
| Settings | upstream local-store AppPreferences、SDK local settings/storage | extension-local namespaced schema。必要な host setting は既存 Apply を経由 | unknown/corrupt/version mismatch、atomic save、off で上流設定不変 |

起点の code: [core](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/client-core/src/lib.rs#L1), [UI](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/lib.rs#L1-L21), [voice](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-voice/src/lib.rs#L1-L41), [platform](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/src/lib.rs#L1-L30), [cache](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/session-cache/src/lib.rs#L1-L21), [local-store](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/local-store/src/lib.rs#L82-L86), [diagnostics](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/diagnostics/src/lib.rs#L1-L10)。audio/renderer の具体的関数 hook は未特定。R01/R05/R09 と実コード追跡後に決める。

## ディレクトリ案（将来実装 repo、今回作成しない）

    apps/desktop/               # upstream を保持、必要な composition hook のみ
    crates/{upstream...}/       # 移動/rename しない
    crates/derived-<feature>/   # pure policy、upstream private 型に依存しない
    extensions/                # upstream SDK、catalog を保持
    derived/extensions/<id>/   # 独立 workspace / SDK pin、実際の path は PoC で確定
    derived/contracts/         # fixture、ABI/schema、golden output
    maintenance/              # stack manifest、upstream lock、sync tooling
    vendor/                   # upstream 由来をそのまま同期

依存: desktop composition → upstream public API + optional feature crate。feature crate → small owned DTO / pure library。upstream crate → derived crate は原則なし、必要時は薄い一方向 adapter のみ。SDK package → SDK author contract → host validation → upstream command。独自 DTO を全モデルのコピーにしない。bridge の集約場所は domain ごと、巨大な global facade は禁止。新 trait/adapter は実利用者、削除方法、upstream 化候補を伴う。

## feature / schema / safety

- compile-time: derived-<id> は default off 初期、dep: optional、既存 serein --no-default-features / demo と独自 flag を別に扱う。Cargo の additive features、feature unification、lockfile に残る依存は cargo metadata/tree で差を監査。上流 default と production no-default-features の両 baseline を比較。
- runtime: compiled-in でも feature ごと opt-in。off/invalid config は派生機能なし。worker queue、subscription、timer、cache、memory、IPC endpoint を作らないか teardown する。世代 fence で遅延 callback の復活防止。既存設定を上書きせず、ユーザが設定した上流値を復元。
- settings: derived/<feature-id>/v1 の別 namespace、schema_version、atomic replace、サイズ上限、unknown future version は read-only/feature unavailable。平文秘密禁止。account scoped data は logout/revoke で破棄。migration は copy-on-write、旧版読み取りテストと退避期限。設定を削除しても最低保護は維持。
- security invariants は独自 toggle の外。認証・証明書検証・暗号・権限・redaction・service policy は fail-closed。独自 security patch が必要なら off は unsafe な旧動作でなく機能/通信停止または修正版へ移行。既存 SDK capability はプロジェクト許可リストより広い可能性があるので R09 review を要求。
- 外部 worker が必要なら OS 権限最小、明示 user intent、versioned IPC、長さ/queue/time limit、no credential/raw private data、crash/timeout で停止、署名・ライセンス監査。初期採用なし。

feature-off は byte-identical binary を要求しないが、上流の observable behavior、ネット/権限/永続化副作用、性能差の根拠を必要とする。拡張同士の on/off 組合せは pairwise + 重要な全組合せ。上流保護が弱い場合は修正を優先し、比較基準との差として明記する。
