# prologue/cache/lrucache — prologue 0.6.6

[Version index](https://nimble.eu.org/docs/prologue/0.6.6/index.md) · [Source](https://github.com/planety/prologue/blob/81c8c1d7c7f4947c28eeeac55648f6edd1be37f1/src/prologue/cache/lrucache.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type ListPair

[Source](https://github.com/planety/prologue/blob/81c8c1d7c7f4947c28eeeac55648f6edd1be37f1/src/prologue/cache/lrucache.nim#L10) · [Declaration](https://nimble.eu.org/docs/prologue/0.6.6/m-fb4e8c6c28fe.html#s-4f9656d8de11)

```nim
type ListPair[A, B] = DoublyLinkedList[KeyPair[A, B]]
```

## type MapValue

[Source](https://github.com/planety/prologue/blob/81c8c1d7c7f4947c28eeeac55648f6edd1be37f1/src/prologue/cache/lrucache.nim#L11) · [Declaration](https://nimble.eu.org/docs/prologue/0.6.6/m-fb4e8c6c28fe.html#s-187408156ff1)

```nim
type MapValue[A, B] = DoublyLinkedNode[KeyPair[A, B]]
```

## type LRUCache

[Source](https://github.com/planety/prologue/blob/81c8c1d7c7f4947c28eeeac55648f6edd1be37f1/src/prologue/cache/lrucache.nim#L13) · [Declaration](https://nimble.eu.org/docs/prologue/0.6.6/m-fb4e8c6c28fe.html#s-635b683ae616)

```nim
type LRUCache[A, B] = object
```

## func capacity

[Source](https://github.com/planety/prologue/blob/81c8c1d7c7f4947c28eeeac55648f6edd1be37f1/src/prologue/cache/lrucache.nim#L20) · [Declaration](https://nimble.eu.org/docs/prologue/0.6.6/m-fb4e8c6c28fe.html#s-fdb00e6eaef3)

```nim
func capacity[A, B](cache: LRUCache[A, B]): int {.inline.}
```

## func len

[Source](https://github.com/planety/prologue/blob/81c8c1d7c7f4947c28eeeac55648f6edd1be37f1/src/prologue/cache/lrucache.nim#L23) · [Declaration](https://nimble.eu.org/docs/prologue/0.6.6/m-fb4e8c6c28fe.html#s-2d0f7719f8dc)

```nim
func len[A, B](cache: LRUCache[A, B]): int {.inline.}
```

## func isEmpty

[Source](https://github.com/planety/prologue/blob/81c8c1d7c7f4947c28eeeac55648f6edd1be37f1/src/prologue/cache/lrucache.nim#L26) · [Declaration](https://nimble.eu.org/docs/prologue/0.6.6/m-fb4e8c6c28fe.html#s-b9d870a7fe40)

```nim
func isEmpty[A, B](cache: LRUCache[A, B]): bool {.inline.}
```

## func isFull

[Source](https://github.com/planety/prologue/blob/81c8c1d7c7f4947c28eeeac55648f6edd1be37f1/src/prologue/cache/lrucache.nim#L29) · [Declaration](https://nimble.eu.org/docs/prologue/0.6.6/m-fb4e8c6c28fe.html#s-4553e864642d)

```nim
func isFull[A, B](cache: LRUCache[A, B]): bool {.inline.}
```

## func initLRUCache

[Source](https://github.com/planety/prologue/blob/81c8c1d7c7f4947c28eeeac55648f6edd1be37f1/src/prologue/cache/lrucache.nim#L32) · [Declaration](https://nimble.eu.org/docs/prologue/0.6.6/m-fb4e8c6c28fe.html#s-c88df595e913)

```nim
func initLRUCache[A, B](capacity: Natural = 128, defaultTimeout: Natural = 1): LRUCache[A, B] {.inline.}
```

## proc moveToFront

[Source](https://github.com/planety/prologue/blob/81c8c1d7c7f4947c28eeeac55648f6edd1be37f1/src/prologue/cache/lrucache.nim#L39) · [Declaration](https://nimble.eu.org/docs/prologue/0.6.6/m-fb4e8c6c28fe.html#s-4546672909d3)

```nim
proc moveToFront[A, B](cache: var LRUCache[A, B], node: MapValue[A, B]) {.inline.}
```

## proc get

[Source](https://github.com/planety/prologue/blob/81c8c1d7c7f4947c28eeeac55648f6edd1be37f1/src/prologue/cache/lrucache.nim#L43) · [Declaration](https://nimble.eu.org/docs/prologue/0.6.6/m-fb4e8c6c28fe.html#s-e5ab2780fa83)

```nim
proc get[A, B](cache: var LRUCache[A, B], key: A): Option[B] {.inline.}
```

## proc getOrDefault

[Source](https://github.com/planety/prologue/blob/81c8c1d7c7f4947c28eeeac55648f6edd1be37f1/src/prologue/cache/lrucache.nim#L51) · [Declaration](https://nimble.eu.org/docs/prologue/0.6.6/m-fb4e8c6c28fe.html#s-f862571f20b2)

```nim
proc getOrDefault[A, B](cache: var LRUCache[A, B], key: A, default: B): B {.inline.}
```

## proc put

[Source](https://github.com/planety/prologue/blob/81c8c1d7c7f4947c28eeeac55648f6edd1be37f1/src/prologue/cache/lrucache.nim#L59) · [Declaration](https://nimble.eu.org/docs/prologue/0.6.6/m-fb4e8c6c28fe.html#s-a24da763c09a)

```nim
proc put[A, B](cache: var LRUCache[A, B], key: A, value: B, timeout: Natural = 1)
```

## proc \[\]

[Source](https://github.com/planety/prologue/blob/81c8c1d7c7f4947c28eeeac55648f6edd1be37f1/src/prologue/cache/lrucache.nim#L82) · [Declaration](https://nimble.eu.org/docs/prologue/0.6.6/m-fb4e8c6c28fe.html#s-49643a2e0ff8)

```nim
proc `[]`[A, B](cache: var LRUCache[A, B], key: A): B {.inline.}
```

## func hasKey

[Source](https://github.com/planety/prologue/blob/81c8c1d7c7f4947c28eeeac55648f6edd1be37f1/src/prologue/cache/lrucache.nim#L85) · [Declaration](https://nimble.eu.org/docs/prologue/0.6.6/m-fb4e8c6c28fe.html#s-d388a007588f)

```nim
func hasKey[A, B](cache: var LRUCache[A, B], key: A): bool {.inline.}
```

## func contains

[Source](https://github.com/planety/prologue/blob/81c8c1d7c7f4947c28eeeac55648f6edd1be37f1/src/prologue/cache/lrucache.nim#L89) · [Declaration](https://nimble.eu.org/docs/prologue/0.6.6/m-fb4e8c6c28fe.html#s-8f9fda50ec08)

```nim
func contains[A, B](cache: var LRUCache[A, B], key: A): bool {.inline.}
```
