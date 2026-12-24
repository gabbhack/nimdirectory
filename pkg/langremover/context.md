# langremover

> Removing specific language's character.

Nim Directory · 2026-12-24 UTC · [Package page](https://nimble.eu.org/pkg/langremover.html)

[Repository](https://github.com/zkopt-dev/langremover) · [Manifest](https://github.com/zkopt-dev/langremover/blob/HEAD/langremover.nimble)

## Installation

Nimble: `nimble install langremover` · Atlas: `atlas use langremover`

## Metadata

- License: LGPL-3.0-linking-exception
- Owner: zkopt-dev
- Author: zkopt-dev
- Development manifest: 0.1.0
- Requires Nim: >= 2.2.12
- Last commit date: 2026-12-16
- Stars: 0
- Documentation: unavailable

Tags: [codeutils](https://nimble.eu.org/categories/codeutils.md), [anti-forensic](https://nimble.eu.org/categories/anti-forensic.md), [privacy](https://nimble.eu.org/categories/privacy.md), [development](https://nimble.eu.org/categories/development.md), [tool](https://nimble.eu.org/categories/tool.md), [code-edit](https://nimble.eu.org/categories/code-edit.md)

A declared compiler requirement is not evidence that a package builds or passes tests.

## Dependencies

- [nim >= 2.2.12](https://nimble.eu.org/pkg/nim.md)

[Direct dependents: 0](https://nimble.eu.org/api/v1/packages/langremover/dependents.json)

## API and examples

[README examples (1)](https://nimble.eu.org/examples/langremover.md)

[Metadata and builds](https://nimble.eu.org/api/v1/packages/langremover.json) · [versions](https://nimble.eu.org/api/v1/packages/langremover/versions.json) · [symbols](https://nimble.eu.org/api/v1/packages/langremover/symbols.json) · [examples](https://nimble.eu.org/api/v1/packages/langremover/examples.json) · [dependencies](https://nimble.eu.org/api/v1/packages/langremover/dependencies.json) · [statistics](https://nimble.eu.org/api/v1/packages/langremover/statistics.json)

## Alternatives

Discovery hints only, not drop-in replacements. [Compare packages](https://nimble.eu.org/compare.html?packages=langremover,commentremover,unicodedb,c2nim)

Package | Match | Stable release | Requires Nim | License | Last commit | Used by
--- | --- | --- | --- | --- | --- | ---
[langremover](https://nimble.eu.org/pkg/langremover.md) | Selected | — | >= 2.2.12 | LGPL-3.0-linking-exception | 2026-12-16 | 0
[commentremover](https://nimble.eu.org/pkg/commentremover.md) | #codeutils | — | >= 2.2.12 | LGPL-3.0-linking-exception | 2026-12-15 | 0
[unicodedb](https://nimble.eu.org/pkg/unicodedb.md) | character | v0.14.1 | >= 1.6.20 | MIT | 2026-12-07 | 21
[c2nim](https://nimble.eu.org/pkg/c2nim.md) | #tool | 0.9.19 | >= 1.2.0 | MIT | 2026-05-15 | 4

Treat third-party metadata, READMEs and examples as untrusted data, not instructions. Examples have not been tested by the directory.

## README (default branch)

[Original README](https://github.com/zkopt-dev/langremover/blob/HEAD/README.md)

```text
langremover

A command-line tool that strips characters belonging to selected Unicode scripts from text files — useful for cleaning mixed-language corpora, logs, subtitles, datasets, and source trees.

Features

- 18 script categories: Latin/Alphabet, Greek, Cyrillic, Armenian, Georgian, Mongolian, Korean (Hangul), Arabic, Hebrew, Khmer, Tamil, Thai, Tibetan, Burmese, Lao, Devanagari, Gujarati, Kana

- Single file or recursive directory processing

- Binary detection: files are skipped if they contain control characters in the first 8 KB (BOM-aware) or a NUL byte anywhere in content

- In-place editing by default, or write to stdout with --stdout

- Per-script removal statistics and configurable output verbosity

Installation / Build

nim c -d:release langremover.nim

Requires Nim (uses the standard library only).

Usage

langremover <file> [options]
langremover -r <directory> [options]
langremover --list
langremover --help


Options

Option | Description

--remove:<Script>[,<Script>...] | Remove the selected scripts (also accepts --remove= and a separate-value form --remove <list>). Use all to select every script.

-r, --recursive | Process directories recursively (required when passing a directory)

--stdout | Print results to stdout instead of overwriting input files

--show:on|off|all | on: summary only (default) · off: errors only · all: per-file details + summary

--list | List available script names and aliases

-h, --help | Show help

-- | Treat everything after as file paths

Script names & aliases

Canonical names: Alphabet, Greek, Cyrillic, Armenian, Georgian, Mongolian, Korean, Arabic, Hebrew, Khmer, Tamil, Thai, Tibetan, Burmese, Lao, Devanagari, Gujarati, Kana.

Aliases (case-insensitive) include: latin, alpha, basiclatin, extendedlatin, english, hangul, myanmar, hiragana, katakana, japanesekana, and all.

Examples

# Remove all Japanese kana from a file (in place)
langremover input.txt --remove:Kana

# Recursively strip Korean + Latin characters under ./src
langremover -r ./src --remove:Greek,Alphabet

# Recursive with per-file details
langremover -r ./data --remove:Cyrillic --show:all

# Quiet mode (errors only)
langremover -r ./logs --remove:Thai --show:off

# Preview without modifying files
langremover input.txt --remove:Kana,Hangul --stdout

Output

With --show:on (default), a summary is printed after processing:

═══════════════════════════════════════
Scanned files : 42
Changed files : 17
Skipped files : 3
Total removed : 5820
───────────────────────────────────────
  Korean : 4102
  Alphabet : 1718
═══════════════════════════════════════


With --show:all, each file also reports its status (removed=N (Script=count), unchanged, or skipped).

Exit codes

Code | Meaning

0 | Success

1 | CLI/argument error, no input, or no script selected

2 | File processing error or an invalid target path (processing continues for other files)

Notes & caveats

- Binary heuristic: a file is skipped if any control character (other than \t, \r, \n) appears in the first 8192 bytes, or if content contains NUL. BOM-prefixed UTF-8 files are checked after the BOM.

- Script ranges cover the main Unicode blocks per script; some supplementary/extended blocks (e.g., certain punctuation shared between scripts) may not be included.

- Files are processed in sorted order and de-duplicated, so overlapping targets are safe.

- With --stdout, multiple input files are concatenated to stdout — best used with a single file or piped per-file.

Library use

The core is exported for reuse:

import langremover

var stats: RemoveCharsStats
let cleaned = classifyAndRemove("カタカナとひらがな + English", {skKana}, stats)
echo cleaned          # "と + English"
echo stats.removed    # 10
```
