# weave/datatypes/flowvars — weave 0.4.0

[Version index](https://nimble.eu.org/docs/weave/0.4.0/index.md) · [Source](https://github.com/mratsim/weave/blob/ce8cac849b1c21b92a8b41cf52dc51c8b959a053/weave/datatypes/flowvars.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type LazyChannel

[Source](https://github.com/mratsim/weave/blob/ce8cac849b1c21b92a8b41cf52dc51c8b959a053/weave/datatypes/flowvars.nim#L15) · [Declaration](https://nimble.eu.org/docs/weave/0.4.0/m-527ae46cea1b.html#s-d48e3b3410e8)

```nim
type LazyChannel {.union.} = object
  chan*: ptr ChannelSPSCSingle
  buf*: array[sizeof(pointer), byte]
```

## type LazyFlowVar

[Source](https://github.com/mratsim/weave/blob/ce8cac849b1c21b92a8b41cf52dc51c8b959a053/weave/datatypes/flowvars.nim#L19) · [Declaration](https://nimble.eu.org/docs/weave/0.4.0/m-527ae46cea1b.html#s-b2f14a3dd9df)

```nim
type LazyFlowVar = object
  hasChannel*: bool
  isReady*: bool
  lazy*: LazyChannel
```

## type Flowvar

[Source](https://github.com/mratsim/weave/blob/ce8cac849b1c21b92a8b41cf52dc51c8b959a053/weave/datatypes/flowvars.nim#L27) · [Declaration](https://nimble.eu.org/docs/weave/0.4.0/m-527ae46cea1b.html#s-394896a1fe77)

```nim
type Flowvar[T] = object
  lfv*: ptr LazyFlowVar
```

```text
A Flowvar is a simple channel
```

## type FlowvarNode

[Source](https://github.com/mratsim/weave/blob/ce8cac849b1c21b92a8b41cf52dc51c8b959a053/weave/datatypes/flowvars.nim#L49) · [Declaration](https://nimble.eu.org/docs/weave/0.4.0/m-527ae46cea1b.html#s-7e586a9ab41c)

```nim
type FlowvarNode = ptr object
  next*: FlowvarNode
  lfv*: ptr LazyFlowVar
  chan*: ptr ChannelSPSCSingle
```

## func isSpawned

[Source](https://github.com/mratsim/weave/blob/ce8cac849b1c21b92a8b41cf52dc51c8b959a053/weave/datatypes/flowvars.nim#L62) · [Declaration](https://nimble.eu.org/docs/weave/0.4.0/m-527ae46cea1b.html#s-eda834a1cd04)

```nim
func isSpawned(fv: Flowvar): bool {.inline.}
```

```text
Returns true if a future is spawned
This may be useful for recursive algorithms that
may or may not spawn a future depending on a condition.
This is similar to Option or Maybe types
```

## proc newFlowvarNode

[Source](https://github.com/mratsim/weave/blob/ce8cac849b1c21b92a8b41cf52dc51c8b959a053/weave/datatypes/flowvars.nim#L139) · [Declaration](https://nimble.eu.org/docs/weave/0.4.0/m-527ae46cea1b.html#s-6899dfca01fe)

```nim
proc newFlowvarNode(itemSize: uint8): FlowvarNode
```

```text
Create a linked list of flowvars
```

## proc recycleFVN

[Source](https://github.com/mratsim/weave/blob/ce8cac849b1c21b92a8b41cf52dc51c8b959a053/weave/datatypes/flowvars.nim#L156) · [Declaration](https://nimble.eu.org/docs/weave/0.4.0/m-527ae46cea1b.html#s-681708567abc)

```nim
proc recycleFVN(fvNode: sink FlowvarNode) {.inline.}
```

```text
Deletes a flowvar node
This assumes that the channel was already recycled
by a "sync"/"forceComplete"
```
