# nimterop/build/misc — nimterop 0.6.13

[Version index](https://nimble.eu.org/docs/nimterop/0.6.13/index.md) · [Source](https://github.com/nimterop/nimterop/blob/f7cee5c983650336f93fde5d4fea087863ac0e5e/nimterop/build/misc.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## proc sanitizePath

[Source](https://github.com/nimterop/nimterop/blob/f7cee5c983650336f93fde5d4fea087863ac0e5e/nimterop/build/misc.nim#L8) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.13/m-06cabed09a55.html#s-0244a507d5ae)

```nim
proc sanitizePath(path: string, noQuote = false, sep = $DirSep): string
```

## proc getCurrentNimCompiler

[Source](https://github.com/nimterop/nimterop/blob/f7cee5c983650336f93fde5d4fea087863ac0e5e/nimterop/build/misc.nim#L13) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.13/m-06cabed09a55.html#s-0b4acffa4c71)

```nim
proc getCurrentNimCompiler(): string
```

## proc compareVersions

[Source](https://github.com/nimterop/nimterop/blob/f7cee5c983650336f93fde5d4fea087863ac0e5e/nimterop/build/misc.nim#L21) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.13/m-06cabed09a55.html#s-731bb166c298)

```nim
proc compareVersions(ver1, ver2: string): int
```

```text
Compare two version strings x.y.z and return -1, 0, 1

ver1 < ver2 = -1
ver1 = ver2 = 0
ver1 > ver2 = 1
```

## proc fixCmd

[Source](https://github.com/nimterop/nimterop/blob/f7cee5c983650336f93fde5d4fea087863ac0e5e/nimterop/build/misc.nim#L46) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.13/m-06cabed09a55.html#s-8282e082ecce)

```nim
proc fixCmd(cmd: string): string
```
