# weave/instrumentation/timers — weave 0.4.10

[Version index](https://nimble.eu.org/docs/weave/0.4.10/index.md) · [Source](https://github.com/mratsim/weave/blob/b6255afa5816ee431dbf2f59cc6bc605d8d657b8/weave/instrumentation/timers.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type Timer

[Source](https://github.com/mratsim/weave/blob/b6255afa5816ee431dbf2f59cc6bc605d8d657b8/weave/instrumentation/timers.nim#L12) · [Declaration](https://nimble.eu.org/docs/weave/0.4.10/m-caa27a493bab.html#s-2813df255921)

```nim
type Timer = object
  start*, stop*: int64
  elapsed*: int64
  ghz*: float64
```

## type TimerKind

[Source](https://github.com/mratsim/weave/blob/b6255afa5816ee431dbf2f59cc6bc605d8d657b8/weave/instrumentation/timers.nim#L17) · [Declaration](https://nimble.eu.org/docs/weave/0.4.10/m-caa27a493bab.html#s-862fec4f7f7d)

```nim
type TimerKind = enum
```

## template timer\_new

[Source](https://github.com/mratsim/weave/blob/b6255afa5816ee431dbf2f59cc6bc605d8d657b8/weave/instrumentation/timers.nim#L77) · [Declaration](https://nimble.eu.org/docs/weave/0.4.10/m-caa27a493bab.html#s-ed14aeb5393c)

```nim
template timer_new(timer: var Timer, ghzClock: float64)
```

## template timer\_start

[Source](https://github.com/mratsim/weave/blob/b6255afa5816ee431dbf2f59cc6bc605d8d657b8/weave/instrumentation/timers.nim#L84) · [Declaration](https://nimble.eu.org/docs/weave/0.4.10/m-caa27a493bab.html#s-35b4c2ebe02f)

```nim
template timer_start(timer: var Timer)
```

## template timer\_stop

[Source](https://github.com/mratsim/weave/blob/b6255afa5816ee431dbf2f59cc6bc605d8d657b8/weave/instrumentation/timers.nim#L87) · [Declaration](https://nimble.eu.org/docs/weave/0.4.10/m-caa27a493bab.html#s-dc0dee8146c5)

```nim
template timer_stop(timer: var Timer)
```

## func timer\_elapsed

[Source](https://github.com/mratsim/weave/blob/b6255afa5816ee431dbf2f59cc6bc605d8d657b8/weave/instrumentation/timers.nim#L91) · [Declaration](https://nimble.eu.org/docs/weave/0.4.10/m-caa27a493bab.html#s-9073335b3933)

```nim
func timer_elapsed(timer: Timer, timerKind: TimerKind): float64 {.inline.}
```

## func timers\_elapsed

[Source](https://github.com/mratsim/weave/blob/b6255afa5816ee431dbf2f59cc6bc605d8d657b8/weave/instrumentation/timers.nim#L100) · [Declaration](https://nimble.eu.org/docs/weave/0.4.10/m-caa27a493bab.html#s-1b1c623d6cdc)

```nim
func timers_elapsed(timers: varargs[Timer], timerKind: TimerKind): float64 {.inline.}
```
