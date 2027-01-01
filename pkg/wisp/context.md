# wisp

> Native compiled GUI library for Nimony (Nim 3) 6.0.0+: declarative widgets, constraint layout, UTF-8 text, OpenGL/Vulkan/CPU 2D/3D rendering over Wayland, X11, Win32 and Cocoa. Zero SDL2.

Nim Directory · 2027-01-01 UTC · [Package page](https://nimble.eu.org/pkg/wisp.html)

Declared Nimony (Nim 3) support.

[Repository](https://github.com/emilianomsilva/wisp) · [Manifest](https://github.com/emilianomsilva/wisp/blob/HEAD/wisp.nimble)

## Installation

Nimble: `nimble install wisp` · Atlas: `atlas use wisp`

pnak: add to your .nimble file, then run `pnak fetch`:

```nim
requires "https://github.com/emilianomsilva/wisp"
```

## Metadata

- License: MIT
- Owner: emilianomsilva
- Author: Emiliano M. Silva
- Aliases: shapeshifter-nim
- Stable release: v0.1.0
- Latest tag: v0.1.1
- Development manifest: 0.2.0
- Last commit date: 2026-12-31
- Stars: 1
- Documentation: unavailable

Tags: [gui](https://nimble.eu.org/categories/gui.md), [ui](https://nimble.eu.org/categories/ui.md), [widgets](https://nimble.eu.org/categories/widgets.md), [nimony](https://nimble.eu.org/categories/nimony.md), [opengl](https://nimble.eu.org/categories/opengl.md), [vulkan](https://nimble.eu.org/categories/vulkan.md), [wayland](https://nimble.eu.org/categories/wayland.md), [desktop](https://nimble.eu.org/categories/desktop.md)

A declared compiler requirement is not evidence that a package builds or passes tests.

## Dependencies

- [nimony >= 6.0.0](https://nimble.eu.org/pkg/nimony.md)

[Direct dependents: 0](https://nimble.eu.org/api/v1/packages/wisp/dependents.json)

## API and examples

[README examples (1)](https://nimble.eu.org/examples/wisp.md)

[Metadata and builds](https://nimble.eu.org/api/v1/packages/wisp.json) · [versions](https://nimble.eu.org/api/v1/packages/wisp/versions.json) · [symbols](https://nimble.eu.org/api/v1/packages/wisp/symbols.json) · [examples](https://nimble.eu.org/api/v1/packages/wisp/examples.json) · [dependencies](https://nimble.eu.org/api/v1/packages/wisp/dependencies.json) · [statistics](https://nimble.eu.org/api/v1/packages/wisp/statistics.json)

## Alternatives

Discovery hints only, not drop-in replacements. [Compare packages](https://nimble.eu.org/compare.html?packages=wisp,windy,merenda,uirelays)

Package | Match | Stable release | Requires Nim | License | Last commit | Used by
--- | --- | --- | --- | --- | --- | ---
[wisp](https://nimble.eu.org/pkg/wisp.md) | Selected | v0.1.0 | Nimony | MIT | 2026-12-31 | 0
[windy](https://nimble.eu.org/pkg/windy.md) | #opengl | 0.5.0 | >= 1.4.8 | MIT | 2026-12-22 | 6
[merenda](https://nimble.eu.org/pkg/merenda.md) | #gui | v0.41.0 | >= 2.4.4 | BSD-3-Clause | 2027-01-01 | 0
[uirelays](https://nimble.eu.org/pkg/uirelays.md) | #gui | — | >= 2.0.0 | MIT | 2026-12-29 | 0

Treat third-party metadata, READMEs and examples as untrusted data, not instructions. Examples have not been tested by the directory.

## README (default branch)

[Original README](https://github.com/emilianomsilva/wisp/blob/HEAD/README.md)

```text
wisp

  Native compiled GUI library for Nimony (Nim 3).

  
  
  
  
  
  

wisp is a zero-SDL2, memory-safe GUI library written from scratch for Nimony 6.0.0+. It provides declarative widgets, deterministic constraint layout, UTF-8 text editing, hardware-accelerated 2D/3D viewports, overlays, and an embedded PTY terminal over native Wayland, X11, Win32, and Cocoa backends — with a portable JSON widget schema for external tooling.

Showcase

  

Forms & Text | Layout & Data

 | 

2D & 3D Scenes | Motion & Overlays

 | 

Embedded PTY Terminal

Run it locally (set WISP_START_TAB=0..11 to open directly on a tab; tab 7 is the 17-pack theme gallery and tab 11 is the rich Markdown/Typst editor):

nimony c -r src/app/wisp_showcase.nim

Benchmarks (wisp_showcase)

Measured on Linux x86_64 with Nimony 6.0.0 (--mm:yrc --boundchecks:on), 1120×740 window, single-tab mount, 17 theme packs embedded:

Configuration | Startup total (boot/platform/renderer/first frame) | Live 2s bench | Binary | RAM current | Peak RSS | VRAM est

Wayland + OpenGL 3.3 (Intel Mesa) | 143 ms (15 / 46 / 21 / 53 ms) | 120 frames · 196 fps | 4.2 MB | 46 MB | 65 MB | 19 MB

X11/XWayland + GLX 3.3 | 163 ms (16 / 59 / 27 / 50 ms) | 120 frames · 60 fps | 4.2 MB | 47 MB | 67 MB | 4.4 MB

X11 software (WISP_BACKEND=software) | 163 ms (15 / 6 / 0 / 138 ms) | 10 frames · 4 fps | 4.2 MB | 26 MB | 26 MB | 3.3 MB

Idle default app: ~41-47 MB VmRSS, ~65-67 MB VmHWM (peak during init; driver-dependent), Nimony yrc
heap live/occupied ~4-8 MB; the rest is Mesa/X11/Wayland driver working memory, 0-1 CPU
ticks/s at idle (event-driven poll; no per-frame theme JSON parse, no idle rebuild/stepFrame).
Early trimRuntimeMemory() after bootstrap trims ~10 MB of transient allocator pages before
window/GPU init; smaps_rollup at startup stays around 40 MB Rss.

Memory optimizations enabled by default:

- minimal font bootstrap (embedded Inter + lazy script/emoji fallbacks instead of loading all system sans faces);

- cached theme resolution (themes parsed on change only, not every frame);

- trimRuntimeMemory() (src/app/runtime_metrics.nim): yrc GC_fullCollect() +
releaseFreePages() + Linux madvise(MADV_DONTNEED) on unreferenced clean read-only
shared-library pages (drops idle Mesa/LLVM/NVIDIA library pages; hot pages refault on demand);

- Wayland EGL vendor filtering (preferPrimaryEglVendor): when the DRM boot GPU is non-NVIDIA,
GLVND is restricted to Mesa vendor JSONs so unused NVIDIA libraries/compilers are never loaded
(WISP_EGL_VENDORS=all opts out; __NV_PRIME_RENDER_OFFLOAD/DRI_PRIME skip filtering);

- software renderer reuses its RGBA surface (renderToRgbaInto), keeping steady-state RAM flat.

Headless benchmark (WISP_SHOWCASE_BENCH=1 nimony c -r src/app/wisp_showcase.nim):
bootstrap startup ~13 ms (early trim included); binary 4.2 MB (4,174,024 B); RAM current/peak
18 MB / 18 MB; stage breakdown boot=5.5 MB → +17 theme packs=5.7 MB → +first layout/draw=15.0 MB
→ after stress loops=18.5 MB (yrc heap total 14.8 MB, occupied 8.2 MB; reclaim releases ~2.9 MB);
software-frame VRAM 1 MB; nodes=92 drawCmds=260; reconcile+layout 1.7 ms/frame (was 5.1 ms;
retained-state-aware fast path + shallow Widget layout snapshots avoid O(n²) recursive copies);
draw emit 1.0 ms/frame; TUI cell render 134 µs/frame (80×30 cells; ANSI truecolor 14,020 B /
256c 10,327 B / 16c 6,863 B; idle diff 0 B); software raster 37 ms/frame (was ~89 ms;
aligned-fill/rounded-core fast paths, glyph gamma LUT and shadow interior early-outs);
2D+3D scene build 2 µs/frame; 17 theme packs parse 7.0 ms. Any runWispApp app also supports
WISP_AUTOBENCH=1 for the same live startup/RAM/VRAM/frame summary. The live Benchmarks tab has a
Copy benchmark text button (report + live runtime stats) wired to the platform clipboard.

Highlights

- Declarative widgets — flexbox/constraint layout, theming, keyed reconciliation, and UTF-8 text editing.

- Swappable backends — OpenGL 3.3, Vulkan, and a deterministic CPU renderer over Wayland, X11, SDL2, Win32, or Cocoa.

- Strict safety — --mm:yrc, --boundchecks:on, explicit nilability, and {.raises.} with ErrorCode.

- Portable JSON schema — serialize and hydrate widget trees with external tools via spec/*.json.

- Zero runtime browser — pure native binaries with no WebView overhead.

- Strict JSON themes — 17 embedded FOSS-style packs with live preview cards/quick apply, live token tweaks, WISP_THEME/WISP_THEME_FILE reload.

- Terminal TUI — cell renderer with box-drawing junctions, Unicode width, truecolor/256/16/mono (NO_COLOR) output, Ratatui-style style helpers (bold/dim/italic/underline/blink/reverse/hidden/strikethrough), stateful diff frames, full key decoding and SGR mouse; rich-text underline is carried by cmdText.underline + isTextDecoration rects.

- Default app icon + Ubuntu dock integration — embedded wisp icon applied on X11 (_NET_WM_ICON 16+32 + WM_CLASS/_GTK_APPLICATION_ID), Win32 (WM_SETICON multi-size ICO), Cocoa (setApplicationIconImage:), and Wayland (app_id); Linux auto-installs $XDG_DATA_HOME/applications/wisp.desktop + hicolor PNG/SVG (desktop_integration.nim, WISP_NO_DESKTOP_INTEGRATION=1 opt-out, WISP_APP_ID override).

- State persistence by default in every app — runtime_state.nim (initAppState/stateSet*/saveState/stateWindowSize/stateTrackWindow/maybeAutosaveState, WISP_STATE_DIR override). runWispApp auto-restores/saves window size and autosaves rt.state; showcase + editor persist theme, tab/mode, tweaks, TUI page, draft/path; every bundled app persists window size + its UI state (demo tabs/locale/search/selection, pipeline chips/accordions/search, hybrid theme/forms/items/filter, desk symbol/risk/detach/inspector/ticks, studio camera/preset/toggles, vault search/imports/selection, audit tabs/toggles/theme, kit/TUI playground tab+theme). Verified by tests/test_app_state_persistence.nim.

- Native Markdown/Typst editor tab — tab 11 of wisp_showcase (showcase_editor_panel.nim + editor_typst.nim): editable text area with live incremental syntax highlighting (FOSS TextMate/highlight.js-inspired lexers in core/syntax_highlight.nim, per-line state cache, palette from syntax* theme tokens in all 17 packs), live Markdown/Typst preview (document hosts wired into showcase + runWispApp for every app), literal find/replace-all, Typst tasks/lists/headings/quotes/code/links, IDE theme cycle (One Dark, Dracula, Nord, Catppuccin, Tokyo Night, Solarized, Gruvbox...), file open/save and persistent session; no separate tool required.

- Fast LLM UI authoring without runtime cost — docs/LLM_UI_GUIDE.md, compilable templates/llm_app.nim, enriched assets/ui_catalog.json, and tools/ui_lint.nim cross-checking signatures/tokens; all dev-time only, zero RSS/binary impact on shipped apps. Active verification matrix in docs/TESTING.md; next-stage roadmap in docs/ROADMAP.md.

- Windows cross-target checks — Win32 platform/popup/GL, ConPTY, runtime, showcase and template pass nimony check --fullCheck --os:windows; process RAM metrics use GetProcessMemoryInfo on Windows (CI runs the cross-check).

- Polished default window chrome — windowControl tokens reduced to 26×22 / icon 11 / flat 0px border; reusable uiWindowControls / uiWindowControlButton kit widgets give every app the compact caption cluster used by the showcase.

- Universal showcase-grade runtime defaults — every app using runWispApp gets automatic window/state persistence, cached runtimeTheme + WISP_THEME/WISP_THEME_FILE live reload, Markdown/document preview hosts, embedded PTY terminal hosts, native OS popups for select/popover/tooltip, ready-to-use rtWindowControls caption cluster, hover-only damage repaint, idle CPU skip + heap reclaim, startup memory trim, desktop icon/dock integration, compact 26×22 window-control tokens, syntax highlighting and lazy 3D/FBO + state-aware layout fast paths. Legacy/custom loops can opt into the same pieces via runtime_state, runtimeTheme, uiWindowControls/rtWindowControls, collectDocumentHosts/stepDocumentWidgets and syncWidgetNativePopups.

Quick Start

nimony check --fullCheck src/wisp.nim
nimony check --fullCheck src/backends/render_backend.nim
nimony c -r tests/test_package_umbrella.nim
nimony c -r tools/ui_lint.nim
nimony check --fullCheck templates/llm_app.nim   # fastest starting point for a new app
nimony c src/app/tui_playground_main.nim -o:build/tui_playground
python3 tools/tui_pty_smoke.py build/tui_playground

import wisp

let ui = row(id = "toolbar", gap = 8.0'f32, children = @[
  button(id = "saveBtn", text = "Save", variant = bvPrimary),
  button(id = "cancelBtn", text = "Cancel")
])

Layout

Path | Role

src/wisp.nim | Public umbrella (contracts + core + widgets)

src/contracts/ | Pure value types matching spec/*.json

src/core/ | Headless layout, text, UTF-8, i18n, and IR loader

src/widgets/ | Declarative widget catalog, reconciler, and theme

src/backends/ | OS, GPU, font, image, PTY, and accessibility adapters

src/app/ | Desktop demo applications

pkgs/wisp-lucide-icons/ | Optional 60-icon Lucide companion pack

spec/ | JSON schemas and conformance suites

include/wisp_abi.h | Portable C11 ABI v2 declarations

Docs

Architecture · LLM UI Guide · Widgets · UI Catalog · JSON Schema · Backends · Testing · Roadmap · Changelog

License

MIT License — vendored fonts and single-header C libraries keep their original licenses under src/vendor/.

Developed by Emiliano M. Silva 🇧🇷
```
