# stew/base58 — stew devel

[Version index](https://nimble.eu.org/docs/stew/devel/index.md) · [Source](https://github.com/status-im/nim-stew/blob/b70e9921d4eb83a9963e1cf1261bbaaf0082ce51/stew/base58.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type Base58Status

[Source](https://github.com/status-im/nim-stew/blob/b70e9921d4eb83a9963e1cf1261bbaaf0082ce51/stew/base58.nim#L16) · [Declaration](https://nimble.eu.org/docs/stew/devel/m-5bfcbb45048c.html#s-a87924bad633)

```nim
type Base58Status {.pure.} = enum
```

## type Base58Alphabet

[Source](https://github.com/status-im/nim-stew/blob/b70e9921d4eb83a9963e1cf1261bbaaf0082ce51/stew/base58.nim#L22) · [Declaration](https://nimble.eu.org/docs/stew/devel/m-5bfcbb45048c.html#s-d947cbc41dcc)

```nim
type Base58Alphabet = object
  decode*: array[128, int8]
  encode*: array[58, uint8]
```

## type BTCBase58

[Source](https://github.com/status-im/nim-stew/blob/b70e9921d4eb83a9963e1cf1261bbaaf0082ce51/stew/base58.nim#L26) · [Declaration](https://nimble.eu.org/docs/stew/devel/m-5bfcbb45048c.html#s-2a778ea2d03d)

```nim
type BTCBase58 = object
```

```text
Type to use Bitcoin alphabet
```

## type XRPBase58

[Source](https://github.com/status-im/nim-stew/blob/b70e9921d4eb83a9963e1cf1261bbaaf0082ce51/stew/base58.nim#L28) · [Declaration](https://nimble.eu.org/docs/stew/devel/m-5bfcbb45048c.html#s-00598da4cd2d)

```nim
type XRPBase58 = object
```

```text
Type to use XRP Ledger alphabet
```

## type FLCBase58

[Source](https://github.com/status-im/nim-stew/blob/b70e9921d4eb83a9963e1cf1261bbaaf0082ce51/stew/base58.nim#L30) · [Declaration](https://nimble.eu.org/docs/stew/devel/m-5bfcbb45048c.html#s-bf90f2d6f38a)

```nim
type FLCBase58 = object
```

```text
Type to use Flickr alphabet
```

## type Base58

[Source](https://github.com/status-im/nim-stew/blob/b70e9921d4eb83a9963e1cf1261bbaaf0082ce51/stew/base58.nim#L32) · [Declaration](https://nimble.eu.org/docs/stew/devel/m-5bfcbb45048c.html#s-1b32f965325f)

```nim
type Base58 = BTCBase58
```

```text
By default we are using Bitcoin alphabet
```

## type Base58C

[Source](https://github.com/status-im/nim-stew/blob/b70e9921d4eb83a9963e1cf1261bbaaf0082ce51/stew/base58.nim#L34) · [Declaration](https://nimble.eu.org/docs/stew/devel/m-5bfcbb45048c.html#s-c51a0302bf75)

```nim
type Base58C = BTCBase58 | XRPBase58 | FLCBase58
```

```text
Supported types
```

## type Base58Error

[Source](https://github.com/status-im/nim-stew/blob/b70e9921d4eb83a9963e1cf1261bbaaf0082ce51/stew/base58.nim#L37) · [Declaration](https://nimble.eu.org/docs/stew/devel/m-5bfcbb45048c.html#s-b8cdec8d3d33)

```nim
type Base58Error = object of CatchableError
```

```text
Base58 specific exception type
```

## func newAlphabet58

[Source](https://github.com/status-im/nim-stew/blob/b70e9921d4eb83a9963e1cf1261bbaaf0082ce51/stew/base58.nim#L40) · [Declaration](https://nimble.eu.org/docs/stew/devel/m-5bfcbb45048c.html#s-20282577e5c0)

```nim
func newAlphabet58(s: string): Base58Alphabet
```

## const BTCAlphabet

[Source](https://github.com/status-im/nim-stew/blob/b70e9921d4eb83a9963e1cf1261bbaaf0082ce51/stew/base58.nim#L50) · [Declaration](https://nimble.eu.org/docs/stew/devel/m-5bfcbb45048c.html#s-395da051d043)

```nim
const BTCAlphabet = newAlphabet58("123456789ABCDEFGHJKLMNPQRSTUV" &
```

## const XRPAlphabet

[Source](https://github.com/status-im/nim-stew/blob/b70e9921d4eb83a9963e1cf1261bbaaf0082ce51/stew/base58.nim#L52) · [Declaration](https://nimble.eu.org/docs/stew/devel/m-5bfcbb45048c.html#s-83180ecc037f)

```nim
const XRPAlphabet = newAlphabet58("rpshnaf39wBUDNEGHJKLM4PQRST7V" &
```

## const FlickrAlphabet

[Source](https://github.com/status-im/nim-stew/blob/b70e9921d4eb83a9963e1cf1261bbaaf0082ce51/stew/base58.nim#L54) · [Declaration](https://nimble.eu.org/docs/stew/devel/m-5bfcbb45048c.html#s-f6cf1adda9aa)

```nim
const FlickrAlphabet = newAlphabet58("123456789abcdefghijkmnopqrstu" &
```

## func encodedLength

[Source](https://github.com/status-im/nim-stew/blob/b70e9921d4eb83a9963e1cf1261bbaaf0082ce51/stew/base58.nim#L57) · [Declaration](https://nimble.eu.org/docs/stew/devel/m-5bfcbb45048c.html#s-7b72ffecf0ef)

```nim
func encodedLength(btype: typedesc[Base58C], length: int): int
```

```text
Return estimated length of Base58 encoded value for plain length
``length``.
```

## func decodedLength

[Source](https://github.com/status-im/nim-stew/blob/b70e9921d4eb83a9963e1cf1261bbaaf0082ce51/stew/base58.nim#L62) · [Declaration](https://nimble.eu.org/docs/stew/devel/m-5bfcbb45048c.html#s-004bca61f875)

```nim
func decodedLength(btype: typedesc[Base58C], length: int): int
```

```text
Return estimated length of decoded value of Base58 encoded value of length
``length``.
```

## func encode

[Source](https://github.com/status-im/nim-stew/blob/b70e9921d4eb83a9963e1cf1261bbaaf0082ce51/stew/base58.nim#L88) · [Declaration](https://nimble.eu.org/docs/stew/devel/m-5bfcbb45048c.html#s-6a80c17cc5b1)

```nim
func encode(btype: typedesc[Base58C], inbytes: openArray[byte], outstr: var openArray[char], outlen: var int): Base58Status
```

```text
Encode array of bytes ``inbytes`` using Base58 encoding and store
result to ``outstr``. On success ``Base58Status.Success`` will be returned
and ``outlen`` will be set to number of characters stored inside of
``outstr``. If length of ``outstr`` is not enough then
``Base58Status.Overrun`` will be returned and ``outlen`` will be set to
upper bound of number of characters required.

``outstr`` must not overlap with ``inbytes``.
```

## func encode

[Source](https://github.com/status-im/nim-stew/blob/b70e9921d4eb83a9963e1cf1261bbaaf0082ce51/stew/base58.nim#L141) · [Declaration](https://nimble.eu.org/docs/stew/devel/m-5bfcbb45048c.html#s-bf8a968566d2)

```nim
func encode(btype: typedesc[Base58C], inbytes: openArray[byte]): string {.inline.}
```

```text
Encode array of bytes ``inbytes`` using Base58 encoding and return
encoded string.
```

## func decode

[Source](https://github.com/status-im/nim-stew/blob/b70e9921d4eb83a9963e1cf1261bbaaf0082ce51/stew/base58.nim#L153) · [Declaration](https://nimble.eu.org/docs/stew/devel/m-5bfcbb45048c.html#s-cea7e0acccdd)

```nim
func decode[T: byte|char](btype: typedesc[Base58C], instr: openArray[T], outbytes: var openArray[byte], outlen: var int): Base58Status
```

```text
Decode Base58 string and store array of bytes to ``outbytes``. On success
``Base58Status.Success`` will be returned and ``outlen`` will be set
to number of bytes stored.

Length of ``outbytes`` must be equal or more then ``len(instr) + 4``.

``outbytes`` must not overlap with ``instr``.

If ``instr`` has characters which are not part of Base58 alphabet, then
``Base58Status.Incorrect`` will be returned and ``outlen`` will be set to
``0``.

If length of ``outbytes`` is not enough to store decoded bytes, then
``Base58Status.Overrun`` will be returned and ``outlen`` will be set to
number of bytes required.
```

## func decode

[Source](https://github.com/status-im/nim-stew/blob/b70e9921d4eb83a9963e1cf1261bbaaf0082ce51/stew/base58.nim#L216) · [Declaration](https://nimble.eu.org/docs/stew/devel/m-5bfcbb45048c.html#s-338d191392ac)

```nim
func decode(btype: typedesc[Base58C], instr: string): seq[byte]
```

```text
Decode Base58 string ``instr`` and return sequence of bytes as result.
```
