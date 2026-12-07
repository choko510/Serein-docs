# R22 remaining gaps / audit limitations

固定 upstream `e1b6e32facf34e40e3647d4df590e64d88073670` / docs `dec7fd937d0ca01c84bb906f16ee219834d5e585`。判定は静的選択調査、実機 NOT_RUN。過去の研究は改変しない。ADR-DEV-001を優先。

P0: crypto dependency graph/advisory resolution、credential/redaction/asset権利。#1287はroute scopeのTCP/UDP/WebView/DNS/account switch/relay failure確認、PROTECT fail-open残差を別扱い。P1: Windows x64 build/起動、2視聴・Stage suppression・live handoff・Bluetooth再接続・IME Enter実機、cache account isolation/cleanup、署名URL preservation、SDK grant/revoke/Preview compatibility。P2: Soundboard、Force Sync、PiP、PinDM/QuickReply/ImageZoom残差、batch download、任意4stream/codec/worker。旧保留は自動承認しない。

調査完了条件との差: 全144 commit metadataと762 endpoint path差分取得済み。ただし全commit patch・中間だけ変更されたファイル・rename pairing・patch-id/semantic supersession網羅は未実施。PR検索113件（日時窓、base以前含む）、subject matchと一部ancestryは記録、全merge SHA照合は未完。#1150/#1237の除外確認のみ。全依存lock/target、SQLite schema詳細、全vendor patch、全catalogの独立key/variable再計算、SDK権限enum・全host実装、R01/R07/R11/R12/R15–19の全補助資料再監査、Nivra最新版との直接semantic diff、製品実装PR最新コードは未完。旧48 Featureは全ID対応済みだが選択静的根拠に基づく暫定分類であり、未検証を実装済みとしない。Windows build・Discord live・性能測定は今回未実施。追加調査は通常開発を停止するゲートにしない。

再現: git fetch upstream main、git rev-list --topo-order 6d1fa13f776545492a0250ca3973c54890d8a286..e1b6e32facf34e40e3647d4df590e64d88073670、git diff --name-status -M 6d1fa13f776545492a0250ca3973c54890d8a286 e1b6e32facf34e40e3647d4df590e64d88073670、git log --format=%H 6d1fa13f776545492a0250ca3973c54890d8a286..e1b6e32facf34e40e3647d4df590e64d88073670、各commit git diff-tree -m、git patch-id --stable、git merge-base --is-ancestor <merge_sha> e1b6e32facf34e40e3647d4df590e64d88073670。各PRのmerge shaをREST metadataと照合。root lock以外もtarget別cargo metadata/audit。固定SHAを変更する場合はmanifestを別revisionで記録。
