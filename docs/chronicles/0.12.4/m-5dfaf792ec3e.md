# chronicles — chronicles 0.12.4

[Version index](https://nimble.eu.org/docs/chronicles/0.12.4/index.md) · [Source](https://github.com/status-im/nim-chronicles/blob/45c823b8af409f82fa35fd5e1f6a7c9a06fe3137/chronicles.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## template activeChroniclesScope

[Source](https://github.com/status-im/nim-chronicles/blob/45c823b8af409f82fa35fd5e1f6a7c9a06fe3137/chronicles.nim#L33) · [Declaration](https://nimble.eu.org/docs/chronicles/0.12.4/m-5dfaf792ec3e.html#s-85f459c9206a)

```nim
template activeChroniclesScope
```

## template logScope

[Source](https://github.com/status-im/nim-chronicles/blob/45c823b8af409f82fa35fd5e1f6a7c9a06fe3137/chronicles.nim#L89) · [Declaration](https://nimble.eu.org/docs/chronicles/0.12.4/m-5dfaf792ec3e.html#s-2794c3baa934)

```nim
template logScope(newBindings: untyped) {.dirty.}
```

## template publicLogScope

[Source](https://github.com/status-im/nim-chronicles/blob/45c823b8af409f82fa35fd5e1f6a7c9a06fe3137/chronicles.nim#L94) · [Declaration](https://nimble.eu.org/docs/chronicles/0.12.4/m-5dfaf792ec3e.html#s-f6b20a66289e)

```nim
template publicLogScope(newBindings: untyped) {.dirty.}
```

## template dynamicLogScope

[Source](https://github.com/status-im/nim-chronicles/blob/45c823b8af409f82fa35fd5e1f6a7c9a06fe3137/chronicles.nim#L99) · [Declaration](https://nimble.eu.org/docs/chronicles/0.12.4/m-5dfaf792ec3e.html#s-8da99c7a6a48)

```nim
template dynamicLogScope(stream: type, bindings: varargs[untyped]) {.dirty.}
```

## template dynamicLogScope

[Source](https://github.com/status-im/nim-chronicles/blob/45c823b8af409f82fa35fd5e1f6a7c9a06fe3137/chronicles.nim#L106) · [Declaration](https://nimble.eu.org/docs/chronicles/0.12.4/m-5dfaf792ec3e.html#s-3f790674458d)

```nim
template dynamicLogScope(bindings: varargs[untyped]) {.dirty.}
```

## template log

[Source](https://github.com/status-im/nim-chronicles/blob/45c823b8af409f82fa35fd5e1f6a7c9a06fe3137/chronicles.nim#L338) · [Declaration](https://nimble.eu.org/docs/chronicles/0.12.4/m-5dfaf792ec3e.html#s-da988af88a39)

```nim
template log(lineInfo: static InstInfo, severity: static[LogLevel], eventName: static[string], props: varargs[untyped]) {.dirty.}
```

## template log

[Source](https://github.com/status-im/nim-chronicles/blob/45c823b8af409f82fa35fd5e1f6a7c9a06fe3137/chronicles.nim#L351) · [Declaration](https://nimble.eu.org/docs/chronicles/0.12.4/m-5dfaf792ec3e.html#s-221400521043)

```nim
template log(lineInfo: static InstInfo, stream: type, severity: static[LogLevel], eventName: static[string], props: varargs[untyped]) {.dirty.}
```
