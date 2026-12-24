# fidget/opengl/perf — fidget 0.7.10

[Version index](https://nimble.eu.org/docs/fidget/0.7.10/index.md) · [Source](https://github.com/treeform/fidget/blob/ccbf6169686ce99c02d09c66e59a905de793d554/src/fidget/opengl/perf.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type PerfEntry

[Source](https://github.com/treeform/fidget/blob/ccbf6169686ce99c02d09c66e59a905de793d554/src/fidget/opengl/perf.nim#L10) · [Declaration](https://nimble.eu.org/docs/fidget/0.7.10/m-29b1cfbe64b2.html#s-757af216fcaf)

```nim
type PerfEntry = object
```

## type TimeSeries

[Source](https://github.com/treeform/fidget/blob/ccbf6169686ce99c02d09c66e59a905de793d554/src/fidget/opengl/perf.nim#L15) · [Declaration](https://nimble.eu.org/docs/fidget/0.7.10/m-29b1cfbe64b2.html#s-6556aae318e9)

```nim
type TimeSeries = ref object
```

```text
Helps you time stuff over multiple frames.
```

## var perfEnabled

[Source](https://github.com/treeform/fidget/blob/ccbf6169686ce99c02d09c66e59a905de793d554/src/fidget/opengl/perf.nim#L21) · [Declaration](https://nimble.eu.org/docs/fidget/0.7.10/m-29b1cfbe64b2.html#s-4d6c6a5e9593)

```nim
var perfEnabled = true
```

## proc getTicks

[Source](https://github.com/treeform/fidget/blob/ccbf6169686ce99c02d09c66e59a905de793d554/src/fidget/opengl/perf.nim#L24) · [Declaration](https://nimble.eu.org/docs/fidget/0.7.10/m-29b1cfbe64b2.html#s-ae83c4c5b69d)

```nim
proc getTicks(): int64
```

## template perfMark

[Source](https://github.com/treeform/fidget/blob/ccbf6169686ce99c02d09c66e59a905de793d554/src/fidget/opengl/perf.nim#L35) · [Declaration](https://nimble.eu.org/docs/fidget/0.7.10/m-29b1cfbe64b2.html#s-8b46faa1b5d4)

```nim
template perfMark(tag: string, buffer: var seq[PerfEntry] = defaultBuffer)
```

## template perf

[Source](https://github.com/treeform/fidget/blob/ccbf6169686ce99c02d09c66e59a905de793d554/src/fidget/opengl/perf.nim#L39) · [Declaration](https://nimble.eu.org/docs/fidget/0.7.10/m-29b1cfbe64b2.html#s-9ee80c50877d)

```nim
template perf(tag: string, buffer: var seq[PerfEntry], body: untyped)
```

```text
Logs the performance of the body block.
```

## template perf

[Source](https://github.com/treeform/fidget/blob/ccbf6169686ce99c02d09c66e59a905de793d554/src/fidget/opengl/perf.nim#L48) · [Declaration](https://nimble.eu.org/docs/fidget/0.7.10/m-29b1cfbe64b2.html#s-669d332a9b1a)

```nim
template perf(tag: string, body: untyped)
```

```text
Logs the performance of the body block.
```

## template timeIt

[Source](https://github.com/treeform/fidget/blob/ccbf6169686ce99c02d09c66e59a905de793d554/src/fidget/opengl/perf.nim#L55) · [Declaration](https://nimble.eu.org/docs/fidget/0.7.10/m-29b1cfbe64b2.html#s-5b6ae9dec67d)

```nim
template timeIt(tag: string, body: untyped)
```

```text
Quick template to time an operation.
```

## func $

[Source](https://github.com/treeform/fidget/blob/ccbf6169686ce99c02d09c66e59a905de793d554/src/fidget/opengl/perf.nim#L70) · [Declaration](https://nimble.eu.org/docs/fidget/0.7.10/m-29b1cfbe64b2.html#s-a74efeba367c)

```nim
func `$`(buffer: seq[PerfEntry]): string
```

## proc perfDump

[Source](https://github.com/treeform/fidget/blob/ccbf6169686ce99c02d09c66e59a905de793d554/src/fidget/opengl/perf.nim#L96) · [Declaration](https://nimble.eu.org/docs/fidget/0.7.10/m-29b1cfbe64b2.html#s-0b718a691524)

```nim
proc perfDump(buffer: seq[PerfEntry] = defaultBuffer)
```

## func newTimeSeries

[Source](https://github.com/treeform/fidget/blob/ccbf6169686ce99c02d09c66e59a905de793d554/src/fidget/opengl/perf.nim#L101) · [Declaration](https://nimble.eu.org/docs/fidget/0.7.10/m-29b1cfbe64b2.html#s-cfa3323a13ff)

```nim
func newTimeSeries(max: Natural = 1000): TimeSeries
```

## proc addTime

[Source](https://github.com/treeform/fidget/blob/ccbf6169686ce99c02d09c66e59a905de793d554/src/fidget/opengl/perf.nim#L105) · [Declaration](https://nimble.eu.org/docs/fidget/0.7.10/m-29b1cfbe64b2.html#s-4cb7ce22f8ce)

```nim
proc addTime(timeSeries: var TimeSeries)
```

```text
Add current time to time series.
```

## proc num

[Source](https://github.com/treeform/fidget/blob/ccbf6169686ce99c02d09c66e59a905de793d554/src/fidget/opengl/perf.nim#L112) · [Declaration](https://nimble.eu.org/docs/fidget/0.7.10/m-29b1cfbe64b2.html#s-308250c32789)

```nim
proc num(timeSeries: TimeSeries, inLastSeconds: float32 = 1.0): int
```

```text
Get number of things in last N seconds.
Example: get number of frames in the last second - fps.
```

## proc avg

[Source](https://github.com/treeform/fidget/blob/ccbf6169686ce99c02d09c66e59a905de793d554/src/fidget/opengl/perf.nim#L120) · [Declaration](https://nimble.eu.org/docs/fidget/0.7.10/m-29b1cfbe64b2.html#s-99a5b0cb5365)

```nim
proc avg(timeSeries: TimeSeries, inLastSeconds: float32 = 1.0): float32
```

```text
Average over last N seconds.
Example: 1/fps or average frame time.
```

## func byteFmt

[Source](https://github.com/treeform/fidget/blob/ccbf6169686ce99c02d09c66e59a905de793d554/src/fidget/opengl/perf.nim#L125) · [Declaration](https://nimble.eu.org/docs/fidget/0.7.10/m-29b1cfbe64b2.html#s-186675453cf1)

```nim
func byteFmt(bytes: int): string
```

```text
Formats computer sizes in B, KB, MB, GB etc...
```
