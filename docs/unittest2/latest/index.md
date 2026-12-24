# unittest2 0.3.1 API

Reference: [unittest2](https://nimble.eu.org/docs/unittest2/0.3.1/) · full · 49 indexed declarations

Commit: 9c14a218c83a3ddfed738af909259bc8ae3e3055 · Compiler: 2.4.4 · Coverage: 80%

## Declared requirements

```text
nim >= 2.0.6
```

## Builds

Isolated builds without dependencies. Not run means unknown.

- 2.4.4 (Linux amd64): docs full, compile passed, tests not run
- 2.2.4 (Linux amd64): docs full, compile passed, tests not run

## Modules

- [unittest2](https://nimble.eu.org/docs/unittest2/0.3.1/m-abf3fcffd09b.md): 49 declarations

## API diff

0.3.0 → 0.3.1: 4 added, 0 removed, 2 changed. [0.3.0](https://nimble.eu.org/docs/unittest2/0.3.0/index.md) → [0.3.1](https://nimble.eu.org/docs/unittest2/0.3.1/index.md)

```diff
- unittest2.nim: ConsoleOutputFormatter = ref object of OutputFormatter
  when false:
+ unittest2.nim: ConsoleOutputFormatter = ref object of OutputFormatter
  when false:
  when false:
    successCount*: int ## Number of consecutive successful tests since the last failure
                       ## (ansi mode only), used to compress the compact progress line -
                       ## see `successDisplay`.
- unittest2.nim: method testRunEnded(formatter: ConsoleOutputFormatter) {.raises: [],
    tags: [WriteIOEffect], forbids: [].}
+ unittest2.nim: method testRunEnded(formatter: ConsoleOutputFormatter) {.raises: [],
    tags: [ReadIOEffect, WriteIOEffect], forbids: [].}
+ unittest2.nim: unittest2ProcSuite {.booldefine.} = false
+ unittest2.nim: unittest2CompactDots {.booldefine.} = false
+ unittest2.nim: dotProgression = ".:-=+*#%@"
+ unittest2.nim: proc successDisplay(n: int): string {.raises: [], tags: [], forbids: [].}
```
