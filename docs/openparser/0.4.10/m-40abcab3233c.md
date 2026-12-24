# openparser/nif/lexer — openparser 0.4.10

[Version index](https://nimble.eu.org/docs/openparser/0.4.10/index.md) · [Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/nif/lexer.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type NifTokenKind

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/nif/lexer.nim#L14) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-40abcab3233c.html#s-53d59a978127)

```nim
type NifTokenKind = enum
```

## type NifToken

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/nif/lexer.nim#L33) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-40abcab3233c.html#s-492c4cf41322)

```nim
type NifToken = ref object
  kind*: NifTokenKind
  raw*: string
  value*: string
  line*, col*, pos*, wsno*: int
  nlBefore*: int
  suffix*: NifSuffix
```

## type NifLexer

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/nif/lexer.nim#L42) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-40abcab3233c.html#s-2cc947ae2df0)

```nim
type NifLexer = ref object
  len*: int
  pos*: int
  line*, col*: int
  current*: char
  strbuf*: string
  autoStrings*: bool
```

## const invalidToken

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/nif/lexer.nim#L53) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-40abcab3233c.html#s-09f90e14639b)

```nim
const invalidToken = "Invalid token `$1`"
```

## const errorEndOfFile

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/nif/lexer.nim#L54) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-40abcab3233c.html#s-8c0796a6937c)

```nim
const errorEndOfFile = "Unexpected EOF while parsing `$1`"
```

## const unexpectedToken

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/nif/lexer.nim#L55) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-40abcab3233c.html#s-497008cc32d6)

```nim
const unexpectedToken = "Unexpected token `$1`"
```

## const unexpectedChar

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/nif/lexer.nim#L56) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-40abcab3233c.html#s-fc744fc8d329)

```nim
const unexpectedChar = "Unexpected character `$1`"
```

## proc newNifLexer

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/nif/lexer.nim#L58) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-40abcab3233c.html#s-ebd2c8f93475)

```nim
proc newNifLexer(input: string): NifLexer
```

## proc newNifLexer

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/nif/lexer.nim#L62) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-40abcab3233c.html#s-88c08f6f5604)

```nim
proc newNifLexer(mem: pointer, size: int): NifLexer
```

## proc error

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/nif/lexer.nim#L88) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-40abcab3233c.html#s-e0512cc88a4d)

```nim
proc error(l: var NifLexer, msg: string)
```

## proc nextNifToken

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/nif/lexer.nim#L329) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-40abcab3233c.html#s-63bbe31d9a29)

```nim
proc nextNifToken(l: var NifLexer): NifToken
```

## proc reset

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/nif/lexer.nim#L357) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-40abcab3233c.html#s-98019c585ba5)

```nim
proc reset(l: var NifLexer)
```

```text
Rewind to byte 0 (used to re-lex after line-based module detection).
```

## proc detectLineBased

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/nif/lexer.nim#L364) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-40abcab3233c.html#s-c36c4ac7e0a2)

```nim
proc detectLineBased(l: NifLexer): bool
```

```text
Pre-scan: true if any top-level line starts with a byte other than '('.
Tracks paren depth plus string/char/comment spans so nested content
and multi-line literals don't count. Directives `(.nif27)` start with '('.
```

## proc nextNifToken

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/nif/lexer.nim#L824) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-40abcab3233c.html#s-c12b61ccddcc)

```nim
proc nextNifToken(l: var NifLexer): NifToken
```

```text
Produce next token, skipping whitespace. Attaches suffix with no ws.
Records `nlBefore`: newlines in the skipped prefix (used by line-based mode).
```

## iterator tokens

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/nif/lexer.nim#L831) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-40abcab3233c.html#s-5e922f4d92f8)

```nim
iterator tokens(l: var NifLexer): NifToken
```

## proc tokenize

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/nif/lexer.nim#L837) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-40abcab3233c.html#s-b05ea1dc6dc8)

```nim
proc tokenize(input: string): seq[NifToken]
```

```text
Tokenize whole input to seq (including EOF). Collects `tokens`.
```

## proc tokenize

[Source](https://github.com/openpeeps/openparser/blob/e6616d1a2497c4457b02c5c225c7b2d0e77ed160/src/openparser/nif/lexer.nim#L842) · [Declaration](https://nimble.eu.org/docs/openparser/0.4.10/m-40abcab3233c.html#s-2e2bf1bc5a1b)

```nim
proc tokenize(mf: MemFile): seq[NifToken]
```

```text
Zero-copy tokenization over MemFile. Collects `tokens`.
```
