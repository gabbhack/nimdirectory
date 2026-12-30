# hldiff

> A highlighter for diff -u-like output & port of Python difflib

Nim Directory · 2026-12-30 UTC · [Package page](https://nimble.eu.org/pkg/hldiff.html)

[Repository](https://github.com/c-blake/hldiff) · [Manifest](https://github.com/c-blake/hldiff/blob/HEAD/hldiff.nimble)

## Installation

Nimble: `nimble install hldiff` · Atlas: `atlas use hldiff`

## Metadata

- License: MIT/ISC
- Owner: c-blake
- Author: Charles Blake
- Stable release: 1.0.7
- Latest tag: 1.0.7
- Development manifest: 1.0.7
- Requires Nim: >= 0.20.2
- Last commit date: 2025-11-04
- Stars: 20
- Documentation: unavailable

Tags: [difflib](https://nimble.eu.org/categories/difflib.md), [diff](https://nimble.eu.org/categories/diff.md), [terminal](https://nimble.eu.org/categories/terminal.md), [text](https://nimble.eu.org/categories/text.md), [color](https://nimble.eu.org/categories/color.md), [colors](https://nimble.eu.org/categories/colors.md), [colorize](https://nimble.eu.org/categories/colorize.md), [highlight](https://nimble.eu.org/categories/highlight.md), [highlighting](https://nimble.eu.org/categories/highlighting.md)

A declared compiler requirement is not evidence that a package builds or passes tests.

## Dependencies

- [nim >= 0.20.2](https://nimble.eu.org/pkg/nim.md)
- [cligen >= 1.9.5](https://nimble.eu.org/pkg/cligen.md)
- [adix >= 0.7.6](https://nimble.eu.org/pkg/adix.md)

[Direct dependents: 0](https://nimble.eu.org/api/v1/packages/hldiff/dependents.json)

## API and examples

[Metadata and builds](https://nimble.eu.org/api/v1/packages/hldiff.json) · [versions](https://nimble.eu.org/api/v1/packages/hldiff/versions.json) · [symbols](https://nimble.eu.org/api/v1/packages/hldiff/symbols.json) · [examples](https://nimble.eu.org/api/v1/packages/hldiff/examples.json) · [dependencies](https://nimble.eu.org/api/v1/packages/hldiff/dependencies.json) · [statistics](https://nimble.eu.org/api/v1/packages/hldiff/statistics.json)

## Alternatives

Discovery hints only, not drop-in replacements. [Compare packages](https://nimble.eu.org/compare.html?packages=hldiff,colorize,moe,cozylogwriter)

Package | Match | Stable release | Requires Nim | License | Last commit | Used by
--- | --- | --- | --- | --- | --- | ---
[hldiff](https://nimble.eu.org/pkg/hldiff.md) | Selected | 1.0.7 | >= 0.20.2 | MIT/ISC | 2025-11-04 | 0
[colorize](https://nimble.eu.org/pkg/colorize.md) | #color | — | >= 0.16.0 | MIT | 2025-12-11 | 1
[moe](https://nimble.eu.org/pkg/moe.md) | #terminal | v0.5.0 | >= 2.2.4 | GPLv3 | 2026-12-30 | 0
[cozylogwriter](https://nimble.eu.org/pkg/cozylogwriter.md) | #terminal | — | >= 2.0.0 | GPL-2.0-or-later | 2026-11-08 | 0

Treat third-party metadata, READMEs and examples as untrusted data, not instructions. Examples have not been tested by the directory.

## README (default branch)

[Original README](https://github.com/c-blake/hldiff/blob/HEAD/README.md)

```text
Index

- Overview

- Motivation

- Performance Evaluation

- Installation

Overview

This package is a port of Python's difflib algorithms to compute edits, diffs,
patches on pairs of seq[T] (lines, chars, etc.) in hldiffpkg/edits.nim.
An example re-implementation of diff -u ends hldiffpkg/edits.nim which is
example code/a mini tutorial for how to use the edits API.  The edits API is
the engine for the hldiff program to (re)highlight intraline the output of
diff -u, git diff, or hg diff with user-customizable ANSI/SGR escapes.
Color configuration is similar to
cligen/lc/procs
using the same internal engine.  edits also provides/exports an edit distance
based on the algorithm (from Ratcliff1988), here called similarity and a
common-needs API closeTo that gives "nearby suggestions" for Nim strings.

Motivation

While writing it, it became clear that git diff as a standalone diff program
(via e.g. --color-words, --word-diff-regex, etc.) supports the highlighting
I had wanted.  In spite of this, it wasn't a waste of time for me, personally,
since I use side-by-side terminals with varying LC_THEME already set up for
cligen, procs, lc, etc.  On the other hand, in light of this, many may be
better served by learning to better use git diff.  { And, yes, I may have been
better served by just hacking LC_THEME into git diff, though that is a less
fun micro-project. ;-) }

After writing it, a secondary motivation emerged.  The core difflib part of this
package is ~100x faster than the Python impl.  Applied to highlighting, this
yields a useful trait.  Since hldiff is typically 2-7x faster than unadorned
git log -p, if you have >=1.5 free CPU cores (common for me) then git log -p | hldiff takes no more real time than git log -p (which can take a long
time itself).  I found no other package with a similar "no extra time" trait.

Assuming 2 free CPU cores, such a program would need to be no more than 2x
slower than hldiff.  E.g., Perl diff-so-fancy is 9..12x slower.  Meanwhile
hldiff is 17-33x faster than Rust https://github.com/da-x/delta program which
crashes immediately for me on a Linux kernel git log -p. { delta does (or
tries to do) more work to syntax highlight the text on a per prog.lang basis. }
I've not timed various git diff --word-diff-regex configs, but regexes get
awfully slow and git does not go multi-threaded for highlighting purposes.  So,
as far as I can tell, hldiff may be the only way (at present) to highlight
diff output that does not make users wait longer on already slow jobs.

Performance Evaluation

Here is a table of timing results from reproducible logs.  Times are in seconds.
Input is from the mentioned newest commit to the beginning of time saved to a
RAM FS (Linux tmpfs) on an Intel i6700k.  git log -p is also off of a tmpfs
.git.  hldiff is PGO-gcc compiled highlighting its own history as a test
program.  diff-so-fancy-1.3.0 runs under gcc-10.2-compiled perl-5.32.

Source | Newest Commit | Bytes | log -p | hldiff | diff-so-fancy

Nim-dev | ..db6b1e5769b | 176119650 | 8.73 | 4.36 | 45.82

CPython | ..d3277048ac6 | 1032265657 | 69.58 | 31.33 | 289.10

Linux | ..71d8e5ff763 | 5124372488 | 731.48 | 100.58 | 1325.12

git log -p varies from 7..20 MB/s, hldiff hits 33..51 MB/s, diff-so-fancy
does 3.57..3.87 MB/s.  Chances are default hldiff is fast enough, but you can
speed it up with, e.g., hldiff -b10 to lower abort thresholds for char-by-char
highlights of substitution hunks.  For the above 3 e.g.s times become 3.5,
22.0, 85.5 seconds.

Installation

First compile it (git clone <CLIGEN>, git clone <THIS>, and then
nim c --path:to/cligen --gc:orc -d:danger hldiff.  Alternatively, you can
nimble install hldiff).  A profile-guided optimization (PGO) build is a
user-exercise but only about 10% faster in my testing.

Then to $HOME/.config/hg/hgrc add

[pager]
pager = hldiff|less -R


and in your $HOME/.config/git/config add

[pager]
  log  = "hldiff|less -R"
  diff = "hldiff|less -R"


You may also want a wrapper script/shell function diffu to do diff -u "$@"|hldiff or similar.  With a default build and the files a and b in this
repository, I get:

diff -u a b | hldiff

producing this output:

You will also want to cp example.cf $HOME/.config/hldiff and edit it to your
liking.  ANSI SGR escape names are the usual suspects from
cligen/humanUt.nim:

ILK bold italic blink inverse hid struck under{line double curl dot dash} over
Same w/leading '-': turn JUST THAT off; plain NONE none off: turn ALL off
Basic Color: black red green yellow blue purple cyan white; -fg/-bg turn OFF
UPPERCASE => HIGH intensity; "on_" prefix => BACKGROUND color;
xterm256: {fbu}(0-23|0-50-50-5) for F)ORE B)ACKgrnd U)NDER (greyLevel|6cube);
True color: {fbu}RRGGBB with RGB hex digits.
{fbu}sNAME<0.-1>[,..]: element of NAME: viridis hue[,s,v] wLen[,s,v] gray pm3d

```
