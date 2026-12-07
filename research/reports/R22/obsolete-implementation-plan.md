# R22 implementation reduction proposal

固定 upstream `e1b6e32facf34e40e3647d4df590e64d88073670` / docs `dec7fd937d0ca01c84bb906f16ee219834d5e585`。判定は静的選択調査、実機 NOT_RUN。過去の研究は改変しない。ADR-DEV-001を優先。

[PR plan rebaseline](pr-plan-rebaseline.csv) は現行R11 CSVの全25行に対応。旧plan/共有台帳を変更しない。削除とは将来の独自実装予定からの除外で、既存製品コード削除の許可ではない。

| 独自実装候補 | 方針 | 残差 |
|---|---|---|
| 旧252 FTL keys + 独自ja coverage test | 除外候補 (#1311/#1335) | 新規keyと用語・素材権利 PR-105 |
| 独自paint-only/repaint suppression/texture recreation/hidden allocator patch | 除外候補 (#1175/#1212) | Windows計測・未被覆のみ PR-502 |
| 独自downscale/cancel/hidden artwork eviction | 除外候補 (#1143/#1212) | resident/画像種差 PR-501 |
| Stage全stack、2-stream watcher/map/clock、live Windows handoff、volume clamp | 除外候補 (#1364/#1256/#1363/#1322) | 4stream/個別音量/実機を必要時だけ |
| microphone restore, UDP retry, wake recovery | 除外候補 | 通知device/未被覆 fixture PR-701/601 |
| 自前proxy/DoH/Auto、crates/protect全面移植 | 保留・縮小 | UDP/厳密route guaranteeは未達、B04解除しない |
| 自前plugin catalog、翻訳表示hook、local preview hook、composer status hook | SDKへ | Preview互換、grant、broker |
| serein-ext-url-clean/UrlTransformHook | 送信時機能の二重実装不要 | コピー/署名URL保護を確認後、必要残差だけ |
| QuickReply toolbar hook、forum opening hook | SDK first | IME/visible reply、gallery詳細 |
| renderer全面置換、任意Native Mods、GPL FFmpeg全置換 | 既存非採用維持 | なし（任意PoCは別） |

IntegratorのみCargo/lock/CI/patch-stack更新。AI01新pin、AI02差分replay、AI03暗号、AI04新性能baseline、AI05翻訳残差/素材、AI06統合、AI07軽量レビューを継続。Phase0再開なし、製品main/release別承認。
