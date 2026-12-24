# moepkg/buffermanager — moe 0.4.0

[Version index](https://nimble.eu.org/docs/moe/0.4.0/index.md) · [Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/buffermanager.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## proc initBufferManagerBuffer

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/buffermanager.nim#L28) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-cb5eb6e54dcb.html#s-e58349e740ce)

```nim
proc initBufferManagerBuffer(bufStatuses: seq[BufferStatus]): seq[Runes]
```

```text
Return buffer for the buffer manager.
Exclude the buffer for the buffer manager.
```

## proc isBufferManagerCommand

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/buffermanager.nim#L98) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-cb5eb6e54dcb.html#s-021acff9ffd8)

```nim
proc isBufferManagerCommand(command: Runes): InputState
```

## proc execBufferManagerCommand

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/buffermanager.nim#L114) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-cb5eb6e54dcb.html#s-cff3864d4feb)

```nim
proc execBufferManagerCommand(status: var EditorStatus, command: Runes)
```
