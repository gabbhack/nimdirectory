# nimx/naketools — nimx devel

[Version index](https://nimble.eu.org/docs/nimx/devel/index.md) · [Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/naketools.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type Builder

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/naketools.nim#L8) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-feecdcfde795.html#s-d9008beab77c)

```nim
type Builder = ref object
  platform*: string
  appName*: string
  appVersion*: string
  buildNumber*: int
  bundleId*: string
  javaPackageId*: string
  disableClosureCompiler*: bool
  enableClosureCompilerSourceMap*: bool
  androidSdk*: string
  androidNdk*: string
  androidApi*: int
  sdlRoot*: string
  macOSSDKPath*: string
  macOSSDKVersion*: string
  macOSMinVersion*: string
  iOSSDKVersion*: string
  iOSMinVersion*: string
  iOSSimulatorDeviceId*: string
  nimVerbosity*: int
  nimParallelBuild*: int
  debugMode*: bool
  additionalNimFlags*: seq[string]
  additionalLinkerFlags*: seq[string]
  additionalCompilerFlags*: seq[string]
  additionalLibsToCopy*: seq[string]
  additionalPlistAttrs*: JsonNode
  runAfterBuild*: bool
  targetArchitectures*: seq[string]
  androidPermissions*: seq[string]
  screenOrientation*: string
  androidStaticLibraries*: seq[string]
  additionalAndroidResources*: seq[string]
  activityClassName*: string
  mainFile*: string
  codesignIdentity*: string
  teamId*: string
  emscriptenPreloadFiles*: seq[string]
  emscriptenPreJS*: seq[string]
  resourcePath*: string
  originalResourcePath*: string
  avoidSDL*: bool
  iosStatic*: bool
```

## proc iOSSDKPath

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/naketools.nim#L110) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-feecdcfde795.html#s-b39bdf58ee3b)

```nim
proc iOSSDKPath(version: string): string
```

## proc iOSSimulatorSDKPath

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/naketools.nim#L112) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-feecdcfde795.html#s-b6cc2cd490c0)

```nim
proc iOSSimulatorSDKPath(version: string): string
```

## proc versionCodeWithTime

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/naketools.nim#L177) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-feecdcfde795.html#s-e429d619bd06)

```nim
proc versionCodeWithTime(t: DateTime): int
```

## proc versionCodeWithTime

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/naketools.nim#L181) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-feecdcfde795.html#s-b0451db91231)

```nim
proc versionCodeWithTime(t: Time): int
```

## proc versionCodeWithTime

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/naketools.nim#L184) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-feecdcfde795.html#s-baeb738443e8)

```nim
proc versionCodeWithTime(): int
```

## proc newBuilder

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/naketools.nim#L187) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-feecdcfde795.html#s-dca5b0c6f098)

```nim
proc newBuilder(platform: string): Builder
```

## proc newBuilder

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/naketools.nim#L278) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-feecdcfde795.html#s-ec7772c3ae30)

```nim
proc newBuilder(): Builder
```

## var preprocessResources

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/naketools.nim#L289) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-feecdcfde795.html#s-5817d49327d5)

```nim
var preprocessResources : proc(b: Builder)
```

## var beforeBuild

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/naketools.nim#L290) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-feecdcfde795.html#s-95a569949ee5)

```nim
var beforeBuild: proc(b: Builder)
```

## var afterBuild

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/naketools.nim#L291) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-feecdcfde795.html#s-84bb74345c8d)

```nim
var afterBuild: proc(b: Builder)
```

## proc copyResourceAsIs

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/naketools.nim#L293) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-feecdcfde795.html#s-f8f3c80aed13)

```nim
proc copyResourceAsIs(b: Builder, path: string)
```

## proc convertResource

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/naketools.nim#L301) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-feecdcfde795.html#s-f53a8709201b)

```nim
proc convertResource(b: Builder, origPath, destExtension: string, conv : proc(fromPath, toPath: string))
```

## iterator allResources

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/naketools.nim#L310) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-feecdcfde795.html#s-d137a5b7acc2)

```nim
iterator allResources(b: Builder): string
```

## proc forEachResource

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/naketools.nim#L314) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-feecdcfde795.html#s-d9cec797e954)

```nim
proc forEachResource(b: Builder, p: proc(path: string))
```

## proc copyResources

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/naketools.nim#L317) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-feecdcfde795.html#s-6687bad43d90)

```nim
proc copyResources(b: Builder)
```
