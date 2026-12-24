# moepkg/lsp/progress — moe 0.4.0

[Version index](https://nimble.eu.org/docs/moe/0.4.0/index.md) · [Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/lsp/progress.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type ProgressToken

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/lsp/progress.nim#L27) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-3e687cdda0bd.html#s-2084d9aca392)

```nim
type ProgressToken = string
```

## type ProgressState

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/lsp/progress.nim#L31) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-3e687cdda0bd.html#s-14c79f67b2e7)

```nim
type ProgressState = enum
```

## type ProgressReport

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/lsp/progress.nim#L37) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-3e687cdda0bd.html#s-95a1f8c6605f)

```nim
type ProgressReport = ref object
  state*: ProgressState
  title*: string
  message*: string
  percentage*: Option[Natural]
```

## type LspWindowWorkDnoneProgressCreateResult

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/lsp/progress.nim#L43) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-3e687cdda0bd.html#s-6f700a78aa34)

```nim
type LspWindowWorkDnoneProgressCreateResult = Result[ProgressToken, string]
```

## type LspWorkDoneProgressBeginResult

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/lsp/progress.nim#L44) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-3e687cdda0bd.html#s-c312e6e70c25)

```nim
type LspWorkDoneProgressBeginResult = Result[WorkDoneProgressBegin, string]
```

## type LspWorkDoneProgressReportResult

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/lsp/progress.nim#L45) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-3e687cdda0bd.html#s-b4b9729d9a6b)

```nim
type LspWorkDoneProgressReportResult = Result[WorkDoneProgressReport, string]
```

## type LspWorkDoneProgressEndResult

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/lsp/progress.nim#L46) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-3e687cdda0bd.html#s-7600864c2f59)

```nim
type LspWorkDoneProgressEndResult = Result[WorkDoneProgressEnd, string]
```

## proc parseWindowWorkDnoneProgressCreateNotify

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/lsp/progress.nim#L48) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-3e687cdda0bd.html#s-49b81d68d9ae)

```nim
proc parseWindowWorkDnoneProgressCreateNotify( n: JsonNode
```

## template isWorkDoneProgressBegin

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/lsp/progress.nim#L75) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-3e687cdda0bd.html#s-5aca4705087d)

```nim
template isWorkDoneProgressBegin(j: JsonNode): bool
```

## template isWorkDoneProgressReport

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/lsp/progress.nim#L78) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-3e687cdda0bd.html#s-e86ed3c2c3cc)

```nim
template isWorkDoneProgressReport(j: JsonNode): bool
```

## template isWorkDoneProgressEnd

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/lsp/progress.nim#L81) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-3e687cdda0bd.html#s-c966980e420a)

```nim
template isWorkDoneProgressEnd(j: JsonNode): bool
```

## template workDoneProgressToken

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/lsp/progress.nim#L84) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-3e687cdda0bd.html#s-06023c36f7f3)

```nim
template workDoneProgressToken(j: JsonNode): string
```

## proc parseWorkDoneProgressBegin

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/lsp/progress.nim#L87) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-3e687cdda0bd.html#s-9ac867a917d1)

```nim
proc parseWorkDoneProgressBegin(n: JsonNode): LspWorkDoneProgressBeginResult
```

```text
https://microsoft.github.io/language-server-protocol/specifications/lsp/3.17/specification/#progress
```

## proc parseWorkDoneProgressReport

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/lsp/progress.nim#L99) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-3e687cdda0bd.html#s-f29f8b4ec993)

```nim
proc parseWorkDoneProgressReport(n: JsonNode): LspWorkDoneProgressReportResult
```

```text
https://microsoft.github.io/language-server-protocol/specifications/lsp/3.17/specification/#progress
```

## proc parseWorkDoneProgressEnd

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/lsp/progress.nim#L111) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-3e687cdda0bd.html#s-047a017c09cc)

```nim
proc parseWorkDoneProgressEnd(n: JsonNode): LspWorkDoneProgressEndResult
```

```text
https://microsoft.github.io/language-server-protocol/specifications/lsp/3.17/specification/#progress
```

## template isCancellable

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/lsp/progress.nim#L122) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-3e687cdda0bd.html#s-cd3988fdafe3)

```nim
template isCancellable(p: WorkDoneProgressBegin | WorkDoneProgressReport): bool
```
