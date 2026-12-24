# results devel API

Reference: [results](https://nimble.eu.org/docs/results/devel/) · full · 96 indexed declarations

Commit: 6f4e4b08901645f41eae7730b29b8c1137365eb0 · Compiler: 2.4.4 · Coverage: 74%

## Declared requirements

```text
nim >= 1.2
```

## Builds

Isolated builds without dependencies. Not run means unknown.

- 2.4.4 (Linux amd64): docs full, compile passed, tests passed
- 2.2.4 (Linux amd64): docs full, compile passed, tests passed

## Modules

- [results](https://nimble.eu.org/docs/results/devel/m-793158184384.md): 96 declarations

## API diff

0.5.1 → devel: 0 added, 0 removed, 6 changed. [0.5.1](https://nimble.eu.org/docs/results/0.5.1/index.md) → [devel](https://nimble.eu.org/docs/results/devel/index.md)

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
