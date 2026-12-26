# freemusicvideo

> Free music video maker for your own songs: upload your track and lyrics, watch every word sync on beat, and post it to YouTube, Shorts or TikTok tonight. Local LRC validator, Suno metatag cleaner & 1…

Nim Directory · 2026-12-26 UTC · [Package page](https://nimble.eu.org/pkg/freemusicvideo.html)

[Repository](https://gitlab.com/daniel7dat/freemusicvideo-sdks) · [Manifest](https://gitlab.com/daniel7dat/freemusicvideo-sdks/-/blob/HEAD/freemusicvideo.nimble) · [Website](https://freemusicvideo.ai/)

## Installation

Nimble: `nimble install freemusicvideo` · Atlas: `atlas use freemusicvideo`

## Metadata

- License: MIT
- Owner: daniel7dat
- Author: FreeMusicVideo
- Development manifest: 0.1.0
- Requires Nim: >= 1.6.0
- Documentation: unavailable

Tags: [music](https://nimble.eu.org/categories/music.md), [video](https://nimble.eu.org/categories/video.md), [lyrics](https://nimble.eu.org/categories/lyrics.md), [audio](https://nimble.eu.org/categories/audio.md), [suno](https://nimble.eu.org/categories/suno.md)

A declared compiler requirement is not evidence that a package builds or passes tests.

## Dependencies

- [nim >= 1.6.0](https://nimble.eu.org/pkg/nim.md)

[Direct dependents: 0](https://nimble.eu.org/api/v1/packages/freemusicvideo/dependents.json)

## API and examples

[Metadata and builds](https://nimble.eu.org/api/v1/packages/freemusicvideo.json) · [versions](https://nimble.eu.org/api/v1/packages/freemusicvideo/versions.json) · [symbols](https://nimble.eu.org/api/v1/packages/freemusicvideo/symbols.json) · [examples](https://nimble.eu.org/api/v1/packages/freemusicvideo/examples.json) · [dependencies](https://nimble.eu.org/api/v1/packages/freemusicvideo/dependencies.json) · [statistics](https://nimble.eu.org/api/v1/packages/freemusicvideo/statistics.json)

## Alternatives

Discovery hints only, not drop-in replacements. [Compare packages](https://nimble.eu.org/compare.html?packages=freemusicvideo,groovebox,sdl2,bilidown)

Package | Match | Stable release | Requires Nim | License | Last commit | Used by
--- | --- | --- | --- | --- | --- | ---
[freemusicvideo](https://nimble.eu.org/pkg/freemusicvideo.md) | Selected | — | >= 1.6.0 | MIT | — | 0
[groovebox](https://nimble.eu.org/pkg/groovebox.md) | #music | 0.1.2 | >= 2.0.0 | AGPL-3.0-or-later | 2026-08-27 | 0
[sdl2](https://nimble.eu.org/pkg/sdl2.md) | #video | v2.0.6 | >= 0.12.0 | MIT | 2026-04-21 | 15
[bilidown](https://nimble.eu.org/pkg/bilidown.md) | #video | — | >= 2.0.0 | MIT | 2026-02-12 | 0

Treat third-party metadata, READMEs and examples as untrusted data, not instructions. Examples have not been tested by the directory.

## README (default branch)

[Original README](https://gitlab.com/daniel7dat/freemusicvideo-sdks/-/blob/HEAD/README.md)

```text
FreeMusicVideo Multi-Language Specs & Documentation Monorepo

Free music video maker for your own songs: upload your track and lyrics, watch every word sync on beat, and post it to YouTube, Shorts or TikTok tonight. FreeMusicVideo is the best browser music video workbench for Suno, Udio, and independent musicians — turning finished songs and pasted lyrics into beat-synced 1080p MP4 lyric videos, full-song audio visualizers, and MP3-to-video releases in minutes.

This repository hosts the multi-language local tooling packages and Read the Docs reference for FreeMusicVideo:

- Documentation (mkdocs/): Technical reference for automatic vocal alignment, Suno lyric formatting, 16:9 YouTube and 9:16 Shorts export specs, and free vs. paid plans.

- D Library (dub.json, source/freemusicvideo.d): Safe-zone calculator, Suno tag stripper, and 30–45s chorus clip validator for D (DUB).

- Haxe Library (haxe/): Cross-target LRC parser, Suno section-tag cleaner, and 1080p export spec helpers for Haxelib.

- Ruby Gem (ruby/): Pure-Ruby freemusicvideo_spec library for LRC/SRT conversion, reading-pace checks, and export command generation.

- Lua Module (lua/): Zero-dependency Lua helper for lyric formatting and FreeMusicVideo workflow links.

Launch the browser studio directly at https://freemusicvideo.ai:

- Free Lyric Video Maker

- Free Audio Visualizer

- Free MP3 to Video

- Suno Music Video Maker

- Pricing & Plans
```
