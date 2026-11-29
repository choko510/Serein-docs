# Rejected Features & Technologies (R11)

以下の機能・技術は、上流追従性・セキュリティ・ライセンス・憲章（非目標）・実測結果に基づき **REJECT（非採用）** と判定する。

| Feature ID | 対象機能・技術 | 参考元 | 非採用理由（根拠） | 代替方針 |
|---|---|---|---|---|
| **F03** | NuSerein Signal Desk 全面UI置換 / アプリ責務全面リファクタリング (`NS-01/NS-02`) | NuSerein | 上流との双方変更が319パス（UIだけで95パス、`ui/lib.rs` は90日414回の最頻hotspot）。全面置換は上流同期を即座に破綻させる（R01/R02/R07）。 | `F03.1` として Busy widget・reduced motion 等の個別部品のみ低侵襲に再実装。 |
| **F17.2** | `iced` / `GPUI` への全面UIフレームワーク移行 (`P13` / `BunsDev`) | YapFast / BunsDev | Sereinのegui 0.37.0 + 31 vendor patches (IME/AccessKit/絵文字) をすべて失い、上流追従性が0%になる。さらにYapFastはGPL-3.0-or-later＋AGPL-3.0-only依存を含む（R05/R06/R10/R19）。 | `F17` として既存egui/wgpuを維持し低侵襲最適化を優先。 |
| **F15.1** | `dsrp` 自動生成カタログ (`catalog.rs`)・無制限動的Native Mods / 任意DLL | dsrp | Vencord (GPL-3.0-or-later) 由来の名称・説明文をGPLヘッダなしで取り込んでおりライセンス汚染リスク（B09）。任意DLLはセキュリティ違反（B08）。さらにdsrp固定HEAD自体が `Command::MarkAllServersRead` のE0004コンパイルエラーを持つ（R04/R06/R16/R17/R18）。 | `F02` (既存Wasmi SDK) ＋ `F15` (R18改良ハーネス) ＋ `F16` (独立仕様の純粋Rust crate)。 |
| **F15.2** | 権限・有料機能・セキュリティ警告回避系Mod (`FakeNitro`, `ShowHiddenChannels`, 不審リンク警告除去等) | dsrp / Vencord / Equicord | `docs/01-charter.md` の非目標およびR16 B10に明確に違反。 | 永久非採用。 |
| **F19.1** | 無条件のScratch Buffer再利用 | R17合成試験 | R17の140回合成メカニズム試験 (`46169943591`) にてCPU・PSS双方の悪化が確認された。 | プロファイル根拠のある局所最適化 (`F19`) のみ実施。 |
| **B06 (F21.2内)** | Linux既定の平文/同ファイル鍵フォールバック資格情報保存 | YapFast | キーリング不可時に平文や同ファイル鍵へ落とす構成は資格情報漏洩リスク（R09/R16 B06）。 | OSセキュアストア優先、不可時は既定 `session-only`（メモリ保持のみ）。 |
| **B16** | YapFast / Vencord / Equicord / larperCord / gravecord 等のGPL/AGPLコード直接コピー | YapFast他 | 本体 MIT OR Apache-2.0 維持方針（ADR-005）と抵触。AGPL-3.0-only (`matrix-rtc-livekit`) は追加のネットワーク配布義務を伴う（R06/R16 B16/B22）。 | 公開仕様・概念のみを参照したクリーンルーム独立実装。 |
| **B18 (F21.3内)** | 再配布許諾のないDiscord公式通知音等の素材同梱 | Serein/各fork | 再配布根拠が欠如しておりP0リリースブロッカー（R06/R16 B18）。 | CC0/MIT等の独立許諾済み素材へ完全置換。 |
| **N/A** | 監査例外 (`audit.toml` ignore) による脆弱性の合格扱い | Serein/Nivra | `crypto-bigint 0.5.5` 等をignoreで隠蔽しても18/18の解決済みグラフに残存（R16 B03）。 | `F21.1` で実依存を更新し、ignore=修正をCIで禁止。 |
| **N/A** | `berliandro/Serein` のupdater無効化・カタログ差し替え、`SereinDPI` のサービス制限回避、各forkの一括マージ・リブランドのみ差分 | R14/R10/R02/R03 | セキュリティ更新停止と憲章違反を招くため不採用。 | 機能単位の選択的移植のみ許可。 |
