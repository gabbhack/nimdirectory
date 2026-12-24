# yaml/private/internal — yaml 2.2.1

[Version index](https://nimble.eu.org/docs/yaml/2.2.1/index.md) · [Source](https://github.com/flyx/NimYAML/blob/c38028a618815fa29cfc08b5fea16f8d262e5cf0/yaml/private/internal.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## template internalError

[Source](https://github.com/flyx/NimYAML/blob/c38028a618815fa29cfc08b5fea16f8d262e5cf0/yaml/private/internal.nim#L10) · [Declaration](https://nimble.eu.org/docs/yaml/2.2.1/m-6adcf31fa3eb.html#s-9b5dae8273e0)

```nim
template internalError(s: string)
```

## template yAssert

[Source](https://github.com/flyx/NimYAML/blob/c38028a618815fa29cfc08b5fea16f8d262e5cf0/yaml/private/internal.nim#L28) · [Declaration](https://nimble.eu.org/docs/yaml/2.2.1/m-6adcf31fa3eb.html#s-9408bdc8e237)

```nim
template yAssert(e: typed)
```

## proc nextAnchor

[Source](https://github.com/flyx/NimYAML/blob/c38028a618815fa29cfc08b5fea16f8d262e5cf0/yaml/private/internal.nim#L46) · [Declaration](https://nimble.eu.org/docs/yaml/2.2.1/m-6adcf31fa3eb.html#s-b23194dc59f2)

```nim
proc nextAnchor(s: var string, i: int)
```

## template resetHandles

[Source](https://github.com/flyx/NimYAML/blob/c38028a618815fa29cfc08b5fea16f8d262e5cf0/yaml/private/internal.nim#L57) · [Declaration](https://nimble.eu.org/docs/yaml/2.2.1/m-6adcf31fa3eb.html#s-68284e3280a7)

```nim
template resetHandles(handles: var seq[tuple[handle, uriPrefix: string]]) {.dirty.}
```

## proc registerHandle

[Source](https://github.com/flyx/NimYAML/blob/c38028a618815fa29cfc08b5fea16f8d262e5cf0/yaml/private/internal.nim#L62) · [Declaration](https://nimble.eu.org/docs/yaml/2.2.1/m-6adcf31fa3eb.html#s-e51570291762)

```nim
proc registerHandle(handles: var seq[tuple[handle, uriPrefix: string]], handle, uriPrefix: string): bool
```

## type AnchorContext

[Source](https://github.com/flyx/NimYAML/blob/c38028a618815fa29cfc08b5fea16f8d262e5cf0/yaml/private/internal.nim#L71) · [Declaration](https://nimble.eu.org/docs/yaml/2.2.1/m-6adcf31fa3eb.html#s-96331260c7b6)

```nim
type AnchorContext = object
```

## proc initAnchorContext

[Source](https://github.com/flyx/NimYAML/blob/c38028a618815fa29cfc08b5fea16f8d262e5cf0/yaml/private/internal.nim#L75) · [Declaration](https://nimble.eu.org/docs/yaml/2.2.1/m-6adcf31fa3eb.html#s-e431dda9fc3b)

```nim
proc initAnchorContext(): AnchorContext
```

## proc process

[Source](https://github.com/flyx/NimYAML/blob/c38028a618815fa29cfc08b5fea16f8d262e5cf0/yaml/private/internal.nim#L78) · [Declaration](https://nimble.eu.org/docs/yaml/2.2.1/m-6adcf31fa3eb.html#s-19193e1109cf)

```nim
proc process(context: var AnchorContext, target: var Properties, refs: Table[pointer, tuple[a: Anchor, referenced: bool]])
```

## proc map

[Source](https://github.com/flyx/NimYAML/blob/c38028a618815fa29cfc08b5fea16f8d262e5cf0/yaml/private/internal.nim#L95) · [Declaration](https://nimble.eu.org/docs/yaml/2.2.1/m-6adcf31fa3eb.html#s-021b5e673cd3)

```nim
proc map(context: AnchorContext, anchor: Anchor): Anchor
```
