# weave/datatypes/flowvars — weave 0.4.10

[Version index](https://nimble.eu.org/docs/weave/0.4.10/index.md) · [Source](https://github.com/mratsim/weave/blob/b6255afa5816ee431dbf2f59cc6bc605d8d657b8/weave/datatypes/flowvars.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type LazyChannel

[Source](https://github.com/mratsim/weave/blob/b6255afa5816ee431dbf2f59cc6bc605d8d657b8/weave/datatypes/flowvars.nim#L18) · [Declaration](https://nimble.eu.org/docs/weave/0.4.10/m-527ae46cea1b.html#s-5976b49f43f3)

```nim
type LazyChannel {.union.} = object
  chan*: ptr ChannelSPSCSingle
  buf*: array[sizeof(pointer), byte]
```

## type LazyFlowVar

[Source](https://github.com/mratsim/weave/blob/b6255afa5816ee431dbf2f59cc6bc605d8d657b8/weave/datatypes/flowvars.nim#L22) · [Declaration](https://nimble.eu.org/docs/weave/0.4.10/m-527ae46cea1b.html#s-7f44f2f165ca)

```nim
type LazyFlowVar = object
  hasChannel*: bool
  isReady*: bool
  lazy*: LazyChannel
```

## type Flowvar

[Source](https://github.com/mratsim/weave/blob/b6255afa5816ee431dbf2f59cc6bc605d8d657b8/weave/datatypes/flowvars.nim#L30) · [Declaration](https://nimble.eu.org/docs/weave/0.4.10/m-527ae46cea1b.html#s-8c441a61b84d)

```nim
type Flowvar[T] = object
  lfv*: ptr LazyFlowVar
```

```text
A Flowvar is a placeholder for a future result that may be computed in parallel
```

## type FlowvarNode

[Source](https://github.com/mratsim/weave/blob/b6255afa5816ee431dbf2f59cc6bc605d8d657b8/weave/datatypes/flowvars.nim#L52) · [Declaration](https://nimble.eu.org/docs/weave/0.4.10/m-527ae46cea1b.html#s-f9999c83b4ed)

```nim
type FlowvarNode = ptr object
  next*: FlowvarNode
  lfv*: ptr LazyFlowVar
  chan*: ptr ChannelSPSCSingle
```

## func isSpawned

[Source](https://github.com/mratsim/weave/blob/b6255afa5816ee431dbf2f59cc6bc605d8d657b8/weave/datatypes/flowvars.nim#L65) · [Declaration](https://nimble.eu.org/docs/weave/0.4.10/m-527ae46cea1b.html#s-eddb0608c459)

```nim
func isSpawned(fv: Flowvar): bool {.inline.}
```

```text
Returns true if a flowvar is spawned
This may be useful for recursive algorithms that
may or may not spawn a flowvar depending on a condition.
This is similar to Option or Maybe types
```

## proc newFlowvarNode

[Source](https://github.com/mratsim/weave/blob/b6255afa5816ee431dbf2f59cc6bc605d8d657b8/weave/datatypes/flowvars.nim#L174) · [Declaration](https://nimble.eu.org/docs/weave/0.4.10/m-527ae46cea1b.html#s-4dd99768649a)

```nim
proc newFlowvarNode(itemSize: uint8): FlowvarNode
```

```text
Create a linked list of flowvars
```

## proc recycleFVN

[Source](https://github.com/mratsim/weave/blob/b6255afa5816ee431dbf2f59cc6bc605d8d657b8/weave/datatypes/flowvars.nim#L191) · [Declaration](https://nimble.eu.org/docs/weave/0.4.10/m-527ae46cea1b.html#s-1d8a8020658e)

```nim
proc recycleFVN(fvNode: sink FlowvarNode) {.inline.}
```

```text
Deletes a flowvar node
This assumes that the channel was already recycled
by a "sync"/"forceComplete"
```

## type Pending

[Source](https://github.com/mratsim/weave/blob/b6255afa5816ee431dbf2f59cc6bc605d8d657b8/weave/datatypes/flowvars.nim#L205) · [Declaration](https://nimble.eu.org/docs/weave/0.4.10/m-527ae46cea1b.html#s-238ac808e6bb)

```nim
type Pending[T] = object
```

```text
A Pending[T] is a placeholder for the
future result of type T for a job
submitted to Weave for parallel execution.
```

## func isSubmitted

[Source](https://github.com/mratsim/weave/blob/b6255afa5816ee431dbf2f59cc6bc605d8d657b8/weave/datatypes/flowvars.nim#L213) · [Declaration](https://nimble.eu.org/docs/weave/0.4.10/m-527ae46cea1b.html#s-d446c171043d)

```nim
func isSubmitted[T](p: Pending[T]): bool {.inline.}
```

```text
Returns true if a job has been submitted and we have a result pending
This may be useful for recursive algorithms that
may or may not submit a job depending on a condition.
This is similar to Option or Maybe types
```

## template newPending

[Source](https://github.com/mratsim/weave/blob/b6255afa5816ee431dbf2f59cc6bc605d8d657b8/weave/datatypes/flowvars.nim#L220) · [Declaration](https://nimble.eu.org/docs/weave/0.4.10/m-527ae46cea1b.html#s-5c5933c919d8)

```nim
template newPending(pool: var TLPoolAllocator, T: typedesc): Pending[T]
```

## func isReady

[Source](https://github.com/mratsim/weave/blob/b6255afa5816ee431dbf2f59cc6bc605d8d657b8/weave/datatypes/flowvars.nim#L223) · [Declaration](https://nimble.eu.org/docs/weave/0.4.10/m-527ae46cea1b.html#s-d3bb5ca3c1f9)

```nim
func isReady[T](p: Pending[T]): bool {.inline.}
```

```text
Returns true if the pending result is ready.
In that case `settle` will not block.
Otherwise the current thread will block.
```

## func readyWith

[Source](https://github.com/mratsim/weave/blob/b6255afa5816ee431dbf2f59cc6bc605d8d657b8/weave/datatypes/flowvars.nim#L229) · [Declaration](https://nimble.eu.org/docs/weave/0.4.10/m-527ae46cea1b.html#s-5e9f7ab47778)

```nim
func readyWith[T](p: Pending[T], childResult: T) {.inline.}
```

```text
Sends the Pending result from the child thread processing the task
to its parent thread.
```

## proc waitFor

[Source](https://github.com/mratsim/weave/blob/b6255afa5816ee431dbf2f59cc6bc605d8d657b8/weave/datatypes/flowvars.nim#L234) · [Declaration](https://nimble.eu.org/docs/weave/0.4.10/m-527ae46cea1b.html#s-7c0d3a7830eb)

```nim
proc waitFor[T](p: Pending[T]): T {.inline.}
```

```text
Wait for a pending value
This blocks the thread until the value is ready
and then returns it.
```
