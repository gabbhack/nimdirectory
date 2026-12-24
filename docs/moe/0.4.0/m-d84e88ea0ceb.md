# moepkg/lsp/inlinevalue — moe 0.4.0

[Version index](https://nimble.eu.org/docs/moe/0.4.0/index.md) · [Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/lsp/inlinevalue.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type LspInlineValues

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/lsp/inlinevalue.nim#L32) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-d84e88ea0ceb.html#s-203c13049ea5)

```nim
type LspInlineValues = object
  range*: independentutils.Range
  values*: seq[InlineValueText]
```

## type LspInlineValueTextResult

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/lsp/inlinevalue.nim#L36) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-d84e88ea0ceb.html#s-6c055bdf09d2)

```nim
type LspInlineValueTextResult = Result[seq[InlineValueText], string]
```

## type LspInlineValueVariableLookupResult

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/lsp/inlinevalue.nim#L38) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-d84e88ea0ceb.html#s-5b137a7780ae)

```nim
type LspInlineValueVariableLookupResult = Result[seq[InlineValueVariableLookup], string]
```

## type LspInlineValueEvaluatableExpressionResult

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/lsp/inlinevalue.nim#L40) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-d84e88ea0ceb.html#s-f92400c2ca03)

```nim
type LspInlineValueEvaluatableExpressionResult =
```

## proc initInlineValueParams

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/lsp/inlinevalue.nim#L43) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-d84e88ea0ceb.html#s-c358bb929786)

```nim
proc initInlineValueParams( path: string, range: LspRange, context: InlineValueContext
```

## proc parseInlineValueTextResponse

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/lsp/inlinevalue.nim#L52) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-d84e88ea0ceb.html#s-f2889c54727b)

```nim
proc parseInlineValueTextResponse(res: JsonNode): LspInlineValueTextResult
```

## proc parseInlineValueVariableLookupResponse

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/lsp/inlinevalue.nim#L67) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-d84e88ea0ceb.html#s-b5c0bc3be0f4)

```nim
proc parseInlineValueVariableLookupResponse( res: JsonNode
```

## proc parseInlineValueEvaluatableExpressionResponse

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/lsp/inlinevalue.nim#L84) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-d84e88ea0ceb.html#s-9897e7e57a26)

```nim
proc parseInlineValueEvaluatableExpressionResponse( res: JsonNode
```
