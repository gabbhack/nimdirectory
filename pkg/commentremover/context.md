# commentremover

> Multi Programming Language Comment Remover Library and Application that written in pure nim.

Nim Directory · 2026-12-25 UTC · [Package page](https://nimble.eu.org/pkg/commentremover.html)

[Repository](https://github.com/zkopt-dev/commentremover) · [Manifest](https://github.com/zkopt-dev/commentremover/blob/HEAD/commentremover.nimble)

## Installation

Nimble: `nimble install commentremover` · Atlas: `atlas use commentremover`

## Metadata

- License: LGPL-3.0-linking-exception
- Owner: zkopt-dev
- Author: zkopt-dev
- Development manifest: 0.1.0
- Requires Nim: >= 2.2.12
- Last commit date: 2026-12-15
- Stars: 0
- Documentation: unavailable

Tags: [codeutils](https://nimble.eu.org/categories/codeutils.md), [anti-forensic](https://nimble.eu.org/categories/anti-forensic.md), [privacy](https://nimble.eu.org/categories/privacy.md), [development](https://nimble.eu.org/categories/development.md), [tool](https://nimble.eu.org/categories/tool.md), [code-edit](https://nimble.eu.org/categories/code-edit.md)

A declared compiler requirement is not evidence that a package builds or passes tests.

## Dependencies

- [nim >= 2.2.12](https://nimble.eu.org/pkg/nim.md)

[Direct dependents: 0](https://nimble.eu.org/api/v1/packages/commentremover/dependents.json)

## API and examples

[README examples (4)](https://nimble.eu.org/examples/commentremover.md)

[Metadata and builds](https://nimble.eu.org/api/v1/packages/commentremover.json) · [versions](https://nimble.eu.org/api/v1/packages/commentremover/versions.json) · [symbols](https://nimble.eu.org/api/v1/packages/commentremover/symbols.json) · [examples](https://nimble.eu.org/api/v1/packages/commentremover/examples.json) · [dependencies](https://nimble.eu.org/api/v1/packages/commentremover/dependencies.json) · [statistics](https://nimble.eu.org/api/v1/packages/commentremover/statistics.json)

## Alternatives

Discovery hints only, not drop-in replacements. [Compare packages](https://nimble.eu.org/compare.html?packages=commentremover,langremover,c2nim,nimalyzer)

Package | Match | Stable release | Requires Nim | License | Last commit | Used by
--- | --- | --- | --- | --- | --- | ---
[commentremover](https://nimble.eu.org/pkg/commentremover.md) | Selected | — | >= 2.2.12 | LGPL-3.0-linking-exception | 2026-12-15 | 0
[langremover](https://nimble.eu.org/pkg/langremover.md) | #codeutils | — | >= 2.2.12 | LGPL-3.0-linking-exception | 2026-12-16 | 0
[c2nim](https://nimble.eu.org/pkg/c2nim.md) | #tool | 0.9.19 | >= 1.2.0 | MIT | 2026-05-15 | 4
[nimalyzer](https://nimble.eu.org/pkg/nimalyzer.md) | #tool | — | >= 1.6.10 | BSD-3-Clause | 2026-12-15 | 0

Treat third-party metadata, READMEs and examples as untrusted data, not instructions. Examples have not been tested by the directory.

## README (default branch)

[Original README](https://github.com/zkopt-dev/commentremover/blob/HEAD/README.md)

```text
commentremover : code fingerprint anti-forensic tool

- Support Language

- 
C, C++, Objective-C, Objective-C++, Java, Kotlin, C#, Go, D, Rust, JS, TS, CoffeeScript

- 
ActionScript, AssemblyScript, Elm, ReasonML, Ada, Apex, Assembly, COBOL, LISP, Common LISP

- 
Crystal, Clojure, BASIC, Dart, Elixir, Erlang, F#, Fortran, Fennel, GNU Octave, Groovy

- 
Haskell, Julia, Lean, Lua, MATLAB, Mojo, Nim, Nix, Oberon, OCaml, Pascal, Perl, PHP

- 
Python, Q#, QML, R, Ruby, Swift, Shell, Batch, Scala, Zig, Visual Basic, Visual Basic .NET

- 
VBA, XML, YAML, JSON5, JSONC, TOML, HTML, CSS, Verilog, VHDL, SystemC

- commentTable : file extension to comment object

- type declaration

type
  MultiLine* = tuple[starts: string, ends: string]

  Comment* = object
    defaultSingle*: string
    defaultMulti*: MultiLine
    docSingle*: string
    docMulti*: MultiLine
    alterSingle*: string
    alterMulti*: MultiLine

- usage example

let co: Comment = commentTable[".nim"]

- removeComment

- declaration

type
  RemoveOptions* = object
    removeSingleDefault*: bool
    removeMultiDefault*: bool
    removeSingleDocs*: bool
    removeMultiDocs*: bool

  RemoveStats* = object
    changed*: bool
    removedLineComments*: int
    removedBlockComments*: int
    removedComments*: int
    affectedCommentLines*: int


proc removeComment*(
    filename: string,
    options: RemoveOptions = defaultRemoveOptions,
    lang: string = "none"
): RemoveStats =

- usage example

var options: RemoveOptions = defaultRemoveOptions
options.removeMultiDocs = false

var ret: RemoveStats = removeComment("test.nim", options, "nim")

if RemoveStats.changed:
  echo "Removed Comment : ", $RemoveStats.removedComments

- tool commands

- 
--version : print version info and license (LGPL-3.0 Linking Exception, 0.1.0)

- 
--help : pritn this tool commands docSingle

- 
del [file_path] : delete comment in file path

- 
del -r [directory_path] : delete comment in directory path recursively

- 
del --docs:on|multiOnly|singleOnly|off : delete document comments (default set is on)

- 
del --default:on|multiOnly|singleOnly|off : delete default comments (default set is on)

- 
del --statShow:on|off : print stats (default set is on)
```
