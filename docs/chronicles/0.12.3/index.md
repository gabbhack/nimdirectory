# chronicles 0.12.3 API

Reference: [chronicles](https://nimble.eu.org/docs/chronicles/0.12.3/) · source · 150 indexed declarations

Commit: e7f87336d2fa47b7752b42f0be4cabd5663a5e5c · Compiler: unknown · Coverage: 1%

Static source index only. Conditional declarations, macros and inferred types may be missing.

Build diagnostic:

```text
/src/chronicles/formats.nim(5, 33) Error: cannot open file: stew/shims/macros
```

## Declared requirements

```text
nim >= 2.0.16
faststreams >= 0.3.0
serialization
json_serialization
testutils
```

## Builds

Isolated builds without dependencies. Not run means unknown.

- 2.4.4 (Linux amd64): docs failed, compile failed, tests not run
- 2.2.4 (Linux amd64): docs failed, compile failed, tests not run

## Modules

- [chronicles](https://nimble.eu.org/docs/chronicles/0.12.3/m-5dfaf792ec3e.md): 7 declarations
- [chronicles/ansicolors](https://nimble.eu.org/docs/chronicles/0.12.3/m-6c730b38482a.md): 4 declarations
- [chronicles/chronos\_tools](https://nimble.eu.org/docs/chronicles/0.12.3/m-07f5c5423d15.md): 2 declarations
- [chronicles/dynamic\_scope](https://nimble.eu.org/docs/chronicles/0.12.3/m-73587bc5e208.md): 2 declarations
- [chronicles/dynamic\_scope\_types](https://nimble.eu.org/docs/chronicles/0.12.3/m-76d6d84be8d1.md): 6 declarations
- [chronicles/formats](https://nimble.eu.org/docs/chronicles/0.12.3/m-cef555304348.md): 5 declarations
- [chronicles/helpers](https://nimble.eu.org/docs/chronicles/0.12.3/m-c2b8d0792d00.md): 1 declarations
- [chronicles/json\_records](https://nimble.eu.org/docs/chronicles/0.12.3/m-9654ad133549.md): 1 declarations
- [chronicles/log\_output](https://nimble.eu.org/docs/chronicles/0.12.3/m-1c7e1cdf037b.md): 32 declarations
- [chronicles/options](https://nimble.eu.org/docs/chronicles/0.12.3/m-ff0609b3ac95.md): 34 declarations
- [chronicles/scope\_helpers](https://nimble.eu.org/docs/chronicles/0.12.3/m-c78c0f42ca21.md): 12 declarations
- [chronicles/textblocks](https://nimble.eu.org/docs/chronicles/0.12.3/m-19c421ff3ac4.md): 4 declarations
- [chronicles/textformats](https://nimble.eu.org/docs/chronicles/0.12.3/m-f9c2dd6cadc8.md): 12 declarations
- [chronicles/textlines](https://nimble.eu.org/docs/chronicles/0.12.3/m-83b063df374d.md): 4 declarations
- [chronicles/timestamp](https://nimble.eu.org/docs/chronicles/0.12.3/m-125d621b0580.md): 1 declarations
- [chronicles/timings](https://nimble.eu.org/docs/chronicles/0.12.3/m-ce21fa830105.md): 3 declarations
- [chronicles/topics\_registry](https://nimble.eu.org/docs/chronicles/0.12.3/m-0c66fbbbb838.md): 20 declarations

## API diff

0.12.3 → devel: 0 added, 1 removed, 2 changed. [0.12.3](https://nimble.eu.org/docs/chronicles/0.12.3/index.md) → [devel](https://nimble.eu.org/docs/chronicles/devel/index.md)

```diff
- requires serialization
- requires json_serialization
- requires testutils
+ requires serialization >= 0.5.0
+ requires stew >= 0.6.4
+ requires json_serialization >= 0.4.0
+ requires testutils >= 0.8.4
- chronicles/options.nim: const loggingEnabled    = handleYesNoOption chronicles_enabled
+ chronicles/options.nim: const loggingEnabled =
- chronicles/textformats.nim: macro isDefaultDollar(call: typed): bool
+ chronicles/textformats.nim: macro isDefaultDollar(value, call: typed): bool
- chronicles/scope_helpers.nim: proc skipTypedesc(n: NimNode): NimNode
```
