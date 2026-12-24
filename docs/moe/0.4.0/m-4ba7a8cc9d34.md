# moepkg/lsp/selectionrange — moe 0.4.0

[Version index](https://nimble.eu.org/docs/moe/0.4.0/index.md) · [Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/lsp/selectionrange.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type LspSelectionRangeResult

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/lsp/selectionrange.nim#L31) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-4ba7a8cc9d34.html#s-c6891449dbe2)

```nim
type LspSelectionRangeResult = Result[seq[SelectionRange], string]
```

## proc initSelectionRangeParams

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/lsp/selectionrange.nim#L33) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-4ba7a8cc9d34.html#s-8a7bebcae8d2)

```nim
proc initSelectionRangeParams( path: string, positions: seq[BufferPosition]
```

## proc parseTextDocumentSelectionRangeResponse

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/lsp/selectionrange.nim#L41) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-4ba7a8cc9d34.html#s-484d0c4e8379)

```nim
proc parseTextDocumentSelectionRangeResponse(res: JsonNode): LspSelectionRangeResult
```
