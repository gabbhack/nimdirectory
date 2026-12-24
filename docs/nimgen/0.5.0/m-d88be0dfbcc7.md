# nimgen/file — nimgen 0.5.0

[Version index](https://nimble.eu.org/docs/nimgen/0.5.0/index.md) · [Source](https://github.com/genotrance/nimgen/blob/5be86fcd990162724298b4d3c9692fd3acd9f8ed/src/nimgen/file.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## proc getNimout

[Source](https://github.com/genotrance/nimgen/blob/5be86fcd990162724298b4d3c9692fd3acd9f8ed/src/nimgen/file.nim#L8) · [Declaration](https://nimble.eu.org/docs/nimgen/0.5.0/m-d88be0dfbcc7.html#s-72cd272e4e59)

```nim
proc getNimout(file: string, rename=true): string
```

## proc exclude

[Source](https://github.com/genotrance/nimgen/blob/5be86fcd990162724298b4d3c9692fd3acd9f8ed/src/nimgen/file.nim#L21) · [Declaration](https://nimble.eu.org/docs/nimgen/0.5.0/m-d88be0dfbcc7.html#s-a3ce7ece0e85)

```nim
proc exclude(file: string): bool
```

## proc search

[Source](https://github.com/genotrance/nimgen/blob/5be86fcd990162724298b4d3c9692fd3acd9f8ed/src/nimgen/file.nim#L27) · [Declaration](https://nimble.eu.org/docs/nimgen/0.5.0/m-d88be0dfbcc7.html#s-e680016aef8d)

```nim
proc search(file: string): string
```

## proc rename

[Source](https://github.com/genotrance/nimgen/blob/5be86fcd990162724298b4d3c9692fd3acd9f8ed/src/nimgen/file.nim#L48) · [Declaration](https://nimble.eu.org/docs/nimgen/0.5.0/m-d88be0dfbcc7.html#s-7493485976a9)

```nim
proc rename(file: string, renfile: string)
```

## proc openRetry

[Source](https://github.com/genotrance/nimgen/blob/5be86fcd990162724298b4d3c9692fd3acd9f8ed/src/nimgen/file.nim#L76) · [Declaration](https://nimble.eu.org/docs/nimgen/0.5.0/m-d88be0dfbcc7.html#s-3d34754e8be0)

```nim
proc openRetry(file: string, mode: FileMode = fmRead): File
```

## template writeFileFlush

[Source](https://github.com/genotrance/nimgen/blob/5be86fcd990162724298b4d3c9692fd3acd9f8ed/src/nimgen/file.nim#L84) · [Declaration](https://nimble.eu.org/docs/nimgen/0.5.0/m-d88be0dfbcc7.html#s-62f58de828ed)

```nim
template writeFileFlush(file, content: string): untyped
```

## template withFile

[Source](https://github.com/genotrance/nimgen/blob/5be86fcd990162724298b4d3c9692fd3acd9f8ed/src/nimgen/file.nim#L90) · [Declaration](https://nimble.eu.org/docs/nimgen/0.5.0/m-d88be0dfbcc7.html#s-1a1abf486bc3)

```nim
template withFile(file: string, body: untyped): untyped
```

## proc doCopy

[Source](https://github.com/genotrance/nimgen/blob/5be86fcd990162724298b4d3c9692fd3acd9f8ed/src/nimgen/file.nim#L105) · [Declaration](https://nimble.eu.org/docs/nimgen/0.5.0/m-d88be0dfbcc7.html#s-5c70d8885b69)

```nim
proc doCopy(flist: string)
```
