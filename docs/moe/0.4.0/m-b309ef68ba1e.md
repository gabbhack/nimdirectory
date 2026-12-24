# moepkg/lsp/documentlink — moe 0.4.0

[Version index](https://nimble.eu.org/docs/moe/0.4.0/index.md) · [Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/lsp/documentlink.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type DocumentLinkResult

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/lsp/documentlink.nim#L28) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-b309ef68ba1e.html#s-8364e84d87aa)

```nim
type DocumentLinkResult = Result[seq[DocumentLink], string]
```

## type DocumentLinkResolveResult

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/lsp/documentlink.nim#L30) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-b309ef68ba1e.html#s-4d083ab04ce7)

```nim
type DocumentLinkResolveResult = Result[DocumentLink, string]
```

## proc isResolve

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/lsp/documentlink.nim#L32) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-b309ef68ba1e.html#s-f052400e8b74)

```nim
proc isResolve(l: DocumentLink): bool {.inline.}
```

## proc initDocumentLinkParams

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/lsp/documentlink.nim#L35) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-b309ef68ba1e.html#s-ddb33f0516b3)

```nim
proc initDocumentLinkParams(path: string): DocumentLinkParams
```

## proc parseDocumentLinkResponse

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/lsp/documentlink.nim#L38) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-b309ef68ba1e.html#s-f7711fe4c52e)

```nim
proc parseDocumentLinkResponse(res: JsonNode): DocumentLinkResult
```

## proc parseDocumentLinkResolveResponse

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/lsp/documentlink.nim#L56) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-b309ef68ba1e.html#s-094d35f5a8a8)

```nim
proc parseDocumentLinkResolveResponse(res: JsonNode): DocumentLinkResolveResult
```
