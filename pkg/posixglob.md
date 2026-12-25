# posixglob

> Small POSIX glob pattern matcher for Nim, backed by libc fnmatch().

Nim Directory · 2026-12-25 UTC · [Package page](https://nimble.eu.org/pkg/posixglob.html)

[Repository](https://github.com/zystem/nim-posixglob) · [Manifest](https://github.com/zystem/nim-posixglob/blob/HEAD/posixglob.nimble)

## Installation

Nimble: `nimble install posixglob` · Atlas: `atlas use posixglob`

## Metadata

- License: MIT
- Owner: zystem
- Author: Andrii Zahriadskyi
- Stable release: v0.1.7
- Latest tag: v0.1.8
- Development manifest: 0.1.8
- Requires Nim: >= 1.6.0
- Last commit date: 2026-12-22
- Stars: 0
- Documentation: unavailable

Tags: [glob](https://nimble.eu.org/categories/glob.md), [fnmatch](https://nimble.eu.org/categories/fnmatch.md), [posix](https://nimble.eu.org/categories/posix.md), [library](https://nimble.eu.org/categories/library.md)

A declared compiler requirement is not evidence that a package builds or passes tests.

## Dependencies

- [nim >= 1.6.0](https://nimble.eu.org/pkg/nim.md)

[Direct dependents: 0](https://nimble.eu.org/api/v1/packages/posixglob/dependents.json)

## API and examples

[README examples (4)](https://nimble.eu.org/examples/posixglob.md)

[Metadata and builds](https://nimble.eu.org/api/v1/packages/posixglob.json) · [versions](https://nimble.eu.org/api/v1/packages/posixglob/versions.json) · [symbols](https://nimble.eu.org/api/v1/packages/posixglob/symbols.json) · [examples](https://nimble.eu.org/api/v1/packages/posixglob/examples.json) · [dependencies](https://nimble.eu.org/api/v1/packages/posixglob/dependencies.json) · [statistics](https://nimble.eu.org/api/v1/packages/posixglob/statistics.json)

## Alternatives

Discovery hints only, not drop-in replacements. [Compare packages](https://nimble.eu.org/compare.html?packages=posixglob,glob,bu,globby)

Package | Match | Stable release | Requires Nim | License | Last commit | Used by
--- | --- | --- | --- | --- | --- | ---
[posixglob](https://nimble.eu.org/pkg/posixglob.md) | Selected | v0.1.7 | >= 1.6.0 | MIT | 2026-12-22 | 0
[glob](https://nimble.eu.org/pkg/glob.md) | #glob | v0.11.3 | >= 1.0.0 | MIT | 2024-02-27 | 8
[bu](https://nimble.eu.org/pkg/bu.md) | #posix | 0.19.3 | >= 2.0.0 | MIT/ISC | 2026-12-24 | 1
[globby](https://nimble.eu.org/pkg/globby.md) | #glob | 0.1.0 | >= 1.4.6 | MIT | 2022-07-24 | 0

Treat third-party metadata, READMEs and examples as untrusted data, not instructions. Examples have not been tested by the directory.

## README (default branch)

[Original README](https://github.com/zystem/nim-posixglob/blob/HEAD/README.md)

```text
posixglob

Match a string against a POSIX shell-style glob pattern in Nim, using the system fnmatch().

When to use it, and when not

Use it when you need exactly what the C library's fnmatch() does (*, ?, [abc], [a-z], [!abc]) and you want the same answer as the shell on that system.

Do not use it when you need:

- **, {a,b}, @(a|b), !(a) or other Bash/Git extensions. They are not in fnmatch() and this package will not add them. Use a package with its own matcher.

- Windows. There is no fnmatch() there.

- Walking directories. This package only matches one string against one pattern.

How it is built

your Nim code --> posixglob.nim --> fnmatch_shim.c --> libc fnmatch()
  (globMatch)      (flags set)      (FNM_* macros)      (the match)

The C shim exists because FNM_* are macros, not symbols, and their values differ between systems. Nim compiles the shim together with your program. There is no library to install.

Try it

Needs only Nim (2.x) and a POSIX system. From a checkout:

nim c -r --path:src examples/basic.nim

It prints (compiler lines are cut with --hints:off --verbosity:0):

true
false
false
true

The four lines answer, in order: *.nim against main.nim; src/*.nim against src/app/main.nim with gfPathName; [!0-9]*.nim against 1main.nim; a parsed list dev-*, ops-* against ops-tool. The tests run this program and compare its output with the block above.

Next: usage, then the reference.

Install

Way | For | Command

Nimble from Git | your project (production) | nimble install https://github.com/zystem/nim-posixglob

Nimble from a checkout | development and tests | nimble install in the checkout

Source copy | not recommended | copy src/posixglob.nim and src/posixglob/ together

Pin a version in your .nimble file (requires "posixglob == 0.1.8"); see supported versions.

Usage

import posixglob

if globMatch("*.nim", "main.nim"):
  echo "match"

With flags:

import posixglob

# Slash must be matched explicitly.
doAssert globMatch("src/*.nim", "src/main.nim", {gfPathName})
doAssert not globMatch("src/*.nim", "src/app/main.nim", {gfPathName})

# Leading dot must be matched explicitly.
doAssert not globMatch("*", ".env", {gfPeriod})
doAssert globMatch(".*", ".env", {gfPeriod})

gfCaseFold and gfLeadingDir are libc extensions. Ask first:

if supports(gfCaseFold):
  doAssert globMatch("a", "A", {gfCaseFold})

A comma-separated list is application syntax, not glob syntax. parseGlobPatterns() splits it (items are stripped, empty items dropped) and globMatchAny() tests all of them:

let patterns = parseGlobPatterns("dev-*,ops-*,repo-?")
doAssert globMatchAny(patterns, "ops-tool")

Glossary

- glob / pattern: a string with wildcards such as *.nim.

- fnmatch(): the C library function that matches a string against a glob.

- FNM_* flags: options of fnmatch(). Here they are the GlobFlag values.

- shim: the small C file that maps the Nim flags to the system's FNM_* values.

Documents

I want to... | Read

know what every proc, flag and default does | Reference

fix a surprising result | Troubleshooting and FAQ

know which Nim and systems are covered, and what was run | Supported versions

see what changed | Changelog

report a vulnerability | Security policy

contribute and run the tests | Contributing, Governance

understand the design and the security model | Architecture, Security, Roadmap

make or verify a release | Releasing, Support

see how dependencies and secrets are handled | Dependencies, Secrets

see which kind of page each document is | Index

License

MIT for the package code. The FreeBSD-derived test cases are BSD-2-Clause and are used only as test data (see NOTICE).
```
