# nimblepkg/downloadnim — nimble 0.28.1

[Version index](https://nimble.eu.org/docs/nimble/0.28.1/index.md) · [Source](https://github.com/nim-lang/nimble/blob/9d01187fd7f350e91e108b5e4ad9373dfe3c8f6e/src/nimblepkg/downloadnim.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## proc getBinArchiveFormat

[Source](https://github.com/nim-lang/nimble/blob/9d01187fd7f350e91e108b5e4ad9373dfe3c8f6e/src/nimblepkg/downloadnim.nim#L23) · [Declaration](https://nimble.eu.org/docs/nimble/0.28.1/m-ff31dd55f3fa.html#s-56ad82eb9762)

```nim
proc getBinArchiveFormat(): string
```

## proc getCpuArch

[Source](https://github.com/nim-lang/nimble/blob/9d01187fd7f350e91e108b5e4ad9373dfe3c8f6e/src/nimblepkg/downloadnim.nim#L29) · [Declaration](https://nimble.eu.org/docs/nimble/0.28.1/m-ff31dd55f3fa.html#s-39a09906a649)

```nim
proc getCpuArch(): int
```

```text
Get CPU arch on Windows - get env var PROCESSOR_ARCHITECTURE
```

## proc getNimBinariesDir

[Source](https://github.com/nim-lang/nimble/blob/9d01187fd7f350e91e108b5e4ad9373dfe3c8f6e/src/nimblepkg/downloadnim.nim#L52) · [Declaration](https://nimble.eu.org/docs/nimble/0.28.1/m-ff31dd55f3fa.html#s-445eecfccee6)

```nim
proc getNimBinariesDir(options: Options): string
```

## proc getMingwPath

[Source](https://github.com/nim-lang/nimble/blob/9d01187fd7f350e91e108b5e4ad9373dfe3c8f6e/src/nimblepkg/downloadnim.nim#L55) · [Declaration](https://nimble.eu.org/docs/nimble/0.28.1/m-ff31dd55f3fa.html#s-e54d1a1b78ac)

```nim
proc getMingwPath(options: Options): string
```

## proc getMingwBin

[Source](https://github.com/nim-lang/nimble/blob/9d01187fd7f350e91e108b5e4ad9373dfe3c8f6e/src/nimblepkg/downloadnim.nim#L59) · [Declaration](https://nimble.eu.org/docs/nimble/0.28.1/m-ff31dd55f3fa.html#s-0764ae5e6b97)

```nim
proc getMingwBin(options: Options): string
```

## proc isDefaultCCInPath

[Source](https://github.com/nim-lang/nimble/blob/9d01187fd7f350e91e108b5e4ad9373dfe3c8f6e/src/nimblepkg/downloadnim.nim#L62) · [Declaration](https://nimble.eu.org/docs/nimble/0.28.1/m-ff31dd55f3fa.html#s-ffadfa4b456d)

```nim
proc isDefaultCCInPath(): bool
```

## proc getGccArch

[Source](https://github.com/nim-lang/nimble/blob/9d01187fd7f350e91e108b5e4ad9373dfe3c8f6e/src/nimblepkg/downloadnim.nim#L69) · [Declaration](https://nimble.eu.org/docs/nimble/0.28.1/m-ff31dd55f3fa.html#s-989968803757)

```nim
proc getGccArch(options: Options): int
```

```text
Get gcc arch by getting pointer size x 8
```

## proc isRosetta

[Source](https://github.com/nim-lang/nimble/blob/9d01187fd7f350e91e108b5e4ad9373dfe3c8f6e/src/nimblepkg/downloadnim.nim#L102) · [Declaration](https://nimble.eu.org/docs/nimble/0.28.1/m-ff31dd55f3fa.html#s-6e98de619557)

```nim
proc isRosetta(): bool
```

## proc isAppleSilicon

[Source](https://github.com/nim-lang/nimble/blob/9d01187fd7f350e91e108b5e4ad9373dfe3c8f6e/src/nimblepkg/downloadnim.nim#L110) · [Declaration](https://nimble.eu.org/docs/nimble/0.28.1/m-ff31dd55f3fa.html#s-5e5a0df58021)

```nim
proc isAppleSilicon(): bool
```

## proc getPlatformString

[Source](https://github.com/nim-lang/nimble/blob/9d01187fd7f350e91e108b5e4ad9373dfe3c8f6e/src/nimblepkg/downloadnim.nim#L119) · [Declaration](https://nimble.eu.org/docs/nimble/0.28.1/m-ff31dd55f3fa.html#s-3735edc07612)

```nim
proc getPlatformString(arch: int): string
```

```text
Returns the platform string used in releases.json (e.g., "linux_x64", "macosx_arm64")
```

## type NimArchive

[Source](https://github.com/nim-lang/nimble/blob/9d01187fd7f350e91e108b5e4ad9373dfe3c8f6e/src/nimblepkg/downloadnim.nim#L142) · [Declaration](https://nimble.eu.org/docs/nimble/0.28.1/m-ff31dd55f3fa.html#s-0fe644190e0a)

```nim
type NimArchive = tuple[url, digest: string]
```

```text
Where a Nim archive is published, with the digest published for it ("" when
there is none).
```

## proc getNightliesUrl

[Source](https://github.com/nim-lang/nimble/blob/9d01187fd7f350e91e108b5e4ad9373dfe3c8f6e/src/nimblepkg/downloadnim.nim#L154) · [Declaration](https://nimble.eu.org/docs/nimble/0.28.1/m-ff31dd55f3fa.html#s-9b89b59a4627)

```nim
proc getNightliesUrl(parsedContents: JsonNode, arch: int): (string, string, string)
```

```text
The URL, release tag and digest of the newest devel nightly for this platform.
```

## proc getLatestCommit

[Source](https://github.com/nim-lang/nimble/blob/9d01187fd7f350e91e108b5e4ad9373dfe3c8f6e/src/nimblepkg/downloadnim.nim#L194) · [Declaration](https://nimble.eu.org/docs/nimble/0.28.1/m-ff31dd55f3fa.html#s-21b3364707f8)

```nim
proc getLatestCommit(repo, branch: string): string
```

```text
Get latest commit for remote Git repo with ls-remote

Returns "" if Git isn't available
```

## proc doCmdRaw

[Source](https://github.com/nim-lang/nimble/blob/9d01187fd7f350e91e108b5e4ad9373dfe3c8f6e/src/nimblepkg/downloadnim.nim#L211) · [Declaration](https://nimble.eu.org/docs/nimble/0.28.1/m-ff31dd55f3fa.html#s-8bfb8f5421fd)

```nim
proc doCmdRaw(cmd: string)
```

## proc downloadFile

[Source](https://github.com/nim-lang/nimble/blob/9d01187fd7f350e91e108b5e4ad9373dfe3c8f6e/src/nimblepkg/downloadnim.nim#L483) · [Declaration](https://nimble.eu.org/docs/nimble/0.28.1/m-ff31dd55f3fa.html#s-0ab82c532278)

```nim
proc downloadFile( url, outputPath: string, disableSslCertCheck = false, sha256 = ""
```

## proc getDownloadPath

[Source](https://github.com/nim-lang/nimble/blob/9d01187fd7f350e91e108b5e4ad9373dfe3c8f6e/src/nimblepkg/downloadnim.nim#L515) · [Declaration](https://nimble.eu.org/docs/nimble/0.28.1/m-ff31dd55f3fa.html#s-3d097f5f82cd)

```nim
proc getDownloadPath(downloadUrl: string, options: Options): string
```

## proc downloadNimArchive

[Source](https://github.com/nim-lang/nimble/blob/9d01187fd7f350e91e108b5e4ad9373dfe3c8f6e/src/nimblepkg/downloadnim.nim#L554) · [Declaration](https://nimble.eu.org/docs/nimble/0.28.1/m-ff31dd55f3fa.html#s-c6bd837e686f)

```nim
proc downloadNimArchive(url, digest: string, options: Options): Future[string] {.async.}
```

```text
Downloads the Nim archive at `url` into the binaries dir, or reuses the copy
already there, and returns its path. Either way it must have the SHA-256
published for it (`digest`, or nim-lang.org's `.sha256` file), when there is one.
```

## proc getBinaryFromReleases

[Source](https://github.com/nim-lang/nimble/blob/9d01187fd7f350e91e108b5e4ad9373dfe3c8f6e/src/nimblepkg/downloadnim.nim#L564) · [Declaration](https://nimble.eu.org/docs/nimble/0.28.1/m-ff31dd55f3fa.html#s-456490f12837)

```nim
proc getBinaryFromReleases( releases: JsonNode, version: Version, platform: string
```

## proc getBinaryUrlFromReleases

[Source](https://github.com/nim-lang/nimble/blob/9d01187fd7f350e91e108b5e4ad9373dfe3c8f6e/src/nimblepkg/downloadnim.nim#L581) · [Declaration](https://nimble.eu.org/docs/nimble/0.28.1/m-ff31dd55f3fa.html#s-78b8677829c7)

```nim
proc getBinaryUrlFromReleases(version: Version, arch: int, disableSslCertCheck = false): Future[Option[NimArchive]] {.async.}
```

```text
Get the binary download URL for a specific version and platform from releases.json
Returns None if the platform/version combination is not available
```

## proc canExtractNimXz

[Source](https://github.com/nim-lang/nimble/blob/9d01187fd7f350e91e108b5e4ad9373dfe3c8f6e/src/nimblepkg/downloadnim.nim#L590) · [Declaration](https://nimble.eu.org/docs/nimble/0.28.1/m-ff31dd55f3fa.html#s-8545379afa76)

```nim
proc canExtractNimXz(): bool
```

```text
Whether this system can decompress Nim's prebuilt `.tar.xz` binary.

Nim ships Linux/macOS binaries only as `.tar.xz`. `unxz`/`xz` on PATH can
decompress it (directly, or via GNU tar which shells out to `xz`), and a
libarchive/bsdtar `tar` (e.g. macOS) decompresses xz itself. A GNU tar with
no `xz`/`unxz` available CANNOT — so we must not download the `.tar.xz`
there and should build from the `.tar.gz` source instead. See #1758.
```

## proc downloadNim

[Source](https://github.com/nim-lang/nimble/blob/9d01187fd7f350e91e108b5e4ad9373dfe3c8f6e/src/nimblepkg/downloadnim.nim#L710) · [Declaration](https://nimble.eu.org/docs/nimble/0.28.1/m-ff31dd55f3fa.html#s-ee87c6718e4d)

```nim
proc downloadNim(version: Version, options: Options): Future[string] {.async.}
```

```text
Returns the path of the downloaded .tar.(gz|xz) file.
```

## proc downloadCSources

[Source](https://github.com/nim-lang/nimble/blob/9d01187fd7f350e91e108b5e4ad9373dfe3c8f6e/src/nimblepkg/downloadnim.nim#L722) · [Declaration](https://nimble.eu.org/docs/nimble/0.28.1/m-ff31dd55f3fa.html#s-2b64160c6a62)

```nim
proc downloadCSources(options: Options): string
```

## proc downloadMingw

[Source](https://github.com/nim-lang/nimble/blob/9d01187fd7f350e91e108b5e4ad9373dfe3c8f6e/src/nimblepkg/downloadnim.nim#L736) · [Declaration](https://nimble.eu.org/docs/nimble/0.28.1/m-ff31dd55f3fa.html#s-8b8847992df4)

```nim
proc downloadMingw(options: Options): string
```

## proc getOfficialReleases

[Source](https://github.com/nim-lang/nimble/blob/9d01187fd7f350e91e108b5e4ad9373dfe3c8f6e/src/nimblepkg/downloadnim.nim#L748) · [Declaration](https://nimble.eu.org/docs/nimble/0.28.1/m-ff31dd55f3fa.html#s-808c6a99e68a)

```nim
proc getOfficialReleases(options: Options): Future[seq[Version]] {.async.}
```

## template isDevel

[Source](https://github.com/nim-lang/nimble/blob/9d01187fd7f350e91e108b5e4ad9373dfe3c8f6e/src/nimblepkg/downloadnim.nim#L830) · [Declaration](https://nimble.eu.org/docs/nimble/0.28.1/m-ff31dd55f3fa.html#s-de93639472d8)

```nim
template isDevel(version: Version): bool
```

## proc gitUpdate

[Source](https://github.com/nim-lang/nimble/blob/9d01187fd7f350e91e108b5e4ad9373dfe3c8f6e/src/nimblepkg/downloadnim.nim#L833) · [Declaration](https://nimble.eu.org/docs/nimble/0.28.1/m-ff31dd55f3fa.html#s-5aea1f389086)

```nim
proc gitUpdate(version: Version, extractDir: string, options: Options): bool
```

## proc gitInit

[Source](https://github.com/nim-lang/nimble/blob/9d01187fd7f350e91e108b5e4ad9373dfe3c8f6e/src/nimblepkg/downloadnim.nim#L856) · [Declaration](https://nimble.eu.org/docs/nimble/0.28.1/m-ff31dd55f3fa.html#s-83a18e257b14)

```nim
proc gitInit(version: Version, extractDir: string, options: Options)
```

## proc extract

[Source](https://github.com/nim-lang/nimble/blob/9d01187fd7f350e91e108b5e4ad9373dfe3c8f6e/src/nimblepkg/downloadnim.nim#L883) · [Declaration](https://nimble.eu.org/docs/nimble/0.28.1/m-ff31dd55f3fa.html#s-03040fb7b71b)

```nim
proc extract(path: string, extractDir: string)
```

## proc getNimInstallationDir

[Source](https://github.com/nim-lang/nimble/blob/9d01187fd7f350e91e108b5e4ad9373dfe3c8f6e/src/nimblepkg/downloadnim.nim#L947) · [Declaration](https://nimble.eu.org/docs/nimble/0.28.1/m-ff31dd55f3fa.html#s-e84c8baa5c4a)

```nim
proc getNimInstallationDir(options: Options, version: Version): string
```

## proc isNimDirProperlyExtracted

[Source](https://github.com/nim-lang/nimble/blob/9d01187fd7f350e91e108b5e4ad9373dfe3c8f6e/src/nimblepkg/downloadnim.nim#L950) · [Declaration](https://nimble.eu.org/docs/nimble/0.28.1/m-ff31dd55f3fa.html#s-61a45eba21b0)

```nim
proc isNimDirProperlyExtracted(extractDir: string): bool
```

## proc extractNimIfNeeded

[Source](https://github.com/nim-lang/nimble/blob/9d01187fd7f350e91e108b5e4ad9373dfe3c8f6e/src/nimblepkg/downloadnim.nim#L957) · [Declaration](https://nimble.eu.org/docs/nimble/0.28.1/m-ff31dd55f3fa.html#s-24b8f7a3b2c5)

```nim
proc extractNimIfNeeded( path, extractDir: string, options: Options, attempts: int = 0
```

## proc downloadAndExtractNim

[Source](https://github.com/nim-lang/nimble/blob/9d01187fd7f350e91e108b5e4ad9373dfe3c8f6e/src/nimblepkg/downloadnim.nim#L991) · [Declaration](https://nimble.eu.org/docs/nimble/0.28.1/m-ff31dd55f3fa.html#s-0f8da5fc2676)

```nim
proc downloadAndExtractNim( version: Version, options: Options
```

## proc downloadAndExtractNimMatchedVersion

[Source](https://github.com/nim-lang/nimble/blob/9d01187fd7f350e91e108b5e4ad9373dfe3c8f6e/src/nimblepkg/downloadnim.nim#L1024) · [Declaration](https://nimble.eu.org/docs/nimble/0.28.1/m-ff31dd55f3fa.html#s-8c3e0334f63f)

```nim
proc downloadAndExtractNimMatchedVersion( ver: VersionRange, options: Options
```

## type NimInstalled

[Source](https://github.com/nim-lang/nimble/blob/9d01187fd7f350e91e108b5e4ad9373dfe3c8f6e/src/nimblepkg/downloadnim.nim#L1039) · [Declaration](https://nimble.eu.org/docs/nimble/0.28.1/m-ff31dd55f3fa.html#s-41b96a81cdf1)

```nim
type NimInstalled = tuple[dir: string, ver: Version]
```

## proc findNimInBinariesDir

[Source](https://github.com/nim-lang/nimble/blob/9d01187fd7f350e91e108b5e4ad9373dfe3c8f6e/src/nimblepkg/downloadnim.nim#L1045) · [Declaration](https://nimble.eu.org/docs/nimble/0.28.1/m-ff31dd55f3fa.html#s-c3a166cd9618)

```nim
proc findNimInBinariesDir(require: PkgTuple, options: Options): Option[PackageInfo]
```

```text
The newest Nim already extracted in the binaries dir that satisfies
`require`. Not `findPkg`: that matches with `withinRange`, which lets a
plain release satisfy a `#special` requirement (deliberate, for validating
a download), and here that would hand back e.g. `nim-2.0.4` for
`nim#devel` and devel would never be installed.
```

## proc installNimFromBinariesDir

[Source](https://github.com/nim-lang/nimble/blob/9d01187fd7f350e91e108b5e4ad9373dfe3c8f6e/src/nimblepkg/downloadnim.nim#L1072) · [Declaration](https://nimble.eu.org/docs/nimble/0.28.1/m-ff31dd55f3fa.html#s-173dc1d7db13)

```nim
proc installNimFromBinariesDir( require: PkgTuple, options: Options
```
