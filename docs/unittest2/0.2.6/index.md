# unittest2 0.2.6 API

Reference: [unittest2](https://nimble.eu.org/docs/unittest2/0.2.6/) · full · 45 indexed declarations

Commit: 299d1db9f758e24cf9bccd85f40a40fb1c17f480 · Compiler: 2.4.4 · Coverage: 78%

## Declared requirements

```text
nim >= 1.6.0
```

## Builds

Isolated builds without dependencies. Not run means unknown.

- 2.4.4 (Linux amd64): docs full, compile passed, tests not run
- 2.2.4 (Linux amd64): docs full, compile passed, tests not run

## Modules

- [unittest2](https://nimble.eu.org/docs/unittest2/0.2.6/m-abf3fcffd09b.md): 45 declarations

## API diff

0.2.6 → devel: 4 added, 0 removed, 2 changed. [0.2.6](https://nimble.eu.org/docs/unittest2/0.2.6/index.md) → [devel](https://nimble.eu.org/docs/unittest2/devel/index.md)

```diff
- requires nim >= 1.6.0
+ requires nim >= 2.0.6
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
