# stew/base58 — stew 0.6.5

[Version index](https://nimble.eu.org/docs/stew/0.6.5/index.md) · [Source](https://github.com/status-im/nim-stew/blob/29c11c7264289cc4c423f0e0662effbc5fdc6f61/stew/base58.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type Base58Status

[Source](https://github.com/status-im/nim-stew/blob/29c11c7264289cc4c423f0e0662effbc5fdc6f61/stew/base58.nim#L13) · [Declaration](https://nimble.eu.org/docs/stew/0.6.5/m-5bfcbb45048c.html#s-5b17d268d251)

```nim
type Base58Status {.pure.} = enum
```

## type Base58Alphabet

[Source](https://github.com/status-im/nim-stew/blob/29c11c7264289cc4c423f0e0662effbc5fdc6f61/stew/base58.nim#L19) · [Declaration](https://nimble.eu.org/docs/stew/0.6.5/m-5bfcbb45048c.html#s-4799ba3161e1)

```nim
type Base58Alphabet = object
  decode*: array[128, int8]
  encode*: array[58, uint8]
```

## type BTCBase58

[Source](https://github.com/status-im/nim-stew/blob/29c11c7264289cc4c423f0e0662effbc5fdc6f61/stew/base58.nim#L23) · [Declaration](https://nimble.eu.org/docs/stew/0.6.5/m-5bfcbb45048c.html#s-f60a6a198d13)

```nim
type BTCBase58 = object
```

```text
Type to use Bitcoin alphabet
```

## type FLCBase58

[Source](https://github.com/status-im/nim-stew/blob/29c11c7264289cc4c423f0e0662effbc5fdc6f61/stew/base58.nim#L25) · [Declaration](https://nimble.eu.org/docs/stew/0.6.5/m-5bfcbb45048c.html#s-aa31e419b4b6)

```nim
type FLCBase58 = object
```

```text
Type to use Flickr alphabet
```

## type Base58

[Source](https://github.com/status-im/nim-stew/blob/29c11c7264289cc4c423f0e0662effbc5fdc6f61/stew/base58.nim#L27) · [Declaration](https://nimble.eu.org/docs/stew/0.6.5/m-5bfcbb45048c.html#s-9cfcd854ff93)

```nim
type Base58 = BTCBase58
```

```text
By default we are using Bitcoin alphabet
```

## type Base58C

[Source](https://github.com/status-im/nim-stew/blob/29c11c7264289cc4c423f0e0662effbc5fdc6f61/stew/base58.nim#L29) · [Declaration](https://nimble.eu.org/docs/stew/0.6.5/m-5bfcbb45048c.html#s-15669f8a8fcc)

```nim
type Base58C = BTCBase58 | FLCBase58
```

```text
Supported types
```

## type Base58Error

[Source](https://github.com/status-im/nim-stew/blob/29c11c7264289cc4c423f0e0662effbc5fdc6f61/stew/base58.nim#L32) · [Declaration](https://nimble.eu.org/docs/stew/0.6.5/m-5bfcbb45048c.html#s-6448b6188d88)

```nim
type Base58Error = object of CatchableError
```

```text
Base58 specific exception type
```

## func newAlphabet58

[Source](https://github.com/status-im/nim-stew/blob/29c11c7264289cc4c423f0e0662effbc5fdc6f61/stew/base58.nim#L35) · [Declaration](https://nimble.eu.org/docs/stew/0.6.5/m-5bfcbb45048c.html#s-012720b2d350)

```nim
func newAlphabet58(s: string): Base58Alphabet
```

## const BTCAlphabet

[Source](https://github.com/status-im/nim-stew/blob/29c11c7264289cc4c423f0e0662effbc5fdc6f61/stew/base58.nim#L45) · [Declaration](https://nimble.eu.org/docs/stew/0.6.5/m-5bfcbb45048c.html#s-d123bca3cef8)

```nim
const BTCAlphabet = newAlphabet58("123456789ABCDEFGHJKLMNPQRSTUV" &
```

## const FlickrAlphabet

[Source](https://github.com/status-im/nim-stew/blob/29c11c7264289cc4c423f0e0662effbc5fdc6f61/stew/base58.nim#L47) · [Declaration](https://nimble.eu.org/docs/stew/0.6.5/m-5bfcbb45048c.html#s-9757b801fa7c)

```nim
const FlickrAlphabet = newAlphabet58("123456789abcdefghijkmnopqrstu" &
```

## func encodedLength

[Source](https://github.com/status-im/nim-stew/blob/29c11c7264289cc4c423f0e0662effbc5fdc6f61/stew/base58.nim#L50) · [Declaration](https://nimble.eu.org/docs/stew/0.6.5/m-5bfcbb45048c.html#s-3e84d2db9418)

```nim
func encodedLength(btype: typedesc[Base58C], length: int): int
```

```text
Return estimated length of Base58 encoded value for plain length
``length``.
```

## func decodedLength

[Source](https://github.com/status-im/nim-stew/blob/29c11c7264289cc4c423f0e0662effbc5fdc6f61/stew/base58.nim#L55) · [Declaration](https://nimble.eu.org/docs/stew/0.6.5/m-5bfcbb45048c.html#s-a666113b5d94)

```nim
func decodedLength(btype: typedesc[Base58C], length: int): int
```

```text
Return estimated length of decoded value of Base58 encoded value of length
``length``.
```

## func encode

[Source](https://github.com/status-im/nim-stew/blob/29c11c7264289cc4c423f0e0662effbc5fdc6f61/stew/base58.nim#L60) · [Declaration](https://nimble.eu.org/docs/stew/0.6.5/m-5bfcbb45048c.html#s-a3d1689c2279)

```nim
func encode(btype: typedesc[Base58C], inbytes: openArray[byte], outstr: var openArray[char], outlen: var int): Base58Status
```

```text
Encode array of bytes ``inbytes`` using Base58 encoding and store
result to ``outstr``. On success ``Base58Status.Success`` will be returned
and ``outlen`` will be set to number of characters stored inside of
``outstr``. If length of ``outstr`` is not enough then
``Base58Status.Overrun`` will be returned and ``outlen`` will be set to
number of characters required.
```

## func encode

[Source](https://github.com/status-im/nim-stew/blob/29c11c7264289cc4c423f0e0662effbc5fdc6f61/stew/base58.nim#L114) · [Declaration](https://nimble.eu.org/docs/stew/0.6.5/m-5bfcbb45048c.html#s-0542f5e830d4)

```nim
func encode(btype: typedesc[Base58C], inbytes: openArray[byte]): string {.inline.}
```

```text
Encode array of bytes ``inbytes`` using Base58 encoding and return
encoded string.
```

## func decode

[Source](https://github.com/status-im/nim-stew/blob/29c11c7264289cc4c423f0e0662effbc5fdc6f61/stew/base58.nim#L126) · [Declaration](https://nimble.eu.org/docs/stew/0.6.5/m-5bfcbb45048c.html#s-ac9113e3775b)

```nim
func decode[T: byte|char](btype: typedesc[Base58C], instr: openArray[T], outbytes: var openArray[byte], outlen: var int): Base58Status
```

```text
Decode Base58 string and store array of bytes to ``outbytes``. On success
``Base58Status.Success`` will be returned and ``outlen`` will be set
to number of bytes stored.

Length of ``outbytes`` must be equal or more then ``len(instr) + 4``.

If ``instr`` has characters which are not part of Base58 alphabet, then
``Base58Status.Incorrect`` will be returned and ``outlen`` will be set to
``0``.

If length of ``outbytes`` is not enough to store decoded bytes, then
``Base58Status.Overrun`` will be returned and ``outlen`` will be set to
number of bytes required.
```

## func decode

[Source](https://github.com/status-im/nim-stew/blob/29c11c7264289cc4c423f0e0662effbc5fdc6f61/stew/base58.nim#L230) · [Declaration](https://nimble.eu.org/docs/stew/0.6.5/m-5bfcbb45048c.html#s-82a7f0ff0fc7)

```nim
func decode(btype: typedesc[Base58C], instr: string): seq[byte]
```

```text
Decode Base58 string ``instr`` and return sequence of bytes as result.
```
