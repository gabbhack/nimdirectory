# testsuite/results/tifdef\_in\_class — c2nim 0.9.18

[Version index](https://nimble.eu.org/docs/c2nim/0.9.18/index.md) · [Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/tifdef_in_class.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type failClass1

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/tifdef_in_class.nim#L2) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-cfc0a2c1b67c.html#s-6b8ad1c1c9b3)

```nim
type failClass1 {.bycopy.} = object
  tmpI*: cint
  atLeastSkipThis*: cint
```

## proc someProc

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/tifdef_in_class.nim#L8) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-cfc0a2c1b67c.html#s-06a1c0900da2)

```nim
proc someProc(this: var failClass1; x: cint)
```

## type failClass2

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/tifdef_in_class.nim#L10) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-cfc0a2c1b67c.html#s-ef262b86e27d)

```nim
type failClass2 {.bycopy.} = object
  tmpI*: cint
  myfield*: pointer
```

## const myconst

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/tifdef_in_class.nim#L17) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-cfc0a2c1b67c.html#s-60a8ec30e55d)

```nim
const myconst = 122
```
