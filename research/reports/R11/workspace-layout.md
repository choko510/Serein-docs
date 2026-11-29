# Rust Workspace Layout Proposal (R11)

R01で確認された実在のSerein root workspace (18 members: 1 desktop, 14 crates, 3 tools) と別workspace (`extensions/sdk`, `examples/extensions`, `fuzz`) を一切リネーム・再配置せず維持し、独自コードは `ext/` プレフィックス配下の独立crate群として追加する。

## 1. 実在するSerein上流メンバー（不変・固定SHA `6d1fa13f` 確認済み）
- **Desktop**: `apps/desktop` (`serein`)
- **Crates (14)**: `crates/client-core`, `crates/model`, `crates/discord-protocol`, `crates/discord-api`, `crates/discord-gateway`, `crates/discord-voice`, `crates/deepfilternet`, `crates/session-cache`, `crates/local-store`, `crates/platform`, `crates/extensions`, `crates/diagnostics`, `crates/ui`, `crates/test-support`
- **Tools (3)**: `tools/replay-bench` 他2ツール（上流 `Cargo.toml` 定義をそのまま維持）
- **独立ワークスペース**: `extensions/` (Wasmi SDK), `examples/extensions/`, `fuzz/`

## 2. 追加する独自ワークスペースメンバー（提案・未実装）
上流ディレクトリ (`crates/`, `apps/`) との名前衝突を避けるため、独自crateは **`ext/`** 配下に隔離する。

```text
serein-derived/
├── apps/desktop/                 # [UPSTREAM] composition root (最小登録hookのみ)
├── crates/                       # [UPSTREAM] 既存14 crates (原則無変更・局所patchのみ)
├── extensions/                   # [UPSTREAM] Wasmi SDK workspace
├── vendor/                       # [UPSTREAM] egui 0.37.0等 (hpke-rsのみF21.1で更新)
├── ext/                          # [OUR INDEPENDENT CRATES — 上流衝突0%]
│   ├── serein-flags/             # Cargo/実行時feature flag・縮退ポリシー定義
│   ├── serein-ext-adapters/      # 上流型への薄い変換adapter・hook trait定義
│   ├── serein-mods/              # 監査済み純粋Rust Mods (ClearURLs, PinDMs, QuickReply, ImageZoom)
│   ├── serein-force-sync/        # Force Sync独立controller + 別checkpoint SQLite
│   ├── serein-worker-supervisor/ # 有界IPC・process group終了監督 (F18条件付き)
│   ├── serein-updater-verify/    # minisign署名検証・rollback floor (F21.2)
│   └── serein-batch-dl/          # 有界一括ダウンローダ (F14, 上限15件)
├── tools/
│   ├── replay-bench/             # [UPSTREAM] 既存reducer/soakベンチマーク
│   ├── mod-verify/               # [OUR TOOL] R18改良版Mod検証ハーネス (F15)
│   └── perf-harness/             # [OUR TOOL] R08/R17準拠の独立計測ハーネス (F23)
└── sync/                         # [UPSTREAM-FIRST CONTROL PLANE]
    ├── patch-stack.toml          # Patch ID・owner・依存・削除条件メタデータ
    └── scripts/                  # 自動replay・hotspot計算・exact-tree検証スクリプト
```

## 3. Cargo Feature 設計（コンパイル時撤回保証）
`apps/desktop/Cargo.toml` に以下のオプショナルfeatureを定義し、`--no-default-features`（または `upstream-baseline` プロファイル）で全独自crateがリンクから完全に外れ、上流相当の動作へ戻ることをCIで常時検証する。
- `ext-mods` (`ext/serein-mods`)
- `ext-force-sync` (`ext/serein-force-sync`)
- `ext-batch-dl` (`ext/serein-batch-dl`)
- `ext-worker-supervisor` (`ext/serein-worker-supervisor`)
- `ext-soundboard` (Soundboard局所機能)
- `ext-pip` (単一PiPビューポート)
- ※ `F21.1` (暗号依存更新) および `F13` (中央redaction) はセキュリティ基盤であり、feature-offで脆弱状態に戻さない。
