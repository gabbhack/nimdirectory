# experiments/e04\_channel\_based\_work\_stealing/bit — weave 0.4.0

[Version index](https://nimble.eu.org/docs/weave/0.4.0/index.md) · [Source](https://github.com/mratsim/weave/blob/ce8cac849b1c21b92a8b41cf52dc51c8b959a053/experiments/e04_channel_based_work_stealing/bit.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## template bit

[Source](https://github.com/mratsim/weave/blob/ce8cac849b1c21b92a8b41cf52dc51c8b959a053/experiments/e04_channel_based_work_stealing/bit.nim#L12) · [Declaration](https://nimble.eu.org/docs/weave/0.4.0/m-4c80aecfcdf6.html#s-cdfcb39cfbf2)

```nim
template bit(n: SomeInteger): uint32
```

## template bit\_mask\_32

[Source](https://github.com/mratsim/weave/blob/ce8cac849b1c21b92a8b41cf52dc51c8b959a053/experiments/e04_channel_based_work_stealing/bit.nim#L15) · [Declaration](https://nimble.eu.org/docs/weave/0.4.0/m-4c80aecfcdf6.html#s-3df98afc71a3)

```nim
template bit_mask_32(n: SomeInteger): uint32
```

## template zero\_rightmost\_one\_bit

[Source](https://github.com/mratsim/weave/blob/ce8cac849b1c21b92a8b41cf52dc51c8b959a053/experiments/e04_channel_based_work_stealing/bit.nim#L20) · [Declaration](https://nimble.eu.org/docs/weave/0.4.0/m-4c80aecfcdf6.html#s-73bf13a638e8)

```nim
template zero_rightmost_one_bit(n: uint32): uint32
```

## func count\_one\_bits

[Source](https://github.com/mratsim/weave/blob/ce8cac849b1c21b92a8b41cf52dc51c8b959a053/experiments/e04_channel_based_work_stealing/bit.nim#L23) · [Declaration](https://nimble.eu.org/docs/weave/0.4.0/m-4c80aecfcdf6.html#s-671dc12b988b)

```nim
func count_one_bits(n: uint32): int32
```

## func rightmost\_one\_bit\_pos

[Source](https://github.com/mratsim/weave/blob/ce8cac849b1c21b92a8b41cf52dc51c8b959a053/experiments/e04_channel_based_work_stealing/bit.nim#L31) · [Declaration](https://nimble.eu.org/docs/weave/0.4.0/m-4c80aecfcdf6.html#s-ab12d8d362df)

```nim
func rightmost_one_bit_pos(n: uint32): int32
```
