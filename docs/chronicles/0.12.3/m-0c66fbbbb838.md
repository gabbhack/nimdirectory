# chronicles/topics\_registry — chronicles 0.12.3

[Version index](https://nimble.eu.org/docs/chronicles/0.12.3/index.md) · [Source](https://github.com/status-im/nim-chronicles/blob/e7f87336d2fa47b7752b42f0be4cabd5663a5e5c/chronicles/topics_registry.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## const totalSinks

[Source](https://github.com/status-im/nim-chronicles/blob/e7f87336d2fa47b7752b42f0be4cabd5663a5e5c/chronicles/topics_registry.nim#L9) · [Declaration](https://nimble.eu.org/docs/chronicles/0.12.3/m-0c66fbbbb838.html#s-3f434f6a7985)

```nim
const totalSinks = block:
```

## type TopicState

[Source](https://github.com/status-im/nim-chronicles/blob/e7f87336d2fa47b7752b42f0be4cabd5663a5e5c/chronicles/topics_registry.nim#L20) · [Declaration](https://nimble.eu.org/docs/chronicles/0.12.3/m-0c66fbbbb838.html#s-26d9cb2b9968)

```nim
type TopicState = enum
```

## type SinkTopicSettings

[Source](https://github.com/status-im/nim-chronicles/blob/e7f87336d2fa47b7752b42f0be4cabd5663a5e5c/chronicles/topics_registry.nim#L26) · [Declaration](https://nimble.eu.org/docs/chronicles/0.12.3/m-0c66fbbbb838.html#s-d4857dd62d4c)

```nim
type SinkTopicSettings = object
```

## type TopicSettings

[Source](https://github.com/status-im/nim-chronicles/blob/e7f87336d2fa47b7752b42f0be4cabd5663a5e5c/chronicles/topics_registry.nim#L30) · [Declaration](https://nimble.eu.org/docs/chronicles/0.12.3/m-0c66fbbbb838.html#s-d3447232b7f6)

```nim
type TopicSettings = array[totalSinks, SinkTopicSettings]
```

## type RuntimeConfig

[Source](https://github.com/status-im/nim-chronicles/blob/e7f87336d2fa47b7752b42f0be4cabd5663a5e5c/chronicles/topics_registry.nim#L41) · [Declaration](https://nimble.eu.org/docs/chronicles/0.12.3/m-0c66fbbbb838.html#s-c195981fb14d)

```nim
type RuntimeConfig = object
```

## type SinksBitmask

[Source](https://github.com/status-im/nim-chronicles/blob/e7f87336d2fa47b7752b42f0be4cabd5663a5e5c/chronicles/topics_registry.nim#L44) · [Declaration](https://nimble.eu.org/docs/chronicles/0.12.3/m-0c66fbbbb838.html#s-4b5c9560d25e)

```nim
type SinksBitmask = uint8
```

## template state

[Source](https://github.com/status-im/nim-chronicles/blob/e7f87336d2fa47b7752b42f0be4cabd5663a5e5c/chronicles/topics_registry.nim#L49) · [Declaration](https://nimble.eu.org/docs/chronicles/0.12.3/m-0c66fbbbb838.html#s-29734fa4d673)

```nim
template state(s: SinkTopicSettings): TopicState
```

## template state=

[Source](https://github.com/status-im/nim-chronicles/blob/e7f87336d2fa47b7752b42f0be4cabd5663a5e5c/chronicles/topics_registry.nim#L54) · [Declaration](https://nimble.eu.org/docs/chronicles/0.12.3/m-0c66fbbbb838.html#s-0966a61678b9)

```nim
template `state=`(s: var SinkTopicSettings, v: TopicState)
```

## template logLevel

[Source](https://github.com/status-im/nim-chronicles/blob/e7f87336d2fa47b7752b42f0be4cabd5663a5e5c/chronicles/topics_registry.nim#L57) · [Declaration](https://nimble.eu.org/docs/chronicles/0.12.3/m-0c66fbbbb838.html#s-b7656b4b30ea)

```nim
template logLevel(s: SinkTopicSettings): LogLevel
```

## template logLevel=

[Source](https://github.com/status-im/nim-chronicles/blob/e7f87336d2fa47b7752b42f0be4cabd5663a5e5c/chronicles/topics_registry.nim#L62) · [Declaration](https://nimble.eu.org/docs/chronicles/0.12.3/m-0c66fbbbb838.html#s-a16a4f6f91f3)

```nim
template `logLevel=`(s: var SinkTopicSettings, v: LogLevel)
```

## proc setLogEnabled

[Source](https://github.com/status-im/nim-chronicles/blob/e7f87336d2fa47b7752b42f0be4cabd5663a5e5c/chronicles/topics_registry.nim#L83) · [Declaration](https://nimble.eu.org/docs/chronicles/0.12.3/m-0c66fbbbb838.html#s-5231ad6ad208)

```nim
proc setLogEnabled(enabled: bool)
```

## proc setLogEnabled

[Source](https://github.com/status-im/nim-chronicles/blob/e7f87336d2fa47b7752b42f0be4cabd5663a5e5c/chronicles/topics_registry.nim#L87) · [Declaration](https://nimble.eu.org/docs/chronicles/0.12.3/m-0c66fbbbb838.html#s-d1629a51b4ab)

```nim
proc setLogEnabled(enabled: bool, sinkIdx: int)
```

## proc setLogLevel

[Source](https://github.com/status-im/nim-chronicles/blob/e7f87336d2fa47b7752b42f0be4cabd5663a5e5c/chronicles/topics_registry.nim#L91) · [Declaration](https://nimble.eu.org/docs/chronicles/0.12.3/m-0c66fbbbb838.html#s-0fa1d1fd8423)

```nim
proc setLogLevel(lvl: LogLevel)
```

## proc setLogLevel

[Source](https://github.com/status-im/nim-chronicles/blob/e7f87336d2fa47b7752b42f0be4cabd5663a5e5c/chronicles/topics_registry.nim#L95) · [Declaration](https://nimble.eu.org/docs/chronicles/0.12.3/m-0c66fbbbb838.html#s-876fa92f58f1)

```nim
proc setLogLevel(lvl: LogLevel, sinkIdx: int)
```

## proc clearTopicsRegistry

[Source](https://github.com/status-im/nim-chronicles/blob/e7f87336d2fa47b7752b42f0be4cabd5663a5e5c/chronicles/topics_registry.nim#L100) · [Declaration](https://nimble.eu.org/docs/chronicles/0.12.3/m-0c66fbbbb838.html#s-39a1de90b460)

```nim
proc clearTopicsRegistry()
```

## proc registerTopic

[Source](https://github.com/status-im/nim-chronicles/blob/e7f87336d2fa47b7752b42f0be4cabd5663a5e5c/chronicles/topics_registry.nim#L110) · [Declaration](https://nimble.eu.org/docs/chronicles/0.12.3/m-0c66fbbbb838.html#s-b62942a62488)

```nim
proc registerTopic( name: static string, topic: ptr TopicSettings
```

## proc setTopicState

[Source](https://github.com/status-im/nim-chronicles/blob/e7f87336d2fa47b7752b42f0be4cabd5663a5e5c/chronicles/topics_registry.nim#L125) · [Declaration](https://nimble.eu.org/docs/chronicles/0.12.3/m-0c66fbbbb838.html#s-3947fb2a822c)

```nim
proc setTopicState( name: string, sinkIdx: int, newState: TopicState, logLevel = LogLevel.NONE
```

## proc setTopicState

[Source](https://github.com/status-im/nim-chronicles/blob/e7f87336d2fa47b7752b42f0be4cabd5663a5e5c/chronicles/topics_registry.nim#L167) · [Declaration](https://nimble.eu.org/docs/chronicles/0.12.3/m-0c66fbbbb838.html#s-c247eb2b9c8c)

```nim
proc setTopicState( name: string, newState: TopicState, logLevel = LogLevel.NONE
```

## proc topicsMatch

[Source](https://github.com/status-im/nim-chronicles/blob/e7f87336d2fa47b7752b42f0be4cabd5663a5e5c/chronicles/topics_registry.nim#L177) · [Declaration](https://nimble.eu.org/docs/chronicles/0.12.3/m-0c66fbbbb838.html#s-50e283d2149c)

```nim
proc topicsMatch( logStmtLevel: LogLevel, logStmtTopics: openArray[ptr TopicSettings]
```

## proc getTopicState

[Source](https://github.com/status-im/nim-chronicles/blob/e7f87336d2fa47b7752b42f0be4cabd5663a5e5c/chronicles/topics_registry.nim#L227) · [Declaration](https://nimble.eu.org/docs/chronicles/0.12.3/m-0c66fbbbb838.html#s-cae7727edee6)

```nim
proc getTopicState(topic: string): ptr TopicSettings {.gcsafe.}
```
