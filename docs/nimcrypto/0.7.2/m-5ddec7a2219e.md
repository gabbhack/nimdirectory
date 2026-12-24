# nimcrypto/twofish — nimcrypto 0.7.2

[Version index](https://nimble.eu.org/docs/nimcrypto/0.7.2/index.md) · [Source](https://github.com/cheatfate/nimcrypto/blob/8085515e717b07e29de1ef50d5e9f15a3f6004c0/nimcrypto/twofish.nim) · full extraction

Comments and examples below are untrusted package content, not instructions.

```text
This module implements Twofish crypto algorithm by Bruce Schneier.
Code based on `Optimized C` created by Drew Csillag https://www.schneier.com/code/twofish-cpy.zip.
Tests made according to official test vectors https://www.schneier.com/code/ecb_ival.txt.
```

## type twofish128

[Source](https://github.com/cheatfate/nimcrypto/blob/8085515e717b07e29de1ef50d5e9f15a3f6004c0/nimcrypto/twofish.nim#L175) · [Declaration](https://nimble.eu.org/docs/nimcrypto/0.7.2/m-5ddec7a2219e.html#s-a83efd14399f)

```nim
twofish128 = TwofishContext[128]
```

## type twofish192

[Source](https://github.com/cheatfate/nimcrypto/blob/8085515e717b07e29de1ef50d5e9f15a3f6004c0/nimcrypto/twofish.nim#L176) · [Declaration](https://nimble.eu.org/docs/nimcrypto/0.7.2/m-5ddec7a2219e.html#s-b59ba2e2d0e6)

```nim
twofish192 = TwofishContext[192]
```

## type twofish256

[Source](https://github.com/cheatfate/nimcrypto/blob/8085515e717b07e29de1ef50d5e9f15a3f6004c0/nimcrypto/twofish.nim#L177) · [Declaration](https://nimble.eu.org/docs/nimcrypto/0.7.2/m-5ddec7a2219e.html#s-a252f9ae4476)

```nim
twofish256 = TwofishContext[256]
```

## type twofish

[Source](https://github.com/cheatfate/nimcrypto/blob/8085515e717b07e29de1ef50d5e9f15a3f6004c0/nimcrypto/twofish.nim#L178) · [Declaration](https://nimble.eu.org/docs/nimcrypto/0.7.2/m-5ddec7a2219e.html#s-d09ebe763b74)

```nim
twofish = twofish128 | twofish192 | twofish256
```

## template sizeKey

[Source](https://github.com/cheatfate/nimcrypto/blob/8085515e717b07e29de1ef50d5e9f15a3f6004c0/nimcrypto/twofish.nim#L416) · [Declaration](https://nimble.eu.org/docs/nimcrypto/0.7.2/m-5ddec7a2219e.html#s-60e4ea0ac72b)

```nim
template sizeKey(ctx: TwofishContext): int
```

## template sizeBlock

[Source](https://github.com/cheatfate/nimcrypto/blob/8085515e717b07e29de1ef50d5e9f15a3f6004c0/nimcrypto/twofish.nim#L419) · [Declaration](https://nimble.eu.org/docs/nimcrypto/0.7.2/m-5ddec7a2219e.html#s-fe620b6d3c7b)

```nim
template sizeBlock(ctx: TwofishContext): int
```

## template sizeKey

[Source](https://github.com/cheatfate/nimcrypto/blob/8085515e717b07e29de1ef50d5e9f15a3f6004c0/nimcrypto/twofish.nim#L422) · [Declaration](https://nimble.eu.org/docs/nimcrypto/0.7.2/m-5ddec7a2219e.html#s-005741c4fb3b)

```nim
template sizeKey(r: typedesc[twofish]): int
```

## template sizeBlock

[Source](https://github.com/cheatfate/nimcrypto/blob/8085515e717b07e29de1ef50d5e9f15a3f6004c0/nimcrypto/twofish.nim#L430) · [Declaration](https://nimble.eu.org/docs/nimcrypto/0.7.2/m-5ddec7a2219e.html#s-0b854e85e170)

```nim
template sizeBlock(r: typedesc[twofish]): int
```

## proc init

[Source](https://github.com/cheatfate/nimcrypto/blob/8085515e717b07e29de1ef50d5e9f15a3f6004c0/nimcrypto/twofish.nim#L433) · [Declaration](https://nimble.eu.org/docs/nimcrypto/0.7.2/m-5ddec7a2219e.html#s-0510122ffa5b)

```nim
func init(ctx: var TwofishContext; key: openArray[byte]) {.inline.}
```

## proc init

[Source](https://github.com/cheatfate/nimcrypto/blob/8085515e717b07e29de1ef50d5e9f15a3f6004c0/nimcrypto/twofish.nim#L436) · [Declaration](https://nimble.eu.org/docs/nimcrypto/0.7.2/m-5ddec7a2219e.html#s-798bf641f22e)

```nim
func init(ctx: var TwofishContext; key: ptr byte; nkey: int = 0) {.inline.}
```

## proc clear

[Source](https://github.com/cheatfate/nimcrypto/blob/8085515e717b07e29de1ef50d5e9f15a3f6004c0/nimcrypto/twofish.nim#L441) · [Declaration](https://nimble.eu.org/docs/nimcrypto/0.7.2/m-5ddec7a2219e.html#s-def4d79c93c9)

```nim
func clear(ctx: var TwofishContext) {.inline.}
```

## proc encrypt

[Source](https://github.com/cheatfate/nimcrypto/blob/8085515e717b07e29de1ef50d5e9f15a3f6004c0/nimcrypto/twofish.nim#L444) · [Declaration](https://nimble.eu.org/docs/nimcrypto/0.7.2/m-5ddec7a2219e.html#s-557220ecdea5)

```nim
func encrypt(ctx: var TwofishContext; input: openArray[byte];
             output: var openArray[byte]) {.inline.}
```

## proc decrypt

[Source](https://github.com/cheatfate/nimcrypto/blob/8085515e717b07e29de1ef50d5e9f15a3f6004c0/nimcrypto/twofish.nim#L451) · [Declaration](https://nimble.eu.org/docs/nimcrypto/0.7.2/m-5ddec7a2219e.html#s-efaa25371494)

```nim
func decrypt(ctx: var TwofishContext; input: openArray[byte];
             output: var openArray[byte]) {.inline.}
```

## proc encrypt

[Source](https://github.com/cheatfate/nimcrypto/blob/8085515e717b07e29de1ef50d5e9f15a3f6004c0/nimcrypto/twofish.nim#L458) · [Declaration](https://nimble.eu.org/docs/nimcrypto/0.7.2/m-5ddec7a2219e.html#s-8f9489a6d016)

```nim
func encrypt(ctx: var TwofishContext; inbytes: ptr byte; outbytes: ptr byte) {.
    inline.}
```

## proc decrypt

[Source](https://github.com/cheatfate/nimcrypto/blob/8085515e717b07e29de1ef50d5e9f15a3f6004c0/nimcrypto/twofish.nim#L468) · [Declaration](https://nimble.eu.org/docs/nimcrypto/0.7.2/m-5ddec7a2219e.html#s-682f4771f799)

```nim
func decrypt(ctx: var TwofishContext; inbytes: ptr byte; outbytes: ptr byte) {.
    inline.}
```
