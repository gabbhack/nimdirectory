# regex — regex 0.27.0

[Version index](https://nimble.eu.org/docs/regex/0.27.0/index.md) · [Source](https://github.com/nitely/nim-regex/blob/a0f1df6a6512340df9ababe59f55140c94a2200f/src/regex.nim) · source extraction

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

[Source](https://github.com/nitely/nim-regex/blob/a0f1df6a6512340df9ababe59f55140c94a2200f/src/regex.nim#L460) · [Declaration](https://nimble.eu.org/docs/regex/0.27.0/m-8ced2df904ac.html#s-3954624e2fab)

```nim
const reNonCapture = nonCapture
```

## func rex

[Source](https://github.com/nitely/nim-regex/blob/a0f1df6a6512340df9ababe59f55140c94a2200f/src/regex.nim#L477) · [Declaration](https://nimble.eu.org/docs/regex/0.27.0/m-8ced2df904ac.html#s-36e269ea47cf)

```nim
func rex(s: string): RegexLit
```

```text
Raw regex literal string
```

## func re2

[Source](https://github.com/nitely/nim-regex/blob/a0f1df6a6512340df9ababe59f55140c94a2200f/src/regex.nim#L481) · [Declaration](https://nimble.eu.org/docs/regex/0.27.0/m-8ced2df904ac.html#s-08d5c1f7d51e)

```nim
func re2(s: string, flags: RegexFlags = {}): Regex2 {.raises: [RegexError].}
```

```text
Parse and compile a regular expression at run-time
```

## func group

[Source](https://github.com/nitely/nim-regex/blob/a0f1df6a6512340df9ababe59f55140c94a2200f/src/regex.nim#L502) · [Declaration](https://nimble.eu.org/docs/regex/0.27.0/m-8ced2df904ac.html#s-9fcc190c90bb)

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

[Source](https://github.com/nitely/nim-regex/blob/a0f1df6a6512340df9ababe59f55140c94a2200f/src/regex.nim#L515) · [Declaration](https://nimble.eu.org/docs/regex/0.27.0/m-8ced2df904ac.html#s-e2bcf8fc4e45)

```nim
func group( m: RegexMatch2, s: string
```

## func groupsCount

[Source](https://github.com/nitely/nim-regex/blob/a0f1df6a6512340df9ababe59f55140c94a2200f/src/regex.nim#L527) · [Declaration](https://nimble.eu.org/docs/regex/0.27.0/m-8ced2df904ac.html#s-c6b8ff017583)

```nim
func groupsCount(m: RegexMatch2): int {.inline, raises: [].}
```

```text
return the number of capturing groups
```

## func groupNames

[Source](https://github.com/nitely/nim-regex/blob/a0f1df6a6512340df9ababe59f55140c94a2200f/src/regex.nim#L536) · [Declaration](https://nimble.eu.org/docs/regex/0.27.0/m-8ced2df904ac.html#s-0ba91b608700)

```nim
func groupNames(m: RegexMatch2): seq[string] {.inline, raises: [].}
```

```text
return the names of capturing groups.
```

## macro match

[Source](https://github.com/nitely/nim-regex/blob/a0f1df6a6512340df9ababe59f55140c94a2200f/src/regex.nim#L546) · [Declaration](https://nimble.eu.org/docs/regex/0.27.0/m-8ced2df904ac.html#s-196674ed325e)

```nim
macro match( text: string, regex: RegexLit, body: untyped
```

## func match

[Source](https://github.com/nitely/nim-regex/blob/a0f1df6a6512340df9ababe59f55140c94a2200f/src/regex.nim#L570) · [Declaration](https://nimble.eu.org/docs/regex/0.27.0/m-8ced2df904ac.html#s-396d74a5c7fb)

```nim
func match( s: string, pattern: Regex2, m: var RegexMatch2, start = 0
```

## func match

[Source](https://github.com/nitely/nim-regex/blob/a0f1df6a6512340df9ababe59f55140c94a2200f/src/regex.nim#L588) · [Declaration](https://nimble.eu.org/docs/regex/0.27.0/m-8ced2df904ac.html#s-b5bc9162d57a)

```nim
func match(s: string, pattern: Regex2): bool {.raises: [].}
```

## iterator findAll

[Source](https://github.com/nitely/nim-regex/blob/a0f1df6a6512340df9ababe59f55140c94a2200f/src/regex.nim#L610) · [Declaration](https://nimble.eu.org/docs/regex/0.27.0/m-8ced2df904ac.html#s-73b807211534)

```nim
iterator findAll( s: string, pattern: Regex2, start = 0
```

## func findAll

[Source](https://github.com/nitely/nim-regex/blob/a0f1df6a6512340df9ababe59f55140c94a2200f/src/regex.nim#L644) · [Declaration](https://nimble.eu.org/docs/regex/0.27.0/m-8ced2df904ac.html#s-b26da4e042e2)

```nim
func findAll( s: string, pattern: Regex2, start = 0
```

## iterator findAllBounds

[Source](https://github.com/nitely/nim-regex/blob/a0f1df6a6512340df9ababe59f55140c94a2200f/src/regex.nim#L653) · [Declaration](https://nimble.eu.org/docs/regex/0.27.0/m-8ced2df904ac.html#s-8d418456048f)

```nim
iterator findAllBounds( s: string, pattern: Regex2, start = 0
```

## func findAllBounds

[Source](https://github.com/nitely/nim-regex/blob/a0f1df6a6512340df9ababe59f55140c94a2200f/src/regex.nim#L683) · [Declaration](https://nimble.eu.org/docs/regex/0.27.0/m-8ced2df904ac.html#s-35e48012422e)

```nim
func findAllBounds( s: string, pattern: Regex2, start = 0
```

## func find

[Source](https://github.com/nitely/nim-regex/blob/a0f1df6a6512340df9ababe59f55140c94a2200f/src/regex.nim#L692) · [Declaration](https://nimble.eu.org/docs/regex/0.27.0/m-8ced2df904ac.html#s-e8526fac2a66)

```nim
func find( s: string, pattern: Regex2, m: var RegexMatch2, start = 0
```

## func contains

[Source](https://github.com/nitely/nim-regex/blob/a0f1df6a6512340df9ababe59f55140c94a2200f/src/regex.nim#L717) · [Declaration](https://nimble.eu.org/docs/regex/0.27.0/m-8ced2df904ac.html#s-fc2518207288)

```nim
func contains(s: string, pattern: Regex2): bool {.raises: [].}
```

## iterator split

[Source](https://github.com/nitely/nim-regex/blob/a0f1df6a6512340df9ababe59f55140c94a2200f/src/regex.nim#L727) · [Declaration](https://nimble.eu.org/docs/regex/0.27.0/m-8ced2df904ac.html#s-20e75a23f29c)

```nim
iterator split(s: string, sep: Regex2): string {.inline, raises: [].}
```

```text
return not matched substrings
```

## func split

[Source](https://github.com/nitely/nim-regex/blob/a0f1df6a6512340df9ababe59f55140c94a2200f/src/regex.nim#L753) · [Declaration](https://nimble.eu.org/docs/regex/0.27.0/m-8ced2df904ac.html#s-830c936fdc6a)

```nim
func split(s: string, sep: Regex2): seq[string] {.raises: [].}
```

```text
return not matched substrings
```

## func splitIncl

[Source](https://github.com/nitely/nim-regex/blob/a0f1df6a6512340df9ababe59f55140c94a2200f/src/regex.nim#L763) · [Declaration](https://nimble.eu.org/docs/regex/0.27.0/m-8ced2df904ac.html#s-7de44b2eeda8)

```nim
func splitIncl(s: string, sep: Regex2, limit = -1, start = 0): seq[string] {.raises: [].}
```

```text
return not matched substrings, including captured groups

If `limit != -1`, then the result will contain at most `limit` substrings, plus the included capture groups.
```

## func startsWith

[Source](https://github.com/nitely/nim-regex/blob/a0f1df6a6512340df9ababe59f55140c94a2200f/src/regex.nim#L810) · [Declaration](https://nimble.eu.org/docs/regex/0.27.0/m-8ced2df904ac.html#s-282e04501018)

```nim
func startsWith( s: string, pattern: Regex2, start = 0
```

## func startsWith

[Source](https://github.com/nitely/nim-regex/blob/a0f1df6a6512340df9ababe59f55140c94a2200f/src/regex.nim#L824) · [Declaration](https://nimble.eu.org/docs/regex/0.27.0/m-8ced2df904ac.html#s-901dc338285b)

```nim
func startsWith( s: openArray[char], pattern: Regex2, m: var RegexMatch2, start = 0
```

## func endsWith

[Source](https://github.com/nitely/nim-regex/blob/a0f1df6a6512340df9ababe59f55140c94a2200f/src/regex.nim#L842) · [Declaration](https://nimble.eu.org/docs/regex/0.27.0/m-8ced2df904ac.html#s-b570acfcd368)

```nim
func endsWith(s: string, pattern: Regex2): bool {.raises: [].}
```

```text
return whether the string
ends with the pattern or not
```

## func replace

[Source](https://github.com/nitely/nim-regex/blob/a0f1df6a6512340df9ababe59f55140c94a2200f/src/regex.nim#L874) · [Declaration](https://nimble.eu.org/docs/regex/0.27.0/m-8ced2df904ac.html#s-20b94121d9f4)

```nim
func replace( s: string, pattern: Regex2, by: string, limit = 0
```

## func replace

[Source](https://github.com/nitely/nim-regex/blob/a0f1df6a6512340df9ababe59f55140c94a2200f/src/regex.nim#L919) · [Declaration](https://nimble.eu.org/docs/regex/0.27.0/m-8ced2df904ac.html#s-3bfa102c17e5)

```nim
func replace( s: string, pattern: Regex2, by: proc (m: RegexMatch2, s: string): string, limit = 0
```

## func isInitialized

[Source](https://github.com/nitely/nim-regex/blob/a0f1df6a6512340df9ababe59f55140c94a2200f/src/regex.nim#L949) · [Declaration](https://nimble.eu.org/docs/regex/0.27.0/m-8ced2df904ac.html#s-07cff8b7f21f)

```nim
func isInitialized(re: Regex2): bool {.inline, raises: [].}
```

```text
Check whether the regex has been initialized
```

## func escapeRe

[Source](https://github.com/nitely/nim-regex/blob/a0f1df6a6512340df9ababe59f55140c94a2200f/src/regex.nim#L959) · [Declaration](https://nimble.eu.org/docs/regex/0.27.0/m-8ced2df904ac.html#s-78e0cb0ad0c8)

```nim
func escapeRe(s: string): string {.raises: [].}
```

```text
Escape special regex characters in ``s``
so that it can be matched verbatim
```
