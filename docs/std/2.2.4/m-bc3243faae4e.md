# std/nre — std 2.2.4

[Version index](https://nimble.eu.org/docs/std/2.2.4/index.md) · [Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/impure/nre.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## Example

```nim
import std/nre

# either `import std/nre except toSeq` or fully qualify `sequtils.toSeq`:
import std/sequtils
iterator iota(n: int): int =
  for i in 0..<n: yield i
assert sequtils.toSeq(iota(3)) == @[0, 1, 2]
```

## type RegexDesc

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/impure/nre.nim#L77) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-bc3243faae4e.html#s-a61cfbd75913)

```nim
type RegexDesc = object
  pattern*: string
```

## type Regex

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/impure/nre.nim#L84) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-bc3243faae4e.html#s-e2a8b7ec4a53)

```nim
type Regex = ref RegexDesc
```

```text
Represents the pattern that things are matched against, constructed with
`re(string)`. Examples: `re"foo"`, `re(r"(*ANYCRLF)(?x)foo #
comment".`

`pattern: string`
:   the string that was used to create the pattern. For details on how
    to write a pattern, please see `the official PCRE pattern
    documentation.
    <https://www.pcre.org/original/doc/html/pcrepattern.html>`_

`captureCount: int`
:   the number of captures that the pattern has.

`captureNameId: Table[string, int]`
:   a table from the capture names to their numeric id.


Options
.......

The following options may appear anywhere in the pattern, and they affect
the rest of it.

-  `(?i)` - case insensitive
-  `(?m)` - multi-line: `^` and `$` match the beginning and end of
   lines, not of the subject string
-  `(?s)` - `.` also matches newline (*dotall*)
-  `(?U)` - expressions are not greedy by default. `?` can be added
   to a qualifier to make it greedy
-  `(?x)` - whitespace and comments (`#`) are ignored (*extended*)
-  `(?X)` - character escapes without special meaning (`\w` vs.
   `\a`) are errors (*extra*)

One or a combination of these options may appear only at the beginning
of the pattern:

-  `(*UTF8)` - treat both the pattern and subject as UTF-8
-  `(*UCP)` - Unicode character properties; `\w` matches `я`
-  `(*U)` - a combination of the two options above
-  `(*FIRSTLINE*)` - fails if there is not a match on the first line
-  `(*NO_AUTO_CAPTURE)` - turn off auto-capture for groups;
   `(?<name>...)` can be used to capture
-  `(*CR)` - newlines are separated by `\r`
-  `(*LF)` - newlines are separated by `\n` (UNIX default)
-  `(*CRLF)` - newlines are separated by `\r\n` (Windows default)
-  `(*ANYCRLF)` - newlines are separated by any of the above
-  `(*ANY)` - newlines are separated by any of the above and Unicode
   newlines:

    single characters VT (vertical tab, U+000B), FF (form feed, U+000C),
    NEL (next line, U+0085), LS (line separator, U+2028), and PS
    (paragraph separator, U+2029). For the 8-bit library, the last two
    are recognized only in UTF-8 mode.
    —  man pcre

-  `(*JAVASCRIPT_COMPAT)` - JavaScript compatibility
-  `(*NO_STUDY)` - turn off studying; study is enabled by default

For more details on the leading option groups, see the `Option
Setting <https://man7.org/linux/man-pages/man3/pcresyntax.3.html#OPTION_SETTING>`_
and the `Newline
Convention <https://man7.org/linux/man-pages/man3/pcresyntax.3.html#NEWLINE_CONVENTION>`_
sections of the `PCRE syntax
manual <https://man7.org/linux/man-pages/man3/pcresyntax.3.html>`_.

Some of these options are not part of PCRE and are converted by nre
into PCRE flags. These include `NEVER_UTF`, `ANCHORED`,
`DOLLAR_ENDONLY`, `FIRSTLINE`, `NO_AUTO_CAPTURE`,
`JAVASCRIPT_COMPAT`, `U`, `NO_STUDY`. In other PCRE wrappers, you
will need to pass these as separate flags to PCRE.
```

## type RegexMatch

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/impure/nre.nim#L156) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-bc3243faae4e.html#s-f8cb95230757)

```nim
type RegexMatch = object
  pattern*: Regex
  str*: string
```

```text
Usually seen as Option[RegexMatch], it represents the result of an
execution. On failure, it is none, on success, it is some.

`pattern: Regex`
:   the pattern that is being matched

`str: string`
:   the string that was matched against

`captures[]: string`
:   the string value of whatever was captured at that id. If the value
    is invalid, then behavior is undefined. If the id is `-1`, then
    the whole match is returned. If the given capture was not matched,
    `nil` is returned. See examples for `match`.

`captureBounds[]: HSlice[int, int]`
:   gets the bounds of the given capture according to the same rules as
    the above. If the capture is not filled, then `None` is returned.
    The bounds are both inclusive.  See examples for `match`.

`match: string`
:   the full text of the match.

`matchBounds: HSlice[int, int]`
:   the bounds of the match, as in `captureBounds[]`

`(captureBounds|captures).toTable`
:   returns a table with each named capture as a key.

`(captureBounds|captures).toSeq`
:   returns all the captures by their number.

`$: string`
:   same as `match`
```

## type Captures

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/impure/nre.nim#L198) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-bc3243faae4e.html#s-b73858f69f90)

```nim
type Captures = distinct RegexMatch
```

## type CaptureBounds

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/impure/nre.nim#L199) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-bc3243faae4e.html#s-cd1dab32aa33)

```nim
type CaptureBounds = distinct RegexMatch
```

## type RegexError

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/impure/nre.nim#L201) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-bc3243faae4e.html#s-1122bf1b29e7)

```nim
type RegexError = ref object of CatchableError
```

## type RegexInternalError

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/impure/nre.nim#L203) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-bc3243faae4e.html#s-c73621eefa62)

```nim
type RegexInternalError = ref object of RegexError
```

```text
Internal error in the module, this probably means that there is a bug
```

## type InvalidUnicodeError

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/impure/nre.nim#L206) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-bc3243faae4e.html#s-cacf8b5f8779)

```nim
type InvalidUnicodeError = ref object of RegexError
  pos*: int
```

```text
Thrown when matching fails due to invalid unicode in strings
```

## type SyntaxError

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/impure/nre.nim#L210) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-bc3243faae4e.html#s-25d6b60b7e28)

```nim
type SyntaxError = ref object of RegexError
  pos*: int
  pattern*: string
```

```text
Thrown when there is a syntax error in the
regular expression string passed in
```

## type StudyError

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/impure/nre.nim#L216) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-bc3243faae4e.html#s-38a06264d47f)

```nim
type StudyError = ref object of RegexError
```

```text
Thrown when studying the regular expression fails
for whatever reason. The message contains the error
code.
```

## proc captureCount

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/impure/nre.nim#L301) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-bc3243faae4e.html#s-8cf5dec4dafd)

```nim
proc captureCount(pattern: Regex): int
```

## proc captureNameId

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/impure/nre.nim#L304) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-bc3243faae4e.html#s-98461872023d)

```nim
proc captureNameId(pattern: Regex): Table[string, int]
```

## func captureBounds

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/impure/nre.nim#L329) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-bc3243faae4e.html#s-29d02d091386)

```nim
func captureBounds(pattern: RegexMatch): CaptureBounds
```

## func captures

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/impure/nre.nim#L331) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-bc3243faae4e.html#s-1f03dbb022a8)

```nim
func captures(pattern: RegexMatch): Captures
```

## func contains

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/impure/nre.nim#L333) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-bc3243faae4e.html#s-828ed5980ce4)

```nim
func contains(pattern: CaptureBounds, i: int): bool
```

## func contains

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/impure/nre.nim#L337) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-bc3243faae4e.html#s-e4f285eb4a8e)

```nim
func contains(pattern: Captures, i: int): bool
```

## func \[\]

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/impure/nre.nim#L340) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-bc3243faae4e.html#s-6413405b7722)

```nim
func `[]`(pattern: CaptureBounds, i: int): HSlice[int, int]
```

## func \[\]

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/impure/nre.nim#L348) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-bc3243faae4e.html#s-fe7b26d0241a)

```nim
func `[]`(pattern: Captures, i: int): string
```

## func match

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/impure/nre.nim#L354) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-bc3243faae4e.html#s-5b8ab94464ce)

```nim
func match(pattern: RegexMatch): string
```

## func matchBounds

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/impure/nre.nim#L357) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-bc3243faae4e.html#s-be97c567c008)

```nim
func matchBounds(pattern: RegexMatch): HSlice[int, int]
```

## func contains

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/impure/nre.nim#L360) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-bc3243faae4e.html#s-47a12598d0e9)

```nim
func contains(pattern: CaptureBounds, name: string): bool
```

## func contains

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/impure/nre.nim#L367) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-bc3243faae4e.html#s-9d913097436a)

```nim
func contains(pattern: Captures, name: string): bool
```

## func \[\]

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/impure/nre.nim#L374) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-bc3243faae4e.html#s-0933c20c93cf)

```nim
func `[]`(pattern: CaptureBounds, name: string): HSlice[int, int]
```

## func \[\]

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/impure/nre.nim#L380) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-bc3243faae4e.html#s-baab5e1a1652)

```nim
func `[]`(pattern: Captures, name: string): string
```

## func toTable

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/impure/nre.nim#L391) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-bc3243faae4e.html#s-68c22b0130b6)

```nim
func toTable(pattern: Captures): Table[string, string]
```

## func toTable

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/impure/nre.nim#L395) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-bc3243faae4e.html#s-d841af3a5c6e)

```nim
func toTable(pattern: CaptureBounds): Table[string, HSlice[int, int]]
```

## iterator items

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/impure/nre.nim#L410) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-bc3243faae4e.html#s-18f89b53a1c3)

```nim
iterator items(pattern: CaptureBounds, default = none(HSlice[int, int])): Option[HSlice[int, int]]
```

## iterator items

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/impure/nre.nim#L414) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-bc3243faae4e.html#s-0b9bb6e5c981)

```nim
iterator items(pattern: Captures, default: Option[string] = none(string)): Option[string]
```

## proc toSeq

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/impure/nre.nim#L418) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-bc3243faae4e.html#s-ab96aec586bc)

```nim
proc toSeq(pattern: CaptureBounds, default = none(HSlice[int, int])): seq[Option[HSlice[int, int]]]
```

## proc toSeq

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/impure/nre.nim#L423) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-bc3243faae4e.html#s-03ece49decd4)

```nim
proc toSeq(pattern: Captures, default: Option[string] = none(string)): seq[Option[string]]
```

## proc $

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/impure/nre.nim#L428) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-bc3243faae4e.html#s-af8ab6b11a5c)

```nim
proc `$`(pattern: RegexMatch): string
```

## proc ==

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/impure/nre.nim#L431) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-bc3243faae4e.html#s-9dfc01fb4881)

```nim
proc `==`(a, b: Regex): bool
```

## proc ==

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/impure/nre.nim#L439) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-bc3243faae4e.html#s-ecb31cf9c693)

```nim
proc `==`(a, b: RegexMatch): bool
```

## proc re

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/impure/nre.nim#L498) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-bc3243faae4e.html#s-81d764237305)

```nim
proc re(pattern: string): Regex
```

## proc match

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/impure/nre.nim#L541) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-bc3243faae4e.html#s-cddcdf96e17a)

```nim
proc match(str: string, pattern: Regex, start = 0, endpos = int.high): Option[RegexMatch]
```

```text
Like `find(...)<#find,string,Regex,int>`_, but anchored to the start of the
string.
```

## iterator findIter

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/impure/nre.nim#L558) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-bc3243faae4e.html#s-c0aa4c530055)

```nim
iterator findIter(str: string, pattern: Regex, start = 0, endpos = int.high): RegexMatch
```

```text
Works the same as `find(...)<#find,string,Regex,int>`_, but finds every
non-overlapping match:
```

## proc find

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/impure/nre.nim#L609) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-bc3243faae4e.html#s-908ac905252b)

```nim
proc find(str: string, pattern: Regex, start = 0, endpos = int.high): Option[RegexMatch]
```

```text
Finds the given pattern in the string between the end and start
positions.

`start`
:   The start point at which to start matching. `|abc` is `0`;
    `a|bc` is `1`

`endpos`
:   The maximum index for a match; `int.high` means the end of the
    string, otherwise it’s an inclusive upper bound.
```

## proc findAll

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/impure/nre.nim#L622) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-bc3243faae4e.html#s-e44b083551e5)

```nim
proc findAll(str: string, pattern: Regex, start = 0, endpos = int.high): seq[string]
```

## proc contains

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/impure/nre.nim#L627) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-bc3243faae4e.html#s-d326f13ca7d9)

```nim
proc contains(str: string, pattern: Regex, start = 0, endpos = int.high): bool
```

```text
Determine if the string contains the given pattern between the end and
start positions:
This function is equivalent to `isSome(str.find(pattern, start, endpos))`.
```

## proc split

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/impure/nre.nim#L638) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-bc3243faae4e.html#s-7392eed4cd05)

```nim
proc split(str: string, pattern: Regex, maxSplit = -1, start = 0): seq[string]
```

```text
Splits the string with the given regex. This works according to the
rules that Perl and Javascript use.

`start` behaves the same as in `find(...)<#find,string,Regex,int>`_.
```

## proc replace

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/impure/nre.nim#L717) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-bc3243faae4e.html#s-d9e61db20fdc)

```nim
proc replace(str: string, pattern: Regex, subproc: proc (match: RegexMatch): string): string
```

```text
Replaces each match of Regex in the string with `subproc`, which should
never be or return `nil`.

If `subproc` is a `proc (RegexMatch): string`, then it is executed with
each match and the return value is the replacement value.

If `subproc` is a `proc (string): string`, then it is executed with the
full text of the match and the return value is the replacement value.

If `subproc` is a string, the syntax is as follows:

-  `$$` - literal `$`
-  `$123` - capture number `123`
-  `$foo` - named capture `foo`
-  `${foo}` - same as above
-  `$1$#` - first and second captures
-  `$#` - first capture
-  `$0` - full match

If a given capture is missing, `IndexDefect` thrown for un-named captures
and `KeyError` for named captures.
```

## proc replace

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/impure/nre.nim#L742) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-bc3243faae4e.html#s-4e5f3691e69a)

```nim
proc replace(str: string, pattern: Regex, subproc: proc (match: string): string): string
```

## proc replace

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/impure/nre.nim#L746) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-bc3243faae4e.html#s-554221d0da0b)

```nim
proc replace(str: string, pattern: Regex, sub: string): string
```

## proc escapeRe

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/impure/nre.nim#L751) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-bc3243faae4e.html#s-d25df7de334a)

```nim
proc escapeRe(str: string): string {.gcsafe.}
```

```text
Escapes the string so it doesn't match any special characters.
Incompatible with the Extra flag (`X`).

Escaped char: `\ + * ? [ ^ ] $ ( ) { } = ! < > | : -`
```
