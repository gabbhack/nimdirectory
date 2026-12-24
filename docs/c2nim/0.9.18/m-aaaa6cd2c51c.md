# testsuite/results/skipsection — c2nim 0.9.18

[Version index](https://nimble.eu.org/docs/c2nim/0.9.18/index.md) · [Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/skipsection.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## const thisShouldNotBeSkipped

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/skipsection.nim#L2) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-aaaa6cd2c51c.html#s-3a531119d383)

```nim
const thisShouldNotBeSkipped = 1
```

## type foo

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/testsuite/results/skipsection.nim#L11) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-aaaa6cd2c51c.html#s-606821ff4422)

```nim
type foo {.bycopy.} = object
  x*: cint
  y*: cint
  z*: cint
```
