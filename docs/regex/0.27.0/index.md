# regex 0.27.0 API

Reference: [regex](https://nimble.eu.org/docs/regex/0.27.0/) · source · 214 indexed declarations

Commit: a0f1df6a6512340df9ababe59f55140c94a2200f · Compiler: unknown · Coverage: 21%

Static source index only. Conditional declarations, macros and inferred types may be missing.

Build diagnostic:

```text
/src/src/regex/types.nim(9, 21) Error: cannot open file: pkg/unicodedb/properties
```

## Declared requirements

```text
nim >= 1.6.0
unicodedb >= 0.13.2
```

## Builds

Isolated builds without dependencies. Not run means unknown.

- 2.4.4 (Linux amd64): docs failed, compile failed, tests not run
- 2.2.4 (Linux amd64): docs failed, compile failed, tests not run

## Modules

- [regex](https://nimble.eu.org/docs/regex/0.27.0/m-8ced2df904ac.md): 26 declarations
- [regex/common](https://nimble.eu.org/docs/regex/0.27.0/m-671a6951604d.md): 18 declarations
- [regex/compiler](https://nimble.eu.org/docs/regex/0.27.0/m-e8d525296349.md): 2 declarations
- [regex/dotgraph](https://nimble.eu.org/docs/regex/0.27.0/m-e7537c9c4166.md): 3 declarations
- [regex/exptransformation](https://nimble.eu.org/docs/regex/0.27.0/m-5d68b50cf93c.md): 3 declarations
- [regex/exptype](https://nimble.eu.org/docs/regex/0.27.0/m-d69cc22176f8.md): 2 declarations
- [regex/litopt](https://nimble.eu.org/docs/regex/0.27.0/m-cd0c4d4ead01.md): 3 declarations
- [regex/nfa](https://nimble.eu.org/docs/regex/0.27.0/m-10da8fbec84d.md): 4 declarations
- [regex/nfafindall](https://nimble.eu.org/docs/regex/0.27.0/m-fde7c8942042.md): 6 declarations
- [regex/nfafindall2](https://nimble.eu.org/docs/regex/0.27.0/m-431eef8ea89e.md): 6 declarations
- [regex/nfamacro](https://nimble.eu.org/docs/regex/0.27.0/m-706228830fbe.md): 1 declarations
- [regex/nfamatch](https://nimble.eu.org/docs/regex/0.27.0/m-0bcfb42e6aec.md): 6 declarations
- [regex/nfamatch2](https://nimble.eu.org/docs/regex/0.27.0/m-d40c6487c90f.md): 6 declarations
- [regex/nfatype](https://nimble.eu.org/docs/regex/0.27.0/m-f2983aa77fe6.md): 44 declarations
- [regex/nodematch](https://nimble.eu.org/docs/regex/0.27.0/m-7448a5677675.md): 2 declarations
- [regex/oldregex](https://nimble.eu.org/docs/regex/0.27.0/m-c2cac844ea0d.md): 31 declarations
- [regex/parser](https://nimble.eu.org/docs/regex/0.27.0/m-5a7d8577fa77.md): 1 declarations
- [regex/scanner](https://nimble.eu.org/docs/regex/0.27.0/m-e27c7269ca44.md): 15 declarations
- [regex/types](https://nimble.eu.org/docs/regex/0.27.0/m-92d74aff4640.md): 35 declarations

## API diff

0.26.3 → 0.27.0: 32 added, 32 removed, 9 changed. [0.26.3](https://nimble.eu.org/docs/regex/0.26.3/index.md) → [0.27.0](https://nimble.eu.org/docs/regex/0.27.0/index.md)

```diff
- src/regex.nim: func splitIncl(s: string, sep: Regex2): seq[string] {.raises: [].}
+ src/regex.nim: func splitIncl(s: string, sep: Regex2, limit = -1, start = 0): seq[string] {.raises: [].}
- src/regex.nim: func startsWith( s: string, pattern: Regex, start = 0
+ src/regex.nim: func startsWith( s: openArray[char], pattern: Regex2, m: var RegexMatch2, start = 0
- src/regex/common.nim: func bwRuneAt(s: string, n: int): Rune
+ src/regex/common.nim: func bwRuneAt(s: openArray[char], n: int): Rune
- src/regex/common.nim: template bwFastRuneAt( s: string, n: var int, result: var Rune
+ src/regex/common.nim: template bwFastRuneAt( s: openArray[char], n: var int, result: var Rune
- src/regex/common.nim: func verifyUtf8(s: string): int
+ src/regex/common.nim: func verifyUtf8(s: openArray[char]): int
- src/regex/nfa.nim: func eNfa(exp: RpnExp): Enfa {.raises: [RegexError].}
+ src/regex/nfa.nim: func eNfa( exp: RpnExp, reverse = false
- src/regex/nfamatch.nim: func reversedMatchImpl( smA, smB: var Pstates, text: string, nfa: Nfa, look: var Lookaround, start, limit: int
+ src/regex/nfamatch.nim: func reversedMatchImpl( smA, smB: var Pstates, text: string, nfa: Nfa, look: var Lookaround, start, limit: int, flags: set[MatchFlag] = {}
- src/regex/nfamatch2.nim: func epsilonMatch( matched: var bool, captx: var CaptIdx, capts: var Capts3, look: var Lookaround, ntn: Node, text: string, i: int, cPrev: int32, c: Rune, flags: MatchFlags, bwMatch = false
+ src/regex/nfamatch2.nim: func epsilonMatch( matched: var bool, captx: var CaptIdx, capts: var Capts3, look: var Lookaround, ntn: Node, text: openArray[char], i: int, cPrev: int32, c: Rune, flags: MatchFlags, bwMatch = false
- src/regex/nfamatch2.nim: func matchImpl( text: string, regex: Regex, m: var RegexMatch2, start = 0, flags: MatchFlags = {}
+ src/regex/nfamatch2.nim: func matchImpl( text: openArray[char], regex: Regex, m: var RegexMatch2, start = 0, flags: MatchFlags = {}
- src/regex.nim: func group(m: RegexMatch, i: int): seq[Slice[int]] {.inline, raises: [], deprecated: "use group(RegexMatch2, int)".}
- src/regex.nim: func group( m: RegexMatch, i: int, text: string
- src/regex.nim: func group( m: RegexMatch, s: string
- src/regex.nim: func group( m: RegexMatch, groupName: string, text: string
- src/regex.nim: func groupsCount(m: RegexMatch): int {.inline, raises: [], deprecated: "use groupsCount(RegexMatch2)".}
- src/regex.nim: func groupNames(m: RegexMatch): seq[string] {.inline, raises: [], deprecated: "use groupNames(RegexMatch2)".}
- src/regex.nim: func match( s: string, pattern: Regex, m: var RegexMatch, start = 0
- src/regex.nim: func match(s: string, pattern: Regex): bool {.raises: [], deprecated: "use match(string, Regex2) instead".}
- src/regex.nim: iterator findAll( s: string, pattern: Regex, start = 0
- src/regex.nim: func findAll( s: string, pattern: Regex, start = 0
- src/regex.nim: iterator findAllBounds( s: string, pattern: Regex, start = 0
- src/regex.nim: func findAllBounds( s: string, pattern: Regex, start = 0
- src/regex.nim: func find( s: string, pattern: Regex, m: var RegexMatch, start = 0
- src/regex.nim: func contains(s: string, pattern: Regex): bool {.raises: [], deprecated: "use contains(string, Regex2) instead".}
- src/regex.nim: iterator split(s: string, sep: Regex): string {.inline, raises: [], deprecated: "use split(string, Regex2) instead".}
- src/regex.nim: func split(s: string, sep: Regex): seq[string] {.raises: [], deprecated: "use split(string, Regex2) instead".}
- src/regex.nim: func splitIncl(s: string, sep: Regex): seq[string] {.raises: [], deprecated: "use splitIncl(string, Regex2) instead".}
- src/regex.nim: func endsWith(s: string, pattern: Regex): bool {.raises: [], deprecated: "use endsWith(string, Regex2) instead".}
- src/regex.nim: func replace( s: string, pattern: Regex, by: string, limit = 0
- src/regex.nim: func replace( s: string, pattern: Regex, by: proc (m: RegexMatch, s: string): string, limit = 0
- src/regex.nim: func isInitialized(re: Regex): bool {.inline, raises: [], deprecated: "use isInitialized(Regex2) instead".}
- src/regex.nim: func re( s: string
- src/regex.nim: func toPattern( s: string
- src/regex.nim: iterator group(m: RegexMatch, i: int): Slice[int] {.inline, raises: [], deprecated.}
- src/regex.nim: iterator group( m: RegexMatch, s: string
- src/regex.nim: func groupFirstCapture( m: RegexMatch, i: int, text: string
- src/regex.nim: func groupFirstCapture( m: RegexMatch, groupName: string, text: string
- src/regex.nim: func groupLastCapture( m: RegexMatch, i: int, text: string
- src/regex.nim: func groupLastCapture( m: RegexMatch, groupName: string, text: string
- src/regex.nim: func findAndCaptureAll( s: string, pattern: Regex
- src/regex/nfafindall.nim: func findSomeOptImpl( text: string, regex: Regex, ms: var RegexMatches, start: Natural
- src/regex/nfafindall2.nim: func findSomeOptImpl( text: string, regex: Regex, ms: var RegexMatches2, start: Natural, flags: MatchFlags = {}
+ src/regex/common.nim: const hasRegexOpt = not defined(noRegexOpt)
+ src/regex/oldregex.nim: func re( s: string
+ src/regex/oldregex.nim: func toPattern( s: string
+ src/regex/oldregex.nim: iterator group(m: RegexMatch, i: int): Slice[int] {.inline, raises: [], deprecated.}
+ src/regex/oldregex.nim: iterator group( m: RegexMatch, s: string
+ src/regex/oldregex.nim: func group(m: RegexMatch, i: int): seq[Slice[int]] {.inline, raises: [], deprecated: "use group(RegexMatch2, int)".}
+ src/regex/oldregex.nim: func group( m: RegexMatch, i: int, text: string
+ src/regex/oldregex.nim: func group( m: RegexMatch, s: string
+ src/regex/oldregex.nim: func group( m: RegexMatch, groupName: string, text: string
+ src/regex/oldregex.nim: func groupFirstCapture( m: RegexMatch, i: int, text: string
+ src/regex/oldregex.nim: func groupFirstCapture( m: RegexMatch, groupName: string, text: string
+ src/regex/oldregex.nim: func groupLastCapture( m: RegexMatch, i: int, text: string
+ src/regex/oldregex.nim: func groupLastCapture( m: RegexMatch, groupName: string, text: string
+ src/regex/oldregex.nim: func groupsCount(m: RegexMatch): int {.inline, raises: [], deprecated: "use groupsCount(RegexMatch2)".}
+ src/regex/oldregex.nim: func groupNames(m: RegexMatch): seq[string] {.inline, raises: [], deprecated: "use groupNames(RegexMatch2)".}
+ src/regex/oldregex.nim: func match( s: string, pattern: Regex, m: var RegexMatch, start = 0
+ src/regex/oldregex.nim: func match(s: string, pattern: Regex): bool {.raises: [], deprecated: "use match(string, Regex2) instead".}
+ src/regex/oldregex.nim: iterator findAll( s: string, pattern: Regex, start = 0
+ src/regex/oldregex.nim: func findAll( s: string, pattern: Regex, start = 0
+ src/regex/oldregex.nim: iterator findAllBounds( s: string, pattern: Regex, start = 0
+ src/regex/oldregex.nim: func findAllBounds( s: string, pattern: Regex, start = 0
+ src/regex/oldregex.nim: func findAndCaptureAll( s: string, pattern: Regex
+ src/regex/oldregex.nim: func contains(s: string, pattern: Regex): bool {.raises: [], deprecated: "use contains(string, Regex2) instead".}
+ src/regex/oldregex.nim: func find( s: string, pattern: Regex, m: var RegexMatch, start = 0
+ src/regex/oldregex.nim: iterator split(s: string, sep: Regex): string {.inline, raises: [], deprecated: "use split(string, Regex2) instead".}
+ src/regex/oldregex.nim: func split(s: string, sep: Regex): seq[string] {.raises: [], deprecated: "use split(string, Regex2) instead".}
+ src/regex/oldregex.nim: func splitIncl(s: string, sep: Regex): seq[string] {.raises: [], deprecated: "use splitIncl(string, Regex2) instead".}
+ src/regex/oldregex.nim: func startsWith( s: string, pattern: Regex, start = 0
+ src/regex/oldregex.nim: func endsWith(s: string, pattern: Regex): bool {.raises: [], deprecated: "use endsWith(string, Regex2) instead".}
+ src/regex/oldregex.nim: func replace( s: string, pattern: Regex, by: string, limit = 0
+ src/regex/oldregex.nim: func replace( s: string, pattern: Regex, by: proc (m: RegexMatch, s: string): string, limit = 0
+ src/regex/oldregex.nim: func isInitialized(re: Regex): bool {.inline, raises: [], deprecated: "use isInitialized(Regex2) instead".}
```
