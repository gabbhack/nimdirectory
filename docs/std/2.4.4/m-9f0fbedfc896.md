# std/ioselectors\_kqueue — std 2.4.4

[Version index](https://nimble.eu.org/docs/std/2.4.4/index.md) · [Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/ioselects/ioselectors_kqueue.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type SelectEvent

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/ioselects/ioselectors_kqueue.nim#L75) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-9f0fbedfc896.html#s-84af25747fe4)

```nim
type SelectEvent = ptr SelectEventImpl
```

## proc newSelector

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/ioselects/ioselectors_kqueue.nim#L85) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-9f0fbedfc896.html#s-43fd04200e44)

```nim
proc newSelector[T](): owned(Selector[T])
```

## proc close

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/ioselects/ioselectors_kqueue.nim#L131) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-9f0fbedfc896.html#s-fead5194200d)

```nim
proc close[T](s: Selector[T])
```

## proc newSelectEvent

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/ioselects/ioselectors_kqueue.nim#L141) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-9f0fbedfc896.html#s-f7fbba0c698b)

```nim
proc newSelectEvent(): SelectEvent
```

## proc trigger

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/ioselects/ioselectors_kqueue.nim#L151) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-9f0fbedfc896.html#s-49f43c957bf6)

```nim
proc trigger(ev: SelectEvent)
```

## proc close

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/ioselects/ioselectors_kqueue.nim#L156) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-9f0fbedfc896.html#s-fa1fd1e839c0)

```nim
proc close(ev: SelectEvent)
```

## proc registerHandle

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/ioselects/ioselectors_kqueue.nim#L239) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-9f0fbedfc896.html#s-7e69677a00aa)

```nim
proc registerHandle[T](s: Selector[T], fd: int | SocketHandle, events: set[Event], data: T)
```

## proc updateHandle

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/ioselects/ioselectors_kqueue.nim#L257) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-9f0fbedfc896.html#s-e2359be95924)

```nim
proc updateHandle[T](s: Selector[T], fd: int | SocketHandle, events: set[Event])
```

## proc registerTimer

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/ioselects/ioselectors_kqueue.nim#L287) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-9f0fbedfc896.html#s-fa0c93c9fd06)

```nim
proc registerTimer[T](s: Selector[T], timeout: int, oneshot: bool, data: T): int {.discardable.}
```

## proc registerSignal

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/ioselects/ioselectors_kqueue.nim#L309) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-9f0fbedfc896.html#s-5923bc636ecb)

```nim
proc registerSignal[T](s: Selector[T], signal: int, data: T): int {.discardable.}
```

## proc registerProcess

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/ioselects/ioselectors_kqueue.nim#L333) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-9f0fbedfc896.html#s-00b3bd580a16)

```nim
proc registerProcess[T](s: Selector[T], pid: int, data: T): int {.discardable.}
```

## proc registerEvent

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/ioselects/ioselectors_kqueue.nim#L351) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-9f0fbedfc896.html#s-2a0d8ac50a2a)

```nim
proc registerEvent[T](s: Selector[T], ev: SelectEvent, data: T)
```

## proc registerVnode

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/ioselects/ioselectors_kqueue.nim#L381) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-9f0fbedfc896.html#s-5043ff387571)

```nim
proc registerVnode[T](s: Selector[T], fd: cint, events: set[Event], data: T)
```

## proc unregister

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/ioselects/ioselectors_kqueue.nim#L394) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-9f0fbedfc896.html#s-765dd4f4d6bb)

```nim
proc unregister[T](s: Selector[T], fd: int|SocketHandle)
```

## proc unregister

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/ioselects/ioselectors_kqueue.nim#L454) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-9f0fbedfc896.html#s-d558495cf39b)

```nim
proc unregister[T](s: Selector[T], ev: SelectEvent)
```

## proc selectInto

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/ioselects/ioselectors_kqueue.nim#L466) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-9f0fbedfc896.html#s-de0281f8b9dd)

```nim
proc selectInto[T](s: Selector[T], timeout: int, results: var openArray[ReadyKey]): int
```

## proc select

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/ioselects/ioselectors_kqueue.nim#L613) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-9f0fbedfc896.html#s-639c14630fe1)

```nim
proc select[T](s: Selector[T], timeout: int): seq[ReadyKey]
```

## template isEmpty

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/ioselects/ioselectors_kqueue.nim#L618) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-9f0fbedfc896.html#s-666b23fd6903)

```nim
template isEmpty[T](s: Selector[T]): bool
```

## proc contains

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/ioselects/ioselectors_kqueue.nim#L621) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-9f0fbedfc896.html#s-bc85801cfd2c)

```nim
proc contains[T](s: Selector[T], fd: SocketHandle|int): bool {.inline.}
```

## proc getData

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/ioselects/ioselectors_kqueue.nim#L624) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-9f0fbedfc896.html#s-cafa38b768f2)

```nim
proc getData[T](s: Selector[T], fd: SocketHandle|int): var T
```

## proc setData

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/ioselects/ioselectors_kqueue.nim#L630) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-9f0fbedfc896.html#s-41d6e8d3e38d)

```nim
proc setData[T](s: Selector[T], fd: SocketHandle|int, data: T): bool
```

## template withData

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/ioselects/ioselectors_kqueue.nim#L637) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-9f0fbedfc896.html#s-0c8e3ccc1922)

```nim
template withData[T](s: Selector[T], fd: SocketHandle|int, value, body: untyped)
```

## template withData

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/ioselects/ioselectors_kqueue.nim#L646) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-9f0fbedfc896.html#s-53d547ae35f2)

```nim
template withData[T](s: Selector[T], fd: SocketHandle|int, value, body1, body2: untyped)
```

## proc getFd

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/ioselects/ioselectors_kqueue.nim#L658) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-9f0fbedfc896.html#s-de606b6b3cb1)

```nim
proc getFd[T](s: Selector[T]): int
```
