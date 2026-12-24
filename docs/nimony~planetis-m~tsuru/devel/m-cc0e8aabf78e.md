# tsuru/internal/input — nimony\~planetis-m\~tsuru devel

[Version index](https://nimble.eu.org/docs/nimony~planetis-m~tsuru/devel/index.md) · [Source](https://github.com/planetis-m/tsuru/blob/7b7a64aab0fb520ff88595d4b359549e988d9f77/src/tsuru/internal/input.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## const MinRead

[Source](https://github.com/planetis-m/tsuru/blob/7b7a64aab0fb520ff88595d4b359549e988d9f77/src/tsuru/internal/input.nim#L7) · [Declaration](https://nimble.eu.org/docs/nimony~planetis-m~tsuru/devel/m-cc0e8aabf78e.html#s-f40c976b26a3)

```nim
const MinRead = 1024
```

## const MaxRead

[Source](https://github.com/planetis-m/tsuru/blob/7b7a64aab0fb520ff88595d4b359549e988d9f77/src/tsuru/internal/input.nim#L8) · [Declaration](https://nimble.eu.org/docs/nimony~planetis-m~tsuru/devel/m-cc0e8aabf78e.html#s-1f9ff939a60d)

```nim
const MaxRead = 16 * 1024
```

```text
Buffered reads start small and double while the peer fills them, as in
std/streamio, so an idle connection keeps a small input buffer.
```

## const DirectRead

[Source](https://github.com/planetis-m/tsuru/blob/7b7a64aab0fb520ff88595d4b359549e988d9f77/src/tsuru/internal/input.nim#L11) · [Declaration](https://nimble.eu.org/docs/nimony~planetis-m~tsuru/devel/m-cc0e8aabf78e.html#s-6d1258e6d01b)

```nim
const DirectRead = 16 * 1024
```

```text
With nothing buffered, a read at least this large skips the input and
goes from the socket straight into the caller's storage.
```

## type Input

[Source](https://github.com/planetis-m/tsuru/blob/7b7a64aab0fb520ff88595d4b359549e988d9f77/src/tsuru/internal/input.nim#L15) · [Declaration](https://nimble.eu.org/docs/nimony~planetis-m~tsuru/devel/m-cc0e8aabf78e.html#s-97623a692ffe)

```nim
type Input = object
  data*: string
  pos*: int
```

## proc initInput

[Source](https://github.com/planetis-m/tsuru/blob/7b7a64aab0fb520ff88595d4b359549e988d9f77/src/tsuru/internal/input.nim#L20) · [Declaration](https://nimble.eu.org/docs/nimony~planetis-m~tsuru/devel/m-cc0e8aabf78e.html#s-a890f3728978)

```nim
proc initInput(): Input
```

## proc buffered

[Source](https://github.com/planetis-m/tsuru/blob/7b7a64aab0fb520ff88595d4b359549e988d9f77/src/tsuru/internal/input.nim#L22) · [Declaration](https://nimble.eu.org/docs/nimony~planetis-m~tsuru/devel/m-cc0e8aabf78e.html#s-fb309f7247e9)

```nim
proc buffered(i: Input): int {.inline.}
```

## template unread

[Source](https://github.com/planetis-m/tsuru/blob/7b7a64aab0fb520ff88595d4b359549e988d9f77/src/tsuru/internal/input.nim#L24) · [Declaration](https://nimble.eu.org/docs/nimony~planetis-m~tsuru/devel/m-cc0e8aabf78e.html#s-3d5d01a98d11)

```nim
template unread(i: Input): untyped
```

```text
A view of the unread bytes.
```

## proc clear

[Source](https://github.com/planetis-m/tsuru/blob/7b7a64aab0fb520ff88595d4b359549e988d9f77/src/tsuru/internal/input.nim#L28) · [Declaration](https://nimble.eu.org/docs/nimony~planetis-m~tsuru/devel/m-cc0e8aabf78e.html#s-764de2f47f21)

```nim
proc clear(i: var Input)
```

```text
Drop all input and its storage.
```

## proc fill

[Source](https://github.com/planetis-m/tsuru/blob/7b7a64aab0fb520ff88595d4b359549e988d9f77/src/tsuru/internal/input.nim#L33) · [Declaration](https://nimble.eu.org/docs/nimony~planetis-m~tsuru/devel/m-cc0e8aabf78e.html#s-b286a5c64e1d)

```nim
proc fill(i: var Input; t: var Transport; dl: Deadline): int {.passive, raises.}
```

```text
Append one read to the unread input, compacting consumed bytes first.
Zero means end of stream.
```
