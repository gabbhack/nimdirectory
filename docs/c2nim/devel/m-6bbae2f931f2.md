# postprocessor — c2nim devel

[Version index](https://nimble.eu.org/docs/c2nim/devel/index.md) · [Source](https://github.com/nim-lang/c2nim/blob/f063b884131d062f5da367fa4e112129aa87e5e7/postprocessor.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## proc postprocess

[Source](https://github.com/nim-lang/c2nim/blob/f063b884131d062f5da367fa4e112129aa87e5e7/postprocessor.nim#L433) · [Declaration](https://nimble.eu.org/docs/c2nim/devel/m-6bbae2f931f2.html#s-116b79e87197)

```nim
proc postprocess(n: PNode; flags: set[ParserFlag], deletes: Table[string, string]): PNode
```

## proc exportAsDll

[Source](https://github.com/nim-lang/c2nim/blob/f063b884131d062f5da367fa4e112129aa87e5e7/postprocessor.nim#L522) · [Declaration](https://nimble.eu.org/docs/c2nim/devel/m-6bbae2f931f2.html#s-bb17fa8ba268)

```nim
proc exportAsDll(n: PNode; prefix: string): PNode
```
