# moepkg/lsp/inlayhint — moe 0.4.0

[Version index](https://nimble.eu.org/docs/moe/0.4.0/index.md) · [Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/lsp/inlayhint.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type LspInlayHints

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/lsp/inlayhint.nim#L30) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-6eab3abf1cf3.html#s-bbc6a5160a2e)

```nim
type LspInlayHints = object
  range*: independentutils.Range
  hints*: seq[InlayHint]
```

## type LspInlayHintsResult

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/lsp/inlayhint.nim#L34) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-6eab3abf1cf3.html#s-dc4b2c11cf73)

```nim
type LspInlayHintsResult = Result[seq[InlayHint], string]
```

## proc initInlayHintParams

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/lsp/inlayhint.nim#L36) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-6eab3abf1cf3.html#s-d5c79deb993a)

```nim
proc initInlayHintParams(path: string, range: BufferRange): InlayHintParams
```

## proc parseTextDocumentInlayHintResponse

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/lsp/inlayhint.nim#L41) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-6eab3abf1cf3.html#s-a48ce9b40d0c)

```nim
proc parseTextDocumentInlayHintResponse(res: JsonNode): LspInlayHintsResult
```
