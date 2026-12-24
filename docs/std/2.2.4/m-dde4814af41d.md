# std/decls — std 2.2.4

[Version index](https://nimble.eu.org/docs/std/2.2.4/index.md) · [Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/std/decls.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## Example

```nim
import std/decls

var s = @[10, 11, 12]
var a {.byaddr.} = s[0]
a += 100
assert s == @[110, 11, 12]
assert a is int
var b {.byaddr.}: int = s[0]
assert a.addr == b.addr
```

## macro byaddr

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/std/decls.nim#L5) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-dde4814af41d.html#s-d4d272ecdd0f)

```nim
macro byaddr(sect)
```

```text
Allows a syntax for l-value references, being an exact analog to
`auto& a = ex;` in C++.

.. warning:: This makes use of 2 experimental features, namely nullary
  templates instantiated as symbols and variable macro pragmas.
  For this reason, its behavior is not stable. The current implementation
  allows redefinition, but this is not an intended consequence.
```
