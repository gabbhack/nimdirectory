# experiments/e04\_channel\_based\_work\_stealing/async\_for\_internal — weave 0.4.0

[Version index](https://nimble.eu.org/docs/weave/0.4.0/index.md) · [Source](https://github.com/mratsim/weave/blob/ce8cac849b1c21b92a8b41cf52dc51c8b959a053/experiments/e04_channel_based_work_stealing/async_for_internal.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## template forEach

[Source](https://github.com/mratsim/weave/blob/ce8cac849b1c21b92a8b41cf52dc51c8b959a053/experiments/e04_channel_based_work_stealing/async_for_internal.nim#L26) · [Declaration](https://nimble.eu.org/docs/weave/0.4.0/m-2fcaf155eba5.html#s-b0b45f14fff6)

```nim
template forEach(idx: untyped{ident}, body: untyped): untyped
```

```text
To be called within a loop task
Gets the loop bounds and iterate the over them
Also poll steal requests in-between iterations
```

## macro async\_for

[Source](https://github.com/mratsim/weave/blob/ce8cac849b1c21b92a8b41cf52dc51c8b959a053/experiments/e04_channel_based_work_stealing/async_for_internal.nim#L41) · [Declaration](https://nimble.eu.org/docs/weave/0.4.0/m-2fcaf155eba5.html#s-660a251cec0f)

```nim
macro async_for( s: Slice, funcCall: typed{call}
```
