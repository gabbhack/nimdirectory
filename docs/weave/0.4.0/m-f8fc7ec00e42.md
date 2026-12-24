# experiments/e04\_channel\_based\_work\_stealing/timer — weave 0.4.0

[Version index](https://nimble.eu.org/docs/weave/0.4.0/index.md) · [Source](https://github.com/mratsim/weave/blob/ce8cac849b1c21b92a8b41cf52dc51c8b959a053/experiments/e04_channel_based_work_stealing/timer.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type Timer

[Source](https://github.com/mratsim/weave/blob/ce8cac849b1c21b92a8b41cf52dc51c8b959a053/experiments/e04_channel_based_work_stealing/timer.nim#L6) · [Declaration](https://nimble.eu.org/docs/weave/0.4.0/m-f8fc7ec00e42.html#s-06da3a9e1335)

```nim
type Timer = object
  start*, stop*: int64
  elapsed*: int64
  ghz*: float64
```

## type TimerKind

[Source](https://github.com/mratsim/weave/blob/ce8cac849b1c21b92a8b41cf52dc51c8b959a053/experiments/e04_channel_based_work_stealing/timer.nim#L11) · [Declaration](https://nimble.eu.org/docs/weave/0.4.0/m-f8fc7ec00e42.html#s-045f56ce0f89)

```nim
type TimerKind = enum
```

## template timer\_new

[Source](https://github.com/mratsim/weave/blob/ce8cac849b1c21b92a8b41cf52dc51c8b959a053/experiments/e04_channel_based_work_stealing/timer.nim#L75) · [Declaration](https://nimble.eu.org/docs/weave/0.4.0/m-f8fc7ec00e42.html#s-4a4d2ed340fc)

```nim
template timer_new(timer: var Timer, ghzClock: float64)
```

## template timer\_start

[Source](https://github.com/mratsim/weave/blob/ce8cac849b1c21b92a8b41cf52dc51c8b959a053/experiments/e04_channel_based_work_stealing/timer.nim#L82) · [Declaration](https://nimble.eu.org/docs/weave/0.4.0/m-f8fc7ec00e42.html#s-be449e8ec3d5)

```nim
template timer_start(timer: var Timer)
```

## template timer\_end

[Source](https://github.com/mratsim/weave/blob/ce8cac849b1c21b92a8b41cf52dc51c8b959a053/experiments/e04_channel_based_work_stealing/timer.nim#L85) · [Declaration](https://nimble.eu.org/docs/weave/0.4.0/m-f8fc7ec00e42.html#s-eb56a77d8c2c)

```nim
template timer_end(timer: var Timer)
```

## func timer\_elapsed

[Source](https://github.com/mratsim/weave/blob/ce8cac849b1c21b92a8b41cf52dc51c8b959a053/experiments/e04_channel_based_work_stealing/timer.nim#L89) · [Declaration](https://nimble.eu.org/docs/weave/0.4.0/m-f8fc7ec00e42.html#s-88c22553bd0e)

```nim
func timer_elapsed(timer: Timer, timerKind: TimerKind): float64 {.inline.}
```

## func timers\_elapsed

[Source](https://github.com/mratsim/weave/blob/ce8cac849b1c21b92a8b41cf52dc51c8b959a053/experiments/e04_channel_based_work_stealing/timer.nim#L98) · [Declaration](https://nimble.eu.org/docs/weave/0.4.0/m-f8fc7ec00e42.html#s-d02e8b04e831)

```nim
func timers_elapsed(timers: varargs[Timer], timerKind: TimerKind): float64 {.inline.}
```
