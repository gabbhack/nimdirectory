# experiments/e04\_channel\_based\_work\_stealing/primitives/pthread\_barrier\_osx — weave 0.4.0

[Version index](https://nimble.eu.org/docs/weave/0.4.0/index.md) · [Source](https://github.com/mratsim/weave/blob/ce8cac849b1c21b92a8b41cf52dc51c8b959a053/experiments/e04_channel_based_work_stealing/primitives/pthread_barrier_osx.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type Errno

[Source](https://github.com/mratsim/weave/blob/ce8cac849b1c21b92a8b41cf52dc51c8b959a053/experiments/e04_channel_based_work_stealing/primitives/pthread_barrier_osx.nim#L49) · [Declaration](https://nimble.eu.org/docs/weave/0.4.0/m-2bac91ebbc08.html#s-f3d99463ac7b)

```nim
type Errno = distinct cint
```

## type PthreadAttr

[Source](https://github.com/mratsim/weave/blob/ce8cac849b1c21b92a8b41cf52dc51c8b959a053/experiments/e04_channel_based_work_stealing/primitives/pthread_barrier_osx.nim#L51) · [Declaration](https://nimble.eu.org/docs/weave/0.4.0/m-2bac91ebbc08.html#s-acbaea68e5f9)

```nim
type PthreadAttr = object
```

```text
Dummy
```

## type PthreadBarrier

[Source](https://github.com/mratsim/weave/blob/ce8cac849b1c21b92a8b41cf52dc51c8b959a053/experiments/e04_channel_based_work_stealing/primitives/pthread_barrier_osx.nim#L53) · [Declaration](https://nimble.eu.org/docs/weave/0.4.0/m-2bac91ebbc08.html#s-76e50f09f5ea)

```nim
type PthreadBarrier = object
```

```text
Implementation of a sense reversing barrier
(The Art of Multiprocessor Programming by Maurice Herlihy & Nir Shavit)
```

## func pthread\_barrier\_init

[Source](https://github.com/mratsim/weave/blob/ce8cac849b1c21b92a8b41cf52dc51c8b959a053/experiments/e04_channel_based_work_stealing/primitives/pthread_barrier_osx.nim#L73) · [Declaration](https://nimble.eu.org/docs/weave/0.4.0/m-2bac91ebbc08.html#s-65b95aa85ae6)

```nim
func pthread_barrier_init( barrier: var PthreadBarrier, attr: ptr PthreadAttr, count: range[0'i32..high(int32)]
```

## proc pthread\_barrier\_wait

[Source](https://github.com/mratsim/weave/blob/ce8cac849b1c21b92a8b41cf52dc51c8b959a053/experiments/e04_channel_based_work_stealing/primitives/pthread_barrier_osx.nim#L85) · [Declaration](https://nimble.eu.org/docs/weave/0.4.0/m-2bac91ebbc08.html#s-69bea13fe8d7)

```nim
proc pthread_barrier_wait(barrier: var PthreadBarrier): Errno
```

## proc pthread\_barrier\_destroy

[Source](https://github.com/mratsim/weave/blob/ce8cac849b1c21b92a8b41cf52dc51c8b959a053/experiments/e04_channel_based_work_stealing/primitives/pthread_barrier_osx.nim#L110) · [Declaration](https://nimble.eu.org/docs/weave/0.4.0/m-2bac91ebbc08.html#s-b735a44372e0)

```nim
proc pthread_barrier_destroy(barrier: var PthreadBarrier): Errno
```
