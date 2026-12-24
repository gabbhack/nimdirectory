# moepkg/lsp/documenthighlight — moe 0.4.0

[Version index](https://nimble.eu.org/docs/moe/0.4.0/index.md) · [Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/lsp/documenthighlight.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type LspDocumentHighlightResult

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/lsp/documenthighlight.nim#L29) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-b63d5e50e1bb.html#s-a9fe6ad891d4)

```nim
type LspDocumentHighlightResult = Result[seq[BufferRange], string]
```

## proc initDocumentHighlightParamas

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/lsp/documenthighlight.nim#L31) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-b63d5e50e1bb.html#s-a610848e93de)

```nim
proc initDocumentHighlightParamas( path: string, posi: BufferPosition
```

## proc parseDocumentHighlightResponse

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/lsp/documenthighlight.nim#L39) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-b63d5e50e1bb.html#s-6e1f810bcabd)

```nim
proc parseDocumentHighlightResponse(res: JsonNode): LspDocumentHighlightResult
```
