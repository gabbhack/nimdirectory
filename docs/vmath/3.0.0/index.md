# vmath 3.0.0 API

Reference: [vmath](https://nimble.eu.org/docs/vmath/3.0.0/) · full · 517 indexed declarations

Commit: 7bd9f6e6b23ca3b751be42f20c8025d320881a00 · Compiler: 2.4.4 · Coverage: 15%

## Declared requirements

```text
nim >= 1.4.0
```

## Builds

Isolated builds without dependencies. Not run means unknown.

- 2.4.4 (Linux amd64): docs full, compile passed, tests failed
- 2.2.4 (Linux amd64): docs full, compile passed, tests failed

## Modules

- [vmath](https://nimble.eu.org/docs/vmath/3.0.0/m-9b0510da878f.md): 517 declarations

## API diff

2.0.1 → 3.0.0: 17 added, 0 removed, 2 changed. [2.0.1](https://nimble.eu.org/docs/vmath/2.0.1/index.md) → [3.0.0](https://nimble.eu.org/docs/vmath/3.0.0/index.md)

```diff
- src/vmath.nim: proc lookAt[T](eye, center, up: GVec3[T]): GMat4[T] {.deprecated: "Wrong coordinate system. Use toAngles(eye, center).fromAngles() instead to get right-handed-z-forward coordinate system",
    inline.}
+ src/vmath.nim: proc lookAt[T](eye, center, up: GVec3[T]): GMat4[T] {.inline.}
- src/vmath.nim: proc lookAt[T](eye, center: GVec3[T]): GMat4[T] {.deprecated: "Wrong coordinate system. Use toAngles(eye, center).fromAngles() instead to get right-handed-z-forward coordinate system",
    inline.}
+ src/vmath.nim: proc lookAt[T](eye, center: GVec3[T]): GMat4[T] {.inline.}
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
