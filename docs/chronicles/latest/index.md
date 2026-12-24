# chronicles 0.12.4 API

Reference: [chronicles](https://nimble.eu.org/docs/chronicles/0.12.4/) · source · 150 indexed declarations

Commit: 45c823b8af409f82fa35fd5e1f6a7c9a06fe3137 · Compiler: unknown · Coverage: 1%

Static source index only. Conditional declarations, macros and inferred types may be missing.

Build diagnostic:

```text
/src/chronicles/formats.nim(5, 33) Error: cannot open file: stew/shims/macros
```

## Declared requirements

```text
nim >= 2.0.16
faststreams >= 0.3.0
serialization >= 0.5.0
json_serialization >= 0.4.0
testutils >= 0.8.0
```

## Builds

Isolated builds without dependencies. Not run means unknown.

- 2.4.4 (Linux amd64): docs failed, compile failed, tests not run
- 2.2.4 (Linux amd64): docs failed, compile failed, tests not run

## Modules

- [chronicles](https://nimble.eu.org/docs/chronicles/0.12.4/m-5dfaf792ec3e.md): 7 declarations
- [chronicles/ansicolors](https://nimble.eu.org/docs/chronicles/0.12.4/m-6c730b38482a.md): 4 declarations
- [chronicles/chronos\_tools](https://nimble.eu.org/docs/chronicles/0.12.4/m-07f5c5423d15.md): 2 declarations
- [chronicles/dynamic\_scope](https://nimble.eu.org/docs/chronicles/0.12.4/m-73587bc5e208.md): 2 declarations
- [chronicles/dynamic\_scope\_types](https://nimble.eu.org/docs/chronicles/0.12.4/m-76d6d84be8d1.md): 6 declarations
- [chronicles/formats](https://nimble.eu.org/docs/chronicles/0.12.4/m-cef555304348.md): 5 declarations
- [chronicles/helpers](https://nimble.eu.org/docs/chronicles/0.12.4/m-c2b8d0792d00.md): 1 declarations
- [chronicles/json\_records](https://nimble.eu.org/docs/chronicles/0.12.4/m-9654ad133549.md): 1 declarations
- [chronicles/log\_output](https://nimble.eu.org/docs/chronicles/0.12.4/m-1c7e1cdf037b.md): 32 declarations
- [chronicles/options](https://nimble.eu.org/docs/chronicles/0.12.4/m-ff0609b3ac95.md): 34 declarations
- [chronicles/scope\_helpers](https://nimble.eu.org/docs/chronicles/0.12.4/m-c78c0f42ca21.md): 12 declarations
- [chronicles/textblocks](https://nimble.eu.org/docs/chronicles/0.12.4/m-19c421ff3ac4.md): 4 declarations
- [chronicles/textformats](https://nimble.eu.org/docs/chronicles/0.12.4/m-f9c2dd6cadc8.md): 12 declarations
- [chronicles/textlines](https://nimble.eu.org/docs/chronicles/0.12.4/m-83b063df374d.md): 4 declarations
- [chronicles/timestamp](https://nimble.eu.org/docs/chronicles/0.12.4/m-125d621b0580.md): 1 declarations
- [chronicles/timings](https://nimble.eu.org/docs/chronicles/0.12.4/m-ce21fa830105.md): 3 declarations
- [chronicles/topics\_registry](https://nimble.eu.org/docs/chronicles/0.12.4/m-0c66fbbbb838.md): 20 declarations

## API diff

0.12.3 → 0.12.4: 0 added, 0 removed, 1 changed. [0.12.3](https://nimble.eu.org/docs/chronicles/0.12.3/index.md) → [0.12.4](https://nimble.eu.org/docs/chronicles/0.12.4/index.md)

```diff
- requires serialization
- requires json_serialization
- requires testutils
+ requires serialization >= 0.5.0
+ requires json_serialization >= 0.4.0
+ requires testutils >= 0.8.0
- chronicles/options.nim: const loggingEnabled    = handleYesNoOption chronicles_enabled
+ chronicles/options.nim: const loggingEnabled =
```
