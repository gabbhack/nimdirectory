# nimterop/build/conan — nimterop 0.6.13

[Version index](https://nimble.eu.org/docs/nimterop/0.6.13/index.md) · [Source](https://github.com/nimterop/nimterop/blob/f7cee5c983650336f93fde5d4fea087863ac0e5e/nimterop/build/conan.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type ConanPackage

[Source](https://github.com/nimterop/nimterop/blob/f7cee5c983650336f93fde5d4fea087863ac0e5e/nimterop/build/conan.nim#L11) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.13/m-754daaeca0ed.html#s-3289ec69cfa8)

```nim
type ConanPackage = ref object
  name*: string
  version*: string
  user*: string
  channel*: string
  recipes*: OrderedTableRef[string, seq[ConanBuild]]
  arch*, os*, compiler*, compversion*: string
  bhash*: string
  shared*: bool
  sharedLibs*: seq[string]
  staticLibs*: seq[string]
  requires*: seq[ConanPackage]
  skipRequires*: seq[string]
```

```text
ConanPackage type that stores conan uri and recipes/builds/revisions
```

## type ConanBuild

[Source](https://github.com/nimterop/nimterop/blob/f7cee5c983650336f93fde5d4fea087863ac0e5e/nimterop/build/conan.nim#L29) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.13/m-754daaeca0ed.html#s-5ee193e37b46)

```nim
type ConanBuild = ref object
  bhash*: string
  settings*: TableRef[string, string]
  options*: TableRef[string, string]
  requires*: seq[string]
  recipe_hash*: string
  revisions*: seq[string]
```

```text
Build type that stores build specific info and revisions
```

## proc addAltConanBaseUrl

[Source](https://github.com/nimterop/nimterop/blob/f7cee5c983650336f93fde5d4fea087863ac0e5e/nimterop/build/conan.nim#L64) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.13/m-754daaeca0ed.html#s-503ec86e365c)

```nim
proc addAltConanBaseUrl(name, url: string)
```

## proc ==

[Source](https://github.com/nimterop/nimterop/blob/f7cee5c983650336f93fde5d4fea087863ac0e5e/nimterop/build/conan.nim#L86) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.13/m-754daaeca0ed.html#s-3159613277b0)

```nim
proc `==`(pkg1, pkg2: ConanPackage): bool
```

```text
Check if two ConanPackage objects are equal
```

## proc newConanPackage

[Source](https://github.com/nimterop/nimterop/blob/f7cee5c983650336f93fde5d4fea087863ac0e5e/nimterop/build/conan.nim#L102) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.13/m-754daaeca0ed.html#s-df0251e8b91f)

```nim
proc newConanPackage(name, version, user = "_", channel = "_", bhash = "", shared = true): ConanPackage
```

```text
Create a new ConanPackage with specified name and version
```

## proc newConanPackageFromUri

[Source](https://github.com/nimterop/nimterop/blob/f7cee5c983650336f93fde5d4fea087863ac0e5e/nimterop/build/conan.nim#L123) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.13/m-754daaeca0ed.html#s-2505a22c74d1)

```nim
proc newConanPackageFromUri(uri: string, shared = true): ConanPackage
```

```text
Create a new ConanPackage from a conan uri typically formatted as name/version[@user/channel][:bhash]
```

## proc getUriFromConanPackage

[Source](https://github.com/nimterop/nimterop/blob/f7cee5c983650336f93fde5d4fea087863ac0e5e/nimterop/build/conan.nim#L150) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.13/m-754daaeca0ed.html#s-b112e261fedc)

```nim
proc getUriFromConanPackage(pkg: ConanPackage): string
```

```text
Convert a ConanPackage to a conan uri
```

## proc searchConan

[Source](https://github.com/nimterop/nimterop/blob/f7cee5c983650336f93fde5d4fea087863ac0e5e/nimterop/build/conan.nim#L162) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.13/m-754daaeca0ed.html#s-71a7974b4211)

```nim
proc searchConan(name: string, version = "", user = "", channel = ""): ConanPackage
```

```text
Search for package by `name` and optional `version`, `user` and `channel`

Search is quite slow so it is preferable to specify a version and use `getConanBuilds()`
```

## proc searchConan

[Source](https://github.com/nimterop/nimterop/blob/f7cee5c983650336f93fde5d4fea087863ac0e5e/nimterop/build/conan.nim#L198) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.13/m-754daaeca0ed.html#s-8aa9c2b8b39a)

```nim
proc searchConan(pkg: ConanPackage): ConanPackage
```

```text
Search for latest package based on incomplete package info
```

## proc getConanBuilds

[Source](https://github.com/nimterop/nimterop/blob/f7cee5c983650336f93fde5d4fea087863ac0e5e/nimterop/build/conan.nim#L202) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.13/m-754daaeca0ed.html#s-2e7d380213ac)

```nim
proc getConanBuilds(pkg: ConanPackage, filter = "")
```

```text
Get all builds for a package based on the C compiler's target OS/arch info

`filter` can be used to tweak search terms
   e.g. build_type=Debug&compiler=clang
```

## proc getConanRevisions

[Source](https://github.com/nimterop/nimterop/blob/f7cee5c983650336f93fde5d4fea087863ac0e5e/nimterop/build/conan.nim#L278) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.13/m-754daaeca0ed.html#s-421787a1e3da)

```nim
proc getConanRevisions(pkg: ConanPackage, bld: ConanBuild)
```

```text
Get all revisions of a build
```

## proc loadConanInfo

[Source](https://github.com/nimterop/nimterop/blob/f7cee5c983650336f93fde5d4fea087863ac0e5e/nimterop/build/conan.nim#L298) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.13/m-754daaeca0ed.html#s-42f0b3ef8c3c)

```nim
proc loadConanInfo(outdir: string): ConanPackage
```

```text
Load cached package info from `outdir/conaninfo.json`
```

## proc saveConanInfo

[Source](https://github.com/nimterop/nimterop/blob/f7cee5c983650336f93fde5d4fea087863ac0e5e/nimterop/build/conan.nim#L312) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.13/m-754daaeca0ed.html#s-c847ca0dbc1a)

```nim
proc saveConanInfo(pkg: ConanPackage, outdir: string)
```

```text
Save downloaded package info to `outdir/conaninfo.json`
```

## proc dlConanBuild

[Source](https://github.com/nimterop/nimterop/blob/f7cee5c983650336f93fde5d4fea087863ac0e5e/nimterop/build/conan.nim#L341) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.13/m-754daaeca0ed.html#s-8974ac472d46)

```nim
proc dlConanBuild(pkg: ConanPackage, bld: ConanBuild, outdir: string, revision = "")
```

```text
Download specific `revision` of `bld` to `outdir`

If omitted, the latest revision (first) is downloaded
```

## proc dlConanRequires

[Source](https://github.com/nimterop/nimterop/blob/f7cee5c983650336f93fde5d4fea087863ac0e5e/nimterop/build/conan.nim#L386) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.13/m-754daaeca0ed.html#s-0a65035f75bf)

```nim
proc dlConanRequires(pkg: ConanPackage, bld: ConanBuild, outdir: string)
```

## proc downloadConan

[Source](https://github.com/nimterop/nimterop/blob/f7cee5c983650336f93fde5d4fea087863ac0e5e/nimterop/build/conan.nim#L387) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.13/m-754daaeca0ed.html#s-0f4a809e292d)

```nim
proc downloadConan(pkg: ConanPackage, outdir: string, main = true)
```

```text
Download latest recipe/build/revision of `pkg` to `outdir`

High-level API that handles the end to end Conan process flow to find
latest package binary and downloads and extracts it to `outdir`.
```

## proc dlConanRequires

[Source](https://github.com/nimterop/nimterop/blob/f7cee5c983650336f93fde5d4fea087863ac0e5e/nimterop/build/conan.nim#L427) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.13/m-754daaeca0ed.html#s-74b408f37198)

```nim
proc dlConanRequires(pkg: ConanPackage, bld: ConanBuild, outdir: string)
```

```text
Download all required dependencies of this `bld`

This is not required for shared libs since conan builds them
with all dependencies statically linked in
```

## proc getConanLDeps

[Source](https://github.com/nimterop/nimterop/blob/f7cee5c983650336f93fde5d4fea087863ac0e5e/nimterop/build/conan.nim#L450) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.13/m-754daaeca0ed.html#s-44c66e5300c7)

```nim
proc getConanLDeps(pkg: ConanPackage, outdir: string, main = true): seq[string]
```

```text
Get all Conan libs - shared (.so|.dll) or static (.a|.lib) in pkg, including deps
in descending order

`outdir` is prefixed to each entry
```
