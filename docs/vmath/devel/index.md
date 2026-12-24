# vmath devel API

Reference: [vmath](https://nimble.eu.org/docs/vmath/devel/) · full · 537 indexed declarations

Commit: bc260143102153b76328783e1c76c96e52c52a4b · Compiler: 2.4.4 · Coverage: 16%

## Declared requirements

```text
nim >= 1.4.0
```

## Builds

Isolated builds without dependencies. Not run means unknown.

- 2.4.4 (Linux amd64): docs full, compile passed, tests not run
- 2.2.4 (Linux amd64): docs full, compile passed, tests not run

## Modules

- [vmath](https://nimble.eu.org/docs/vmath/devel/m-9b0510da878f.md): 537 declarations

## API diff

3.0.0 → devel: 20 added, 0 removed, 0 changed. [3.0.0](https://nimble.eu.org/docs/vmath/3.0.0/index.md) → [devel](https://nimble.eu.org/docs/vmath/devel/index.md)

```diff
+ src/vmath.nim: proc len[T](a: GVec2[T]): int {.inline.}
+ src/vmath.nim: proc len[T](a: GVec3[T]): int {.inline.}
+ src/vmath.nim: proc len[T](a: GVec4[T]): int {.inline.}
+ src/vmath.nim: proc len[T](a: GMat2[T]): int {.inline.}
+ src/vmath.nim: proc len[T](a: GMat3[T]): int {.inline.}
+ src/vmath.nim: proc len[T](a: GMat4[T]): int {.inline.}
+ src/vmath.nim: proc step[T: SomeFloat](edge, x: T): T {.inline.}
+ src/vmath.nim: proc step[T: SomeFloat](edge, x: GVec2[T]): type(x) {.inline.}
+ src/vmath.nim: proc step[T: SomeFloat](edge, x: GVec3[T]): type(x) {.inline.}
+ src/vmath.nim: proc step[T: SomeFloat](edge, x: GVec4[T]): type(x) {.inline.}
+ src/vmath.nim: proc step[T: SomeFloat](edge: T; x: GVec2[T]): type(x) {.inline.}
+ src/vmath.nim: proc step[T: SomeFloat](edge: T; x: GVec3[T]): type(x) {.inline.}
+ src/vmath.nim: proc step[T: SomeFloat](edge: T; x: GVec4[T]): type(x) {.inline.}
+ src/vmath.nim: proc smoothstep[T: SomeFloat](edge0, edge1, x: T): T {.inline.}
+ src/vmath.nim: proc smoothstep[T: SomeFloat](edge0, edge1, x: GVec2[T]): type(x) {.inline.}
+ src/vmath.nim: proc smoothstep[T: SomeFloat](edge0, edge1, x: GVec3[T]): type(x) {.inline.}
+ src/vmath.nim: proc smoothstep[T: SomeFloat](edge0, edge1, x: GVec4[T]): type(x) {.inline.}
+ src/vmath.nim: proc smoothstep[T: SomeFloat](edge0, edge1: T; x: GVec2[T]): type(x) {.inline.}
+ src/vmath.nim: proc smoothstep[T: SomeFloat](edge0, edge1: T; x: GVec3[T]): type(x) {.inline.}
+ src/vmath.nim: proc smoothstep[T: SomeFloat](edge0, edge1: T; x: GVec4[T]): type(x) {.inline.}
```
