# Module Boundaries & Minimal Hook Contracts (R11)

## 1. 上流APIの現実制約（R01・R18で検証済み）
- `crates/ui/src/lib.rs` の `MessagingUi::show` は `&mut client_core::State` を直接受け取り `Vec<Command>` を返す。UIとCoreが完全に疎結合ではないため、独自コードが `State` の内部フィールドを直接書き換えることを禁止する。
- `extensions/sdk` (Wasmi 2.0.0) は import禁止・256 KiB ABI・10M fuel制限・使い捨て実行であり、以下の制限がある（R18確認済み）：
  - `MembersSnapshot` は100件上限（guild総数なし）
  - `HostEffect` にネイティブDM順序変更・任意ネットワーク送信なし
  - 生レンダラーhookなし

## 2. 設計用インターフェース例（参考契約・本体実装ではない）
上流hotspot (`crates/ui/src/lib.rs`, `apps/desktop/src/main.rs`) への直接記述を数行のトレイト呼び出しに留めるための境界例：

```rust
// ext/serein-ext-adapters/src/hooks.rs (Design interface illustration only)
pub trait ComposerGuard {
    /// IME変換中・確定フレームでの誤送信を防ぐ (F20.1)
    fn allow_enter_send(&self, ime_active: bool, committed_this_frame: bool, repeat: bool) -> bool;
}

pub trait UrlTransformHook {
    /// 送信・コピー前URL変換。off時および署名URLは完全不変を保証 (F16.1)
    fn transform_outgoing_url<'a>(&self, raw: &'a str) -> std::borrow::Cow<'a, str>;
}

pub trait DiagnosticRedactor {
    /// 構造化フィールド・stderr・panic・ZIPエクスポート共通の秘匿規則 (F13)
    fn redact_text(&self, input: &str) -> String;
}
```

## 3. 境界違反ルール（CI・コードレビュー禁止事項）
1. `ext/*` crateから上流のprivateフィールド・内部SQLiteテーブル (`local-store` v29) へ直接アクセス禁止。
2. `crates/extensions` のWasmi import拒否を緩和する変更禁止。
3. 複数ウィンドウ間で共有されるprocess-global static（dsrp `main.rs:5989` で観測されたアンチパターン）の新規追加禁止。すべての設定・状態はアカウントID＋セッション世代 (`generation`) に束縛する。
4. 暗号 (`davey`/`hpke-rs`)・権限判定 (`client-core`)・rate limit (`discord-api`) を迂回するhookの追加禁止。
