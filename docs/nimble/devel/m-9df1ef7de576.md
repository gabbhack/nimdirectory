# nimblepkg/compat/msgs — nimble devel

[Version index](https://nimble.eu.org/docs/nimble/devel/index.md) · [Source](https://github.com/nim-lang/nimble/blob/da6634517746686eab43f15922c8581144dba060/src/nimblepkg/compat/msgs.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## proc fileInfoIdx

[Source](https://github.com/nim-lang/nimble/blob/da6634517746686eab43f15922c8581144dba060/src/nimblepkg/compat/msgs.nim#L6) · [Declaration](https://nimble.eu.org/docs/nimble/devel/m-9df1ef7de576.html#s-ad7c6d48968d)

```nim
proc fileInfoIdx(conf: ConfigRef; filename: AbsoluteFile; isKnownFile: var bool): FileIndex
```

## proc fileInfoIdx

[Source](https://github.com/nim-lang/nimble/blob/da6634517746686eab43f15922c8581144dba060/src/nimblepkg/compat/msgs.nim#L11) · [Declaration](https://nimble.eu.org/docs/nimble/devel/m-9df1ef7de576.html#s-b59247f1d003)

```nim
proc fileInfoIdx(conf: ConfigRef; filename: AbsoluteFile): FileIndex
```

## proc liMessage

[Source](https://github.com/nim-lang/nimble/blob/da6634517746686eab43f15922c8581144dba060/src/nimblepkg/compat/msgs.nim#L15) · [Declaration](https://nimble.eu.org/docs/nimble/devel/m-9df1ef7de576.html#s-6e289bfa97f5)

```nim
proc liMessage(conf: ConfigRef; info: TLineInfo, msg: TMsgKind, arg: string, eh: TErrorHandling, info2: InstantiationInfo, isRaw = false, ignoreError = false) {.gcsafe, noinline, raises: [CatchableError].}
```

## proc liMessage2

[Source](https://github.com/nim-lang/nimble/blob/da6634517746686eab43f15922c8581144dba060/src/nimblepkg/compat/msgs.nim#L25) · [Declaration](https://nimble.eu.org/docs/nimble/devel/m-9df1ef7de576.html#s-38f653d166ac)

```nim
proc liMessage2(conf: ConfigRef; info: TLineInfo, msg: TMsgKind, arg: string, eh: TErrorHandling, info2: InstantiationInfo, isRaw = false, ignoreError = false) {.gcsafe, noinline, raises: [CatchableError].}
```

## template localError

[Source](https://github.com/nim-lang/nimble/blob/da6634517746686eab43f15922c8581144dba060/src/nimblepkg/compat/msgs.nim#L31) · [Declaration](https://nimble.eu.org/docs/nimble/devel/m-9df1ef7de576.html#s-705f1f1cb001)

```nim
template localError(conf: ConfigRef; info: TLineInfo, msg: TMsgKind, arg = "")
```

## template localError

[Source](https://github.com/nim-lang/nimble/blob/da6634517746686eab43f15922c8581144dba060/src/nimblepkg/compat/msgs.nim#L34) · [Declaration](https://nimble.eu.org/docs/nimble/devel/m-9df1ef7de576.html#s-b944c7e629dd)

```nim
template localError(conf: ConfigRef; info: TLineInfo, arg: string)
```
