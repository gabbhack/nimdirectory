# nimgen/file — nimgen devel

[Version index](https://nimble.eu.org/docs/nimgen/devel/index.md) · [Source](https://github.com/genotrance/nimgen/blob/6c24d4a727045313b46165f62a815558ba4e0873/src/nimgen/file.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## proc getNimout

[Source](https://github.com/genotrance/nimgen/blob/6c24d4a727045313b46165f62a815558ba4e0873/src/nimgen/file.nim#L11) · [Declaration](https://nimble.eu.org/docs/nimgen/devel/m-d88be0dfbcc7.html#s-61f6e9ccf8fb)

```nim
proc getNimout(file: string, rename=true): string
```

## proc exclude

[Source](https://github.com/genotrance/nimgen/blob/6c24d4a727045313b46165f62a815558ba4e0873/src/nimgen/file.nim#L24) · [Declaration](https://nimble.eu.org/docs/nimgen/devel/m-d88be0dfbcc7.html#s-8cc5ee714c1e)

```nim
proc exclude(file: string): bool
```

## proc search

[Source](https://github.com/genotrance/nimgen/blob/6c24d4a727045313b46165f62a815558ba4e0873/src/nimgen/file.nim#L30) · [Declaration](https://nimble.eu.org/docs/nimgen/devel/m-d88be0dfbcc7.html#s-9be129577b30)

```nim
proc search(file: string): string
```

## proc rename

[Source](https://github.com/genotrance/nimgen/blob/6c24d4a727045313b46165f62a815558ba4e0873/src/nimgen/file.nim#L51) · [Declaration](https://nimble.eu.org/docs/nimgen/devel/m-d88be0dfbcc7.html#s-d7c8c862e5c0)

```nim
proc rename(file: string, renfile: string)
```

## proc openRetry

[Source](https://github.com/genotrance/nimgen/blob/6c24d4a727045313b46165f62a815558ba4e0873/src/nimgen/file.nim#L79) · [Declaration](https://nimble.eu.org/docs/nimgen/devel/m-d88be0dfbcc7.html#s-2c8ab7843b93)

```nim
proc openRetry(file: string, mode: FileMode = fmRead): File
```

## template writeFileFlush

[Source](https://github.com/genotrance/nimgen/blob/6c24d4a727045313b46165f62a815558ba4e0873/src/nimgen/file.nim#L87) · [Declaration](https://nimble.eu.org/docs/nimgen/devel/m-d88be0dfbcc7.html#s-76f9ae4c93f6)

```nim
template writeFileFlush(file, content: string): untyped
```

## template withFile

[Source](https://github.com/genotrance/nimgen/blob/6c24d4a727045313b46165f62a815558ba4e0873/src/nimgen/file.nim#L93) · [Declaration](https://nimble.eu.org/docs/nimgen/devel/m-d88be0dfbcc7.html#s-33fa99839d42)

```nim
template withFile(file: string, body: untyped): untyped
```

## proc doCopy

[Source](https://github.com/genotrance/nimgen/blob/6c24d4a727045313b46165f62a815558ba4e0873/src/nimgen/file.nim#L108) · [Declaration](https://nimble.eu.org/docs/nimgen/devel/m-d88be0dfbcc7.html#s-d9fcca617434)

```nim
proc doCopy(flist: string)
```
