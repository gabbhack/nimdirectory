# chronicles — chronicles 0.12.5

[Version index](https://nimble.eu.org/docs/chronicles/0.12.5/index.md) · [Source](https://github.com/status-im/nim-chronicles/blob/1e09efbe78b5f98104277a69d64e03bf58b32b60/chronicles.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## template activeChroniclesScope

[Source](https://github.com/status-im/nim-chronicles/blob/1e09efbe78b5f98104277a69d64e03bf58b32b60/chronicles.nim#L34) · [Declaration](https://nimble.eu.org/docs/chronicles/0.12.5/m-5dfaf792ec3e.html#s-25cb30995c30)

```nim
template activeChroniclesScope
```

## template logScope

[Source](https://github.com/status-im/nim-chronicles/blob/1e09efbe78b5f98104277a69d64e03bf58b32b60/chronicles.nim#L90) · [Declaration](https://nimble.eu.org/docs/chronicles/0.12.5/m-5dfaf792ec3e.html#s-96b62d4f2588)

```nim
template logScope(newBindings: untyped) {.dirty.}
```

## template publicLogScope

[Source](https://github.com/status-im/nim-chronicles/blob/1e09efbe78b5f98104277a69d64e03bf58b32b60/chronicles.nim#L95) · [Declaration](https://nimble.eu.org/docs/chronicles/0.12.5/m-5dfaf792ec3e.html#s-47e6ad02c6d2)

```nim
template publicLogScope(newBindings: untyped) {.dirty.}
```

## template dynamicLogScope

[Source](https://github.com/status-im/nim-chronicles/blob/1e09efbe78b5f98104277a69d64e03bf58b32b60/chronicles.nim#L100) · [Declaration](https://nimble.eu.org/docs/chronicles/0.12.5/m-5dfaf792ec3e.html#s-fe72d58e1366)

```nim
template dynamicLogScope(stream: type, bindings: varargs[untyped]) {.dirty.}
```

## template dynamicLogScope

[Source](https://github.com/status-im/nim-chronicles/blob/1e09efbe78b5f98104277a69d64e03bf58b32b60/chronicles.nim#L107) · [Declaration](https://nimble.eu.org/docs/chronicles/0.12.5/m-5dfaf792ec3e.html#s-8ee5b5a6c61f)

```nim
template dynamicLogScope(bindings: varargs[untyped]) {.dirty.}
```

## template log

[Source](https://github.com/status-im/nim-chronicles/blob/1e09efbe78b5f98104277a69d64e03bf58b32b60/chronicles.nim#L336) · [Declaration](https://nimble.eu.org/docs/chronicles/0.12.5/m-5dfaf792ec3e.html#s-81261b10abde)

```nim
template log(lineInfo: static InstInfo, severity: static[LogLevel], eventName: static[string], props: varargs[untyped]) {.dirty.}
```

## template log

[Source](https://github.com/status-im/nim-chronicles/blob/1e09efbe78b5f98104277a69d64e03bf58b32b60/chronicles.nim#L349) · [Declaration](https://nimble.eu.org/docs/chronicles/0.12.5/m-5dfaf792ec3e.html#s-694e708fcb69)

```nim
template log(lineInfo: static InstInfo, stream: type, severity: static[LogLevel], eventName: static[string], props: varargs[untyped]) {.dirty.}
```
