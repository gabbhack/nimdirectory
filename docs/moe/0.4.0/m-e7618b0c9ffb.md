# moepkg/lsp/formatting — moe 0.4.0

[Version index](https://nimble.eu.org/docs/moe/0.4.0/index.md) · [Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/lsp/formatting.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type DocumentFormattingResponseResult

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/lsp/formatting.nim#L27) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-e7618b0c9ffb.html#s-fee5a3ccce52)

```nim
type DocumentFormattingResponseResult = Result[seq[TextEdit], string]
```

## proc initDocumentFormattingParams

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/lsp/formatting.nim#L31) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-e7618b0c9ffb.html#s-ef67599c3b93)

```nim
proc initDocumentFormattingParams( path: string, options: FormattingOptions
```

## proc parseDocumentFormattingResponse

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/lsp/formatting.nim#L38) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-e7618b0c9ffb.html#s-cd7bb44901fc)

```nim
proc parseDocumentFormattingResponse(res: JsonNode): DocumentFormattingResponseResult
```
