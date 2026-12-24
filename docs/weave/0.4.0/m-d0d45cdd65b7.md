# unused/channels/channels\_legacy — weave 0.4.0

[Version index](https://nimble.eu.org/docs/weave/0.4.0/index.md) · [Source](https://github.com/mratsim/weave/blob/ce8cac849b1c21b92a8b41cf52dc51c8b959a053/unused/channels/channels_legacy.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## const ChannelCacheSize

[Source](https://github.com/mratsim/weave/blob/ce8cac849b1c21b92a8b41cf52dc51c8b959a053/unused/channels/channels_legacy.nim#L11) · [Declaration](https://nimble.eu.org/docs/weave/0.4.0/m-d0d45cdd65b7.html#s-0f0455d582bc)

```nim
const ChannelCacheSize{.intdefine.} = 100
```

## type ChannelImplKind

[Source](https://github.com/mratsim/weave/blob/ce8cac849b1c21b92a8b41cf52dc51c8b959a053/unused/channels/channels_legacy.nim#L20) · [Declaration](https://nimble.eu.org/docs/weave/0.4.0/m-d0d45cdd65b7.html#s-3e5edec11ccd)

```nim
type ChannelImplKind = enum
```

## type ChannelLegacy

[Source](https://github.com/mratsim/weave/blob/ce8cac849b1c21b92a8b41cf52dc51c8b959a053/unused/channels/channels_legacy.nim#L28) · [Declaration](https://nimble.eu.org/docs/weave/0.4.0/m-d0d45cdd65b7.html#s-102a947a6dad)

```nim
type ChannelLegacy[T] = ChannelRaw
```

## type ChannelRaw

[Source](https://github.com/mratsim/weave/blob/ce8cac849b1c21b92a8b41cf52dc51c8b959a053/unused/channels/channels_legacy.nim#L29) · [Declaration](https://nimble.eu.org/docs/weave/0.4.0/m-d0d45cdd65b7.html#s-9f8e269217e4)

```nim
type ChannelRaw = ptr ChannelObj
```

## proc channel\_peek

[Source](https://github.com/mratsim/weave/blob/ce8cac849b1c21b92a8b41cf52dc51c8b959a053/unused/channels/channels_legacy.nim#L105) · [Declaration](https://nimble.eu.org/docs/weave/0.4.0/m-d0d45cdd65b7.html#s-cf867213f3df)

```nim
proc channel_peek(chan: ChannelRaw): int32
```

## proc channel\_cache\_free

[Source](https://github.com/mratsim/weave/blob/ce8cac849b1c21b92a8b41cf52dc51c8b959a053/unused/channels/channels_legacy.nim#L146) · [Declaration](https://nimble.eu.org/docs/weave/0.4.0/m-d0d45cdd65b7.html#s-0ec918eb8967)

```nim
proc channel_cache_free()
```

```text
Frees the entire channel cache, including all channels
```

## proc channel\_alloc

[Source](https://github.com/mratsim/weave/blob/ce8cac849b1c21b92a8b41cf52dc51c8b959a053/unused/channels/channels_legacy.nim#L171) · [Declaration](https://nimble.eu.org/docs/weave/0.4.0/m-d0d45cdd65b7.html#s-5ca03bcb0e9b)

```nim
proc channel_alloc(size, n: int32, impl: ChannelImplKind): ChannelRaw
```

## proc channel\_free

[Source](https://github.com/mratsim/weave/blob/ce8cac849b1c21b92a8b41cf52dc51c8b959a053/unused/channels/channels_legacy.nim#L215) · [Declaration](https://nimble.eu.org/docs/weave/0.4.0/m-d0d45cdd65b7.html#s-6d10740990c7)

```nim
proc channel_free(chan: ChannelRaw)
```

## proc channel\_send

[Source](https://github.com/mratsim/weave/blob/ce8cac849b1c21b92a8b41cf52dc51c8b959a053/unused/channels/channels_legacy.nim#L600) · [Declaration](https://nimble.eu.org/docs/weave/0.4.0/m-d0d45cdd65b7.html#s-edcf0ae20c98)

```nim
proc channel_send[T](chan: ChannelLegacy[T], data: sink T, size: int32): bool {.inline.}
```

```text
Send item to the channel (FIFO queue)
(Insert at last)
```

## proc channel\_receive

[Source](https://github.com/mratsim/weave/blob/ce8cac849b1c21b92a8b41cf52dc51c8b959a053/unused/channels/channels_legacy.nim#L605) · [Declaration](https://nimble.eu.org/docs/weave/0.4.0/m-d0d45cdd65b7.html#s-e0995180fba3)

```nim
proc channel_receive[T](chan: ChannelLegacy[T], data: ptr T, size: int32): bool {.inline.}
```

```text
Receive an item from the channel
(Remove the first item)
```

## func trySend

[Source](https://github.com/mratsim/weave/blob/ce8cac849b1c21b92a8b41cf52dc51c8b959a053/unused/channels/channels_legacy.nim#L613) · [Declaration](https://nimble.eu.org/docs/weave/0.4.0/m-d0d45cdd65b7.html#s-7684ca786221)

```nim
func trySend[T](c: ChannelLegacy[T], src: sink T): bool {.inline.}
```

## func tryRecv

[Source](https://github.com/mratsim/weave/blob/ce8cac849b1c21b92a8b41cf52dc51c8b959a053/unused/channels/channels_legacy.nim#L616) · [Declaration](https://nimble.eu.org/docs/weave/0.4.0/m-d0d45cdd65b7.html#s-114e2bfff8d8)

```nim
func tryRecv[T](c: ChannelLegacy[T], dst: var T): bool {.inline.}
```

## func peek

[Source](https://github.com/mratsim/weave/blob/ce8cac849b1c21b92a8b41cf52dc51c8b959a053/unused/channels/channels_legacy.nim#L619) · [Declaration](https://nimble.eu.org/docs/weave/0.4.0/m-d0d45cdd65b7.html#s-c0bf398a2ba9)

```nim
func peek[T](c: ChannelLegacy[T]): int32
```

## proc initialize

[Source](https://github.com/mratsim/weave/blob/ce8cac849b1c21b92a8b41cf52dc51c8b959a053/unused/channels/channels_legacy.nim#L622) · [Declaration](https://nimble.eu.org/docs/weave/0.4.0/m-d0d45cdd65b7.html#s-36bcd9f104b1)

```nim
proc initialize[T](c: var ChannelLegacy[T], size: int32)
```

## proc delete

[Source](https://github.com/mratsim/weave/blob/ce8cac849b1c21b92a8b41cf52dc51c8b959a053/unused/channels/channels_legacy.nim#L625) · [Declaration](https://nimble.eu.org/docs/weave/0.4.0/m-d0d45cdd65b7.html#s-b024d959b53c)

```nim
proc delete[T](c: var ChannelLegacy[T])
```
