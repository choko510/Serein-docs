# R01 / 直近30コミットの観測台帳

親報告書: [R01-upstream.md](../R01-upstream.md)

HEAD: 6d1fa13f776545492a0250ca3973c54890d8a286。観測窓は2026-11-23〜27 UTC。直近30件のリストと各コミットのfiles配列をGETで取得。filesは変更されたパス数、Rustは末尾 .rs のパス数（vendor、build.rs、example、test含む）。各SHAリンクは個別変更ファイルの一次資料。変更行数や関数単位の頻度ではない。短期間サンプルであり全履歴ではない。

| # | commit SHA | files | Rust | 件名の要約 |
|---:|---|---:|---:|---|
| 1 | [6d1fa13f776545492a0250ca3973c54890d8a286](https://github.com/ViceVerse-cz/Serein/commit/6d1fa13f776545492a0250ca3973c54890d8a286) | 6 | 3 | Twemoji names |
| 2 | [c37716c7f5876cf6dfcf2d1fafcf71c6def2c9d7](https://github.com/ViceVerse-cz/Serein/commit/c37716c7f5876cf6dfcf2d1fafcf71c6def2c9d7) | 7 | 3 | profile viewer |
| 3 | [f8ecd3a8f513390cbf9cefd1362d60556b4a99a6](https://github.com/ViceVerse-cz/Serein/commit/f8ecd3a8f513390cbf9cefd1362d60556b4a99a6) | 9 | 2 | favorite GIF filter |
| 4 | [0859ea8813db2e887f8d4dfb1cd643a9457101f2](https://github.com/ViceVerse-cz/Serein/commit/0859ea8813db2e887f8d4dfb1cd643a9457101f2) | 11 | 4 | side-modifier keybinds |
| 5 | [380d133a9f0cec53ef0e5b450a0aedec45db8860](https://github.com/ViceVerse-cz/Serein/commit/380d133a9f0cec53ef0e5b450a0aedec45db8860) | 4 | 2 | voice role colors |
| 6 | [83e02e74ffc722c7f5340fc0058ebcffbcf2b76e](https://github.com/ViceVerse-cz/Serein/commit/83e02e74ffc722c7f5340fc0058ebcffbcf2b76e) | 1 | 1 | game detection |
| 7 | [d3e6b8884af739f5ad825903b4fb58d467a3e2f3](https://github.com/ViceVerse-cz/Serein/commit/d3e6b8884af739f5ad825903b4fb58d467a3e2f3) | 3 | 3 | screen reconnect |
| 8 | [0c1c281c59f73ee58bb7c58f4d91578a8bdb7889](https://github.com/ViceVerse-cz/Serein/commit/0c1c281c59f73ee58bb7c58f4d91578a8bdb7889) | 6 | 4 | Wayland close |
| 9 | [279a1b9c8d481b4d67bf4b6ab0a95860f8080ff0](https://github.com/ViceVerse-cz/Serein/commit/279a1b9c8d481b4d67bf4b6ab0a95860f8080ff0) | 15 | 7 | Intel OpenGL title bar |
| 10 | [5879d6ca36153a3938efd69eda767395b8bef5d6](https://github.com/ViceVerse-cz/Serein/commit/5879d6ca36153a3938efd69eda767395b8bef5d6) | 3 | 3 | pinned DMs |
| 11 | [28154240857f5e12e599b0453701be5b9f3bc783](https://github.com/ViceVerse-cz/Serein/commit/28154240857f5e12e599b0453701be5b9f3bc783) | 3 | 3 | collapsed unread |
| 12 | [674e2d42771c8621d3d5c31af4b8ea1fa8c8949e](https://github.com/ViceVerse-cz/Serein/commit/674e2d42771c8621d3d5c31af4b8ea1fa8c8949e) | 1 | 1 | mention nickname |
| 13 | [4ffd198af0ae67afbe74538ca55de523c8516814](https://github.com/ViceVerse-cz/Serein/commit/4ffd198af0ae67afbe74538ca55de523c8516814) | 2 | 1 | Linux bundled symbols |
| 14 | [55e10045330e4aa8f971d1cb61e05ef00ba62392](https://github.com/ViceVerse-cz/Serein/commit/55e10045330e4aa8f971d1cb61e05ef00ba62392) | 5 | 2 | macOS camera imports |
| 15 | [ff1de3b8dfa4ad99746bccf3c694c69886021fc0](https://github.com/ViceVerse-cz/Serein/commit/ff1de3b8dfa4ad99746bccf3c694c69886021fc0) | 24 | 5 | call confirmation preference |
| 16 | [4fbe4f35f24fde12f6d656a3afe2777685ac6a28](https://github.com/ViceVerse-cz/Serein/commit/4fbe4f35f24fde12f6d656a3afe2777685ac6a28) | 4 | 3 | Windows screen pacing |
| 17 | [80930055f043c5e938a05898ad7df3c9b7342c12](https://github.com/ViceVerse-cz/Serein/commit/80930055f043c5e938a05898ad7df3c9b7342c12) | 2 | 1 | cache resync |
| 18 | [6f24b471987201e5bfcdbcf0368ef0c3b08e91f7](https://github.com/ViceVerse-cz/Serein/commit/6f24b471987201e5bfcdbcf0368ef0c3b08e91f7) | 18 | 18 | Vulkan memory/animations/video/font |
| 19 | [c7b6ff2127900c52c8a902d149a6899d8a484fc5](https://github.com/ViceVerse-cz/Serein/commit/c7b6ff2127900c52c8a902d149a6899d8a484fc5) | 3 | 1 | slash ranking |
| 20 | [a8a3fed77fed3e35d754a864cfea52c454d91a34](https://github.com/ViceVerse-cz/Serein/commit/a8a3fed77fed3e35d754a864cfea52c454d91a34) | 29 | 19 | text contrast |
| 21 | [278680229771c081b203d09d6cec8852c65e86e1](https://github.com/ViceVerse-cz/Serein/commit/278680229771c081b203d09d6cec8852c65e86e1) | 8 | 2 | Friends button |
| 22 | [e5fe9f0b58a53237a338aca36351d6325420199e](https://github.com/ViceVerse-cz/Serein/commit/e5fe9f0b58a53237a338aca36351d6325420199e) | 59 | 57 | username search |
| 23 | [dcd1f2185081d1b76a06890ddcbe4e7cb1b76f0b](https://github.com/ViceVerse-cz/Serein/commit/dcd1f2185081d1b76a06890ddcbe4e7cb1b76f0b) | 20 | 3 | profile role menu |
| 24 | [fd92226e971051d8f43dc2b48b1fc641e90075ba](https://github.com/ViceVerse-cz/Serein/commit/fd92226e971051d8f43dc2b48b1fc641e90075ba) | 4 | 2 | clipboard path and screenshot |
| 25 | [cd87f150295e42f157071f3fb6c11c03dd7e01b6](https://github.com/ViceVerse-cz/Serein/commit/cd87f150295e42f157071f3fb6c11c03dd7e01b6) | 2 | 1 | paste pixel budget |
| 26 | [4ab001dde92df18dbe064c2779e28b45b45b3070](https://github.com/ViceVerse-cz/Serein/commit/4ab001dde92df18dbe064c2779e28b45b45b3070) | 4 | 4 | gateway decode/theme cap |
| 27 | [a2f4344aafbee2af07c32289122dfbfe096ef17b](https://github.com/ViceVerse-cz/Serein/commit/a2f4344aafbee2af07c32289122dfbfe096ef17b) | 3 | 3 | clipboard stale image |
| 28 | [9449ce405dbd5f743b542b1e82e39735b3085a81](https://github.com/ViceVerse-cz/Serein/commit/9449ce405dbd5f743b542b1e82e39735b3085a81) | 2 | 1 | AMD screen encoder |
| 29 | [1b104a7d111150591e2eb3504cb8060384903d56](https://github.com/ViceVerse-cz/Serein/commit/1b104a7d111150591e2eb3504cb8060384903d56) | 10 | 4 | search calendar |
| 30 | [16b235feb309d6cf6071d19dfd939ea9af18b73f](https://github.com/ViceVerse-cz/Serein/commit/16b235feb309d6cf6071d19dfd939ea9af18b73f) | 25 | 19 | paint-only media |

## 再現案（未実行）

ローカルcloneが可能な環境で、固定SHAから履歴を取得し、各commitの変更ファイルを集計する。mergeが含まれる別窓ではfirst-parentと全到達履歴を混同しない。renameを独立集計し、期間30/90日と100/500 commitsの感度分析を追加する。以下はR07/R01追補用で実行結果ではない。

```sh
git rev-list --first-parent -n 30 6d1fa13f776545492a0250ca3973c54890d8a286
git log --first-parent -n 30 --format='commit %H' --name-only 6d1fa13f776545492a0250ca3973c54890d8a286
git log --first-parent -n 30 -p --function-context 6d1fa13f776545492a0250ca3973c54890d8a286 -- apps/desktop/src/main.rs crates/ui/src/lib.rs
```

関数名はdiff hunkだけを正解とせず、Rust ASTで変更範囲とsymbolを照合する。fixture/locale/vendorを別分類し、機能パッチの実際の接触面との交差を測る。ローカルDNS失敗のため上記コマンドは未実施。
