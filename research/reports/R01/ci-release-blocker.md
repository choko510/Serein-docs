# R01 / CI execution and release blocker

Pinned upstream 6d1fa13f776545492a0250ca3973c54890d8a286. Read-only observed upstream CI, not tests performed by R01.

## Confirmed failure at the pinned commit

- [Native CI, 2026-11-27](https://github.com/ViceVerse-cz/Serein/actions/runs/46030631007): success, all 8 jobs success.
- [Nix workflow](https://github.com/ViceVerse-cz/Serein/actions/runs/46030631071): success.
- [Nightly release, 2026-11-28](https://github.com/ViceVerse-cz/Serein/actions/runs/46141126520): failure; [macOS job](https://github.com/ViceVerse-cz/Serein/actions/runs/46141126520/job/140967173242) Offline checks failed, package/sign/notarize skipped, publish and repositories skipped. Windows and Linux jobs successful.
- Failure log lines 2780, 2805–2821: recovery_tests::recovery_probes_a_ready_socket_and_resumes_only_when_it_is_silent failed; Protocol(ResetWithoutClosingHandshake) at crates/discord-gateway/src/lib.rs:2802; 67 passed, 1 failed. Cargo test --workspace --locked exited 1.
- [Prior successful macOS native job](https://github.com/ViceVerse-cz/Serein/actions/runs/46030631007/job/140613496165), log lines 2688–2721: same gateway test suite 68 passed, 0 failed. This is a reproducibility problem at identical commit, not proof that runtime gateway reconnect is broken or a proven flaky-test root cause.
- The failing helper packet() awaits a WebSocket frame with 5s timeout and unwraps the result: [crates/discord-gateway/src/lib.rs:2797–2806](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-gateway/src/lib.rs#L2797-L2806). The synthetic test expects a healthy probe ACK to retain the existing socket and an unanswered probe to resume: [crates/discord-gateway/src/recovery_tests.rs:224–278](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-gateway/src/recovery_tests.rs#L224-L278).
- Hypotheses only: scheduling/order/timer or actual session replacement race. No rerun, no local reproduction. R07 baseline selection should hold release-ready until root cause/reproducibility established; do not paper over it by deleting test or unconditional retry. Run repeated isolated test and full workspace on macOS, record scheduling/heartbeat close sequence in synthetic fixtures; compare both success/failure. Upstream write prohibited.

## Scope of configured and executed checks

xtask check executes fmt, clippy workspace all-targets locked -D warnings, cargo test workspace locked, production check, policy: [tools/xtask/src/main.rs:516–538](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/tools/xtask/src/main.rs#L516-L538). Policy is source checks (not runtime privacy proof), [tools/xtask/src/main.rs:88–103](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/tools/xtask/src/main.rs#L88-L103). Fuzz smoke includes decode and state-transitions, [tools/xtask/src/main.rs:142–179](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/tools/xtask/src/main.rs#L142-L179). The macOS CI log line 4596 reports synthetic 5s soak with 146 passes, 4,672 channel visits and 2,803,200 live inserts; the log explicitly excludes network, storage, renderer and audio and states retained allocation estimates, not RSS. Do not use it as app memory benchmark.

## Job steps evidence

### Run 46030631007
#### [licenses](https://github.com/ViceVerse-cz/Serein/actions/runs/46030631007/job/140613495836) — success
- success — Set up job
- success — Run actions/checkout@v7.0.1
- success — Run dtolnay/rust-toolchain@1.99.1
- success — Run Swatinem/rust-cache@v2.9.2
- success — Run cargo install cargo-deny --version 0.20.2 --locked
- success — Run cargo fetch --locked
- success — Run cargo fetch --locked --manifest-path fuzz/Cargo.toml
- success — Run oven-sh/setup-bun@v2.2.0
- success — Parallel group
- success — Run cargo xtask licenses
- success — Run bun tests/license-policy.cjs
- success — Parallel group
- success — Post Run oven-sh/setup-bun@v2.2.0
- success — Post Run Swatinem/rust-cache@v2.9.2
- success — Post Run actions/checkout@v7.0.1
- success — Complete job

#### [native (macos-latest)](https://github.com/ViceVerse-cz/Serein/actions/runs/46030631007/job/140613496165) — success
- success — Set up job
- success — Run actions/checkout@v7.0.1
- success — Mac signing regression (offline)
- skipped — Linux native dependencies
- success — Run dtolnay/rust-toolchain@1.99.1
- success — Parallel group
- success — Run oven-sh/setup-bun@v2.2.0
- success — Run Swatinem/rust-cache@v2.9.2
- success — Check production build without development fixtures
- success — Check offline demo targets
- success — Test offline typing with demo support
- success — Run cargo xtask check
- skipped — Flatpak encoding after GTK initialization (synthetic)
- success — Run bun tests/login-handoff.cjs
- success — Run bun tests/xtask-workspace.cjs
- skipped — Linux package regression
- success — Parallel group
- success — Run cargo replay
- success — Run cargo replay --soak 5
- success — Package app without demo or developer features
- success — Run actions/upload-artifact@v7.0.1
- success — Post Run Swatinem/rust-cache@v2.9.2
- success — Post Run oven-sh/setup-bun@v2.2.0
- success — Post Run actions/checkout@v7.0.1
- success — Complete job

#### [native (windows-11-arm)](https://github.com/ViceVerse-cz/Serein/actions/runs/46030631007/job/140613496168) — success
- success — Set up job
- success — Run actions/checkout@v7.0.1
- skipped — Mac signing regression (offline)
- skipped — Linux native dependencies
- success — Run dtolnay/rust-toolchain@1.99.1
- success — Parallel group
- success — Run oven-sh/setup-bun@v2.2.0
- success — Run Swatinem/rust-cache@v2.9.2
- success — Check production build without development fixtures
- success — Check offline demo targets
- success — Test offline typing with demo support
- success — Run cargo xtask check
- skipped — Flatpak encoding after GTK initialization (synthetic)
- success — Run bun tests/login-handoff.cjs
- success — Run bun tests/xtask-workspace.cjs
- skipped — Linux package regression
- success — Parallel group
- success — Run cargo replay
- success — Run cargo replay --soak 5
- success — Package app without demo or developer features
- success — Run actions/upload-artifact@v7.0.1
- success — Post Run Swatinem/rust-cache@v2.9.2
- success — Post Run oven-sh/setup-bun@v2.2.0
- success — Post Run actions/checkout@v7.0.1
- success — Complete job

#### [native (windows-latest)](https://github.com/ViceVerse-cz/Serein/actions/runs/46030631007/job/140613496203) — success
- success — Set up job
- success — Run actions/checkout@v7.0.1
- skipped — Mac signing regression (offline)
- skipped — Linux native dependencies
- success — Run dtolnay/rust-toolchain@1.99.1
- success — Parallel group
- success — Run oven-sh/setup-bun@v2.2.0
- success — Run Swatinem/rust-cache@v2.9.2
- success — Check production build without development fixtures
- success — Check offline demo targets
- success — Test offline typing with demo support
- success — Run cargo xtask check
- skipped — Flatpak encoding after GTK initialization (synthetic)
- success — Run bun tests/login-handoff.cjs
- success — Run bun tests/xtask-workspace.cjs
- skipped — Linux package regression
- success — Parallel group
- success — Run cargo replay
- success — Run cargo replay --soak 5
- success — Package app without demo or developer features
- success — Run actions/upload-artifact@v7.0.1
- success — Post Run Swatinem/rust-cache@v2.9.2
- success — Post Run oven-sh/setup-bun@v2.2.0
- success — Post Run actions/checkout@v7.0.1
- success — Complete job

#### [fuzz](https://github.com/ViceVerse-cz/Serein/actions/runs/46030631007/job/140613496210) — success
- success — Set up job
- success — Run actions/checkout@v7.0.1
- success — Run dtolnay/rust-toolchain@1.99.1
- success — Run Swatinem/rust-cache@v2.9.2
- success — Run rustup toolchain install nightly-2026-09-09 --profile minimal
- success — Run cargo install cargo-fuzz --version 0.13.2 --locked
- success — Run cargo fetch --locked --manifest-path fuzz/Cargo.toml
- success — Run cargo fmt --manifest-path fuzz/Cargo.toml --all -- --check
- success — Parallel group
- success — Run cargo xtask fuzz
- skipped — Run actions/upload-artifact@v7.0.1
- success — Post Run Swatinem/rust-cache@v2.9.2
- success — Post Run actions/checkout@v7.0.1
- success — Complete job

#### [extension-sdk](https://github.com/ViceVerse-cz/Serein/actions/runs/46030631007/job/140613496240) — success
- success — Set up job
- success — Run actions/checkout@v7.0.1
- success — Run dtolnay/rust-toolchain@1.99.1
- success — Run Swatinem/rust-cache@v2.9.2
- success — Validate catalog packages, manifests and previews (offline)
- success — Run cargo fmt --manifest-path examples/extensions/Cargo.toml --all -- --check
- success — Run cargo fmt --manifest-path extensions/Cargo.toml --all -- --check
- success — Parallel group
- success — Run cargo test --manifest-path examples/extensions/Cargo.toml --workspace --locked
- success — Run cargo test --manifest-path extensions/Cargo.toml --workspace --locked
- success — Run cargo test --locked -p extensions --test app_contract --example manifest_check
- success — Parallel group
- success — Run cargo clippy --manifest-path examples/extensions/Cargo.toml --workspace --all-targets --locked -- -D warnings
- success — Run cargo clippy --manifest-path extensions/Cargo.toml --workspace --all-targets --locked -- -D warnings
- success — Parallel group
- success — Run cargo build --manifest-path examples/extensions/Cargo.toml --workspace --locked --release --target wasm32-unknown-unknown
- success — Run cargo build --manifest-path extensions/Cargo.toml --workspace --locked --release --target wasm32-unknown-unknown
- success — Parallel group
- success — Check existing and rebuilt plugins in the host sandbox (offline)
- success — Run cargo run --locked --release -p extensions --example legacy_sdk_check
- success — Post Run Swatinem/rust-cache@v2.9.2
- success — Post Run actions/checkout@v7.0.1
- success — Complete job

#### [security](https://github.com/ViceVerse-cz/Serein/actions/runs/46030631007/job/140613496316) — success
- success — Set up job
- success — Run actions/checkout@v7.0.1
- success — Run dtolnay/rust-toolchain@1.99.1
- success — Run Swatinem/rust-cache@v2.9.2
- success — Run cargo install cargo-audit --version 0.22.2 --locked --no-default-features
- success — Run cargo audit --deny warnings
- success — Post Run Swatinem/rust-cache@v2.9.2
- success — Post Run actions/checkout@v7.0.1
- success — Complete job

#### [native (ubuntu-latest)](https://github.com/ViceVerse-cz/Serein/actions/runs/46030631007/job/140613496622) — success
- success — Set up job
- success — Run actions/checkout@v7.0.1
- success — Mac signing regression (offline)
- success — Linux native dependencies
- success — Run dtolnay/rust-toolchain@1.99.1
- success — Parallel group
- success — Run oven-sh/setup-bun@v2.2.0
- success — Run Swatinem/rust-cache@v2.9.2
- success — Check production build without development fixtures
- success — Check offline demo targets
- success — Test offline typing with demo support
- success — Run cargo xtask check
- success — Flatpak encoding after GTK initialization (synthetic)
- success — Run bun tests/login-handoff.cjs
- success — Run bun tests/xtask-workspace.cjs
- success — Linux package regression
- success — Parallel group
- success — Run cargo replay
- success — Run cargo replay --soak 5
- success — Package app without demo or developer features
- success — Run actions/upload-artifact@v7.0.1
- success — Post Run Swatinem/rust-cache@v2.9.2
- success — Post Run oven-sh/setup-bun@v2.2.0
- success — Post Run actions/checkout@v7.0.1
- success — Complete job

### Run 46141126520
#### [prepare](https://github.com/ViceVerse-cz/Serein/actions/runs/46141126520/job/140967076240) — success
- success — Set up job
- success — Run actions/checkout@v7.0.1
- success — Run oven-sh/setup-bun@v2.2.0
- success — Run bun install --cwd .github/release --frozen-lockfile --ignore-scripts
- success — Run bun .github/release/check.mjs
- success — Calculate semantic version and notes
- success — Require Mac signing credentials before building
- success — Apply planned version to manifests
- success — Run actions/upload-artifact@v7.0.1
- success — Post Run oven-sh/setup-bun@v2.2.0
- success — Post Run actions/checkout@v7.0.1
- success — Complete job

#### [build (windows-latest)](https://github.com/ViceVerse-cz/Serein/actions/runs/46141126520/job/140967173172) — success
- success — Set up job
- success — Run actions/checkout@v7.0.1
- success — Run actions/download-artifact@v8.0.1
- success — Run dtolnay/rust-toolchain@1.99.1
- success — Install NSIS
- success — Offline checks
- success — Run oven-sh/setup-bun@v2.2.0
- success — Run bun tests/login-handoff.cjs
- success — Package app
- skipped — Sign, notarize and verify Mac app
- skipped — Archive Mac package
- success — Archive Windows package
- success — Run actions/upload-artifact@v7.0.1
- success — Post Run oven-sh/setup-bun@v2.2.0
- success — Post Run actions/checkout@v7.0.1
- success — Complete job

#### [build (windows-11-arm)](https://github.com/ViceVerse-cz/Serein/actions/runs/46141126520/job/140967173182) — success
- success — Set up job
- success — Run actions/checkout@v7.0.1
- success — Run actions/download-artifact@v8.0.1
- success — Run dtolnay/rust-toolchain@1.99.1
- success — Install NSIS
- success — Offline checks
- success — Run oven-sh/setup-bun@v2.2.0
- success — Run bun tests/login-handoff.cjs
- success — Package app
- skipped — Sign, notarize and verify Mac app
- skipped — Archive Mac package
- success — Archive Windows package
- success — Run actions/upload-artifact@v7.0.1
- success — Post Run oven-sh/setup-bun@v2.2.0
- success — Post Run actions/checkout@v7.0.1
- success — Complete job

#### [linux / flatpak](https://github.com/ViceVerse-cz/Serein/actions/runs/46141126520/job/140967173240) — success
- success — Set up job
- success — Run actions/checkout@v7.0.1
- success — Run actions/download-artifact@v8.0.1
- success — Run dtolnay/rust-toolchain@1.99.1
- success — Install Flatpak build environment
- success — Build locked offline Flatpak
- success — Collect Flatpak bundle
- success — Run actions/upload-artifact@v7.0.1
- success — Collect Flatpak repository for web hosting
- success — Run actions/upload-artifact@v7.0.1
- success — Post Run actions/checkout@v7.0.1
- success — Complete job

#### [build (macos-latest)](https://github.com/ViceVerse-cz/Serein/actions/runs/46141126520/job/140967173242) — failure
- success — Set up job
- success — Run actions/checkout@v7.0.1
- success — Run actions/download-artifact@v8.0.1
- success — Run dtolnay/rust-toolchain@1.99.1
- skipped — Install NSIS
- failure — Offline checks
- skipped — Run oven-sh/setup-bun@v2.2.0
- skipped — Run bun tests/login-handoff.cjs
- skipped — Package app
- skipped — Sign, notarize and verify Mac app
- skipped — Archive Mac package
- skipped — Archive Windows package
- skipped — Run actions/upload-artifact@v7.0.1
- success — Post Run actions/checkout@v7.0.1
- success — Complete job

#### [linux / appimage](https://github.com/ViceVerse-cz/Serein/actions/runs/46141126520/job/140967173254) — success
- success — Set up job
- success — Initialize containers
- success — Run actions/checkout@v7.0.1
- success — Run actions/download-artifact@v8.0.1
- success — Install build tools
- success — Create unprivileged builder
- success — Build AppImage including voice
- success — Collect AppImage
- success — Run actions/upload-artifact@v7.0.1
- success — Post Run actions/checkout@v7.0.1
- success — Stop containers
- success — Complete job

#### [linux / native (ubuntu-26.04, ubuntu:26.04, deb, ubuntu-24.04-arm)](https://github.com/ViceVerse-cz/Serein/actions/runs/46141126520/job/140967173294) — success
- success — Set up job
- success — Initialize containers
- success — Run actions/checkout@v7.0.1
- success — Run actions/download-artifact@v8.0.1
- success — Install native build tools
- success — Signed apt repository regression
- success — Create unprivileged builder
- success — Build and inspect native package
- success — Collect distribution-labelled package
- success — Run actions/upload-artifact@v7.0.1
- success — Post Run actions/checkout@v7.0.1
- success — Stop containers
- success — Complete job

#### [linux / native (arch, archlinux:base, arch)](https://github.com/ViceVerse-cz/Serein/actions/runs/46141126520/job/140967173306) — success
- success — Set up job
- success — Initialize containers
- success — Run actions/checkout@v7.0.1
- success — Run actions/download-artifact@v8.0.1
- success — Install native build tools
- skipped — Signed apt repository regression
- success — Create unprivileged builder
- success — Build and inspect native package
- success — Collect distribution-labelled package
- success — Run actions/upload-artifact@v7.0.1
- success — Post Run actions/checkout@v7.0.1
- success — Stop containers
- success — Complete job

#### [linux / native (fedora-44, fedora:44, rpm)](https://github.com/ViceVerse-cz/Serein/actions/runs/46141126520/job/140967173309) — success
- success — Set up job
- success — Initialize containers
- success — Run actions/checkout@v7.0.1
- success — Run actions/download-artifact@v8.0.1
- success — Install native build tools
- skipped — Signed apt repository regression
- success — Create unprivileged builder
- success — Build and inspect native package
- success — Collect distribution-labelled package
- success — Run actions/upload-artifact@v7.0.1
- success — Post Run actions/checkout@v7.0.1
- success — Stop containers
- success — Complete job

#### [linux / native (opensuse-tumbleweed, opensuse/tumbleweed:latest, rpm)](https://github.com/ViceVerse-cz/Serein/actions/runs/46141126520/job/140967173311) — success
- success — Set up job
- success — Initialize containers
- success — Run actions/checkout@v7.0.1
- success — Run actions/download-artifact@v8.0.1
- success — Install native build tools
- skipped — Signed apt repository regression
- success — Create unprivileged builder
- success — Build and inspect native package
- success — Collect distribution-labelled package
- success — Run actions/upload-artifact@v7.0.1
- success — Post Run actions/checkout@v7.0.1
- success — Stop containers
- success — Complete job

#### [linux / native (fedora-43, fedora:43, rpm)](https://github.com/ViceVerse-cz/Serein/actions/runs/46141126520/job/140967173332) — success
- success — Set up job
- success — Initialize containers
- success — Run actions/checkout@v7.0.1
- success — Run actions/download-artifact@v8.0.1
- success — Install native build tools
- skipped — Signed apt repository regression
- success — Create unprivileged builder
- success — Build and inspect native package
- success — Collect distribution-labelled package
- success — Run actions/upload-artifact@v7.0.1
- success — Post Run actions/checkout@v7.0.1
- success — Stop containers
- success — Complete job

#### [linux / native (ubuntu-26.04, ubuntu:26.04, deb)](https://github.com/ViceVerse-cz/Serein/actions/runs/46141126520/job/140967173341) — success
- success — Set up job
- success — Initialize containers
- success — Run actions/checkout@v7.0.1
- success — Run actions/download-artifact@v8.0.1
- success — Install native build tools
- success — Signed apt repository regression
- success — Create unprivileged builder
- success — Build and inspect native package
- success — Collect distribution-labelled package
- success — Run actions/upload-artifact@v7.0.1
- success — Post Run actions/checkout@v7.0.1
- success — Stop containers
- success — Complete job

#### [publish](https://github.com/ViceVerse-cz/Serein/actions/runs/46141126520/job/140985144153) — skipped
- no steps

#### [repositories](https://github.com/ViceVerse-cz/Serein/actions/runs/46141126520/job/140985144290) — skipped
- no steps

Release publish is blocked; prior normal CI green remains useful but cannot override failed nightly. Live Discord, native device behavior, long soak, memory and repeatability remain unverified by R01.
