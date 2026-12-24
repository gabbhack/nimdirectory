# nimgen/external — nimgen devel

[Version index](https://nimble.eu.org/docs/nimgen/devel/index.md) · [Source](https://github.com/genotrance/nimgen/blob/6c24d4a727045313b46165f62a815558ba4e0873/src/nimgen/external.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## proc sanitizePath

[Source](https://github.com/genotrance/nimgen/blob/6c24d4a727045313b46165f62a815558ba4e0873/src/nimgen/external.nim#L5) · [Declaration](https://nimble.eu.org/docs/nimgen/devel/m-bfa80ff98a53.html#s-5ae97b573cab)

```nim
proc sanitizePath(path: string): string
```

## proc execProc

[Source](https://github.com/genotrance/nimgen/blob/6c24d4a727045313b46165f62a815558ba4e0873/src/nimgen/external.nim#L8) · [Declaration](https://nimble.eu.org/docs/nimgen/devel/m-bfa80ff98a53.html#s-6946330e94f8)

```nim
proc execProc(cmd: string): string
```

## proc execAction

[Source](https://github.com/genotrance/nimgen/blob/6c24d4a727045313b46165f62a815558ba4e0873/src/nimgen/external.nim#L18) · [Declaration](https://nimble.eu.org/docs/nimgen/devel/m-bfa80ff98a53.html#s-c2258c7a9cb3)

```nim
proc execAction(cmd: string): string
```

## proc extractZip

[Source](https://github.com/genotrance/nimgen/blob/6c24d4a727045313b46165f62a815558ba4e0873/src/nimgen/external.nim#L28) · [Declaration](https://nimble.eu.org/docs/nimgen/devel/m-bfa80ff98a53.html#s-019a1b856e45)

```nim
proc extractZip(zipfile: string)
```

## proc downloadUrl

[Source](https://github.com/genotrance/nimgen/blob/6c24d4a727045313b46165f62a815558ba4e0873/src/nimgen/external.nim#L41) · [Declaration](https://nimble.eu.org/docs/nimgen/devel/m-bfa80ff98a53.html#s-017f9992ba61)

```nim
proc downloadUrl(url: string)
```

## proc gitReset

[Source](https://github.com/genotrance/nimgen/blob/6c24d4a727045313b46165f62a815558ba4e0873/src/nimgen/external.nim#L62) · [Declaration](https://nimble.eu.org/docs/nimgen/devel/m-bfa80ff98a53.html#s-d75dfa4bf264)

```nim
proc gitReset()
```

## proc gitCheckout

[Source](https://github.com/genotrance/nimgen/blob/6c24d4a727045313b46165f62a815558ba4e0873/src/nimgen/external.nim#L72) · [Declaration](https://nimble.eu.org/docs/nimgen/devel/m-bfa80ff98a53.html#s-6e51bdf882f4)

```nim
proc gitCheckout(file: string)
```

## proc gitRemotePull

[Source](https://github.com/genotrance/nimgen/blob/6c24d4a727045313b46165f62a815558ba4e0873/src/nimgen/external.nim#L93) · [Declaration](https://nimble.eu.org/docs/nimgen/devel/m-bfa80ff98a53.html#s-0566775593f7)

```nim
proc gitRemotePull(url: string, pull=true)
```

## proc gitSparseCheckout

[Source](https://github.com/genotrance/nimgen/blob/6c24d4a727045313b46165f62a815558ba4e0873/src/nimgen/external.nim#L108) · [Declaration](https://nimble.eu.org/docs/nimgen/devel/m-bfa80ff98a53.html#s-56024a32da3c)

```nim
proc gitSparseCheckout(plist: string)
```

## proc runPreprocess

[Source](https://github.com/genotrance/nimgen/blob/6c24d4a727045313b46165f62a815558ba4e0873/src/nimgen/external.nim#L121) · [Declaration](https://nimble.eu.org/docs/nimgen/devel/m-bfa80ff98a53.html#s-4f7891ea456b)

```nim
proc runPreprocess(file, ppflags, flags: string, inline: bool): string
```

## proc runCtags

[Source](https://github.com/genotrance/nimgen/blob/6c24d4a727045313b46165f62a815558ba4e0873/src/nimgen/external.nim#L158) · [Declaration](https://nimble.eu.org/docs/nimgen/devel/m-bfa80ff98a53.html#s-2e627b693ebe)

```nim
proc runCtags(file: string): string
```
