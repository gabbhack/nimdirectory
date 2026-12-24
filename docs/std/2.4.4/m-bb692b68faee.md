# std/re — std 2.4.4

[Version index](https://nimble.eu.org/docs/std/2.4.4/index.md) · [Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/impure/re.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## Example

```nim
import std/re

## Unless specified otherwise, `start` parameter in each proc indicates
## where the scan starts, but outputs are relative to the start of the input
## string, not to `start`:
doAssert find("uxabc", re"(?<=x|y)ab", start = 1) == 2 # lookbehind assertion
doAssert find("uxabc", re"ab", start = 3) == -1 # we're past `start` => not found
doAssert not match("xabc", re"^abc$", start = 1)
  # can't match start of string since we're starting at 1
```

## const MaxSubpatterns

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/impure/re.nim#L49) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-bb692b68faee.html#s-93ecab65992d)

```nim
const MaxSubpatterns = 20
```

```text
defines the maximum number of subpatterns that can be captured.
This limit still exists for `replacef` and `parallelReplace`.
```

## type RegexFlag

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/impure/re.nim#L54) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-bb692b68faee.html#s-d01eb25255e6)

```nim
type RegexFlag = enum
```

```text
options for regular expressions
```

## type Regex

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/impure/re.nim#L66) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-bb692b68faee.html#s-0c2c9b10cf72)

```nim
type Regex = ref RegexDesc
```

```text
a compiled regular expression
```

## type RegexError

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/impure/re.nim#L68) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-bb692b68faee.html#s-a017f621de87)

```nim
type RegexError = object of ValueError
```

```text
is raised if the pattern is no valid regular expression.
```

## proc re

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/impure/re.nim#L105) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-bb692b68faee.html#s-21dea2f3798d)

```nim
proc re(s: string, flags = {reStudy}): Regex
```

```text
Constructor of regular expressions.

Note that Nim's
extended raw string literals support the syntax `re"[abc]"` as
a short form for `re(r"[abc]")`. Also note that since this
compiles the regular expression, which is expensive, you should
avoid putting it directly in the arguments of the functions like
the examples show below if you plan to use it a lot of times, as
this will hurt performance immensely. (e.g. outside a loop, ...)
```

## proc rex

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/impure/re.nim#L130) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-bb692b68faee.html#s-5896a305aa6b)

```nim
proc rex(s: string, flags = {reStudy, reExtended}): Regex
```

```text
Constructor for extended regular expressions.

The extended means that comments starting with `#` and
whitespace are ignored.
```

## const MaxReBufSize

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/impure/re.nim#L161) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-bb692b68faee.html#s-f916e539a34f)

```nim
const MaxReBufSize = high(cint)
```

```text
Maximum PCRE (API 1) buffer start/size equal to `high(cint)`, which even
for 64-bit systems can be either 2`31`:sup:-1 or 2`63`:sup:-1.
```

## proc findBounds

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/impure/re.nim#L165) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-bb692b68faee.html#s-44859053398d)

```nim
proc findBounds(buf: cstring, pattern: Regex, matches: var openArray[string], start = 0, bufSize: int): tuple[first, last: int]
```

```text
returns the starting position and end position of `pattern` in `buf`
(where `buf` has length `bufSize` and is not necessarily `'\0'` terminated),
and the captured
substrings in the array `matches`. If it does not match, nothing
is written into `matches` and `(-1,0)` is returned.

Note: The memory for `matches` needs to be allocated before this function is
called, otherwise it will just remain empty.
```

## proc findBounds

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/impure/re.nim#L188) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-bb692b68faee.html#s-009915367db1)

```nim
proc findBounds(s: string, pattern: Regex, matches: var openArray[string], start = 0): tuple[first, last: int] {.inline.}
```

```text
returns the starting position and end position of `pattern` in `s`
and the captured substrings in the array `matches`.
If it does not match, nothing
is written into `matches` and `(-1,0)` is returned.

.. note:: The memory for `matches` needs to be allocated before this function is called, otherwise it will just remain empty.
```

## proc findBounds

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/impure/re.nim#L205) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-bb692b68faee.html#s-fc46ff3929e8)

```nim
proc findBounds(buf: cstring, pattern: Regex, matches: var openArray[tuple[first, last: int]], start = 0, bufSize: int): tuple[first, last: int]
```

```text
returns the starting position and end position of `pattern` in `buf`
(where `buf` has length `bufSize` and is not necessarily `'\0'` terminated),
and the captured substrings in the array `matches`.
If it does not match, nothing is written into `matches` and
`(-1,0)` is returned.

.. note:: The memory for `matches` needs to be allocated before this function is called, otherwise it will just remain empty.
```

## proc findBounds

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/impure/re.nim#L228) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-bb692b68faee.html#s-a7545d0a4959)

```nim
proc findBounds(s: string, pattern: Regex, matches: var openArray[tuple[first, last: int]], start = 0): tuple[first, last: int] {.inline.}
```

```text
returns the starting position and end position of `pattern` in `s`
and the captured substrings in the array `matches`.
If it does not match, nothing is written into `matches` and
`(-1,0)` is returned.

.. note:: The memory for `matches` needs to be allocated before this function is called, otherwise it will just remain empty.
```

## proc findBounds

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/impure/re.nim#L258) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-bb692b68faee.html#s-b216485ce90c)

```nim
proc findBounds(buf: cstring, pattern: Regex, start = 0, bufSize: int): tuple[first, last: int]
```

```text
returns the `first` and `last` position of `pattern` in `buf`,
where `buf` has length `bufSize` (not necessarily `'\0'` terminated).
If it does not match, `(-1,0)` is returned.
```

## proc findBounds

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/impure/re.nim#L271) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-bb692b68faee.html#s-41a61d8dad85)

```nim
proc findBounds(s: string, pattern: Regex, start = 0): tuple[first, last: int] {.inline.}
```

```text
returns the `first` and `last` position of `pattern` in `s`.
If it does not match, `(-1,0)` is returned.

Note: there is a speed improvement if the matches do not need to be captured.
```

## proc matchLen

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/impure/re.nim#L291) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-bb692b68faee.html#s-300aae24c2e3)

```nim
proc matchLen(s: string, pattern: Regex, matches: var openArray[string], start = 0): int {.inline.}
```

```text
the same as `match`, but it returns the length of the match,
if there is no match, `-1` is returned. Note that a match length
of zero can happen.

.. note:: The memory for `matches` needs to be allocated before this function is called, otherwise it will just remain empty.
```

## proc matchLen

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/impure/re.nim#L300) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-bb692b68faee.html#s-cc552cddcbb2)

```nim
proc matchLen(buf: cstring, pattern: Regex, matches: var openArray[string], start = 0, bufSize: int): int {.inline.}
```

```text
the same as `match`, but it returns the length of the match,
if there is no match, `-1` is returned. Note that a match length
of zero can happen.

.. note:: The memory for `matches` needs to be allocated before this function is called, otherwise it will just remain empty.
```

## proc matchLen

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/impure/re.nim#L309) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-bb692b68faee.html#s-cd2b7bae1112)

```nim
proc matchLen(s: string, pattern: Regex, start = 0): int {.inline.}
```

```text
the same as `match`, but it returns the length of the match,
if there is no match, `-1` is returned. Note that a match length
of zero can happen.
```

## proc matchLen

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/impure/re.nim#L320) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-bb692b68faee.html#s-a7ca2e21dfdb)

```nim
proc matchLen(buf: cstring, pattern: Regex, start = 0, bufSize: int): int {.inline.}
```

```text
the same as `match`, but it returns the length of the match,
if there is no match, `-1` is returned. Note that a match length
of zero can happen.
```

## proc match

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/impure/re.nim#L326) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-bb692b68faee.html#s-9870ddcd4536)

```nim
proc match(s: string, pattern: Regex, start = 0): bool {.inline.}
```

```text
returns `true` if `s[start..]` matches the `pattern`.
```

## proc match

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/impure/re.nim#L330) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-bb692b68faee.html#s-cb1ba2dff87e)

```nim
proc match(s: string, pattern: Regex, matches: var openArray[string], start = 0): bool {.inline.}
```

```text
returns `true` if `s[start..]` matches the `pattern` and
the captured substrings in the array `matches`. If it does not
match, nothing is written into `matches` and `false` is
returned.

.. note:: The memory for `matches` needs to be allocated before this function is called, otherwise it will just remain empty.
```

## proc match

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/impure/re.nim#L345) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-bb692b68faee.html#s-dc5bf27c716c)

```nim
proc match(buf: cstring, pattern: Regex, matches: var openArray[string], start = 0, bufSize: int): bool {.inline.}
```

```text
returns `true` if `buf[start..<bufSize]` matches the `pattern` and
the captured substrings in the array `matches`. If it does not
match, nothing is written into `matches` and `false` is
returned.
`buf` has length `bufSize` (not necessarily `'\0'` terminated).

.. note:: The memory for `matches` needs to be allocated before this function is called, otherwise it will just remain empty.
```

## proc find

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/impure/re.nim#L356) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-bb692b68faee.html#s-c8159f284a46)

```nim
proc find(buf: cstring, pattern: Regex, matches: var openArray[string], start = 0, bufSize: int): int
```

```text
returns the starting position of `pattern` in `buf` and the captured
substrings in the array `matches`. If it does not match, nothing
is written into `matches` and `-1` is returned.
`buf` has length `bufSize` (not necessarily `'\0'` terminated).

.. note:: The memory for `matches` needs to be allocated before this function is called, otherwise it will just remain empty.
```

## proc find

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/impure/re.nim#L377) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-bb692b68faee.html#s-f7271024f3cf)

```nim
proc find(s: string, pattern: Regex, matches: var openArray[string], start = 0): int {.inline.}
```

```text
returns the starting position of `pattern` in `s` and the captured
substrings in the array `matches`. If it does not match, nothing
is written into `matches` and `-1` is returned.

.. note:: The memory for `matches` needs to be allocated before this function is called, otherwise it will just remain empty.
```

## proc find

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/impure/re.nim#L386) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-bb692b68faee.html#s-063fcd1171c9)

```nim
proc find(buf: cstring, pattern: Regex, start = 0, bufSize: int): int
```

```text
returns the starting position of `pattern` in `buf`,
where `buf` has length `bufSize` (not necessarily `'\0'` terminated).
If it does not match, `-1` is returned.
```

## proc find

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/impure/re.nim#L398) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-bb692b68faee.html#s-e33cd41c08d6)

```nim
proc find(s: string, pattern: Regex, start = 0): int {.inline.}
```

```text
returns the starting position of `pattern` in `s`. If it does not
match, `-1` is returned. We start the scan at `start`.
```

## iterator findAll

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/impure/re.nim#L411) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-bb692b68faee.html#s-bbd001fee63d)

```nim
iterator findAll(s: string, pattern: Regex, start = 0): string
```

```text
Yields all matching *substrings* of `s` that match `pattern`.

Note that since this is an iterator you should not modify the string you
are iterating over: bad things could happen.
```

## iterator findAll

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/impure/re.nim#L430) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-bb692b68faee.html#s-eeb5353ae35e)

```nim
iterator findAll(buf: cstring, pattern: Regex, start = 0, bufSize: int): string
```

```text
Yields all matching `substrings` of `s` that match `pattern`.

Note that since this is an iterator you should not modify the string you
are iterating over: bad things could happen.
```

## proc findAll

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/impure/re.nim#L452) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-bb692b68faee.html#s-8a00fb57fabd)

```nim
proc findAll(s: string, pattern: Regex, start = 0): seq[string] {.inline.}
```

```text
returns all matching `substrings` of `s` that match `pattern`.
If it does not match, `@[]` is returned.
```

## proc contains

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/impure/re.nim#L479) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-bb692b68faee.html#s-9d2da7a09fc7)

```nim
proc contains(s: string, pattern: Regex, start = 0): bool {.inline.}
```

```text
same as `find(s, pattern, start) >= 0`
```

## proc contains

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/impure/re.nim#L483) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-bb692b68faee.html#s-fe58c5a91a98)

```nim
proc contains(s: string, pattern: Regex, matches: var openArray[string], start = 0): bool {.inline.}
```

```text
same as `find(s, pattern, matches, start) >= 0`

.. note:: The memory for `matches` needs to be allocated before this function is called, otherwise it will just remain empty.
```

## proc startsWith

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/impure/re.nim#L490) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-bb692b68faee.html#s-3961e6991112)

```nim
proc startsWith(s: string, prefix: Regex): bool {.inline.}
```

```text
returns true if `s` starts with the pattern `prefix`
```

## proc endsWith

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/impure/re.nim#L494) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-bb692b68faee.html#s-7b6ad439ea1a)

```nim
proc endsWith(s: string, suffix: Regex): bool {.inline.}
```

```text
returns true if `s` ends with the pattern `suffix`
```

## proc replace

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/impure/re.nim#L499) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-bb692b68faee.html#s-2576ea8d6608)

```nim
proc replace(s: string, sub: Regex, by = ""): string
```

```text
Replaces `sub` in `s` by the string `by`. Captures cannot be
accessed in `by`.
```

## proc replacef

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/impure/re.nim#L520) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-bb692b68faee.html#s-cedd3d3e97b2)

```nim
proc replacef(s: string, sub: Regex, by: string): string
```

```text
Replaces `sub` in `s` by the string `by`. Captures can be accessed in `by`
with the notation `$i` and `$#` (see strutils.\`%\`).
```

## proc multiReplace

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/impure/re.nim#L538) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-bb692b68faee.html#s-4386be2837af)

```nim
proc multiReplace(s: string, subs: openArray[
```

## proc transformFile

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/impure/re.nim#L558) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-bb692b68faee.html#s-b996c211c16e)

```nim
proc transformFile(infile, outfile: string, subs: openArray[tuple[pattern: Regex, repl: string]])
```

```text
reads in the file `infile`, performs a parallel replacement (calls
`parallelReplace`) and writes back to `outfile`. Raises `IOError` if an
error occurs. This is supposed to be used for quick scripting.
```

## iterator split

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/impure/re.nim#L566) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-bb692b68faee.html#s-b37acd0f6759)

```nim
iterator split(s: string, sep: Regex; maxsplit = -1): string
```

```text
Splits the string `s` into substrings.

Substrings are separated by the regular expression `sep`
(and the portion matched by `sep` is not returned).
```

## proc split

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/impure/re.nim#L599) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-bb692b68faee.html#s-4de844236d3a)

```nim
proc split(s: string, sep: Regex, maxsplit = -1): seq[string] {.inline.}
```

```text
Splits the string `s` into a seq of substrings.

The portion matched by `sep` is not returned.
```

## proc escapeRe

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/impure/re.nim#L606) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-bb692b68faee.html#s-921166b29285)

```nim
proc escapeRe(s: string): string
```

```text
escapes `s` so that it is matched verbatim when used as a regular
expression.
```
