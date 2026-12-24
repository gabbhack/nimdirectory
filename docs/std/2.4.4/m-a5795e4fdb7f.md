# std/jsre — std 2.4.4

[Version index](https://nimble.eu.org/docs/std/2.4.4/index.md) · [Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jsre.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## Example

```nim
import std/jsre

let jsregex: RegExp = newRegExp(r"bc$", r"i")
assert jsregex in r"abc"
assert jsregex notin r"abcd"
assert "xabc".contains jsregex
```

## type RegExp

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jsre.nim#L6) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-a5795e4fdb7f.html#s-bfb2798ecb5b)

```nim
type RegExp = ref object of JsRoot
  flags*: cstring
  dotAll*: bool
  global*: bool
  ignoreCase*: bool
  multiline*: bool
  source*: cstring
  sticky*: bool
  unicode*: bool
  lastIndex*: cint
  input*: cstring
  lastMatch*: cstring
  lastParen*: cstring
  leftContext*: cstring
  rightContext*: cstring
  hasIndices*: bool
```

```text
Regular Expressions for JavaScript target.
See https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp
```

## func newRegExp

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jsre.nim#L26) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-a5795e4fdb7f.html#s-dafa2000fdaa)

```nim
func newRegExp(pattern: cstring; flags: cstring): RegExp {.importjs: "new RegExp(@)".}
```

```text
Creates a new RegExp object.
```

## func newRegExp

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jsre.nim#L29) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-a5795e4fdb7f.html#s-e02f52f98d3c)

```nim
func newRegExp(pattern: cstring): RegExp {.importjs: "new RegExp(@)".}
```

## func compile

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jsre.nim#L31) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-a5795e4fdb7f.html#s-29d2f47fec90)

```nim
func compile(self: RegExp; pattern: cstring; flags: cstring) {.importjs: "#.compile(@)".}
```

```text
Recompiles a regular expression during execution of a script.
```

## func replace

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jsre.nim#L34) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-a5795e4fdb7f.html#s-57da45a722e5)

```nim
func replace(pattern: cstring; self: RegExp; replacement: cstring): cstring {.importjs: "#.replace(#, #)".}
```

```text
Returns a new string with some or all matches of a pattern replaced by given replacement
```

## func replace

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jsre.nim#L37) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-a5795e4fdb7f.html#s-3eae5206a2c7)

```nim
func replace(pattern: cstring, self: RegExp, cb: proc (args: varargs[cstring]): cstring): cstring {.importcpp.}
```

```text
Returns a new string with some or all matches of a pattern replaced by given callback function
```

## func split

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jsre.nim#L40) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-a5795e4fdb7f.html#s-1e56a173e0d2)

```nim
func split(pattern: cstring; self: RegExp): seq[cstring] {.importjs: "(#.split(#) || [])".}
```

```text
Divides a string into an ordered list of substrings and returns the array
```

## func match

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jsre.nim#L43) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-a5795e4fdb7f.html#s-9d50ba51129a)

```nim
func match(pattern: cstring; self: RegExp): seq[cstring] {.importjs: "(#.match(#) || [])".}
```

```text
Returns an array of matches of a RegExp against given string
```

## func exec

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jsre.nim#L46) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-a5795e4fdb7f.html#s-ade4c968e9c0)

```nim
func exec(self: RegExp; pattern: cstring): seq[cstring] {.importjs: "(#.exec(#) || [])".}
```

```text
Executes a search for a match in its string parameter.
```

## func toCstring

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jsre.nim#L49) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-a5795e4fdb7f.html#s-9ba54b89c3ee)

```nim
func toCstring(self: RegExp): cstring {.importjs: "#.toString()".}
```

```text
Returns a string representing the RegExp object.
```

## func $

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jsre.nim#L52) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-a5795e4fdb7f.html#s-eab01cd7eb56)

```nim
func `$`(self: RegExp): string
```

## func contains

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jsre.nim#L54) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-a5795e4fdb7f.html#s-e4e161d3f06f)

```nim
func contains(pattern: cstring; self: RegExp): bool
```

```text
Tests for a substring match in its string parameter.
```

## func startsWith

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jsre.nim#L63) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-a5795e4fdb7f.html#s-b4eb0d6d121b)

```nim
func startsWith(pattern: cstring; self: RegExp): bool
```

```text
Tests if string starts with given RegExp
```

## func endsWith

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jsre.nim#L70) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-a5795e4fdb7f.html#s-33405777ffe3)

```nim
func endsWith(pattern: cstring; self: RegExp): bool
```

```text
Tests if string ends with given RegExp
```
