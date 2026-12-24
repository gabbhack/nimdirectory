# weave/memory/persistacks — weave 0.4.10

[Version index](https://nimble.eu.org/docs/weave/0.4.10/index.md) · [Source](https://github.com/mratsim/weave/blob/b6255afa5816ee431dbf2f59cc6bc605d8d657b8/weave/memory/persistacks.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type Persistack

[Source](https://github.com/mratsim/weave/blob/b6255afa5816ee431dbf2f59cc6bc605d8d657b8/weave/memory/persistacks.nim#L15) · [Declaration](https://nimble.eu.org/docs/weave/0.4.10/m-375fb5da2bb0.html#s-680eaef49c42)

```nim
type Persistack[N: static int8, T: object] = object
  len*: int8
```

```text
A persistack is a bounded stack that ensures
that the underlying memory is valid throughout
the lifetime of the stack.

The underlying objects are created on the shared heap.

The objects must be padded or aligned to ensure
that there is no false-sharing/cache thrashing/cache ping-pong.
I.e. the end of an object should not be in the same
     cache-line as the start of the next objects.

The use-case is, in a multithreading context,
to allow a thread to:
- create multiple channels,
- send a pointer to them in messages,
  so that other threads have an address to reply to
  similar to a mailbox.

The original sender needs to keep access to those mailboxes.

Note that a Persistack assumes that receiver threads
are nicely behaved and don't escape with that mailbox.

Naming:
- It's not exactly a stack because it owns memory and
  access to all memory allocated is always valid
- It's not an object ps because the resource is shared
  and it's not returned to the ps after destruction
  it's never destroyed
So I guess I'm free to pick a name?
```

## proc delete

[Source](https://github.com/mratsim/weave/blob/b6255afa5816ee431dbf2f59cc6bc605d8d657b8/weave/memory/persistacks.nim#L58) · [Declaration](https://nimble.eu.org/docs/weave/0.4.10/m-375fb5da2bb0.html#s-58b32444f6f0)

```nim
proc delete[N: static int8, T](ps: var Persistack[N, T])
```

## proc initialize

[Source](https://github.com/mratsim/weave/blob/b6255afa5816ee431dbf2f59cc6bc605d8d657b8/weave/memory/persistacks.nim#L67) · [Declaration](https://nimble.eu.org/docs/weave/0.4.10/m-375fb5da2bb0.html#s-d9ab54405e3d)

```nim
proc initialize[N: static int8, T](ps: var Persistack[N, T])
```

```text
Reserve raw memory and setup the persistack

Important: The objects themselves are created uninitialized.
           Make sure you properly initialize them before use.
```

## func borrow

[Source](https://github.com/mratsim/weave/blob/b6255afa5816ee431dbf2f59cc6bc605d8d657b8/weave/memory/persistacks.nim#L78) · [Declaration](https://nimble.eu.org/docs/weave/0.4.10/m-375fb5da2bb0.html#s-046dea37832d)

```nim
func borrow[N: static int8, T](ps: var Persistack[N, T]): ptr T {.inline.}
```

```text
Provides a reference from the persistack
This reference will not be provided anymore
until it is recycled.

The object must be properly initialized by the caller.

⚠️ The lender thread must be the one recycling the reference
It can be passed to any thread as long as it's returned
to the main thread via ``recycle`` or that thread is notified
so that it can reclaim the slot via ``nowAvailable``
```

## func recycle

[Source](https://github.com/mratsim/weave/blob/b6255afa5816ee431dbf2f59cc6bc605d8d657b8/weave/memory/persistacks.nim#L96) · [Declaration](https://nimble.eu.org/docs/weave/0.4.10/m-375fb5da2bb0.html#s-49e87c1fde19)

```nim
func recycle[N: static int8, T](ps: var Persistack[N, T], reference: sink(ptr T)) {.inline.}
```

```text
Returns a reference to the persistack.
⚠️ The lender thread must be the one recycling the reference
```

## func nowAvailable

[Source](https://github.com/mratsim/weave/blob/b6255afa5816ee431dbf2f59cc6bc605d8d657b8/weave/memory/persistacks.nim#L106) · [Declaration](https://nimble.eu.org/docs/weave/0.4.10/m-375fb5da2bb0.html#s-28bce437e1f5)

```nim
func nowAvailable[N: static int8, T](ps: var Persistack[N, T], index: SomeInteger) {.inline.}
```

```text
Object at `index` is available again (but was not returned directly)
```

## func access

[Source](https://github.com/mratsim/weave/blob/b6255afa5816ee431dbf2f59cc6bc605d8d657b8/weave/memory/persistacks.nim#L115) · [Declaration](https://nimble.eu.org/docs/weave/0.4.10/m-375fb5da2bb0.html#s-9599188b119a)

```nim
func access[N: static int8, T](ps: Persistack[N, T], index: SomeInteger): var T {.inline.}
```

```text
Access the object at `index`.
```

## func reservedMemRange

[Source](https://github.com/mratsim/weave/blob/b6255afa5816ee431dbf2f59cc6bc605d8d657b8/weave/memory/persistacks.nim#L121) · [Declaration](https://nimble.eu.org/docs/weave/0.4.10/m-375fb5da2bb0.html#s-eaf87d41b653)

```nim
func reservedMemRange(ps: Persistack): (ByteAddress, ByteAddress)
```

```text
View the memory ranged allocated for the persistacks
```
