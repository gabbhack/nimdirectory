# weave/primitives/futex\_linux — weave 0.4.0

[Version index](https://nimble.eu.org/docs/weave/0.4.0/index.md) · [Source](https://github.com/mratsim/weave/blob/ce8cac849b1c21b92a8b41cf52dc51c8b959a053/weave/primitives/futex_linux.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type Futex

[Source](https://github.com/mratsim/weave/blob/ce8cac849b1c21b92a8b41cf52dc51c8b959a053/weave/primitives/futex_linux.nim#L16) · [Declaration](https://nimble.eu.org/docs/weave/0.4.0/m-1bd96f0d1dea.html#s-8994c9f9f135)

```nim
type Futex = Atomic[int32]
```

## proc wait

[Source](https://github.com/mratsim/weave/blob/ce8cac849b1c21b92a8b41cf52dc51c8b959a053/weave/primitives/futex_linux.nim#L30) · [Declaration](https://nimble.eu.org/docs/weave/0.4.0/m-1bd96f0d1dea.html#s-6b6774599618)

```nim
proc wait(futex: var Futex, refVal: int32) {.inline.}
```

```text
Suspend a thread if the value of the futex is the same as refVal.
```

## proc wake

[Source](https://github.com/mratsim/weave/blob/ce8cac849b1c21b92a8b41cf52dc51c8b959a053/weave/primitives/futex_linux.nim#L38) · [Declaration](https://nimble.eu.org/docs/weave/0.4.0/m-1bd96f0d1dea.html#s-9e9602025e51)

```nim
proc wake(futex: var Futex) {.inline.}
```

```text
Wake one thread (from the same process)
```

## proc initialize

[Source](https://github.com/mratsim/weave/blob/ce8cac849b1c21b92a8b41cf52dc51c8b959a053/weave/primitives/futex_linux.nim#L53) · [Declaration](https://nimble.eu.org/docs/weave/0.4.0/m-1bd96f0d1dea.html#s-6cbe40fc7648)

```nim
proc initialize(futex: var Futex) {.inline.}
```
