# compiler/pathutils — c2nim 0.9.19

[Version index](https://nimble.eu.org/docs/c2nim/0.9.19/index.md) · [Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/compiler/pathutils.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type AbsoluteFile

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/compiler/pathutils.nim#L17) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-f6ee3eea7fae.html#s-5cfec3e1f27b)

```nim
type AbsoluteFile = distinct string
```

## type AbsoluteDir

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/compiler/pathutils.nim#L18) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-f6ee3eea7fae.html#s-c85a874031fc)

```nim
type AbsoluteDir = distinct string
```

## type RelativeFile

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/compiler/pathutils.nim#L19) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-f6ee3eea7fae.html#s-9f60d1d32155)

```nim
type RelativeFile = distinct string
```

## type RelativeDir

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/compiler/pathutils.nim#L20) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-f6ee3eea7fae.html#s-3eee8cef9a54)

```nim
type RelativeDir = distinct string
```

## proc isEmpty

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/compiler/pathutils.nim#L22) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-f6ee3eea7fae.html#s-36326d2268b2)

```nim
proc isEmpty(x: AbsoluteFile): bool {.inline.}
```

## proc isEmpty

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/compiler/pathutils.nim#L23) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-f6ee3eea7fae.html#s-7759598ace90)

```nim
proc isEmpty(x: AbsoluteDir): bool {.inline.}
```

## proc isEmpty

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/compiler/pathutils.nim#L24) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-f6ee3eea7fae.html#s-542009685cfd)

```nim
proc isEmpty(x: RelativeFile): bool {.inline.}
```

## proc isEmpty

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/compiler/pathutils.nim#L25) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-f6ee3eea7fae.html#s-d4e050a5e0d4)

```nim
proc isEmpty(x: RelativeDir): bool {.inline.}
```

## proc copyFile

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/compiler/pathutils.nim#L27) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-f6ee3eea7fae.html#s-7429ad1fbd17)

```nim
proc copyFile(source, dest: AbsoluteFile)
```

## proc removeFile

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/compiler/pathutils.nim#L30) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-f6ee3eea7fae.html#s-a2b2c30acac9)

```nim
proc removeFile(x: AbsoluteFile) {.borrow.}
```

## proc splitFile

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/compiler/pathutils.nim#L32) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-f6ee3eea7fae.html#s-9343778140b5)

```nim
proc splitFile(x: AbsoluteFile): tuple[dir: AbsoluteDir, name, ext: string]
```

## proc extractFilename

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/compiler/pathutils.nim#L36) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-f6ee3eea7fae.html#s-a4ec3020a6b4)

```nim
proc extractFilename(x: AbsoluteFile): string {.borrow.}
```

## proc fileExists

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/compiler/pathutils.nim#L38) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-f6ee3eea7fae.html#s-6c1466cbc305)

```nim
proc fileExists(x: AbsoluteFile): bool {.borrow.}
```

## proc dirExists

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/compiler/pathutils.nim#L39) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-f6ee3eea7fae.html#s-2f4d272e6fc3)

```nim
proc dirExists(x: AbsoluteDir): bool {.borrow.}
```

## proc quoteShell

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/compiler/pathutils.nim#L41) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-f6ee3eea7fae.html#s-23b649c355ec)

```nim
proc quoteShell(x: AbsoluteFile): string {.borrow.}
```

## proc quoteShell

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/compiler/pathutils.nim#L42) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-f6ee3eea7fae.html#s-2433ca69d3e5)

```nim
proc quoteShell(x: AbsoluteDir): string {.borrow.}
```

## proc cmpPaths

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/compiler/pathutils.nim#L44) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-f6ee3eea7fae.html#s-761db9263c74)

```nim
proc cmpPaths(x, y: AbsoluteDir): int {.borrow.}
```

## proc createDir

[Source](https://github.com/nim-lang/c2nim/blob/5753fa7658ed50432ea6c2df84f0a45e36bcb2ea/compiler/pathutils.nim#L46) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.19/m-f6ee3eea7fae.html#s-4f355eb9ff36)

```nim
proc createDir(x: AbsoluteDir) {.borrow.}
```
