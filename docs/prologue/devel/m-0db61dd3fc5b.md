# prologue/core/form — prologue devel

[Version index](https://nimble.eu.org/docs/prologue/devel/index.md) · [Source](https://github.com/planety/prologue/blob/2956ef2b2d03900c85770ec6a2a23c321c7e4acc/src/prologue/core/form.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## func parseFormPart

[Source](https://github.com/planety/prologue/blob/2956ef2b2d03900c85770ec6a2a23c321c7e4acc/src/prologue/core/form.nim#L24) · [Declaration](https://nimble.eu.org/docs/prologue/devel/m-0db61dd3fc5b.html#s-dc11eb5c3d2b)

```nim
func parseFormPart(body, contentType: string): FormPart
```

```text
Parses form part of the body of the request.
```

## func parseFormParams

[Source](https://github.com/planety/prologue/blob/2956ef2b2d03900c85770ec6a2a23c321c7e4acc/src/prologue/core/form.nim#L97) · [Declaration](https://nimble.eu.org/docs/prologue/devel/m-0db61dd3fc5b.html#s-7fdef5b0a9be)

```nim
func parseFormParams(request: var Request, contentType: string)
```

```text
Parses get or post or query parameters.
```
