# std/re — std 2.2.4

[Version index](https://nimble.eu.org/docs/std/2.2.4/index.md) · [Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/impure/re.nim) · source extraction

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

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/impure/re.nim#L45) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-bb692b68faee.html#s-04c24a8c1c7d)

```nim
const MaxSubpatterns = 20
```

```text
defines the maximum number of subpatterns that can be captured.
This limit still exists for `replacef` and `parallelReplace`.
```

## type RegexFlag

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/impure/re.nim#L50) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-bb692b68faee.html#s-10bf7ca16232)

```nim
type RegexFlag = enum
```

```text
options for regular expressions
```

## type Regex

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/impure/re.nim#L62) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-bb692b68faee.html#s-43e2d6c93c8f)

```nim
type Regex = ref RegexDesc
```

```text
a compiled regular expression
```

## type RegexError

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/impure/re.nim#L64) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-bb692b68faee.html#s-e2982efd98e0)

```nim
type RegexError = object of ValueError
```

```text
is raised if the pattern is no valid regular expression.
```

## proc re

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/impure/re.nim#L101) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-bb692b68faee.html#s-f8339e01a5e6)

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

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/impure/re.nim#L126) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-bb692b68faee.html#s-f12464ab28a3)

```nim
proc rex(s: string, flags = {reStudy, reExtended}): Regex
```

```text
Constructor for extended regular expressions.

The extended means that comments starting with `#` and
whitespace are ignored.
```

## const MaxReBufSize

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/impure/re.nim#L157) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-bb692b68faee.html#s-d69e13c71fcb)

```nim
const MaxReBufSize = high(cint)
```

```text
Maximum PCRE (API 1) buffer start/size equal to `high(cint)`, which even
for 64-bit systems can be either 2`31`:sup:-1 or 2`63`:sup:-1.
```

## proc findBounds

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/impure/re.nim#L161) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-bb692b68faee.html#s-1193ae812315)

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

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/impure/re.nim#L184) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-bb692b68faee.html#s-c864ebfb4a31)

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

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/impure/re.nim#L201) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-bb692b68faee.html#s-4bbf2d498a38)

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

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/impure/re.nim#L224) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-bb692b68faee.html#s-6a0dbeb7d5b8)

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

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/impure/re.nim#L254) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-bb692b68faee.html#s-6b79cb08dd6f)

```nim
proc findBounds(buf: cstring, pattern: Regex, start = 0, bufSize: int): tuple[first, last: int]
```

```text
returns the `first` and `last` position of `pattern` in `buf`,
where `buf` has length `bufSize` (not necessarily `'\0'` terminated).
If it does not match, `(-1,0)` is returned.
```

## proc findBounds

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/impure/re.nim#L267) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-bb692b68faee.html#s-ab2e7d70343f)

```nim
proc findBounds(s: string, pattern: Regex, start = 0): tuple[first, last: int] {.inline.}
```

```text
returns the `first` and `last` position of `pattern` in `s`.
If it does not match, `(-1,0)` is returned.

Note: there is a speed improvement if the matches do not need to be captured.
```

## proc matchLen

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/impure/re.nim#L287) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-bb692b68faee.html#s-0501c3cf1bfd)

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

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/impure/re.nim#L296) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-bb692b68faee.html#s-fd32a6595b9e)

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

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/impure/re.nim#L305) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-bb692b68faee.html#s-933e4f47215f)

```nim
proc matchLen(s: string, pattern: Regex, start = 0): int {.inline.}
```

```text
the same as `match`, but it returns the length of the match,
if there is no match, `-1` is returned. Note that a match length
of zero can happen.
```

## proc matchLen

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/impure/re.nim#L316) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-bb692b68faee.html#s-9b30a2823beb)

```nim
proc matchLen(buf: cstring, pattern: Regex, start = 0, bufSize: int): int {.inline.}
```

```text
the same as `match`, but it returns the length of the match,
if there is no match, `-1` is returned. Note that a match length
of zero can happen.
```

## proc match

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/impure/re.nim#L322) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-bb692b68faee.html#s-53f08ee2a9fe)

```nim
proc match(s: string, pattern: Regex, start = 0): bool {.inline.}
```

```text
returns `true` if `s[start..]` matches the `pattern`.
```

## proc match

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/impure/re.nim#L326) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-bb692b68faee.html#s-550a103ff538)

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

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/impure/re.nim#L341) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-bb692b68faee.html#s-c3f680a64424)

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

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/impure/re.nim#L352) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-bb692b68faee.html#s-8470947e8614)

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

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/impure/re.nim#L373) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-bb692b68faee.html#s-dad205271eae)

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

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/impure/re.nim#L382) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-bb692b68faee.html#s-8e433b7dac04)

```nim
proc find(buf: cstring, pattern: Regex, start = 0, bufSize: int): int
```

```text
returns the starting position of `pattern` in `buf`,
where `buf` has length `bufSize` (not necessarily `'\0'` terminated).
If it does not match, `-1` is returned.
```

## proc find

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/impure/re.nim#L394) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-bb692b68faee.html#s-5f9e792052e6)

```nim
proc find(s: string, pattern: Regex, start = 0): int {.inline.}
```

```text
returns the starting position of `pattern` in `s`. If it does not
match, `-1` is returned. We start the scan at `start`.
```

## iterator findAll

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/impure/re.nim#L407) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-bb692b68faee.html#s-495dba5a9da6)

```nim
iterator findAll(s: string, pattern: Regex, start = 0): string
```

```text
Yields all matching *substrings* of `s` that match `pattern`.

Note that since this is an iterator you should not modify the string you
are iterating over: bad things could happen.
```

## iterator findAll

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/impure/re.nim#L426) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-bb692b68faee.html#s-34dd636306b4)

```nim
iterator findAll(buf: cstring, pattern: Regex, start = 0, bufSize: int): string
```

```text
Yields all matching `substrings` of `s` that match `pattern`.

Note that since this is an iterator you should not modify the string you
are iterating over: bad things could happen.
```

## proc findAll

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/impure/re.nim#L447) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-bb692b68faee.html#s-8595dbf60999)

```nim
proc findAll(s: string, pattern: Regex, start = 0): seq[string] {.inline.}
```

```text
returns all matching `substrings` of `s` that match `pattern`.
If it does not match, `@[]` is returned.
```

## proc contains

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/impure/re.nim#L474) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-bb692b68faee.html#s-267263b7255c)

```nim
proc contains(s: string, pattern: Regex, start = 0): bool {.inline.}
```

```text
same as `find(s, pattern, start) >= 0`
```

## proc contains

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/impure/re.nim#L478) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-bb692b68faee.html#s-299d3207c576)

```nim
proc contains(s: string, pattern: Regex, matches: var openArray[string], start = 0): bool {.inline.}
```

```text
same as `find(s, pattern, matches, start) >= 0`

.. note:: The memory for `matches` needs to be allocated before this function is called, otherwise it will just remain empty.
```

## proc startsWith

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/impure/re.nim#L485) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-bb692b68faee.html#s-1395d01c167f)

```nim
proc startsWith(s: string, prefix: Regex): bool {.inline.}
```

```text
returns true if `s` starts with the pattern `prefix`
```

## proc endsWith

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/impure/re.nim#L489) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-bb692b68faee.html#s-b3cd169cefbb)

```nim
proc endsWith(s: string, suffix: Regex): bool {.inline.}
```

```text
returns true if `s` ends with the pattern `suffix`
```

## proc replace

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/impure/re.nim#L494) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-bb692b68faee.html#s-4e3a9730d02b)

```nim
proc replace(s: string, sub: Regex, by = ""): string
```

```text
Replaces `sub` in `s` by the string `by`. Captures cannot be
accessed in `by`.
```

## proc replacef

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/impure/re.nim#L515) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-bb692b68faee.html#s-37f340862ad6)

```nim
proc replacef(s: string, sub: Regex, by: string): string
```

```text
Replaces `sub` in `s` by the string `by`. Captures can be accessed in `by`
with the notation `$i` and `$#` (see strutils.\`%\`).
```

## proc multiReplace

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/impure/re.nim#L533) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-bb692b68faee.html#s-a81d780d7f28)

```nim
proc multiReplace(s: string, subs: openArray[
```

## proc transformFile

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/impure/re.nim#L553) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-bb692b68faee.html#s-3b8f36f47261)

```nim
proc transformFile(infile, outfile: string, subs: openArray[tuple[pattern: Regex, repl: string]])
```

```text
reads in the file `infile`, performs a parallel replacement (calls
`parallelReplace`) and writes back to `outfile`. Raises `IOError` if an
error occurs. This is supposed to be used for quick scripting.
```

## iterator split

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/impure/re.nim#L561) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-bb692b68faee.html#s-8dbe88e90af4)

```nim
iterator split(s: string, sep: Regex; maxsplit = -1): string
```

```text
Splits the string `s` into substrings.

Substrings are separated by the regular expression `sep`
(and the portion matched by `sep` is not returned).
```

## proc split

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/impure/re.nim#L594) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-bb692b68faee.html#s-ef389f3f4545)

```nim
proc split(s: string, sep: Regex, maxsplit = -1): seq[string] {.inline.}
```

```text
Splits the string `s` into a seq of substrings.

The portion matched by `sep` is not returned.
```

## proc escapeRe

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/impure/re.nim#L601) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-bb692b68faee.html#s-ddfd072c3f99)

```nim
proc escapeRe(s: string): string
```

```text
escapes `s` so that it is matched verbatim when used as a regular
expression.
```
