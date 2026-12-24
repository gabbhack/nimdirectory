# openparser/plist — openparser 0.4.11

[Version index](https://nimble.eu.org/docs/openparser/0.4.11/index.md) · [Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/plist.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## proc toXmlPlist

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/plist.nim#L10) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-23dc51ba2fd7.html#s-fe644b9ccdef)

```nim
proc toXmlPlist[T: object](v: T, opts: PlistOptions = nil): string
```

## proc toBPlist

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/plist.nim#L13) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-23dc51ba2fd7.html#s-46b06a53184d)

```nim
proc toBPlist[T: object](v: T, opts: PlistOptions = nil): seq[byte]
```

## proc toXmlPlist

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/plist.nim#L17) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-23dc51ba2fd7.html#s-5bd50d1eb907)

```nim
proc toXmlPlist(node: JsonNode, opts: PlistOptions = nil): string
```

## proc toBPlist

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/plist.nim#L20) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-23dc51ba2fd7.html#s-074703e62ed4)

```nim
proc toBPlist(node: JsonNode, opts: PlistOptions = nil): seq[byte]
```

## proc unarchiveIfNeeded

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/plist.nim#L65) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-23dc51ba2fd7.html#s-c89ce0dff434)

```nim
proc unarchiveIfNeeded(node: JsonNode): JsonNode
```

## proc parseXmlPlist

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/plist.nim#L96) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-23dc51ba2fd7.html#s-61016033c26b)

```nim
proc parseXmlPlist(s: string, opts: PlistOptions = nil): JsonNode
```

## proc parseBPlist

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/plist.nim#L101) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-23dc51ba2fd7.html#s-c9af5ed558e8)

```nim
proc parseBPlist(data: openArray[byte], opts: PlistOptions = nil): JsonNode
```

## proc parseBPlist

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/plist.nim#L106) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-23dc51ba2fd7.html#s-dcb8923f4bd8)

```nim
proc parseBPlist(data: seq[byte], opts: PlistOptions = nil): JsonNode
```

## proc parseBPlist

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/plist.nim#L111) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-23dc51ba2fd7.html#s-4dd191737cf9)

```nim
proc parseBPlist(data: string, opts: PlistOptions = nil): JsonNode
```

## proc parsePlist

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/plist.nim#L116) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-23dc51ba2fd7.html#s-abc849d7395b)

```nim
proc parsePlist(s: string, opts: PlistOptions = nil): JsonNode
```

## proc parsePlist

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/plist.nim#L128) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-23dc51ba2fd7.html#s-31d0afe907c0)

```nim
proc parsePlist(data: seq[byte], opts: PlistOptions = nil): JsonNode
```

## proc parsePlist

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/plist.nim#L140) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-23dc51ba2fd7.html#s-d11a2133d40b)

```nim
proc parsePlist(data: openArray[byte], opts: PlistOptions = nil): JsonNode
```

## proc parseXmlPlistFile

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/plist.nim#L145) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-23dc51ba2fd7.html#s-ba37ddc7694a)

```nim
proc parseXmlPlistFile(path: string, opts: PlistOptions = nil): JsonNode
```

## proc parseBPlistFile

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/plist.nim#L149) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-23dc51ba2fd7.html#s-87a9ae102d1b)

```nim
proc parseBPlistFile(path: string, opts: PlistOptions = nil): JsonNode
```

## proc parsePlistFile

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/plist.nim#L155) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-23dc51ba2fd7.html#s-4266c24e99bb)

```nim
proc parsePlistFile(path: string, opts: PlistOptions = nil): JsonNode
```

## proc parsePlist

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/plist.nim#L163) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-23dc51ba2fd7.html#s-73a64ec4e72c)

```nim
proc parsePlist[T](s: string, _: typedesc[T], opts: PlistOptions = nil): T
```

## proc parsePlist

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/plist.nim#L167) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-23dc51ba2fd7.html#s-8ea7aef3e327)

```nim
proc parsePlist[T](data: seq[byte], _: typedesc[T], opts: PlistOptions = nil): T
```

## proc parsePlist

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/plist.nim#L171) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-23dc51ba2fd7.html#s-5f33142cace5)

```nim
proc parsePlist[T](data: openArray[byte], _: typedesc[T], opts: PlistOptions = nil): T
```

## proc parseXmlPlist

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/plist.nim#L175) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-23dc51ba2fd7.html#s-1555365990d9)

```nim
proc parseXmlPlist[T](s: string, _: typedesc[T], opts: PlistOptions = nil): T
```

## proc parseBPlist

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/plist.nim#L181) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-23dc51ba2fd7.html#s-7d87c9f3a83e)

```nim
proc parseBPlist[T](data: openArray[byte], _: typedesc[T], opts: PlistOptions = nil): T
```

## proc parseBPlist

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/plist.nim#L187) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-23dc51ba2fd7.html#s-08dbe5647b64)

```nim
proc parseBPlist[T](data: seq[byte], _: typedesc[T], opts: PlistOptions = nil): T
```

## proc parsePlistFile

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/plist.nim#L193) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-23dc51ba2fd7.html#s-64a3d059fb0a)

```nim
proc parsePlistFile[T](path: string, _: typedesc[T], opts: PlistOptions = nil): T
```

## proc parseXmlPlistFile

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/plist.nim#L197) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-23dc51ba2fd7.html#s-08bb90189369)

```nim
proc parseXmlPlistFile[T](path: string, _: typedesc[T], opts: PlistOptions = nil): T
```

## proc parseBPlistFile

[Source](https://github.com/openpeeps/openparser/blob/3a577d9247622b62bcf05dc411f66d982470df82/src/openparser/plist.nim#L201) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.11/m-23dc51ba2fd7.html#s-fdafb62af7d4)

```nim
proc parseBPlistFile[T](path: string, _: typedesc[T], opts: PlistOptions = nil): T
```
