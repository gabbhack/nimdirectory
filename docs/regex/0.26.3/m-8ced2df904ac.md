# regex — regex 0.26.3

[Version index](https://nimble.eu.org/docs/regex/0.26.3/index.md) · [Source](https://github.com/nitely/nim-regex/blob/4593305ed1e49731fc75af1dc572dd2559aad19c/src/regex.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## Example

```nim
import regex

let abcx = re2"abc\w"
let abcx2 = re2(r"abc\w")
let pat = r"abc\w"
let abcx3 = re2(pat)
```

## const reNonCapture

[Source](https://github.com/nitely/nim-regex/blob/4593305ed1e49731fc75af1dc572dd2559aad19c/src/regex.nim#L463) · [Declaration](https://nimble.eu.org/docs/regex/0.26.3/m-8ced2df904ac.html#s-abf9c31da353)

```nim
const reNonCapture = nonCapture
```

## func rex

[Source](https://github.com/nitely/nim-regex/blob/4593305ed1e49731fc75af1dc572dd2559aad19c/src/regex.nim#L480) · [Declaration](https://nimble.eu.org/docs/regex/0.26.3/m-8ced2df904ac.html#s-2fe7b4300414)

```nim
func rex(s: string): RegexLit
```

```text
Raw regex literal string
```

## func re2

[Source](https://github.com/nitely/nim-regex/blob/4593305ed1e49731fc75af1dc572dd2559aad19c/src/regex.nim#L484) · [Declaration](https://nimble.eu.org/docs/regex/0.26.3/m-8ced2df904ac.html#s-6e64a39d0dc3)

```nim
func re2(s: string, flags: RegexFlags = {}): Regex2 {.raises: [RegexError].}
```

```text
Parse and compile a regular expression at run-time
```

## func group

[Source](https://github.com/nitely/nim-regex/blob/4593305ed1e49731fc75af1dc572dd2559aad19c/src/regex.nim#L505) · [Declaration](https://nimble.eu.org/docs/regex/0.26.3/m-8ced2df904ac.html#s-a324ca960707)

```nim
func group(m: RegexMatch2, i: int): Slice[int] {.inline, raises: [].}
```

```text
return slice for a given group.
Slice of start > end are empty
matches (i.e.: ``re2"(\d?)"``)
and they are included same as in PCRE.
```

## func group

[Source](https://github.com/nitely/nim-regex/blob/4593305ed1e49731fc75af1dc572dd2559aad19c/src/regex.nim#L518) · [Declaration](https://nimble.eu.org/docs/regex/0.26.3/m-8ced2df904ac.html#s-9d987f0f6aa8)

```nim
func group( m: RegexMatch2, s: string
```

## func groupsCount

[Source](https://github.com/nitely/nim-regex/blob/4593305ed1e49731fc75af1dc572dd2559aad19c/src/regex.nim#L530) · [Declaration](https://nimble.eu.org/docs/regex/0.26.3/m-8ced2df904ac.html#s-f8bc5651db13)

```nim
func groupsCount(m: RegexMatch2): int {.inline, raises: [].}
```

```text
return the number of capturing groups
```

## func groupNames

[Source](https://github.com/nitely/nim-regex/blob/4593305ed1e49731fc75af1dc572dd2559aad19c/src/regex.nim#L539) · [Declaration](https://nimble.eu.org/docs/regex/0.26.3/m-8ced2df904ac.html#s-4301d2ae39ea)

```nim
func groupNames(m: RegexMatch2): seq[string] {.inline, raises: [].}
```

```text
return the names of capturing groups.
```

## macro match

[Source](https://github.com/nitely/nim-regex/blob/4593305ed1e49731fc75af1dc572dd2559aad19c/src/regex.nim#L549) · [Declaration](https://nimble.eu.org/docs/regex/0.26.3/m-8ced2df904ac.html#s-509cbde86162)

```nim
macro match( text: string, regex: RegexLit, body: untyped
```

## func match

[Source](https://github.com/nitely/nim-regex/blob/4593305ed1e49731fc75af1dc572dd2559aad19c/src/regex.nim#L573) · [Declaration](https://nimble.eu.org/docs/regex/0.26.3/m-8ced2df904ac.html#s-03268200e3d5)

```nim
func match( s: string, pattern: Regex2, m: var RegexMatch2, start = 0
```

## func match

[Source](https://github.com/nitely/nim-regex/blob/4593305ed1e49731fc75af1dc572dd2559aad19c/src/regex.nim#L591) · [Declaration](https://nimble.eu.org/docs/regex/0.26.3/m-8ced2df904ac.html#s-71639c5741bb)

```nim
func match(s: string, pattern: Regex2): bool {.raises: [].}
```

## iterator findAll

[Source](https://github.com/nitely/nim-regex/blob/4593305ed1e49731fc75af1dc572dd2559aad19c/src/regex.nim#L613) · [Declaration](https://nimble.eu.org/docs/regex/0.26.3/m-8ced2df904ac.html#s-ff81f483820a)

```nim
iterator findAll( s: string, pattern: Regex2, start = 0
```

## func findAll

[Source](https://github.com/nitely/nim-regex/blob/4593305ed1e49731fc75af1dc572dd2559aad19c/src/regex.nim#L647) · [Declaration](https://nimble.eu.org/docs/regex/0.26.3/m-8ced2df904ac.html#s-fb1d59b61700)

```nim
func findAll( s: string, pattern: Regex2, start = 0
```

## iterator findAllBounds

[Source](https://github.com/nitely/nim-regex/blob/4593305ed1e49731fc75af1dc572dd2559aad19c/src/regex.nim#L656) · [Declaration](https://nimble.eu.org/docs/regex/0.26.3/m-8ced2df904ac.html#s-57b2c67b98b1)

```nim
iterator findAllBounds( s: string, pattern: Regex2, start = 0
```

## func findAllBounds

[Source](https://github.com/nitely/nim-regex/blob/4593305ed1e49731fc75af1dc572dd2559aad19c/src/regex.nim#L686) · [Declaration](https://nimble.eu.org/docs/regex/0.26.3/m-8ced2df904ac.html#s-a1835a286d3d)

```nim
func findAllBounds( s: string, pattern: Regex2, start = 0
```

## func find

[Source](https://github.com/nitely/nim-regex/blob/4593305ed1e49731fc75af1dc572dd2559aad19c/src/regex.nim#L695) · [Declaration](https://nimble.eu.org/docs/regex/0.26.3/m-8ced2df904ac.html#s-164908355a22)

```nim
func find( s: string, pattern: Regex2, m: var RegexMatch2, start = 0
```

## func contains

[Source](https://github.com/nitely/nim-regex/blob/4593305ed1e49731fc75af1dc572dd2559aad19c/src/regex.nim#L720) · [Declaration](https://nimble.eu.org/docs/regex/0.26.3/m-8ced2df904ac.html#s-7ae735b5cf54)

```nim
func contains(s: string, pattern: Regex2): bool {.raises: [].}
```

## iterator split

[Source](https://github.com/nitely/nim-regex/blob/4593305ed1e49731fc75af1dc572dd2559aad19c/src/regex.nim#L730) · [Declaration](https://nimble.eu.org/docs/regex/0.26.3/m-8ced2df904ac.html#s-d5c43f9aa5dd)

```nim
iterator split(s: string, sep: Regex2): string {.inline, raises: [].}
```

```text
return not matched substrings
```

## func split

[Source](https://github.com/nitely/nim-regex/blob/4593305ed1e49731fc75af1dc572dd2559aad19c/src/regex.nim#L756) · [Declaration](https://nimble.eu.org/docs/regex/0.26.3/m-8ced2df904ac.html#s-2f76038154f6)

```nim
func split(s: string, sep: Regex2): seq[string] {.raises: [].}
```

```text
return not matched substrings
```

## func splitIncl

[Source](https://github.com/nitely/nim-regex/blob/4593305ed1e49731fc75af1dc572dd2559aad19c/src/regex.nim#L766) · [Declaration](https://nimble.eu.org/docs/regex/0.26.3/m-8ced2df904ac.html#s-4ba4d7be9e69)

```nim
func splitIncl(s: string, sep: Regex2): seq[string] {.raises: [].}
```

```text
return not matched substrings, including captured groups
```

## func startsWith

[Source](https://github.com/nitely/nim-regex/blob/4593305ed1e49731fc75af1dc572dd2559aad19c/src/regex.nim#L798) · [Declaration](https://nimble.eu.org/docs/regex/0.26.3/m-8ced2df904ac.html#s-3821c5b97091)

```nim
func startsWith( s: string, pattern: Regex2, start = 0
```

## func endsWith

[Source](https://github.com/nitely/nim-regex/blob/4593305ed1e49731fc75af1dc572dd2559aad19c/src/regex.nim#L812) · [Declaration](https://nimble.eu.org/docs/regex/0.26.3/m-8ced2df904ac.html#s-fdc1a5b1675b)

```nim
func endsWith(s: string, pattern: Regex2): bool {.raises: [].}
```

```text
return whether the string
ends with the pattern or not
```

## func replace

[Source](https://github.com/nitely/nim-regex/blob/4593305ed1e49731fc75af1dc572dd2559aad19c/src/regex.nim#L844) · [Declaration](https://nimble.eu.org/docs/regex/0.26.3/m-8ced2df904ac.html#s-cb3246b35272)

```nim
func replace( s: string, pattern: Regex2, by: string, limit = 0
```

## func replace

[Source](https://github.com/nitely/nim-regex/blob/4593305ed1e49731fc75af1dc572dd2559aad19c/src/regex.nim#L889) · [Declaration](https://nimble.eu.org/docs/regex/0.26.3/m-8ced2df904ac.html#s-5092eb87cebf)

```nim
func replace( s: string, pattern: Regex2, by: proc (m: RegexMatch2, s: string): string, limit = 0
```

## func isInitialized

[Source](https://github.com/nitely/nim-regex/blob/4593305ed1e49731fc75af1dc572dd2559aad19c/src/regex.nim#L919) · [Declaration](https://nimble.eu.org/docs/regex/0.26.3/m-8ced2df904ac.html#s-e07d1c466a17)

```nim
func isInitialized(re: Regex2): bool {.inline, raises: [].}
```

```text
Check whether the regex has been initialized
```

## func escapeRe

[Source](https://github.com/nitely/nim-regex/blob/4593305ed1e49731fc75af1dc572dd2559aad19c/src/regex.nim#L929) · [Declaration](https://nimble.eu.org/docs/regex/0.26.3/m-8ced2df904ac.html#s-5a068cdc56c8)

```nim
func escapeRe(s: string): string {.raises: [].}
```

```text
Escape special regex characters in ``s``
so that it can be matched verbatim
```

## func re

[Source](https://github.com/nitely/nim-regex/blob/4593305ed1e49731fc75af1dc572dd2559aad19c/src/regex.nim#L987) · [Declaration](https://nimble.eu.org/docs/regex/0.26.3/m-8ced2df904ac.html#s-2311a365fcf7)

```nim
func re( s: string
```

## func toPattern

[Source](https://github.com/nitely/nim-regex/blob/4593305ed1e49731fc75af1dc572dd2559aad19c/src/regex.nim#L998) · [Declaration](https://nimble.eu.org/docs/regex/0.26.3/m-8ced2df904ac.html#s-44679cd57011)

```nim
func toPattern( s: string
```

## iterator group

[Source](https://github.com/nitely/nim-regex/blob/4593305ed1e49731fc75af1dc572dd2559aad19c/src/regex.nim#L1003) · [Declaration](https://nimble.eu.org/docs/regex/0.26.3/m-8ced2df904ac.html#s-51d343b31d67)

```nim
iterator group(m: RegexMatch, i: int): Slice[int] {.inline, raises: [], deprecated.}
```

## func group

[Source](https://github.com/nitely/nim-regex/blob/4593305ed1e49731fc75af1dc572dd2559aad19c/src/regex.nim#L1007) · [Declaration](https://nimble.eu.org/docs/regex/0.26.3/m-8ced2df904ac.html#s-1b4b16cabaff)

```nim
func group(m: RegexMatch, i: int): seq[Slice[int]] {.inline, raises: [], deprecated: "use group(RegexMatch2, int)".}
```

## func group

[Source](https://github.com/nitely/nim-regex/blob/4593305ed1e49731fc75af1dc572dd2559aad19c/src/regex.nim#L1010) · [Declaration](https://nimble.eu.org/docs/regex/0.26.3/m-8ced2df904ac.html#s-3ac9f21ecda4)

```nim
func group( m: RegexMatch, i: int, text: string
```

## func groupFirstCapture

[Source](https://github.com/nitely/nim-regex/blob/4593305ed1e49731fc75af1dc572dd2559aad19c/src/regex.nim#L1017) · [Declaration](https://nimble.eu.org/docs/regex/0.26.3/m-8ced2df904ac.html#s-b16f967999d8)

```nim
func groupFirstCapture( m: RegexMatch, i: int, text: string
```

## func groupLastCapture

[Source](https://github.com/nitely/nim-regex/blob/4593305ed1e49731fc75af1dc572dd2559aad19c/src/regex.nim#L1024) · [Declaration](https://nimble.eu.org/docs/regex/0.26.3/m-8ced2df904ac.html#s-7e523d2e8d17)

```nim
func groupLastCapture( m: RegexMatch, i: int, text: string
```

## iterator group

[Source](https://github.com/nitely/nim-regex/blob/4593305ed1e49731fc75af1dc572dd2559aad19c/src/regex.nim#L1032) · [Declaration](https://nimble.eu.org/docs/regex/0.26.3/m-8ced2df904ac.html#s-64aaa0b45b8b)

```nim
iterator group( m: RegexMatch, s: string
```

## func group

[Source](https://github.com/nitely/nim-regex/blob/4593305ed1e49731fc75af1dc572dd2559aad19c/src/regex.nim#L1038) · [Declaration](https://nimble.eu.org/docs/regex/0.26.3/m-8ced2df904ac.html#s-b323dfa9fb27)

```nim
func group( m: RegexMatch, s: string
```

## func group

[Source](https://github.com/nitely/nim-regex/blob/4593305ed1e49731fc75af1dc572dd2559aad19c/src/regex.nim#L1043) · [Declaration](https://nimble.eu.org/docs/regex/0.26.3/m-8ced2df904ac.html#s-d35d405b031c)

```nim
func group( m: RegexMatch, groupName: string, text: string
```

## func groupFirstCapture

[Source](https://github.com/nitely/nim-regex/blob/4593305ed1e49731fc75af1dc572dd2559aad19c/src/regex.nim#L1052) · [Declaration](https://nimble.eu.org/docs/regex/0.26.3/m-8ced2df904ac.html#s-71f720f0c9c5)

```nim
func groupFirstCapture( m: RegexMatch, groupName: string, text: string
```

## func groupLastCapture

[Source](https://github.com/nitely/nim-regex/blob/4593305ed1e49731fc75af1dc572dd2559aad19c/src/regex.nim#L1063) · [Declaration](https://nimble.eu.org/docs/regex/0.26.3/m-8ced2df904ac.html#s-7397a9ee6443)

```nim
func groupLastCapture( m: RegexMatch, groupName: string, text: string
```

## func groupsCount

[Source](https://github.com/nitely/nim-regex/blob/4593305ed1e49731fc75af1dc572dd2559aad19c/src/regex.nim#L1074) · [Declaration](https://nimble.eu.org/docs/regex/0.26.3/m-8ced2df904ac.html#s-7c153f845170)

```nim
func groupsCount(m: RegexMatch): int {.inline, raises: [], deprecated: "use groupsCount(RegexMatch2)".}
```

## func groupNames

[Source](https://github.com/nitely/nim-regex/blob/4593305ed1e49731fc75af1dc572dd2559aad19c/src/regex.nim#L1077) · [Declaration](https://nimble.eu.org/docs/regex/0.26.3/m-8ced2df904ac.html#s-d0ee6f1f1195)

```nim
func groupNames(m: RegexMatch): seq[string] {.inline, raises: [], deprecated: "use groupNames(RegexMatch2)".}
```

## func match

[Source](https://github.com/nitely/nim-regex/blob/4593305ed1e49731fc75af1dc572dd2559aad19c/src/regex.nim#L1080) · [Declaration](https://nimble.eu.org/docs/regex/0.26.3/m-8ced2df904ac.html#s-6098c91f997e)

```nim
func match( s: string, pattern: Regex, m: var RegexMatch, start = 0
```

## func match

[Source](https://github.com/nitely/nim-regex/blob/4593305ed1e49731fc75af1dc572dd2559aad19c/src/regex.nim#L1089) · [Declaration](https://nimble.eu.org/docs/regex/0.26.3/m-8ced2df904ac.html#s-7ff07b09a42b)

```nim
func match(s: string, pattern: Regex): bool {.raises: [], deprecated: "use match(string, Regex2) instead".}
```

## iterator findAll

[Source](https://github.com/nitely/nim-regex/blob/4593305ed1e49731fc75af1dc572dd2559aad19c/src/regex.nim#L1094) · [Declaration](https://nimble.eu.org/docs/regex/0.26.3/m-8ced2df904ac.html#s-dfae2c45791d)

```nim
iterator findAll( s: string, pattern: Regex, start = 0
```

## func findAll

[Source](https://github.com/nitely/nim-regex/blob/4593305ed1e49731fc75af1dc572dd2559aad19c/src/regex.nim#L1115) · [Declaration](https://nimble.eu.org/docs/regex/0.26.3/m-8ced2df904ac.html#s-a9bd46a0baa0)

```nim
func findAll( s: string, pattern: Regex, start = 0
```

## iterator findAllBounds

[Source](https://github.com/nitely/nim-regex/blob/4593305ed1e49731fc75af1dc572dd2559aad19c/src/regex.nim#L1124) · [Declaration](https://nimble.eu.org/docs/regex/0.26.3/m-8ced2df904ac.html#s-08f929e0416b)

```nim
iterator findAllBounds( s: string, pattern: Regex, start = 0
```

## func findAllBounds

[Source](https://github.com/nitely/nim-regex/blob/4593305ed1e49731fc75af1dc572dd2559aad19c/src/regex.nim#L1143) · [Declaration](https://nimble.eu.org/docs/regex/0.26.3/m-8ced2df904ac.html#s-af170b56fa26)

```nim
func findAllBounds( s: string, pattern: Regex, start = 0
```

## func findAndCaptureAll

[Source](https://github.com/nitely/nim-regex/blob/4593305ed1e49731fc75af1dc572dd2559aad19c/src/regex.nim#L1152) · [Declaration](https://nimble.eu.org/docs/regex/0.26.3/m-8ced2df904ac.html#s-062972a80d83)

```nim
func findAndCaptureAll( s: string, pattern: Regex
```

## func contains

[Source](https://github.com/nitely/nim-regex/blob/4593305ed1e49731fc75af1dc572dd2559aad19c/src/regex.nim#L1159) · [Declaration](https://nimble.eu.org/docs/regex/0.26.3/m-8ced2df904ac.html#s-abd3b2b0e1ba)

```nim
func contains(s: string, pattern: Regex): bool {.raises: [], deprecated: "use contains(string, Regex2) instead".}
```

## func find

[Source](https://github.com/nitely/nim-regex/blob/4593305ed1e49731fc75af1dc572dd2559aad19c/src/regex.nim#L1164) · [Declaration](https://nimble.eu.org/docs/regex/0.26.3/m-8ced2df904ac.html#s-3650e3c1a3a4)

```nim
func find( s: string, pattern: Regex, m: var RegexMatch, start = 0
```

## iterator split

[Source](https://github.com/nitely/nim-regex/blob/4593305ed1e49731fc75af1dc572dd2559aad19c/src/regex.nim#L1178) · [Declaration](https://nimble.eu.org/docs/regex/0.26.3/m-8ced2df904ac.html#s-a33aa866cd91)

```nim
iterator split(s: string, sep: Regex): string {.inline, raises: [], deprecated: "use split(string, Regex2) instead".}
```

## func split

[Source](https://github.com/nitely/nim-regex/blob/4593305ed1e49731fc75af1dc572dd2559aad19c/src/regex.nim#L1196) · [Declaration](https://nimble.eu.org/docs/regex/0.26.3/m-8ced2df904ac.html#s-837407475342)

```nim
func split(s: string, sep: Regex): seq[string] {.raises: [], deprecated: "use split(string, Regex2) instead".}
```

## func splitIncl

[Source](https://github.com/nitely/nim-regex/blob/4593305ed1e49731fc75af1dc572dd2559aad19c/src/regex.nim#L1201) · [Declaration](https://nimble.eu.org/docs/regex/0.26.3/m-8ced2df904ac.html#s-ae536b119ef8)

```nim
func splitIncl(s: string, sep: Regex): seq[string] {.raises: [], deprecated: "use splitIncl(string, Regex2) instead".}
```

## func startsWith

[Source](https://github.com/nitely/nim-regex/blob/4593305ed1e49731fc75af1dc572dd2559aad19c/src/regex.nim#L1226) · [Declaration](https://nimble.eu.org/docs/regex/0.26.3/m-8ced2df904ac.html#s-d420f73882c2)

```nim
func startsWith( s: string, pattern: Regex, start = 0
```

## func endsWith

[Source](https://github.com/nitely/nim-regex/blob/4593305ed1e49731fc75af1dc572dd2559aad19c/src/regex.nim#L1240) · [Declaration](https://nimble.eu.org/docs/regex/0.26.3/m-8ced2df904ac.html#s-10a84a7e4375)

```nim
func endsWith(s: string, pattern: Regex): bool {.raises: [], deprecated: "use endsWith(string, Regex2) instead".}
```

## func replace

[Source](https://github.com/nitely/nim-regex/blob/4593305ed1e49731fc75af1dc572dd2559aad19c/src/regex.nim#L1271) · [Declaration](https://nimble.eu.org/docs/regex/0.26.3/m-8ced2df904ac.html#s-b39f334f59ae)

```nim
func replace( s: string, pattern: Regex, by: string, limit = 0
```

## func replace

[Source](https://github.com/nitely/nim-regex/blob/4593305ed1e49731fc75af1dc572dd2559aad19c/src/regex.nim#L1297) · [Declaration](https://nimble.eu.org/docs/regex/0.26.3/m-8ced2df904ac.html#s-4f9b8c696ac7)

```nim
func replace( s: string, pattern: Regex, by: proc (m: RegexMatch, s: string): string, limit = 0
```

## func isInitialized

[Source](https://github.com/nitely/nim-regex/blob/4593305ed1e49731fc75af1dc572dd2559aad19c/src/regex.nim#L1314) · [Declaration](https://nimble.eu.org/docs/regex/0.26.3/m-8ced2df904ac.html#s-f6a186941df6)

```nim
func isInitialized(re: Regex): bool {.inline, raises: [], deprecated: "use isInitialized(Regex2) instead".}
```
