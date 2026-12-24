# yaml/private/internal — yaml 2.3.0

[Version index](https://nimble.eu.org/docs/yaml/2.3.0/index.md) · [Source](https://github.com/flyx/NimYAML/blob/204e95cd521eaaed8535d36742023d65938244a0/yaml/private/internal.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## template internalError

[Source](https://github.com/flyx/NimYAML/blob/204e95cd521eaaed8535d36742023d65938244a0/yaml/private/internal.nim#L52) · [Declaration](https://nimble.eu.org/docs/yaml/2.3.0/m-6adcf31fa3eb.html#s-e6250a0355ed)

```nim
template internalError(s: string)
```

## template yAssert

[Source](https://github.com/flyx/NimYAML/blob/204e95cd521eaaed8535d36742023d65938244a0/yaml/private/internal.nim#L70) · [Declaration](https://nimble.eu.org/docs/yaml/2.3.0/m-6adcf31fa3eb.html#s-b7201cd26f75)

```nim
template yAssert(e: typed)
```

## proc nextAnchor

[Source](https://github.com/flyx/NimYAML/blob/204e95cd521eaaed8535d36742023d65938244a0/yaml/private/internal.nim#L88) · [Declaration](https://nimble.eu.org/docs/yaml/2.3.0/m-6adcf31fa3eb.html#s-d27397561a37)

```nim
proc nextAnchor(s: var string, i: int)
```

## template resetHandles

[Source](https://github.com/flyx/NimYAML/blob/204e95cd521eaaed8535d36742023d65938244a0/yaml/private/internal.nim#L99) · [Declaration](https://nimble.eu.org/docs/yaml/2.3.0/m-6adcf31fa3eb.html#s-4a2b1b3970f3)

```nim
template resetHandles(handles: var seq[tuple[handle, uriPrefix: string]]) {.dirty.}
```

## proc registerHandle

[Source](https://github.com/flyx/NimYAML/blob/204e95cd521eaaed8535d36742023d65938244a0/yaml/private/internal.nim#L104) · [Declaration](https://nimble.eu.org/docs/yaml/2.3.0/m-6adcf31fa3eb.html#s-15ecca5eef36)

```nim
proc registerHandle(handles: var seq[tuple[handle, uriPrefix: string]], handle, uriPrefix: string): bool
```

## type AnchorContext

[Source](https://github.com/flyx/NimYAML/blob/204e95cd521eaaed8535d36742023d65938244a0/yaml/private/internal.nim#L113) · [Declaration](https://nimble.eu.org/docs/yaml/2.3.0/m-6adcf31fa3eb.html#s-8b2e7426edc6)

```nim
type AnchorContext = object
```

## proc initAnchorContext

[Source](https://github.com/flyx/NimYAML/blob/204e95cd521eaaed8535d36742023d65938244a0/yaml/private/internal.nim#L117) · [Declaration](https://nimble.eu.org/docs/yaml/2.3.0/m-6adcf31fa3eb.html#s-4dc29b1f20a6)

```nim
proc initAnchorContext(): AnchorContext
```

## proc process

[Source](https://github.com/flyx/NimYAML/blob/204e95cd521eaaed8535d36742023d65938244a0/yaml/private/internal.nim#L120) · [Declaration](https://nimble.eu.org/docs/yaml/2.3.0/m-6adcf31fa3eb.html#s-0ce422ec038b)

```nim
proc process(context: var AnchorContext, target: var Properties, refs: RefTable[tuple[a: Anchor, referenced: bool]])
```

## proc map

[Source](https://github.com/flyx/NimYAML/blob/204e95cd521eaaed8535d36742023d65938244a0/yaml/private/internal.nim#L137) · [Declaration](https://nimble.eu.org/docs/yaml/2.3.0/m-6adcf31fa3eb.html#s-84e1e19e3cb5)

```nim
proc map(context: AnchorContext, anchor: Anchor): Anchor
```
