# vmath 2.0.1 API

Reference: [vmath](https://nimble.eu.org/docs/vmath/2.0.1/) · full · 500 indexed declarations

Commit: ddfcd738578c47ed3330b917f5efecf5a15128b2 · Compiler: 2.4.4 · Coverage: 13%

## Declared requirements

```text
nim >= 1.4.0
```

## Builds

Isolated builds without dependencies. Not run means unknown.

- 2.4.4 (Linux amd64): docs full, compile passed, tests passed
- 2.2.4 (Linux amd64): docs full, compile passed, tests passed

## Modules

- [vmath](https://nimble.eu.org/docs/vmath/2.0.1/m-9b0510da878f.md): 500 declarations

## API diff

2.0.1 → devel: 37 added, 0 removed, 2 changed. [2.0.1](https://nimble.eu.org/docs/vmath/2.0.1/index.md) → [devel](https://nimble.eu.org/docs/vmath/devel/index.md)

```diff
- src/vmath.nim: proc lookAt[T](eye, center, up: GVec3[T]): GMat4[T] {.deprecated: "Wrong coordinate system. Use toAngles(eye, center).fromAngles() instead to get right-handed-z-forward coordinate system",
    inline.}
+ src/vmath.nim: proc lookAt[T](eye, center, up: GVec3[T]): GMat4[T] {.inline.}
- src/vmath.nim: proc lookAt[T](eye, center: GVec3[T]): GMat4[T] {.deprecated: "Wrong coordinate system. Use toAngles(eye, center).fromAngles() instead to get right-handed-z-forward coordinate system",
    inline.}
+ src/vmath.nim: proc lookAt[T](eye, center: GVec3[T]): GMat4[T] {.inline.}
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
+ src/vmath.nim: proc `*`[T](a, b: GMat2[T]): GMat2[T] {.inline.}
+ src/vmath.nim: proc `*`[T](a: GVec4[T]; b: GVec3[T]): GVec3[T] {.inline, inline.}
+ src/vmath.nim: proc mat4(m: DMat4): Mat4 {.inline, inline, raises: [], tags: [], forbids: [].}
+ src/vmath.nim: proc mat4(m: Mat4): Mat4 {.inline, inline, raises: [], tags: [], forbids: [].}
+ src/vmath.nim: proc dmat4(m: Mat4): DMat4 {.inline, inline, raises: [], tags: [], forbids: [].}
+ src/vmath.nim: proc dmat4(m: DMat4): DMat4 {.inline, inline, raises: [], tags: [], forbids: [].}
+ src/vmath.nim: proc transpose[T](a: GMat2[T]): GMat2[T] {.inline.}
+ src/vmath.nim: proc determinant[T](a: GMat2[T]): T {.inline.}
+ src/vmath.nim: proc inverse[T](a: GMat2[T]): GMat2[T] {.inline.}
+ src/vmath.nim: proc toAngles[T](m: GVec4[T]): GVec3[T] {.inline.}
+ src/vmath.nim: proc quatInverse[T](q: GVec4[T]): GVec4[T] {.inline.}
+ src/vmath.nim: proc slerp[T](a, b: GVec4[T]; t: T): GVec4[T] {.inline.}
+ src/vmath.nim: proc quatRotateX[T](angle: T): GVec4[T] {.inline.}
+ src/vmath.nim: proc quatRotateY[T](angle: T): GVec4[T] {.inline.}
+ src/vmath.nim: proc quatRotateZ[T](angle: T): GVec4[T] {.inline.}
+ src/vmath.nim: proc quatMultiply[T](a: GVec4[T]; b: GVec4[T]): GVec4[T] {.inline.}
+ src/vmath.nim: proc quatRotate[T](q: GVec4[T]; v: GVec3[T]): GVec3[T] {.inline.}
```
