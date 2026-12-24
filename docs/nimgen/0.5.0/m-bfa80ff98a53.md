# nimgen/external — nimgen 0.5.0

[Version index](https://nimble.eu.org/docs/nimgen/0.5.0/index.md) · [Source](https://github.com/genotrance/nimgen/blob/5be86fcd990162724298b4d3c9692fd3acd9f8ed/src/nimgen/external.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## proc sanitizePath

[Source](https://github.com/genotrance/nimgen/blob/5be86fcd990162724298b4d3c9692fd3acd9f8ed/src/nimgen/external.nim#L5) · [Declaration](https://nimble.eu.org/docs/nimgen/0.5.0/m-bfa80ff98a53.html#s-5ae97b573cab)

```nim
proc sanitizePath(path: string): string
```

## proc execProc

[Source](https://github.com/genotrance/nimgen/blob/5be86fcd990162724298b4d3c9692fd3acd9f8ed/src/nimgen/external.nim#L8) · [Declaration](https://nimble.eu.org/docs/nimgen/0.5.0/m-bfa80ff98a53.html#s-6946330e94f8)

```nim
proc execProc(cmd: string): string
```

## proc execAction

[Source](https://github.com/genotrance/nimgen/blob/5be86fcd990162724298b4d3c9692fd3acd9f8ed/src/nimgen/external.nim#L18) · [Declaration](https://nimble.eu.org/docs/nimgen/0.5.0/m-bfa80ff98a53.html#s-c2258c7a9cb3)

```nim
proc execAction(cmd: string): string
```

## proc extractZip

[Source](https://github.com/genotrance/nimgen/blob/5be86fcd990162724298b4d3c9692fd3acd9f8ed/src/nimgen/external.nim#L28) · [Declaration](https://nimble.eu.org/docs/nimgen/0.5.0/m-bfa80ff98a53.html#s-019a1b856e45)

```nim
proc extractZip(zipfile: string)
```

## proc downloadUrl

[Source](https://github.com/genotrance/nimgen/blob/5be86fcd990162724298b4d3c9692fd3acd9f8ed/src/nimgen/external.nim#L41) · [Declaration](https://nimble.eu.org/docs/nimgen/0.5.0/m-bfa80ff98a53.html#s-017f9992ba61)

```nim
proc downloadUrl(url: string)
```

## proc gitReset

[Source](https://github.com/genotrance/nimgen/blob/5be86fcd990162724298b4d3c9692fd3acd9f8ed/src/nimgen/external.nim#L61) · [Declaration](https://nimble.eu.org/docs/nimgen/0.5.0/m-bfa80ff98a53.html#s-1134181216bf)

```nim
proc gitReset()
```

## proc gitCheckout

[Source](https://github.com/genotrance/nimgen/blob/5be86fcd990162724298b4d3c9692fd3acd9f8ed/src/nimgen/external.nim#L71) · [Declaration](https://nimble.eu.org/docs/nimgen/0.5.0/m-bfa80ff98a53.html#s-344cd4d858e8)

```nim
proc gitCheckout(file: string)
```

## proc gitRemotePull

[Source](https://github.com/genotrance/nimgen/blob/5be86fcd990162724298b4d3c9692fd3acd9f8ed/src/nimgen/external.nim#L91) · [Declaration](https://nimble.eu.org/docs/nimgen/0.5.0/m-bfa80ff98a53.html#s-c03d9752999b)

```nim
proc gitRemotePull(url: string, pull=true)
```

## proc gitSparseCheckout

[Source](https://github.com/genotrance/nimgen/blob/5be86fcd990162724298b4d3c9692fd3acd9f8ed/src/nimgen/external.nim#L106) · [Declaration](https://nimble.eu.org/docs/nimgen/0.5.0/m-bfa80ff98a53.html#s-1e050fb1ad33)

```nim
proc gitSparseCheckout(plist: string)
```

## proc runPreprocess

[Source](https://github.com/genotrance/nimgen/blob/5be86fcd990162724298b4d3c9692fd3acd9f8ed/src/nimgen/external.nim#L119) · [Declaration](https://nimble.eu.org/docs/nimgen/0.5.0/m-bfa80ff98a53.html#s-dff4394808b5)

```nim
proc runPreprocess(file, ppflags, flags: string, inline: bool): string
```

## proc runCtags

[Source](https://github.com/genotrance/nimgen/blob/5be86fcd990162724298b4d3c9692fd3acd9f8ed/src/nimgen/external.nim#L156) · [Declaration](https://nimble.eu.org/docs/nimgen/0.5.0/m-bfa80ff98a53.html#s-8699256b6fba)

```nim
proc runCtags(file: string): string
```
