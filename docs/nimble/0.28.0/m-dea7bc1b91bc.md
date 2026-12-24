# nimblepkg/version — nimble 0.28.0

[Version index](https://nimble.eu.org/docs/nimble/0.28.0/index.md) · [Source](https://github.com/nim-lang/nimble/blob/d208ed8bf5dce7f2bb9841a43659b82b8152a6c5/src/nimblepkg/version.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type Version

[Source](https://github.com/nim-lang/nimble/blob/d208ed8bf5dce7f2bb9841a43659b82b8152a6c5/src/nimblepkg/version.nim#L10) · [Declaration](https://nimble.eu.org/docs/nimble/0.28.0/m-dea7bc1b91bc.html#s-0aea7bbc6705)

```nim
type Version = object
  version*: string
  speSemanticVersion*: Option[string]
```

## type VersionRangeEnum

[Source](https://github.com/nim-lang/nimble/blob/d208ed8bf5dce7f2bb9841a43659b82b8152a6c5/src/nimblepkg/version.nim#L14) · [Declaration](https://nimble.eu.org/docs/nimble/0.28.0/m-dea7bc1b91bc.html#s-58c6023fe9f2)

```nim
type VersionRangeEnum = enum
```

## type VersionRange

[Source](https://github.com/nim-lang/nimble/blob/d208ed8bf5dce7f2bb9841a43659b82b8152a6c5/src/nimblepkg/version.nim#L26) · [Declaration](https://nimble.eu.org/docs/nimble/0.28.0/m-dea7bc1b91bc.html#s-936a168e7d65)

```nim
type VersionRange = ref VersionRangeObj
```

## type PkgTuple

[Source](https://github.com/nim-lang/nimble/blob/d208ed8bf5dce7f2bb9841a43659b82b8152a6c5/src/nimblepkg/version.nim#L39) · [Declaration](https://nimble.eu.org/docs/nimble/0.28.0/m-dea7bc1b91bc.html#s-d3ac7066f146)

```nim
type PkgTuple = tuple[name: string, ver: VersionRange]
```

## type ParseVersionError

[Source](https://github.com/nim-lang/nimble/blob/d208ed8bf5dce7f2bb9841a43659b82b8152a6c5/src/nimblepkg/version.nim#L41) · [Declaration](https://nimble.eu.org/docs/nimble/0.28.0/m-dea7bc1b91bc.html#s-e9d427eb370c)

```nim
type ParseVersionError = object of NimbleError
```

## const notSetVersion

[Source](https://github.com/nim-lang/nimble/blob/d208ed8bf5dce7f2bb9841a43659b82b8152a6c5/src/nimblepkg/version.nim#L44) · [Declaration](https://nimble.eu.org/docs/nimble/0.28.0/m-dea7bc1b91bc.html#s-25f2c5d28aa8)

```nim
const notSetVersion = Version(version: "-1")
```

## proc parseVersionError

[Source](https://github.com/nim-lang/nimble/blob/d208ed8bf5dce7f2bb9841a43659b82b8152a6c5/src/nimblepkg/version.nim#L46) · [Declaration](https://nimble.eu.org/docs/nimble/0.28.0/m-dea7bc1b91bc.html#s-c2f77858410b)

```nim
proc parseVersionError(msg: string): ref ParseVersionError
```

## template $

[Source](https://github.com/nim-lang/nimble/blob/d208ed8bf5dce7f2bb9841a43659b82b8152a6c5/src/nimblepkg/version.nim#L49) · [Declaration](https://nimble.eu.org/docs/nimble/0.28.0/m-dea7bc1b91bc.html#s-ce96cf3d289d)

```nim
template `$`(ver: Version): string
```

## template hash

[Source](https://github.com/nim-lang/nimble/blob/d208ed8bf5dce7f2bb9841a43659b82b8152a6c5/src/nimblepkg/version.nim#L50) · [Declaration](https://nimble.eu.org/docs/nimble/0.28.0/m-dea7bc1b91bc.html#s-0aa988bfcd41)

```nim
template hash(ver: Version): Hash
```

## template %

[Source](https://github.com/nim-lang/nimble/blob/d208ed8bf5dce7f2bb9841a43659b82b8152a6c5/src/nimblepkg/version.nim#L51) · [Declaration](https://nimble.eu.org/docs/nimble/0.28.0/m-dea7bc1b91bc.html#s-1545cbfccdd5)

```nim
template `%`(ver: Version): JsonNode
```

## proc toDirectoryName

[Source](https://github.com/nim-lang/nimble/blob/d208ed8bf5dce7f2bb9841a43659b82b8152a6c5/src/nimblepkg/version.nim#L53) · [Declaration](https://nimble.eu.org/docs/nimble/0.28.0/m-dea7bc1b91bc.html#s-b49f467d7c97)

```nim
proc toDirectoryName(ver: Version): string
```

## proc newVersion

[Source](https://github.com/nim-lang/nimble/blob/d208ed8bf5dce7f2bb9841a43659b82b8152a6c5/src/nimblepkg/version.nim#L57) · [Declaration](https://nimble.eu.org/docs/nimble/0.28.0/m-dea7bc1b91bc.html#s-bb4865177d96)

```nim
proc newVersion(ver: string): Version
```

## proc initFromJson

[Source](https://github.com/nim-lang/nimble/blob/d208ed8bf5dce7f2bb9841a43659b82b8152a6c5/src/nimblepkg/version.nim#L62) · [Declaration](https://nimble.eu.org/docs/nimble/0.28.0/m-dea7bc1b91bc.html#s-6b5c6526a641)

```nim
proc initFromJson(dst: var Version, jsonNode: JsonNode, jsonPath: var string)
```

## proc isSpecial

[Source](https://github.com/nim-lang/nimble/blob/d208ed8bf5dce7f2bb9841a43659b82b8152a6c5/src/nimblepkg/version.nim#L71) · [Declaration](https://nimble.eu.org/docs/nimble/0.28.0/m-dea7bc1b91bc.html#s-c189128e0c26)

```nim
proc isSpecial(ver: Version): bool
```

## proc isSpecial

[Source](https://github.com/nim-lang/nimble/blob/d208ed8bf5dce7f2bb9841a43659b82b8152a6c5/src/nimblepkg/version.nim#L74) · [Declaration](https://nimble.eu.org/docs/nimble/0.28.0/m-dea7bc1b91bc.html#s-f1ae0f560478)

```nim
proc isSpecial(verRange: VersionRange): bool
```

## type SemVerParts

[Source](https://github.com/nim-lang/nimble/blob/d208ed8bf5dce7f2bb9841a43659b82b8152a6c5/src/nimblepkg/version.nim#L83) · [Declaration](https://nimble.eu.org/docs/nimble/0.28.0/m-dea7bc1b91bc.html#s-bebb0d298ad2)

```nim
type SemVerParts = object
```

```text
A normal version split for comparison. Parse once with `parseSemVer`
and compare with `cmpSemVer` when the same versions are compared often.
```

## proc parseSemVer

[Source](https://github.com/nim-lang/nimble/blob/d208ed8bf5dce7f2bb9841a43659b82b8152a6c5/src/nimblepkg/version.nim#L94) · [Declaration](https://nimble.eu.org/docs/nimble/0.28.0/m-dea7bc1b91bc.html#s-a5f5868fa8be)

```nim
proc parseSemVer(s: string): SemVerParts
```

```text
Split a normal version string into its release fields and pre-release
identifiers (semver §9). The pre-release begins at the first '-'; build
metadata ('+...') is dropped as it does not affect precedence (semver §10).
```

## proc cmpSemVer

[Source](https://github.com/nim-lang/nimble/blob/d208ed8bf5dce7f2bb9841a43659b82b8152a6c5/src/nimblepkg/version.nim#L129) · [Declaration](https://nimble.eu.org/docs/nimble/0.28.0/m-dea7bc1b91bc.html#s-1dd68f21529d)

```nim
proc cmpSemVer(a, b: SemVerParts): int
```

## proc <

[Source](https://github.com/nim-lang/nimble/blob/d208ed8bf5dce7f2bb9841a43659b82b8152a6c5/src/nimblepkg/version.nim#L144) · [Declaration](https://nimble.eu.org/docs/nimble/0.28.0/m-dea7bc1b91bc.html#s-4de8279e6179)

```nim
proc `<`(ver: Version, ver2: Version): bool
```

## proc ==

[Source](https://github.com/nim-lang/nimble/blob/d208ed8bf5dce7f2bb9841a43659b82b8152a6c5/src/nimblepkg/version.nim#L158) · [Declaration](https://nimble.eu.org/docs/nimble/0.28.0/m-dea7bc1b91bc.html#s-1f6758f5a7d8)

```nim
proc `==`(ver: Version, ver2: Version): bool
```

## proc cmp

[Source](https://github.com/nim-lang/nimble/blob/d208ed8bf5dce7f2bb9841a43659b82b8152a6c5/src/nimblepkg/version.nim#L163) · [Declaration](https://nimble.eu.org/docs/nimble/0.28.0/m-dea7bc1b91bc.html#s-2979b9dc2a8a)

```nim
proc cmp(a, b: Version): int
```

## proc <=

[Source](https://github.com/nim-lang/nimble/blob/d208ed8bf5dce7f2bb9841a43659b82b8152a6c5/src/nimblepkg/version.nim#L168) · [Declaration](https://nimble.eu.org/docs/nimble/0.28.0/m-dea7bc1b91bc.html#s-c4bd990748c8)

```nim
proc `<=`(ver: Version, ver2: Version): bool
```

## proc ==

[Source](https://github.com/nim-lang/nimble/blob/d208ed8bf5dce7f2bb9841a43659b82b8152a6c5/src/nimblepkg/version.nim#L171) · [Declaration](https://nimble.eu.org/docs/nimble/0.28.0/m-dea7bc1b91bc.html#s-a4a0491ecfa4)

```nim
proc `==`(range1: VersionRange, range2: VersionRange): bool
```

## proc withinRange

[Source](https://github.com/nim-lang/nimble/blob/d208ed8bf5dce7f2bb9841a43659b82b8152a6c5/src/nimblepkg/version.nim#L182) · [Declaration](https://nimble.eu.org/docs/nimble/0.28.0/m-dea7bc1b91bc.html#s-1ec46388e3c2)

```nim
proc withinRange(ver: Version, ran: VersionRange): bool
```

## proc satisfiesConstraint

[Source](https://github.com/nim-lang/nimble/blob/d208ed8bf5dce7f2bb9841a43659b82b8152a6c5/src/nimblepkg/version.nim#L217) · [Declaration](https://nimble.eu.org/docs/nimble/0.28.0/m-dea7bc1b91bc.html#s-65d1449bf47e)

```nim
proc satisfiesConstraint(ver: Version, ran: VersionRange): bool
```

```text
Stricter version matching for SAT solver constraint building.
Unlike withinRange, this requires exact matches for special version requirements.
Use this when building SAT constraints; use withinRange for post-download validation.
```

## proc withinRange

[Source](https://github.com/nim-lang/nimble/blob/d208ed8bf5dce7f2bb9841a43659b82b8152a6c5/src/nimblepkg/version.nim#L247) · [Declaration](https://nimble.eu.org/docs/nimble/0.28.0/m-dea7bc1b91bc.html#s-8d439718bdd1)

```nim
proc withinRange(versions: HashSet[Version], range: VersionRange): bool
```

```text
Checks whether any of the versions from the set `versions` are in the range
`range`.
```

## proc contains

[Source](https://github.com/nim-lang/nimble/blob/d208ed8bf5dce7f2bb9841a43659b82b8152a6c5/src/nimblepkg/version.nim#L255) · [Declaration](https://nimble.eu.org/docs/nimble/0.28.0/m-dea7bc1b91bc.html#s-dd67bffd78a5)

```nim
proc contains(ran: VersionRange, ver: Version): bool
```

## proc makeRange

[Source](https://github.com/nim-lang/nimble/blob/d208ed8bf5dce7f2bb9841a43659b82b8152a6c5/src/nimblepkg/version.nim#L289) · [Declaration](https://nimble.eu.org/docs/nimble/0.28.0/m-dea7bc1b91bc.html#s-f7d4e0d4e800)

```nim
proc makeRange(version: Version, op: string): VersionRange
```

## proc parseVersionRange

[Source](https://github.com/nim-lang/nimble/blob/d208ed8bf5dce7f2bb9841a43659b82b8152a6c5/src/nimblepkg/version.nim#L319) · [Declaration](https://nimble.eu.org/docs/nimble/0.28.0/m-dea7bc1b91bc.html#s-8535773c66ba)

```nim
proc parseVersionRange(s: string): VersionRange
```

## proc parseVersionRange

[Source](https://github.com/nim-lang/nimble/blob/d208ed8bf5dce7f2bb9841a43659b82b8152a6c5/src/nimblepkg/version.nim#L367) · [Declaration](https://nimble.eu.org/docs/nimble/0.28.0/m-dea7bc1b91bc.html#s-d6bc2d6874e6)

```nim
proc parseVersionRange(version: Version): VersionRange
```

## proc toVersionRange

[Source](https://github.com/nim-lang/nimble/blob/d208ed8bf5dce7f2bb9841a43659b82b8152a6c5/src/nimblepkg/version.nim#L370) · [Declaration](https://nimble.eu.org/docs/nimble/0.28.0/m-dea7bc1b91bc.html#s-fc78aa02194b)

```nim
proc toVersionRange(ver: Version): VersionRange
```

```text
Converts a version to either a verEq or verSpecial VersionRange.
```

## proc discardFeatures

[Source](https://github.com/nim-lang/nimble/blob/d208ed8bf5dce7f2bb9841a43659b82b8152a6c5/src/nimblepkg/version.nim#L378) · [Declaration](https://nimble.eu.org/docs/nimble/0.28.0/m-dea7bc1b91bc.html#s-815d15ca7ed4)

```nim
proc discardFeatures(req: string): string
```

## proc parseRequires

[Source](https://github.com/nim-lang/nimble/blob/d208ed8bf5dce7f2bb9841a43659b82b8152a6c5/src/nimblepkg/version.nim#L384) · [Declaration](https://nimble.eu.org/docs/nimble/0.28.0/m-dea7bc1b91bc.html#s-ef9dcadbec9c)

```nim
proc parseRequires(req: string): PkgTuple
```

## proc $

[Source](https://github.com/nim-lang/nimble/blob/d208ed8bf5dce7f2bb9841a43659b82b8152a6c5/src/nimblepkg/version.nim#L410) · [Declaration](https://nimble.eu.org/docs/nimble/0.28.0/m-dea7bc1b91bc.html#s-300e985e967b)

```nim
proc `$`(verRange: VersionRange): string
```

## proc initFromJson

[Source](https://github.com/nim-lang/nimble/blob/d208ed8bf5dce7f2bb9841a43659b82b8152a6c5/src/nimblepkg/version.nim#L435) · [Declaration](https://nimble.eu.org/docs/nimble/0.28.0/m-dea7bc1b91bc.html#s-12aa12f7a2a9)

```nim
proc initFromJson(dst: var PkgTuple, jsonNode: JsonNode, jsonPath: var string)
```

## proc toJsonHook

[Source](https://github.com/nim-lang/nimble/blob/d208ed8bf5dce7f2bb9841a43659b82b8152a6c5/src/nimblepkg/version.nim#L438) · [Declaration](https://nimble.eu.org/docs/nimble/0.28.0/m-dea7bc1b91bc.html#s-c975f854268f)

```nim
proc toJsonHook(src: PkgTuple): JsonNode
```

## proc getSimpleString

[Source](https://github.com/nim-lang/nimble/blob/d208ed8bf5dce7f2bb9841a43659b82b8152a6c5/src/nimblepkg/version.nim#L446) · [Declaration](https://nimble.eu.org/docs/nimble/0.28.0/m-dea7bc1b91bc.html#s-8328d80918db)

```nim
proc getSimpleString(verRange: VersionRange): string
```

```text
Gets a string with no special symbols and spaces. Used for dir name
creation in tools.nim
```

## proc newVRAny

[Source](https://github.com/nim-lang/nimble/blob/d208ed8bf5dce7f2bb9841a43659b82b8152a6c5/src/nimblepkg/version.nim#L461) · [Declaration](https://nimble.eu.org/docs/nimble/0.28.0/m-dea7bc1b91bc.html#s-15735c89d169)

```nim
proc newVRAny(): VersionRange
```

## proc newVREarlier

[Source](https://github.com/nim-lang/nimble/blob/d208ed8bf5dce7f2bb9841a43659b82b8152a6c5/src/nimblepkg/version.nim#L464) · [Declaration](https://nimble.eu.org/docs/nimble/0.28.0/m-dea7bc1b91bc.html#s-3d65565b4bcc)

```nim
proc newVREarlier(ver: Version): VersionRange
```

## proc newVREq

[Source](https://github.com/nim-lang/nimble/blob/d208ed8bf5dce7f2bb9841a43659b82b8152a6c5/src/nimblepkg/version.nim#L467) · [Declaration](https://nimble.eu.org/docs/nimble/0.28.0/m-dea7bc1b91bc.html#s-4edf49dd8648)

```nim
proc newVREq(ver: Version): VersionRange
```

## proc findLatest

[Source](https://github.com/nim-lang/nimble/blob/d208ed8bf5dce7f2bb9841a43659b82b8152a6c5/src/nimblepkg/version.nim#L470) · [Declaration](https://nimble.eu.org/docs/nimble/0.28.0/m-dea7bc1b91bc.html#s-dc82f56b3bfe)

```nim
proc findLatest(verRange: VersionRange, versions: OrderedTable[Version, string]): tuple[ver: Version, tag: string]
```

## proc $

[Source](https://github.com/nim-lang/nimble/blob/d208ed8bf5dce7f2bb9841a43659b82b8152a6c5/src/nimblepkg/version.nim#L478) · [Declaration](https://nimble.eu.org/docs/nimble/0.28.0/m-dea7bc1b91bc.html#s-39f8e8237e03)

```nim
proc `$`(dep: PkgTuple): string
```

## proc hash

[Source](https://github.com/nim-lang/nimble/blob/d208ed8bf5dce7f2bb9841a43659b82b8152a6c5/src/nimblepkg/version.nim#L481) · [Declaration](https://nimble.eu.org/docs/nimble/0.28.0/m-dea7bc1b91bc.html#s-2fdb772c2ec6)

```nim
proc hash(pv: PkgTuple): Hash
```
