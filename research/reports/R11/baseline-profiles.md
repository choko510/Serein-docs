# R11-B — 改訂設計（未承認）

正本: [canonical-plan.json](canonical-plan.json)。R12 #19 固定監査 SHA: `b92ddc4950bd2da01876ff070314362a89055cb9`。この文書は設計契約であり、実装・試験の合格・ADR承認を意味しない。

## U / S / X
U = pinned upstreamの実際のpackage・target・default feature。desktop defaultはdevelopment-dataを含むため、単なる --no-default-features は同等ではない。Uは研究用で脆弱な場合は隔離のみ。
S = Uと同じ対応対象に必須の暗号・OS資格情報・durable cleanup/account isolation・redactionを加えた安全基準。後続の必須安全修正もSに入れる。X = S + 選択した任意機能。feature-offでX→Sのみ。必須security patch撤回不可。
各対応OS/targetとpackageで cargo metadata --locked --filter-platform <target>, cargo tree --locked -p <pkg> --target <target> -e features, cargo tree -i <crate>、normal/build/dev区分、default/optional/transitive features、workspace member、build.rs/native link、最終binary/package manifestを比較。--workspaceによるfeature unificationも別確認。元defaultを保持するexplicit profileを生成して必要feature差分を検査。runtime offは動作/状態/ネットワーク/permission撤回、compile offは依存・symbol/link/binary差分、patch withdrawalはGit依存閉包とschema/data rollback。三者を混同しない。
