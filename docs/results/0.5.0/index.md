# results 0.5.0 API

Reference: [results](https://nimble.eu.org/docs/results/0.5.0/) · full · 96 indexed declarations

Commit: 57b2392ad69849e3e2d02b74a8a0feee2c3d9570 · Compiler: 2.4.4 · Coverage: 74%

## Declared requirements

```text
nim >= 1.2
```

## Builds

Isolated builds without dependencies. Not run means unknown.

- 2.4.4 (Linux amd64): docs full, compile passed, tests failed
- 2.2.4 (Linux amd64): docs full, compile passed, tests failed

## Modules

- [results](https://nimble.eu.org/docs/results/0.5.0/m-793158184384.md): 96 declarations

## API diff

0.5.0 → devel: 0 added, 0 removed, 6 changed. [0.5.0](https://nimble.eu.org/docs/results/0.5.0/index.md) → [devel](https://nimble.eu.org/docs/results/devel/index.md)

```diff
- results.nim: template ok[T: not void; E](R: type Result[T, E]; x: untyped): R:type
+ results.nim: template ok[T: not void; E](R: type Result[T, E]; x: typed): R:type
- results.nim: template ok[T: not void; E](self: var Result[T, E]; x: untyped)
+ results.nim: template ok[T: not void; E](self: var Result[T, E]; x: typed)
- results.nim: template ok(v: auto): auto
+ results.nim: template ok(v: typed): auto
- results.nim: template err[T; E: not void](R: type Result[T, E]; x: untyped): R:type
+ results.nim: template err[T; E: not void](R: type Result[T, E]; x: typed): R:type
- results.nim: template err[T; E: not void](self: var Result[T, E]; x: untyped)
+ results.nim: template err[T; E: not void](self: var Result[T, E]; x: typed)
- results.nim: template err(v: auto): auto
+ results.nim: template err(v: typed): auto
```
