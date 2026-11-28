# R01 / Rust hunk-context frequency

Pinned upstream 6d1fa13f776545492a0250ca3973c54890d8a286. [1–15](diff-hunks-01.csv), [16–30](diff-hunks-02.csv). 30 commits, 182 commit/path pairs, 608 hunk rows (one placeholder row if no hunk), 426 rows without a function declaration in GitHub's hunk context. All returned Rust file entries had a patch field, but API patches may be truncated. Counts are lower-fidelity lexical hunk context (distinct commits per path+name), not AST-mapped function changes. Same-named methods may collide; adjacent changes may be missed/attributed incorrectly. File add/delete totals repeat per hunk: do not sum CSV rows. Full history and symbol-level exact mapping require local Git + Rust parser.

| Path / function context | Commits | Evidence |
|---|---:|---|
| apps/desktop/examples/profile_preview.rs :: main | 3 | [0859ea8813](https://github.com/ViceVerse-cz/Serein/commit/0859ea8813db2e887f8d4dfb1cd643a9457101f2), [380d133a9f](https://github.com/ViceVerse-cz/Serein/commit/380d133a9f0cec53ef0e5b450a0aedec45db8860), [dcd1f21850](https://github.com/ViceVerse-cz/Serein/commit/dcd1f2185081d1b76a06890ddcbe4e7cb1b76f0b) |
| crates/ui/src/profiles.rs :: card_view | 3 | [c37716c7f5](https://github.com/ViceVerse-cz/Serein/commit/c37716c7f5876cf6dfcf2d1fafcf71c6def2c9d7), [a8a3fed77f](https://github.com/ViceVerse-cz/Serein/commit/a8a3fed77fed3e35d754a864cfea52c454d91a34), [dcd1f21850](https://github.com/ViceVerse-cz/Serein/commit/dcd1f2185081d1b76a06890ddcbe4e7cb1b76f0b) |
| apps/desktop/src/gpu_video.rs :: install | 2 | [6f24b47198](https://github.com/ViceVerse-cz/Serein/commit/6f24b471987201e5bfcdbcf0368ef0c3b08e91f7), [16b235feb3](https://github.com/ViceVerse-cz/Serein/commit/16b235feb309d6cf6071d19dfd939ea9af18b73f) |
| apps/desktop/src/main.rs :: main | 2 | [279a1b9c8d](https://github.com/ViceVerse-cz/Serein/commit/279a1b9c8d481b4d67bf4b6ab0a95860f8080ff0), [2786802297](https://github.com/ViceVerse-cz/Serein/commit/278680229771c081b203d09d6cec8852c65e86e1) |
| crates/platform/src/video/gst.rs :: planar_caps | 2 | [6f24b47198](https://github.com/ViceVerse-cz/Serein/commit/6f24b471987201e5bfcdbcf0368ef0c3b08e91f7), [16b235feb3](https://github.com/ViceVerse-cz/Serein/commit/16b235feb309d6cf6071d19dfd939ea9af18b73f) |
| crates/ui/src/fonts.rs :: install | 2 | [6f24b47198](https://github.com/ViceVerse-cz/Serein/commit/6f24b471987201e5bfcdbcf0368ef0c3b08e91f7), [a8a3fed77f](https://github.com/ViceVerse-cz/Serein/commit/a8a3fed77fed3e35d754a864cfea52c454d91a34) |
| crates/ui/src/search_filters.rs :: display | 2 | [e5fe9f0b58](https://github.com/ViceVerse-cz/Serein/commit/e5fe9f0b58a53237a338aca36351d6325420199e), [1b104a7d11](https://github.com/ViceVerse-cz/Serein/commit/1b104a7d111150591e2eb3504cb8060384903d56) |

## Interpretation
Repeated contexts demonstrate that presentation, font, video and platform boundaries change even in this very short window. Treat main.rs, ui/lib.rs and timeline.rs as high-churn based on 90-day path counts rather than extrapolating function names from these incomplete diff headers. Prefer SDK contract tests over patching private rendering symbols.
