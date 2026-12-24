# compiler/wordrecg — c2nim 0.9.18

[Version index](https://nimble.eu.org/docs/c2nim/0.9.18/index.md) · [Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/compiler/wordrecg.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type TSpecialWord

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/compiler/wordrecg.nim#L21) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-5dddabdc5230.html#s-734863de8ccb)

```nim
type TSpecialWord = enum
```

## type TSpecialWords

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/compiler/wordrecg.nim#L90) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-5dddabdc5230.html#s-080ce9489b18)

```nim
type TSpecialWords = set[TSpecialWord]
```

## const oprLow

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/compiler/wordrecg.nim#L93) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-5dddabdc5230.html#s-0cbed29ec18a)

```nim
const oprLow = ord(wColon)
```

## const oprHigh

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/compiler/wordrecg.nim#L94) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-5dddabdc5230.html#s-837d56234162)

```nim
const oprHigh = ord(wDotDot)
```

## const nimKeywordsLow

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/compiler/wordrecg.nim#L96) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-5dddabdc5230.html#s-59389bea5ef3)

```nim
const nimKeywordsLow = ord(wAsm)
```

## const nimKeywordsHigh

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/compiler/wordrecg.nim#L97) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-5dddabdc5230.html#s-86cba94a5e66)

```nim
const nimKeywordsHigh = ord(wYield)
```

## const ccgKeywordsLow

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/compiler/wordrecg.nim#L99) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-5dddabdc5230.html#s-744598e2a660)

```nim
const ccgKeywordsLow = ord(wAuto)
```

## const ccgKeywordsHigh

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/compiler/wordrecg.nim#L100) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-5dddabdc5230.html#s-449fa86bc38d)

```nim
const ccgKeywordsHigh = ord(wOneWay)
```

## const cppNimSharedKeywords

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/compiler/wordrecg.nim#L102) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-5dddabdc5230.html#s-a6964bb2a854)

```nim
const cppNimSharedKeywords = {
```

## const specialWords

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/compiler/wordrecg.nim#L106) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-5dddabdc5230.html#s-180e94d84fd5)

```nim
const specialWords: array[low(TSpecialWord)..high(TSpecialWord), string] = ["",
```

## proc findStr

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/compiler/wordrecg.nim#L182) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-5dddabdc5230.html#s-d9487dd7a736)

```nim
proc findStr(a: openArray[string], s: string): int
```

## proc canonPragmaSpelling

[Source](https://github.com/nim-lang/c2nim/blob/e0ae7240e624bfbd7a2b213318b36f113a13cdeb/compiler/wordrecg.nim#L188) · [Declaration](https://nimble.eu.org/docs/c2nim/0.9.18/m-5dddabdc5230.html#s-115cd639d58f)

```nim
proc canonPragmaSpelling(w: TSpecialWord): string
```
