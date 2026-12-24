# testsuite/results/constructorcall — c2nim 0.9.18

[Version index](https://nimble.eu.org/docs/c2nim/0.9.18/index.md) · [Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/constructorcall.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type foo

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/constructorcall.nim#L3) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-daabe11adf8b.html#s-64e1d5c51cbe)

```nim
type foo {.bycopy.} = object
  val*: cint
```

## proc constructfoo

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/constructorcall.nim#L7) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-daabe11adf8b.html#s-4758d483785f)

```nim
proc constructfoo(i: cint): foo {.constructor.}
```

## proc bar

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/constructorcall.nim#L8) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-daabe11adf8b.html#s-64627c946b87)

```nim
proc bar(f: foo = constructfoo(0)): cint
```

## proc bar

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/constructorcall.nim#L11) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-daabe11adf8b.html#s-20eb47531d9f)

```nim
proc bar(f: fooBar = constructfooBar(0)): cint
```

## type ConsInitList

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/constructorcall.nim#L13) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-daabe11adf8b.html#s-397141f35f77)

```nim
type ConsInitList {.bycopy.} = object of foo
```

## proc constructConsInitList

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/constructorcall.nim#L16) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-daabe11adf8b.html#s-f5360dd0fbd9)

```nim
proc constructConsInitList(i: cint): ConsInitList {.constructor.}
```
