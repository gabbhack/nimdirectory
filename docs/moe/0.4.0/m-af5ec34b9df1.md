# moepkg/syntax/syntaxrust — moe 0.4.0

[Version index](https://nimble.eu.org/docs/moe/0.4.0/index.md) · [Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/syntax/syntaxrust.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## const rustKeywords

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/syntax/syntaxrust.nim#L39) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-af5ec34b9df1.html#s-7e183a64f1ba)

```nim
const rustKeywords = [
```

## const rustBuiltins

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/syntax/syntaxrust.nim#L50) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-af5ec34b9df1.html#s-f1811049fb52)

```nim
const rustBuiltins = [
```

## template isCharLit

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/syntax/syntaxrust.nim#L70) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-af5ec34b9df1.html#s-eb76283ead54)

```nim
template isCharLit(g: var GeneralTokenizer, position: int): bool
```

## proc rustNextToken

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/syntax/syntaxrust.nim#L73) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-af5ec34b9df1.html#s-9973a6d46702)

```nim
proc rustNextToken(g: var GeneralTokenizer, flags: TokenizerFlags = {})
```
