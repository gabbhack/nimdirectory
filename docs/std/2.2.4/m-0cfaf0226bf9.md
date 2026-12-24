# std/ioselectors\_epoll — std 2.2.4

[Version index](https://nimble.eu.org/docs/std/2.2.4/index.md) · [Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/ioselects/ioselectors_epoll.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type SelectEvent

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/ioselects/ioselectors_epoll.nim#L72) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-0cfaf0226bf9.html#s-00f0cd6b0e8a)

```nim
type SelectEvent = ptr SelectEventImpl
```

## proc newSelector

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/ioselects/ioselectors_epoll.nim#L74) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-0cfaf0226bf9.html#s-2ce854449713)

```nim
proc newSelector[T](): Selector[T]
```

## proc close

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/ioselects/ioselectors_epoll.nim#L106) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-0cfaf0226bf9.html#s-1bbf6945541d)

```nim
proc close[T](s: Selector[T])
```

## proc newSelectEvent

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/ioselects/ioselectors_epoll.nim#L114) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-0cfaf0226bf9.html#s-5558fdb2a29f)

```nim
proc newSelectEvent(): SelectEvent
```

## proc trigger

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/ioselects/ioselectors_epoll.nim#L121) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-0cfaf0226bf9.html#s-0ec9f9837b43)

```nim
proc trigger(ev: SelectEvent)
```

## proc close

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/ioselects/ioselectors_epoll.nim#L126) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-0cfaf0226bf9.html#s-aaa2c325bc55)

```nim
proc close(ev: SelectEvent)
```

## proc registerHandle

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/ioselects/ioselectors_epoll.nim#L148) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-0cfaf0226bf9.html#s-3d743da7f57e)

```nim
proc registerHandle[T](s: Selector[T], fd: int | SocketHandle, events: set[Event], data: T)
```

## proc updateHandle

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/ioselects/ioselectors_epoll.nim#L163) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-0cfaf0226bf9.html#s-ed69774a8a91)

```nim
proc updateHandle[T](s: Selector[T], fd: int | SocketHandle, events: set[Event])
```

## proc unregister

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/ioselects/ioselectors_epoll.nim#L193) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-0cfaf0226bf9.html#s-7f6509537928)

```nim
proc unregister[T](s: Selector[T], fd: int|SocketHandle)
```

## proc unregister

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/ioselects/ioselectors_epoll.nim#L256) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-0cfaf0226bf9.html#s-4ed0e769982b)

```nim
proc unregister[T](s: Selector[T], ev: SelectEvent)
```

## proc registerTimer

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/ioselects/ioselectors_epoll.nim#L268) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-0cfaf0226bf9.html#s-dfecc4add395)

```nim
proc registerTimer[T](s: Selector[T], timeout: int, oneshot: bool, data: T): int {.discardable.}
```

## proc registerEvent

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/ioselects/ioselectors_epoll.nim#L359) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-0cfaf0226bf9.html#s-a2a8d247ef84)

```nim
proc registerEvent[T](s: Selector[T], ev: SelectEvent, data: T)
```

## proc selectInto

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/ioselects/ioselectors_epoll.nim#L369) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-0cfaf0226bf9.html#s-9b33e6690a11)

```nim
proc selectInto[T](s: Selector[T], timeout: int, results: var openArray[ReadyKey]): int
```

## proc select

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/ioselects/ioselectors_epoll.nim#L489) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-0cfaf0226bf9.html#s-7198a3e5b2b6)

```nim
proc select[T](s: Selector[T], timeout: int): seq[ReadyKey]
```

## template isEmpty

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/ioselects/ioselectors_epoll.nim#L494) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-0cfaf0226bf9.html#s-1269eb753007)

```nim
template isEmpty[T](s: Selector[T]): bool
```

## proc contains

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/ioselects/ioselectors_epoll.nim#L497) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-0cfaf0226bf9.html#s-420423a61546)

```nim
proc contains[T](s: Selector[T], fd: SocketHandle|int): bool {.inline.}
```

## proc getData

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/ioselects/ioselectors_epoll.nim#L500) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-0cfaf0226bf9.html#s-1ed95ae07e3e)

```nim
proc getData[T](s: Selector[T], fd: SocketHandle|int): var T
```

## proc setData

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/ioselects/ioselectors_epoll.nim#L506) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-0cfaf0226bf9.html#s-f200d9584d81)

```nim
proc setData[T](s: Selector[T], fd: SocketHandle|int, data: T): bool
```

## template withData

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/ioselects/ioselectors_epoll.nim#L513) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-0cfaf0226bf9.html#s-d283c75bf252)

```nim
template withData[T](s: Selector[T], fd: SocketHandle|int, value, body: untyped)
```

## template withData

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/ioselects/ioselectors_epoll.nim#L522) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-0cfaf0226bf9.html#s-4f78d5195edb)

```nim
template withData[T](s: Selector[T], fd: SocketHandle|int, value, body1, body2: untyped)
```

## proc getFd

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/ioselects/ioselectors_epoll.nim#L533) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-0cfaf0226bf9.html#s-76fd5afcfe8d)

```nim
proc getFd[T](s: Selector[T]): int
```
