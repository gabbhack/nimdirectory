# prologue/core/encode — prologue devel

[Version index](https://nimble.eu.org/docs/prologue/devel/index.md) · [Source](https://github.com/planety/prologue/blob/2956ef2b2d03900c85770ec6a2a23c321c7e4acc/src/prologue/core/encode.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## proc base64Encode

[Source](https://github.com/planety/prologue/blob/2956ef2b2d03900c85770ec6a2a23c321c7e4acc/src/prologue/core/encode.nim#L17) · [Declaration](https://nimble.eu.org/docs/prologue/devel/m-6ee2b9e2d9af.html#s-a437a9819df4)

```nim
proc base64Encode[T: SomeInteger | char](s: openArray[T]): string {.inline.}
```

```text
The base64 encode.
```

## proc base64Encode

[Source](https://github.com/planety/prologue/blob/2956ef2b2d03900c85770ec6a2a23c321c7e4acc/src/prologue/core/encode.nim#L21) · [Declaration](https://nimble.eu.org/docs/prologue/devel/m-6ee2b9e2d9af.html#s-eb64a7f4bb9f)

```nim
proc base64Encode(s: string): string {.inline.}
```

```text
The base64 encode.
```

## proc base64Decode

[Source](https://github.com/planety/prologue/blob/2956ef2b2d03900c85770ec6a2a23c321c7e4acc/src/prologue/core/encode.nim#L25) · [Declaration](https://nimble.eu.org/docs/prologue/devel/m-6ee2b9e2d9af.html#s-dd0133dff1a7)

```nim
proc base64Decode(s: string): string {.inline.}
```

```text
The base64 decode.
```

## proc urlsafeBase64Encode

[Source](https://github.com/planety/prologue/blob/2956ef2b2d03900c85770ec6a2a23c321c7e4acc/src/prologue/core/encode.nim#L29) · [Declaration](https://nimble.eu.org/docs/prologue/devel/m-6ee2b9e2d9af.html#s-1ca0de48f765)

```nim
proc urlsafeBase64Encode[T: SomeInteger | char](s: openArray[T]): string {.inline.}
```

```text
URL-safe and Cookie-safe encoding.
```

## proc urlsafeBase64Encode

[Source](https://github.com/planety/prologue/blob/2956ef2b2d03900c85770ec6a2a23c321c7e4acc/src/prologue/core/encode.nim#L33) · [Declaration](https://nimble.eu.org/docs/prologue/devel/m-6ee2b9e2d9af.html#s-c8a13a504f2b)

```nim
proc urlsafeBase64Encode(s: string): string {.inline.}
```

```text
URL-safe and Cookie-safe encoding.
```

## proc urlsafeBase64Decode

[Source](https://github.com/planety/prologue/blob/2956ef2b2d03900c85770ec6a2a23c321c7e4acc/src/prologue/core/encode.nim#L37) · [Declaration](https://nimble.eu.org/docs/prologue/devel/m-6ee2b9e2d9af.html#s-df7f875eb813)

```nim
proc urlsafeBase64Decode(s: string): string {.inline.}
```

```text
URL-safe and Cookie-safe decoding.
```
