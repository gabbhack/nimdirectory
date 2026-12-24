# testsuite/results/removeduplicates — c2nim devel

[Version index](https://nimble.eu.org/docs/c2nim/devel/index.md) · [Source](https://github.com/nim-lang/c2nim/blob/f063b884131d062f5da367fa4e112129aa87e5e7/testsuite/results/removeduplicates.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type Test

[Source](https://github.com/nim-lang/c2nim/blob/f063b884131d062f5da367fa4e112129aa87e5e7/testsuite/results/removeduplicates.nim#L2) · [Declaration](https://nimble.eu.org/docs/c2nim/devel/m-b79cdc83ee01.html#s-6dcddd552d7f)

```nim
type Test {.importcpp: "Test", header: "removeduplicates.hpp", bycopy.} = object
```

## proc cvptr

[Source](https://github.com/nim-lang/c2nim/blob/f063b884131d062f5da367fa4e112129aa87e5e7/testsuite/results/removeduplicates.nim#L5) · [Declaration](https://nimble.eu.org/docs/c2nim/devel/m-b79cdc83ee01.html#s-5c4af04cc1d3)

```nim
proc cvptr(this: var Test; idx: ptr cint): cstring {.importcpp: "cvptr", header: "removeduplicates.hpp".}
```

## proc cvptr

[Source](https://github.com/nim-lang/c2nim/blob/f063b884131d062f5da367fa4e112129aa87e5e7/testsuite/results/removeduplicates.nim#L7) · [Declaration](https://nimble.eu.org/docs/c2nim/devel/m-b79cdc83ee01.html#s-1661abaa8e65)

```nim
proc cvptr(this: Test; idx: ptr cint): cstring {.noSideEffect, importcpp: "cvptr", header: "removeduplicates.hpp".}
```
