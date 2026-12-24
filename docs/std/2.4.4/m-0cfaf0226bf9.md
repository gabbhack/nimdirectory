# std/ioselectors\_epoll — std 2.4.4

[Version index](https://nimble.eu.org/docs/std/2.4.4/index.md) · [Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/ioselects/ioselectors_epoll.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type SelectEvent

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/ioselects/ioselectors_epoll.nim#L87) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-0cfaf0226bf9.html#s-ac7e294210df)

```nim
type SelectEvent = ptr SelectEventImpl
```

## proc newSelector

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/ioselects/ioselectors_epoll.nim#L89) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-0cfaf0226bf9.html#s-c2255ba1d632)

```nim
proc newSelector[T](): Selector[T]
```

## proc close

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/ioselects/ioselectors_epoll.nim#L121) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-0cfaf0226bf9.html#s-490db2b31572)

```nim
proc close[T](s: Selector[T])
```

## proc newSelectEvent

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/ioselects/ioselectors_epoll.nim#L129) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-0cfaf0226bf9.html#s-e4d0b56c7de0)

```nim
proc newSelectEvent(): SelectEvent
```

## proc trigger

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/ioselects/ioselectors_epoll.nim#L136) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-0cfaf0226bf9.html#s-40a500ec4877)

```nim
proc trigger(ev: SelectEvent)
```

## proc close

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/ioselects/ioselectors_epoll.nim#L141) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-0cfaf0226bf9.html#s-06b037f0c857)

```nim
proc close(ev: SelectEvent)
```

## proc registerHandle

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/ioselects/ioselectors_epoll.nim#L163) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-0cfaf0226bf9.html#s-aa09e198ad73)

```nim
proc registerHandle[T](s: Selector[T], fd: int | SocketHandle, events: set[Event], data: T)
```

## proc updateHandle

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/ioselects/ioselectors_epoll.nim#L178) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-0cfaf0226bf9.html#s-5ffd01501e7e)

```nim
proc updateHandle[T](s: Selector[T], fd: int | SocketHandle, events: set[Event])
```

## proc unregister

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/ioselects/ioselectors_epoll.nim#L208) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-0cfaf0226bf9.html#s-0cf252463ba6)

```nim
proc unregister[T](s: Selector[T], fd: int|SocketHandle)
```

## proc unregister

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/ioselects/ioselectors_epoll.nim#L271) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-0cfaf0226bf9.html#s-184df1209e09)

```nim
proc unregister[T](s: Selector[T], ev: SelectEvent)
```

## proc registerTimer

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/ioselects/ioselectors_epoll.nim#L283) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-0cfaf0226bf9.html#s-48281e4c37c0)

```nim
proc registerTimer[T](s: Selector[T], timeout: int, oneshot: bool, data: T): int {.discardable.}
```

## proc registerEvent

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/ioselects/ioselectors_epoll.nim#L374) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-0cfaf0226bf9.html#s-68a22c1c2675)

```nim
proc registerEvent[T](s: Selector[T], ev: SelectEvent, data: T)
```

## proc selectInto

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/ioselects/ioselectors_epoll.nim#L385) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-0cfaf0226bf9.html#s-8f69aedbb2f7)

```nim
proc selectInto[T](s: Selector[T], timeout: int, results: var openArray[ReadyKey]): int
```

## proc select

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/ioselects/ioselectors_epoll.nim#L505) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-0cfaf0226bf9.html#s-923bd48578f9)

```nim
proc select[T](s: Selector[T], timeout: int): seq[ReadyKey]
```

## template isEmpty

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/ioselects/ioselectors_epoll.nim#L510) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-0cfaf0226bf9.html#s-1d8b2796286c)

```nim
template isEmpty[T](s: Selector[T]): bool
```

## proc contains

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/ioselects/ioselectors_epoll.nim#L513) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-0cfaf0226bf9.html#s-9bc11de23d3c)

```nim
proc contains[T](s: Selector[T], fd: SocketHandle|int): bool {.inline.}
```

## proc getData

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/ioselects/ioselectors_epoll.nim#L516) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-0cfaf0226bf9.html#s-acacd48e47ce)

```nim
proc getData[T](s: Selector[T], fd: SocketHandle|int): var T
```

## proc setData

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/ioselects/ioselectors_epoll.nim#L522) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-0cfaf0226bf9.html#s-2940c5b71c03)

```nim
proc setData[T](s: Selector[T], fd: SocketHandle|int, data: T): bool
```

## template withData

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/ioselects/ioselectors_epoll.nim#L529) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-0cfaf0226bf9.html#s-7ae1400c885f)

```nim
template withData[T](s: Selector[T], fd: SocketHandle|int, value, body: untyped)
```

## template withData

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/ioselects/ioselectors_epoll.nim#L538) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-0cfaf0226bf9.html#s-15e5a030441b)

```nim
template withData[T](s: Selector[T], fd: SocketHandle|int, value, body1, body2: untyped)
```

## proc getFd

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/ioselects/ioselectors_epoll.nim#L549) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-0cfaf0226bf9.html#s-380236482c6f)

```nim
proc getFd[T](s: Selector[T]): int
```
