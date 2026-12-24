# nimterop/build/jbb — nimterop 0.6.12

[Version index](https://nimble.eu.org/docs/nimterop/0.6.12/index.md) · [Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/build/jbb.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type JBBPackage

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/build/jbb.nim#L10) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-316abe9e15ae.html#s-6e8409eecabc)

```nim
type JBBPackage = ref object
  name*: string
  version*: string
  baseUrl*: string
  isGit*: bool
  url*: string
  arch*, os*, libc*: string
  sharedLibs*: seq[string]
  staticLibs*: seq[string]
  requires*: seq[JBBPackage]
  skipRequires*: seq[string]
```

```text
JBBPackage type that stores package information
```

## proc ==

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/build/jbb.nim#L40) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-316abe9e15ae.html#s-3fa1fd9e818f)

```nim
proc `==`(pkg1, pkg2: JBBPackage): bool
```

```text
Check if two JBBPackage objects are equal
```

## proc newJBBPackage

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/build/jbb.nim#L50) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-316abe9e15ae.html#s-77beb8e87aba)

```nim
proc newJBBPackage(name, version: string): JBBPackage
```

```text
Create a new JBBPackage with specified name and version
```

## proc getJBBRepo

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/build/jbb.nim#L144) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-316abe9e15ae.html#s-d30227d79c52)

```nim
proc getJBBRepo(pkg: JBBPackage, outdir: string)
```

```text
Clone JBB package repo and checkout version tag if version is
specified in package
```

## proc loadJBBInfo

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/build/jbb.nim#L180) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-316abe9e15ae.html#s-0651b0bbdbff)

```nim
proc loadJBBInfo(outdir: string): JBBPackage
```

```text
Load cached package info from `outdir/jbbinfo.json`
```

## proc saveJBBInfo

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/build/jbb.nim#L194) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-316abe9e15ae.html#s-0cb1027b52f0)

```nim
proc saveJBBInfo(pkg: JBBPackage, outdir: string)
```

```text
Save downloaded package info to `outdir/jbbinfo.json`
```

## proc dlJBBRequires

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/build/jbb.nim#L204) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-316abe9e15ae.html#s-bdddc9572817)

```nim
proc dlJBBRequires(pkg: JBBPackage, outdir: string)
```

## proc downloadJBB

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/build/jbb.nim#L205) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-316abe9e15ae.html#s-2cfbfd954635)

```nim
proc downloadJBB(pkg: JBBPackage, outdir: string, main = true)
```

```text
Download `pkg` from BinaryBuilder.org to `outdir`

High-level API that handles the end to end JBB process flow to find
latest package binary and downloads and extracts it to `outdir`.
```

## proc dlJBBRequires

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/build/jbb.nim#L245) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-316abe9e15ae.html#s-15d32ec83338)

```nim
proc dlJBBRequires(pkg: JBBPackage, outdir: string)
```

```text
Download all required dependencies of this `pkg`
```

## proc getJBBLDeps

[Source](https://github.com/nimterop/nimterop/blob/0c2ca16f7ad9b1798f1c28ca0a3268d98e845a8d/nimterop/build/jbb.nim#L259) · [Declaration](https://nimble.eu.org/docs/nimterop/0.6.12/m-316abe9e15ae.html#s-abb843660a6f)

```nim
proc getJBBLDeps(pkg: JBBPackage, outdir: string, shared: bool, main = true): seq[string]
```

```text
Get all BinaryBuilder.org libs - shared (.so|.dll) or static (.a|.lib) in pkg, including deps
in descending order

`outdir` is prefixed to each entry
```
