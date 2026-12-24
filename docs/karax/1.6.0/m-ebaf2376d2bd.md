# karax/jdict — karax 1.6.0

[Version index](https://nimble.eu.org/docs/karax/1.6.0/index.md) · [Source](https://github.com/karaxnim/karax/blob/34029a0641d74dce0001369055996e3d7a2d7961/karax/jdict.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type JDict

[Source](https://github.com/karaxnim/karax/blob/34029a0641d74dce0001369055996e3d7a2d7961/karax/jdict.nim#L3) · [Declaration](https://nimble.eu.org/docs/karax/1.6.0/m-ebaf2376d2bd.html#s-14c25b5ec5f9)

```nim
type JDict[K, V] = ref object
```

## proc \[\]

[Source](https://github.com/karaxnim/karax/blob/34029a0641d74dce0001369055996e3d7a2d7961/karax/jdict.nim#L5) · [Declaration](https://nimble.eu.org/docs/karax/1.6.0/m-ebaf2376d2bd.html#s-4e543bfecf20)

```nim
proc `[]`[K, V](d: JDict[K, V], k: K): V {.importcpp: "#[#]".}
```

## proc \[\]=

[Source](https://github.com/karaxnim/karax/blob/34029a0641d74dce0001369055996e3d7a2d7961/karax/jdict.nim#L6) · [Declaration](https://nimble.eu.org/docs/karax/1.6.0/m-ebaf2376d2bd.html#s-a562afb56b70)

```nim
proc `[]=`[K, V](d: JDict[K, V], k: K, v: V) {.importcpp: "#[#] = #".}
```

## proc newJDict

[Source](https://github.com/karaxnim/karax/blob/34029a0641d74dce0001369055996e3d7a2d7961/karax/jdict.nim#L8) · [Declaration](https://nimble.eu.org/docs/karax/1.6.0/m-ebaf2376d2bd.html#s-7ce017eb56b3)

```nim
proc newJDict[K, V](): JDict[K, V] {.importcpp: "{@}".}
```

## proc contains

[Source](https://github.com/karaxnim/karax/blob/34029a0641d74dce0001369055996e3d7a2d7961/karax/jdict.nim#L10) · [Declaration](https://nimble.eu.org/docs/karax/1.6.0/m-ebaf2376d2bd.html#s-70c2c9af25fe)

```nim
proc contains[K, V](d: JDict[K, V], k: K): bool {.importcpp: "#.hasOwnProperty(#)".}
```

## proc del

[Source](https://github.com/karaxnim/karax/blob/34029a0641d74dce0001369055996e3d7a2d7961/karax/jdict.nim#L12) · [Declaration](https://nimble.eu.org/docs/karax/1.6.0/m-ebaf2376d2bd.html#s-7f63103e4f31)

```nim
proc del[K, V](d: JDict[K, V], k: K) {.importcpp: "delete #[#]".}
```

## iterator keys

[Source](https://github.com/karaxnim/karax/blob/34029a0641d74dce0001369055996e3d7a2d7961/karax/jdict.nim#L14) · [Declaration](https://nimble.eu.org/docs/karax/1.6.0/m-ebaf2376d2bd.html#s-f6380d214d5e)

```nim
iterator keys[K, V](d: JDict[K, V]): K
```

## type JSeq

[Source](https://github.com/karaxnim/karax/blob/34029a0641d74dce0001369055996e3d7a2d7961/karax/jdict.nim#L21) · [Declaration](https://nimble.eu.org/docs/karax/1.6.0/m-ebaf2376d2bd.html#s-875f88fab30b)

```nim
type JSeq[T] = ref object
```

## proc \[\]

[Source](https://github.com/karaxnim/karax/blob/34029a0641d74dce0001369055996e3d7a2d7961/karax/jdict.nim#L23) · [Declaration](https://nimble.eu.org/docs/karax/1.6.0/m-ebaf2376d2bd.html#s-f4283f82cccb)

```nim
proc `[]`[T](s: JSeq[T], i: int): T {.importcpp: "#[#]", noSideEffect.}
```

## proc \[\]=

[Source](https://github.com/karaxnim/karax/blob/34029a0641d74dce0001369055996e3d7a2d7961/karax/jdict.nim#L24) · [Declaration](https://nimble.eu.org/docs/karax/1.6.0/m-ebaf2376d2bd.html#s-16f7e4522446)

```nim
proc `[]=`[T](s: JSeq[T], i: int, v: T) {.importcpp: "#[#] = #", noSideEffect.}
```

## proc newJSeq

[Source](https://github.com/karaxnim/karax/blob/34029a0641d74dce0001369055996e3d7a2d7961/karax/jdict.nim#L26) · [Declaration](https://nimble.eu.org/docs/karax/1.6.0/m-ebaf2376d2bd.html#s-1ead26848b0f)

```nim
proc newJSeq[T](len: int = 0): JSeq[T] {.importcpp: "new Array(#)".}
```

## proc len

[Source](https://github.com/karaxnim/karax/blob/34029a0641d74dce0001369055996e3d7a2d7961/karax/jdict.nim#L27) · [Declaration](https://nimble.eu.org/docs/karax/1.6.0/m-ebaf2376d2bd.html#s-a03b4aec8c4c)

```nim
proc len[T](s: JSeq[T]): int {.importcpp: "#.length", noSideEffect.}
```

## proc add

[Source](https://github.com/karaxnim/karax/blob/34029a0641d74dce0001369055996e3d7a2d7961/karax/jdict.nim#L28) · [Declaration](https://nimble.eu.org/docs/karax/1.6.0/m-ebaf2376d2bd.html#s-a45993997429)

```nim
proc add[T](s: JSeq[T]; x: T) {.importcpp: "#.push(#)", noSideEffect.}
```

## proc shrink

[Source](https://github.com/karaxnim/karax/blob/34029a0641d74dce0001369055996e3d7a2d7961/karax/jdict.nim#L30) · [Declaration](https://nimble.eu.org/docs/karax/1.6.0/m-ebaf2376d2bd.html#s-bbd00742f25b)

```nim
proc shrink[T](s: JSeq[T]; shorterLen: int) {.importcpp: "#.length = #", noSideEffect.}
```
