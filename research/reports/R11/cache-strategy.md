# R11-B — 改訂設計（未承認）

正本: [canonical-plan.json](canonical-plan.json)。R12 #19 固定監査 SHA: `b92ddc4950bd2da01876ff070314362a89055cb9`。この文書は設計契約であり、実装・試験の合格・ADR承認を意味しない。

## Mandatory cache safety / optional sync
既存session-cache/local-store schemaを維持。PR-107は account_id + epoch + schema + record_type のAAD、logout/revocation fence、耐久cleanup journal、再起動/クラッシュ後のパージ、旧世代結果拒否をT11で検証。既存鍵保護PR-106と連携。無効化不可。PR-602 Force Syncは明示操作・権限チェック・rate limit・bounded pagination・別checkpoint、cancel/logout/revokeの停止を検証し、削除してもPR-107は残る。
画像 eviction/整数縮小はPR-501で任意。高DPI品質・scroll latency・ネットワーク・transient peakを比較。データ共有Arcの保持寿命も測定し、無条件scratch再利用は非採用。
