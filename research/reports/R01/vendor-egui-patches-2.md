# R01 / egui patch series 2/2

Pinned upstream 6d1fa13f776545492a0250ca3973c54890d8a286; 31 patch files total. Patch text retrieved and SHA checked. Counts are lexical patch lines, not semantic proof or successful replay. File paths and subjects identify upstream coupling.

## 0017-egui-8722-Preserve-physical-keypad-Enter-in-native-a.patch
Blob e352913d7f3b91b3bf45f181122e2b111162e74b / OK; [patch](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/vendor/egui/patches/0017-egui-8722-Preserve-physical-keypad-Enter-in-native-a.patch); Subject: [PATCH] egui#8722: Preserve physical keypad Enter in native and web
- Hunks 14; +244 / -15
- [L18](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/vendor/egui/patches/0017-egui-8722-Preserve-physical-keypad-Enter-in-native-a.patch#L18): `diff --git a/Cargo.toml b/Cargo.toml`
- [L30](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/vendor/egui/patches/0017-egui-8722-Preserve-physical-keypad-Enter-in-native-a.patch#L30): `diff --git a/crates/eframe/Cargo.toml b/crates/eframe/Cargo.toml`
- [L43](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/vendor/egui/patches/0017-egui-8722-Preserve-physical-keypad-Enter-in-native-a.patch#L43): `diff --git a/crates/eframe/src/web/backend.rs b/crates/eframe/src/web/backend.rs`
- [L109](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/vendor/egui/patches/0017-egui-8722-Preserve-physical-keypad-Enter-in-native-a.patch#L109): `diff --git a/crates/eframe/src/web/events.rs b/crates/eframe/src/web/events.rs`
- [L256](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/vendor/egui/patches/0017-egui-8722-Preserve-physical-keypad-Enter-in-native-a.patch#L256): `diff --git a/crates/eframe/src/web/input.rs b/crates/eframe/src/web/input.rs`
- [L303](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/vendor/egui/patches/0017-egui-8722-Preserve-physical-keypad-Enter-in-native-a.patch#L303): `diff --git a/crates/egui-winit/src/lib.rs b/crates/egui-winit/src/lib.rs`
- [L372](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/vendor/egui/patches/0017-egui-8722-Preserve-physical-keypad-Enter-in-native-a.patch#L372): `diff --git a/crates/egui/src/data/key.rs b/crates/egui/src/data/key.rs`

## 0018-egui-8766-Treat-Control-click-as-a-secondary-click-o.patch
Blob ad22384b714dd4fbc505f13eadae946b8a5c0644 / OK; [patch](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/vendor/egui/patches/0018-egui-8766-Treat-Control-click-as-a-secondary-click-o.patch); Subject: [PATCH] egui#8766: Treat Control-click as a secondary click on macOS
- Hunks 8; +90 / -2
- [L14](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/vendor/egui/patches/0018-egui-8766-Treat-Control-click-as-a-secondary-click-o.patch#L14): `diff --git a/crates/egui/src/context.rs b/crates/egui/src/context.rs`
- [L32](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/vendor/egui/patches/0018-egui-8766-Treat-Control-click-as-a-secondary-click-o.patch#L32): `diff --git a/crates/egui/src/input_state/mod.rs b/crates/egui/src/input_state/mod.rs`
- [L101](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/vendor/egui/patches/0018-egui-8766-Treat-Control-click-as-a-secondary-click-o.patch#L101): `diff --git a/crates/egui/src/response.rs b/crates/egui/src/response.rs`
- [L115](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/vendor/egui/patches/0018-egui-8766-Treat-Control-click-as-a-secondary-click-o.patch#L115): `diff --git a/crates/egui_kittest/tests/popup.rs b/crates/egui_kittest/tests/popup.rs`

## 0019-egui-5180-Preserves-the-text-cursor-position-when-ri.patch
Blob 508515fd49ac356dfcaafb8341c020a8925e8450 / OK; [patch](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/vendor/egui/patches/0019-egui-5180-Preserves-the-text-cursor-position-when-ri.patch); Subject: [PATCH] egui#5180: Preserves the text cursor position when
- Hunks 1; +5 / -0
- [L12](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/vendor/egui/patches/0019-egui-5180-Preserves-the-text-cursor-position-when-ri.patch#L12): `diff --git a/crates/egui/src/text_selection/text_cursor_state.rs b/crates/egui/src/text_selection/text_cursor_state.rs`

## 0020-egui-8734-Pass-a-scroll-target-up-through-a-ScrollAr.patch
Blob 1dbf6ef39b1abdd1b30ca2922e0125485fa242dd / OK; [patch](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/vendor/egui/patches/0020-egui-8734-Pass-a-scroll-target-up-through-a-ScrollAr.patch); Subject: [PATCH] egui#8734: Pass a scroll target up through a `ScrollArea`
- Hunks 4; +161 / -6
- [L14](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/vendor/egui/patches/0020-egui-8734-Pass-a-scroll-target-up-through-a-ScrollAr.patch#L14): `diff --git a/crates/egui/src/containers/scroll_area.rs b/crates/egui/src/containers/scroll_area.rs`
- [L66](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/vendor/egui/patches/0020-egui-8734-Pass-a-scroll-target-up-through-a-ScrollAr.patch#L66): `diff --git a/crates/egui_kittest/tests/accesskit.rs b/crates/egui_kittest/tests/accesskit.rs`

## 0021-egui-8814-Only-interrupt-IME-composition-when-focus-.patch
Blob 75d5351006ca9b60781f496b7fbec0de1c5584dd / OK; [patch](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/vendor/egui/patches/0021-egui-8814-Only-interrupt-IME-composition-when-focus-.patch); Subject: [PATCH] egui#8814: Only interrupt IME composition when focus moves to
- Hunks 4; +62 / -5
- [L16](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/vendor/egui/patches/0021-egui-8814-Only-interrupt-IME-composition-when-focus-.patch#L16): `diff --git a/crates/egui/src/memory/mod.rs b/crates/egui/src/memory/mod.rs`
- [L47](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/vendor/egui/patches/0021-egui-8814-Only-interrupt-IME-composition-when-focus-.patch#L47): `diff --git a/crates/egui/src/widgets/text_edit/builder.rs b/crates/egui/src/widgets/text_edit/builder.rs`
- [L77](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/vendor/egui/patches/0021-egui-8814-Only-interrupt-IME-composition-when-focus-.patch#L77): `diff --git a/crates/egui/tests/ime_focus.rs b/crates/egui/tests/ime_focus.rs`

## 0022-Serein-keep-the-TextEdit-cursor-on-a-right-click-wit.patch
Blob 58bdbee026ae90c831fbda8023df8f644b9895bf / OK; [patch](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/vendor/egui/patches/0022-Serein-keep-the-TextEdit-cursor-on-a-right-click-wit.patch); Subject: [PATCH] Serein: keep the TextEdit cursor on a right-click within one
- Hunks 2; +61 / -2
- [L14](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/vendor/egui/patches/0022-Serein-keep-the-TextEdit-cursor-on-a-right-click-wit.patch#L14): `diff --git a/crates/egui/src/text_selection/text_cursor_state.rs b/crates/egui/src/text_selection/text_cursor_state.rs`
- [L30](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/vendor/egui/patches/0022-Serein-keep-the-TextEdit-cursor-on-a-right-click-wit.patch#L30): `diff --git a/crates/egui/tests/text_edit_right_click.rs b/crates/egui/tests/text_edit_right_click.rs`

## 0023-Serein-render-emoji-presentation-clusters-from-a-col.patch
Blob 258cfd058803fb514a4248067f171274addda0b4 / OK; [patch](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/vendor/egui/patches/0023-Serein-render-emoji-presentation-clusters-from-a-col.patch); Subject: [PATCH] Serein: render emoji-presentation clusters from a color font
- Hunks 8; +132 / -1
- [L22](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/vendor/egui/patches/0023-Serein-render-emoji-presentation-clusters-from-a-col.patch#L22): `diff --git a/crates/egui_system_font_provider/src/lib.rs b/crates/egui_system_font_provider/src/lib.rs`
- [L50](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/vendor/egui/patches/0023-Serein-render-emoji-presentation-clusters-from-a-col.patch#L50): `diff --git a/crates/epaint/src/text/family.rs b/crates/epaint/src/text/family.rs`
- [L135](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/vendor/egui/patches/0023-Serein-render-emoji-presentation-clusters-from-a-col.patch#L135): `diff --git a/crates/epaint/src/text/font_face.rs b/crates/epaint/src/text/font_face.rs`
- [L163](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/vendor/egui/patches/0023-Serein-render-emoji-presentation-clusters-from-a-col.patch#L163): `diff --git a/crates/epaint/src/text/font_provider.rs b/crates/epaint/src/text/font_provider.rs`
- [L189](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/vendor/egui/patches/0023-Serein-render-emoji-presentation-clusters-from-a-col.patch#L189): `diff --git a/crates/epaint/src/text/fonts.rs b/crates/epaint/src/text/fonts.rs`
- [L236](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/vendor/egui/patches/0023-Serein-render-emoji-presentation-clusters-from-a-col.patch#L236): `diff --git a/crates/epaint/src/text/test_fonts/color.ttf b/crates/epaint/src/text/test_fonts/color.ttf`
- [L255](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/vendor/egui/patches/0023-Serein-render-emoji-presentation-clusters-from-a-col.patch#L255): `diff --git a/crates/epaint/src/text/test_fonts/mono.ttf b/crates/epaint/src/text/test_fonts/mono.ttf`

## 0024-egui-8698-Fix-surplus-glyphs-in-right-to-left-runs-a.patch
Blob 3d27915ff3a5c6fd70da76d6ff7e49e009f786d2 / OK; [patch](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/vendor/egui/patches/0024-egui-8698-Fix-surplus-glyphs-in-right-to-left-runs-a.patch); Subject: [PATCH] egui#8698: Fix surplus glyphs in right-to-left runs and
- Hunks 12; +78 / -6
- [L14](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/vendor/egui/patches/0024-egui-8698-Fix-surplus-glyphs-in-right-to-left-runs-a.patch#L14): `diff --git a/crates/egui/src/text_selection/text_cursor_state.rs b/crates/egui/src/text_selection/text_cursor_state.rs`
- [L41](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/vendor/egui/patches/0024-egui-8698-Fix-surplus-glyphs-in-right-to-left-runs-a.patch#L41): `diff --git a/crates/epaint/src/text/text_layout.rs b/crates/epaint/src/text/text_layout.rs`

## 0025-Serein-keep-an-empty-leading-section-with-the-paragr.patch
Blob 4f0789e19d45fb54410e2c561fd3c7ff9a67167a / OK; [patch](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/vendor/egui/patches/0025-Serein-keep-an-empty-leading-section-with-the-paragr.patch); Subject: [PATCH] Serein: keep an empty leading section with the paragraph it
- Hunks 2; +22 / -1
- [L12](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/vendor/egui/patches/0025-Serein-keep-an-empty-leading-section-with-the-paragr.patch#L12): `diff --git a/crates/epaint/src/text/galley_cache.rs b/crates/epaint/src/text/galley_cache.rs`

## 0026-Serein-start-the-glyph-atlas-over-once-it-outgrows-a.patch
Blob 4c6e1b2030f489e609c4a31aa8be4c10bac027fb / OK; [patch](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/vendor/egui/patches/0026-Serein-start-the-glyph-atlas-over-once-it-outgrows-a.patch); Subject: [PATCH] Serein: start the glyph atlas over once it outgrows a byte
- Hunks 5; +112 / -5
- [L12](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/vendor/egui/patches/0026-Serein-start-the-glyph-atlas-over-once-it-outgrows-a.patch#L12): `diff --git a/crates/epaint/src/text/fonts.rs b/crates/epaint/src/text/fonts.rs`

## 0027-Serein-keep-an-ordered-label-selection-whose-ends-scroll-o.patch
Blob 1a1430bf4121923003509bfdf67af5f5e4513dbb / OK; [patch](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/vendor/egui/patches/0027-Serein-keep-an-ordered-label-selection-whose-ends-scroll-o.patch); Subject: [PATCH] Serein: keep an ordered label selection whose ends scroll out
- Hunks 35; +635 / -35
- [L13](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/vendor/egui/patches/0027-Serein-keep-an-ordered-label-selection-whose-ends-scroll-o.patch#L13): `diff --git a/crates/egui/src/text_selection/label_text_selection.rs b/crates/egui/src/text_selection/label_text_selection.rs`
- [L970](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/vendor/egui/patches/0027-Serein-keep-an-ordered-label-selection-whose-ends-scroll-o.patch#L970): `diff --git a/crates/egui/src/text_selection/mod.rs b/crates/egui/src/text_selection/mod.rs`

## 0028-Serein-expose-a-text-edit-undo-checkpoint.patch
Blob decf80119b538b91bef485a6389be9a05cd0c2ed / OK; [patch](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/vendor/egui/patches/0028-Serein-expose-a-text-edit-undo-checkpoint.patch); Subject: [PATCH] Serein: expose a text edit undo checkpoint
- Hunks 2; +10 / -0
- [L9](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/vendor/egui/patches/0028-Serein-expose-a-text-edit-undo-checkpoint.patch#L9): `diff --git a/crates/egui/src/util/undoer.rs b/crates/egui/src/util/undoer.rs`
- [L21](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/vendor/egui/patches/0028-Serein-expose-a-text-edit-undo-checkpoint.patch#L21): `diff --git a/crates/egui/src/widgets/text_edit/state.rs b/crates/egui/src/widgets/text_edit/state.rs`

## 0029-Serein-paint-the-last-pass-again-without-running-the-ui.patch
Blob e75de17229b33d4ff440452299b158c3db785f5c / OK; [patch](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/vendor/egui/patches/0029-Serein-paint-the-last-pass-again-without-running-the-ui.patch); Subject: [PATCH] Serein: paint the last pass again without running the ui
- Hunks 35; +390 / -17
- [L13](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/vendor/egui/patches/0029-Serein-paint-the-last-pass-again-without-running-the-ui.patch#L13): `diff --git a/crates/eframe/src/epi.rs b/crates/eframe/src/epi.rs`
- [L122](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/vendor/egui/patches/0029-Serein-paint-the-last-pass-again-without-running-the-ui.patch#L122): `diff --git a/crates/eframe/src/native/epi_integration.rs b/crates/eframe/src/native/epi_integration.rs`
- [L134](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/vendor/egui/patches/0029-Serein-paint-the-last-pass-again-without-running-the-ui.patch#L134): `diff --git a/crates/eframe/src/native/glow_integration.rs b/crates/eframe/src/native/glow_integration.rs`
- [L152](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/vendor/egui/patches/0029-Serein-paint-the-last-pass-again-without-running-the-ui.patch#L152): `diff --git a/crates/eframe/src/native/run.rs b/crates/eframe/src/native/run.rs`
- [L291](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/vendor/egui/patches/0029-Serein-paint-the-last-pass-again-without-running-the-ui.patch#L291): `diff --git a/crates/eframe/src/native/wgpu_integration.rs b/crates/eframe/src/native/wgpu_integration.rs`
- [L496](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/vendor/egui/patches/0029-Serein-paint-the-last-pass-again-without-running-the-ui.patch#L496): `diff --git a/crates/eframe/src/native/winit_integration.rs b/crates/eframe/src/native/winit_integration.rs`
- [L527](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/vendor/egui/patches/0029-Serein-paint-the-last-pass-again-without-running-the-ui.patch#L527): `diff --git a/crates/egui-wgpu/src/renderer.rs b/crates/egui-wgpu/src/renderer.rs`
- [L572](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/vendor/egui/patches/0029-Serein-paint-the-last-pass-again-without-running-the-ui.patch#L572): `diff --git a/crates/egui-wgpu/src/winit.rs b/crates/egui-wgpu/src/winit.rs`

## 0030-Serein-attach-the-image-copied-beside-a-pasted-file-path.patch
Blob 85ff47c5586e1ccd0607affb2660b45e47f3cc9b / OK; [patch](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/vendor/egui/patches/0030-Serein-attach-the-image-copied-beside-a-pasted-file-path.patch); Subject: [PATCH] Serein: attach the image copied beside a pasted file path
- Hunks 2; +39 / -1
- [L11](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/vendor/egui/patches/0030-Serein-attach-the-image-copied-beside-a-pasted-file-path.patch#L11): `diff --git a/crates/egui-winit/src/lib.rs b/crates/egui-winit/src/lib.rs`

## 0031-Serein-let-a-font-override-the-coverage-transfer-function.patch
Blob 461695910ab3780ca5bd76e44babe71f00fd34cc / OK; [patch](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/vendor/egui/patches/0031-Serein-let-a-font-override-the-coverage-transfer-function.patch); Subject: [PATCH] Serein: let a font override the coverage transfer function
- Hunks 9; +34 / -6
- [L20](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/vendor/egui/patches/0031-Serein-let-a-font-override-the-coverage-transfer-function.patch#L20): `diff --git a/crates/egui/src/style.rs b/crates/egui/src/style.rs`
- [L32](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/vendor/egui/patches/0031-Serein-let-a-font-override-the-coverage-transfer-function.patch#L32): `diff --git a/crates/epaint/src/text/font_face.rs b/crates/epaint/src/text/font_face.rs`
- [L106](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/vendor/egui/patches/0031-Serein-let-a-font-override-the-coverage-transfer-function.patch#L106): `diff --git a/crates/epaint/src/text/font_tweak.rs b/crates/epaint/src/text/font_tweak.rs`
- [L139](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/vendor/egui/patches/0031-Serein-let-a-font-override-the-coverage-transfer-function.patch#L139): `diff --git a/crates/epaint/src/text/glyph_atlas.rs b/crates/epaint/src/text/glyph_atlas.rs`