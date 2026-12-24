# std/ioselectors\_kqueue — std 2.2.4

[Version index](https://nimble.eu.org/docs/std/2.2.4/index.md) · [Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/ioselects/ioselectors_kqueue.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type SelectEvent

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/ioselects/ioselectors_kqueue.nim#L73) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-9f0fbedfc896.html#s-5bfddb15a2de)

```nim
type SelectEvent = ptr SelectEventImpl
```

## proc newSelector

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/ioselects/ioselectors_kqueue.nim#L83) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-9f0fbedfc896.html#s-14fe8a78f4fe)

```nim
proc newSelector[T](): owned(Selector[T])
```

## proc close

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/ioselects/ioselectors_kqueue.nim#L124) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-9f0fbedfc896.html#s-4958d53090ce)

```nim
proc close[T](s: Selector[T])
```

## proc newSelectEvent

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/ioselects/ioselectors_kqueue.nim#L134) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-9f0fbedfc896.html#s-abf11aeef2ae)

```nim
proc newSelectEvent(): SelectEvent
```

## proc trigger

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/ioselects/ioselectors_kqueue.nim#L144) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-9f0fbedfc896.html#s-cca92438d5b7)

```nim
proc trigger(ev: SelectEvent)
```

## proc close

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/ioselects/ioselectors_kqueue.nim#L149) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-9f0fbedfc896.html#s-2fb1e9fde578)

```nim
proc close(ev: SelectEvent)
```

## proc registerHandle

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/ioselects/ioselectors_kqueue.nim#L221) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-9f0fbedfc896.html#s-e90d87511f1a)

```nim
proc registerHandle[T](s: Selector[T], fd: int | SocketHandle, events: set[Event], data: T)
```

## proc updateHandle

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/ioselects/ioselectors_kqueue.nim#L239) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-9f0fbedfc896.html#s-a4e87fff03aa)

```nim
proc updateHandle[T](s: Selector[T], fd: int | SocketHandle, events: set[Event])
```

## proc registerTimer

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/ioselects/ioselectors_kqueue.nim#L269) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-9f0fbedfc896.html#s-7a9b35020e15)

```nim
proc registerTimer[T](s: Selector[T], timeout: int, oneshot: bool, data: T): int {.discardable.}
```

## proc registerSignal

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/ioselects/ioselectors_kqueue.nim#L291) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-9f0fbedfc896.html#s-8a1c5c0eabff)

```nim
proc registerSignal[T](s: Selector[T], signal: int, data: T): int {.discardable.}
```

## proc registerProcess

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/ioselects/ioselectors_kqueue.nim#L315) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-9f0fbedfc896.html#s-b8b1f60593d9)

```nim
proc registerProcess[T](s: Selector[T], pid: int, data: T): int {.discardable.}
```

## proc registerEvent

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/ioselects/ioselectors_kqueue.nim#L333) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-9f0fbedfc896.html#s-88c5c35fd66b)

```nim
proc registerEvent[T](s: Selector[T], ev: SelectEvent, data: T)
```

## proc registerVnode

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/ioselects/ioselectors_kqueue.nim#L362) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-9f0fbedfc896.html#s-ec058cb4480d)

```nim
proc registerVnode[T](s: Selector[T], fd: cint, events: set[Event], data: T)
```

## proc unregister

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/ioselects/ioselectors_kqueue.nim#L374) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-9f0fbedfc896.html#s-b39e4f2fb1a5)

```nim
proc unregister[T](s: Selector[T], fd: int|SocketHandle)
```

## proc unregister

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/ioselects/ioselectors_kqueue.nim#L434) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-9f0fbedfc896.html#s-9095f2437428)

```nim
proc unregister[T](s: Selector[T], ev: SelectEvent)
```

## proc selectInto

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/ioselects/ioselectors_kqueue.nim#L446) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-9f0fbedfc896.html#s-a3aeacb4d12c)

```nim
proc selectInto[T](s: Selector[T], timeout: int, results: var openArray[ReadyKey]): int
```

## proc select

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/ioselects/ioselectors_kqueue.nim#L593) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-9f0fbedfc896.html#s-85b0ba039223)

```nim
proc select[T](s: Selector[T], timeout: int): seq[ReadyKey]
```

## template isEmpty

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/ioselects/ioselectors_kqueue.nim#L598) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-9f0fbedfc896.html#s-ba1e16128899)

```nim
template isEmpty[T](s: Selector[T]): bool
```

## proc contains

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/ioselects/ioselectors_kqueue.nim#L601) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-9f0fbedfc896.html#s-7bc9c2038163)

```nim
proc contains[T](s: Selector[T], fd: SocketHandle|int): bool {.inline.}
```

## proc getData

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/ioselects/ioselectors_kqueue.nim#L604) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-9f0fbedfc896.html#s-33275650759e)

```nim
proc getData[T](s: Selector[T], fd: SocketHandle|int): var T
```

## proc setData

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/ioselects/ioselectors_kqueue.nim#L610) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-9f0fbedfc896.html#s-b0cb03473529)

```nim
proc setData[T](s: Selector[T], fd: SocketHandle|int, data: T): bool
```

## template withData

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/ioselects/ioselectors_kqueue.nim#L617) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-9f0fbedfc896.html#s-cf466b82e453)

```nim
template withData[T](s: Selector[T], fd: SocketHandle|int, value, body: untyped)
```

## template withData

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/ioselects/ioselectors_kqueue.nim#L626) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-9f0fbedfc896.html#s-fb4c400cacfd)

```nim
template withData[T](s: Selector[T], fd: SocketHandle|int, value, body1, body2: untyped)
```

## proc getFd

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/ioselects/ioselectors_kqueue.nim#L638) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-9f0fbedfc896.html#s-8ed467f65971)

```nim
proc getFd[T](s: Selector[T]): int
```
