# openparser/path — openparser 0.4.11

[Version index](https://nimble.eu.org/docs/openparser/0.4.11/index.md) · [Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/path.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type PathKind

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/path.nim#L13) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-f36effea0568.html#s-329b1f7bfaeb)

```nim
type PathKind = enum
```

## type AuthInfo

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/path.nim#L23) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-f36effea0568.html#s-7b865455a436)

```nim
type AuthInfo = object
  user*: string
  password*: Option[string]
```

## type QueryParam

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/path.nim#L27) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-f36effea0568.html#s-7e1cb92f599f)

```nim
type QueryParam = tuple[key: string, value: string]
```

## type Path

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/path.nim#L29) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-f36effea0568.html#s-9251ac42407b)

```nim
type Path = object
  raw*: string
  kind*: PathKind
  isLocal*: bool
  drive*: Option[string]
  isAbsolute*: bool
  segments*: seq[string]
  localExt*: Option[string]
  scheme*: string
  auth*: Option[AuthInfo]
  host*: string
  port*: Option[int]
  path*: string
  pathSegments*: seq[string]
  query*: seq[QueryParam]
  fragment*: Option[string]
  ext*: Option[string]
```

## type OpenParserPathError

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/path.nim#L49) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-f36effea0568.html#s-21338c13ff62)

```nim
type OpenParserPathError = object of CatchableError
```

## proc detectKind

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/path.nim#L118) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-f36effea0568.html#s-7f063943ad4d)

```nim
proc detectKind(scheme: string): PathKind
```

```text
Detect path kind based on URL scheme.
```

## proc parsePath

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/path.nim#L222) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-f36effea0568.html#s-c79bcfb46e1d)

```nim
proc parsePath(raw: string): Path
```

```text
Parse any supported path or URL string into a `Path` object.
```

## proc $

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/path.nim#L240) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-f36effea0568.html#s-5e2bd865f0b9)

```nim
proc `$`(p: Path): string
```

```text
Convert a `Path` object back to its string representation
```
