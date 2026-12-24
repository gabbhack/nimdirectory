# chronicles/log\_output — chronicles 0.12.3

[Version index](https://nimble.eu.org/docs/chronicles/0.12.3/index.md) · [Source](https://github.com/status-im/nim-chronicles/blob/e7f87336d2fa47b7752b42f0be4cabd5663a5e5c/chronicles/log_output.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type FileOutput

[Source](https://github.com/status-im/nim-chronicles/blob/e7f87336d2fa47b7752b42f0be4cabd5663a5e5c/chronicles/log_output.nim#L15) · [Declaration](https://nimble.eu.org/docs/chronicles/0.12.3/m-1c7e1cdf037b.html#s-ea0d99b453bd)

```nim
type FileOutput = object
  outFile*: File
  colors*: bool
```

## type StdOutOutput

[Source](https://github.com/status-im/nim-chronicles/blob/e7f87336d2fa47b7752b42f0be4cabd5663a5e5c/chronicles/log_output.nim#L21) · [Declaration](https://nimble.eu.org/docs/chronicles/0.12.3/m-1c7e1cdf037b.html#s-4c135fed2a6c)

```nim
type StdOutOutput = object
  colors*: bool
```

## type StdErrOutput

[Source](https://github.com/status-im/nim-chronicles/blob/e7f87336d2fa47b7752b42f0be4cabd5663a5e5c/chronicles/log_output.nim#L24) · [Declaration](https://nimble.eu.org/docs/chronicles/0.12.3/m-1c7e1cdf037b.html#s-bbcc489ace00)

```nim
type StdErrOutput = object
  colors*: bool
```

## type SysLogOutput

[Source](https://github.com/status-im/nim-chronicles/blob/e7f87336d2fa47b7752b42f0be4cabd5663a5e5c/chronicles/log_output.nim#L27) · [Declaration](https://nimble.eu.org/docs/chronicles/0.12.3/m-1c7e1cdf037b.html#s-9226338023d4)

```nim
type SysLogOutput = object
```

## type LogOutputStr

[Source](https://github.com/status-im/nim-chronicles/blob/e7f87336d2fa47b7752b42f0be4cabd5663a5e5c/chronicles/log_output.nim#L30) · [Declaration](https://nimble.eu.org/docs/chronicles/0.12.3/m-1c7e1cdf037b.html#s-b6d460774ea4)

```nim
type LogOutputStr = OutStr
```

## type DynamicOutput

[Source](https://github.com/status-im/nim-chronicles/blob/e7f87336d2fa47b7752b42f0be4cabd5663a5e5c/chronicles/log_output.nim#L32) · [Declaration](https://nimble.eu.org/docs/chronicles/0.12.3/m-1c7e1cdf037b.html#s-c12d475a882d)

```nim
type DynamicOutput = object
  colors*: bool
  writer*: proc(logLevel: LogLevel, logRecord: OutStr) {.gcsafe, raises: [].}
```

## type PassThroughOutput

[Source](https://github.com/status-im/nim-chronicles/blob/e7f87336d2fa47b7752b42f0be4cabd5663a5e5c/chronicles/log_output.nim#L37) · [Declaration](https://nimble.eu.org/docs/chronicles/0.12.3/m-1c7e1cdf037b.html#s-699b2c9fe0bd)

```nim
type PassThroughOutput[Outputs: tuple] = object
```

## type LogcatOutput

[Source](https://github.com/status-im/nim-chronicles/blob/e7f87336d2fa47b7752b42f0be4cabd5663a5e5c/chronicles/log_output.nim#L40) · [Declaration](https://nimble.eu.org/docs/chronicles/0.12.3/m-1c7e1cdf037b.html#s-91e801767c72)

```nim
type LogcatOutput = object
  colors*: bool
```

## type StreamOutputRef

[Source](https://github.com/status-im/nim-chronicles/blob/e7f87336d2fa47b7752b42f0be4cabd5663a5e5c/chronicles/log_output.nim#L48) · [Declaration](https://nimble.eu.org/docs/chronicles/0.12.3/m-1c7e1cdf037b.html#s-4cbde5786ed1)

```nim
type StreamOutputRef[Stream; outputId: static[int]] = object
```

```text
Stream outputs from the global configuration are stored in a global
tuple with each output indexed by outputId - to access it, `deref` of
`StreamOutputRef` is used.
```

## proc logLoggingFailure

[Source](https://github.com/status-im/nim-chronicles/blob/e7f87336d2fa47b7752b42f0be4cabd5663a5e5c/chronicles/log_output.nim#L164) · [Declaration](https://nimble.eu.org/docs/chronicles/0.12.3/m-1c7e1cdf037b.html#s-8fb91c3fff9b)

```nim
proc logLoggingFailure(msg: cstring, ex: ref Exception)
```

## template activateOutput

[Source](https://github.com/status-im/nim-chronicles/blob/e7f87336d2fa47b7752b42f0be4cabd5663a5e5c/chronicles/log_output.nim#L365) · [Declaration](https://nimble.eu.org/docs/chronicles/0.12.3/m-1c7e1cdf037b.html#s-6ef166886961)

```nim
template activateOutput(o: var (StdOutOutput|StdErrOutput), level: LogLevel)
```

## template activateOutput

[Source](https://github.com/status-im/nim-chronicles/blob/e7f87336d2fa47b7752b42f0be4cabd5663a5e5c/chronicles/log_output.nim#L368) · [Declaration](https://nimble.eu.org/docs/chronicles/0.12.3/m-1c7e1cdf037b.html#s-0f69d7fdab73)

```nim
template activateOutput(o: var FileOutput, level: LogLevel)
```

## template activateOutput

[Source](https://github.com/status-im/nim-chronicles/blob/e7f87336d2fa47b7752b42f0be4cabd5663a5e5c/chronicles/log_output.nim#L371) · [Declaration](https://nimble.eu.org/docs/chronicles/0.12.3/m-1c7e1cdf037b.html#s-dd2c9cf47360)

```nim
template activateOutput(o: var StreamOutputRef, level: LogLevel)
```

## template activateOutput

[Source](https://github.com/status-im/nim-chronicles/blob/e7f87336d2fa47b7752b42f0be4cabd5663a5e5c/chronicles/log_output.nim#L376) · [Declaration](https://nimble.eu.org/docs/chronicles/0.12.3/m-1c7e1cdf037b.html#s-0f36a14f165a)

```nim
template activateOutput(o: var (SysLogOutput|DynamicOutput|LogcatOutput), level: LogLevel)
```

## template activateOutput

[Source](https://github.com/status-im/nim-chronicles/blob/e7f87336d2fa47b7752b42f0be4cabd5663a5e5c/chronicles/log_output.nim#L379) · [Declaration](https://nimble.eu.org/docs/chronicles/0.12.3/m-1c7e1cdf037b.html#s-3517954fa9ed)

```nim
template activateOutput(o: var PassThroughOutput, level: LogLevel)
```

## template prepareOutput

[Source](https://github.com/status-im/nim-chronicles/blob/e7f87336d2fa47b7752b42f0be4cabd5663a5e5c/chronicles/log_output.nim#L384) · [Declaration](https://nimble.eu.org/docs/chronicles/0.12.3/m-1c7e1cdf037b.html#s-d97ead4c268a)

```nim
template prepareOutput(r: var auto, level: LogLevel)
```

## template append

[Source](https://github.com/status-im/nim-chronicles/blob/e7f87336d2fa47b7752b42f0be4cabd5663a5e5c/chronicles/log_output.nim#L388) · [Declaration](https://nimble.eu.org/docs/chronicles/0.12.3/m-1c7e1cdf037b.html#s-b9f1da195992)

```nim
template append(o: var FileOutput, s: OutStr)
```

## template flushOutput

[Source](https://github.com/status-im/nim-chronicles/blob/e7f87336d2fa47b7752b42f0be4cabd5663a5e5c/chronicles/log_output.nim#L391) · [Declaration](https://nimble.eu.org/docs/chronicles/0.12.3/m-1c7e1cdf037b.html#s-d70d409bef70)

```nim
template flushOutput(o: var FileOutput)
```

## template append

[Source](https://github.com/status-im/nim-chronicles/blob/e7f87336d2fa47b7752b42f0be4cabd5663a5e5c/chronicles/log_output.nim#L418) · [Declaration](https://nimble.eu.org/docs/chronicles/0.12.3/m-1c7e1cdf037b.html#s-5d59c0a72e83)

```nim
template append(o: var StreamOutputRef, s: OutStr)
```

## template flushOutput

[Source](https://github.com/status-im/nim-chronicles/blob/e7f87336d2fa47b7752b42f0be4cabd5663a5e5c/chronicles/log_output.nim#L423) · [Declaration](https://nimble.eu.org/docs/chronicles/0.12.3/m-1c7e1cdf037b.html#s-1264d93880f4)

```nim
template flushOutput(o: var StreamOutputRef)
```

## template colors

[Source](https://github.com/status-im/nim-chronicles/blob/e7f87336d2fa47b7752b42f0be4cabd5663a5e5c/chronicles/log_output.nim#L495) · [Declaration](https://nimble.eu.org/docs/chronicles/0.12.3/m-1c7e1cdf037b.html#s-e33c9869d86b)

```nim
template colors(o: StreamOutputRef): bool
```

## template colors

[Source](https://github.com/status-im/nim-chronicles/blob/e7f87336d2fa47b7752b42f0be4cabd5663a5e5c/chronicles/log_output.nim#L499) · [Declaration](https://nimble.eu.org/docs/chronicles/0.12.3/m-1c7e1cdf037b.html#s-1695cc59c17e)

```nim
template colors(o: PassThroughOutput): bool
```

## template append

[Source](https://github.com/status-im/nim-chronicles/blob/e7f87336d2fa47b7752b42f0be4cabd5663a5e5c/chronicles/log_output.nim#L508) · [Declaration](https://nimble.eu.org/docs/chronicles/0.12.3/m-1c7e1cdf037b.html#s-e3b96fc9b467)

```nim
template append(o: var SysLogOutput, s: OutStr)
```

## template append

[Source](https://github.com/status-im/nim-chronicles/blob/e7f87336d2fa47b7752b42f0be4cabd5663a5e5c/chronicles/log_output.nim#L521) · [Declaration](https://nimble.eu.org/docs/chronicles/0.12.3/m-1c7e1cdf037b.html#s-d2d05572f0d2)

```nim
template append(o: var SysLogOutput, outStream: OutputStream)
```

## template append

[Source](https://github.com/status-im/nim-chronicles/blob/e7f87336d2fa47b7752b42f0be4cabd5663a5e5c/chronicles/log_output.nim#L525) · [Declaration](https://nimble.eu.org/docs/chronicles/0.12.3/m-1c7e1cdf037b.html#s-a33d15076732)

```nim
template append(o: var DynamicOutput, s: OutStr)
```

## template flushOutput

[Source](https://github.com/status-im/nim-chronicles/blob/e7f87336d2fa47b7752b42f0be4cabd5663a5e5c/chronicles/log_output.nim#L528) · [Declaration](https://nimble.eu.org/docs/chronicles/0.12.3/m-1c7e1cdf037b.html#s-6a5e448914ba)

```nim
template flushOutput(o: var (SysLogOutput|DynamicOutput|LogcatOutput))
```

## proc flushOutput

[Source](https://github.com/status-im/nim-chronicles/blob/e7f87336d2fa47b7752b42f0be4cabd5663a5e5c/chronicles/log_output.nim#L533) · [Declaration](https://nimble.eu.org/docs/chronicles/0.12.3/m-1c7e1cdf037b.html#s-e60b5b4ea7c0)

```nim
proc flushOutput(o: var PassThroughOutput)
```

## macro append

[Source](https://github.com/status-im/nim-chronicles/blob/e7f87336d2fa47b7752b42f0be4cabd5663a5e5c/chronicles/log_output.nim#L540) · [Declaration](https://nimble.eu.org/docs/chronicles/0.12.3/m-1c7e1cdf037b.html#s-67689a7a4c83)

```nim
macro append(o: var AnyOutput, arg1, arg2: untyped, restArgs: varargs[untyped]): untyped
```

## template shortName

[Source](https://github.com/status-im/nim-chronicles/blob/e7f87336d2fa47b7752b42f0be4cabd5663a5e5c/chronicles/log_output.nim#L549) · [Declaration](https://nimble.eu.org/docs/chronicles/0.12.3/m-1c7e1cdf037b.html#s-d41045570fe1)

```nim
template shortName(lvl: LogLevel): string
```

## template isStreamSymbolIMPL

[Source](https://github.com/status-im/nim-chronicles/blob/e7f87336d2fa47b7752b42f0be4cabd5663a5e5c/chronicles/log_output.nim#L584) · [Declaration](https://nimble.eu.org/docs/chronicles/0.12.3/m-1c7e1cdf037b.html#s-31da6e0374b8)

```nim
template isStreamSymbolIMPL(T: typed): bool
```

## macro customLogStream

[Source](https://github.com/status-im/nim-chronicles/blob/e7f87336d2fa47b7752b42f0be4cabd5663a5e5c/chronicles/log_output.nim#L821) · [Declaration](https://nimble.eu.org/docs/chronicles/0.12.3/m-1c7e1cdf037b.html#s-b077eac837fb)

```nim
macro customLogStream(streamDef: untyped): untyped
```

## macro logStream

[Source](https://github.com/status-im/nim-chronicles/blob/e7f87336d2fa47b7752b42f0be4cabd5663a5e5c/chronicles/log_output.nim#L831) · [Declaration](https://nimble.eu.org/docs/chronicles/0.12.3/m-1c7e1cdf037b.html#s-81df333e89d6)

```nim
macro logStream(streamDef: untyped): untyped
```
