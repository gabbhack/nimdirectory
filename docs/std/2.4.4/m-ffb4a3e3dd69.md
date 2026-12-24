# std/coro — std 2.4.4

[Version index](https://nimble.eu.org/docs/std/2.4.4/index.md) · [Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/coro.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type CoroutineRef

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/coro.nim#L166) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-ffb4a3e3dd69.html#s-235987067443)

```nim
type CoroutineRef = ref object
```

```text
CoroutineRef holds a pointer to actual coroutine object. Public API always returns
CoroutineRef instead of CoroutinePtr in order to allow holding a reference to coroutine
object while it can be safely deallocated by coroutine scheduler loop. In this case
Coroutine.reference.coro is set to nil. Public API checks for it being nil and
gracefully fails if it is nil.
```

## proc suspend

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/coro.nim#L235) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-ffb4a3e3dd69.html#s-e6902ee301d3)

```nim
proc suspend(sleepTime: float = 0)
```

```text
Stops coroutine execution and resumes no sooner than after `sleeptime` seconds.
Until then other coroutines are executed.
```

## proc start

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/coro.nim#L270) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-ffb4a3e3dd69.html#s-101fdf3baadc)

```nim
proc start(c: proc(), stacksize: int = defaultStackSize): CoroutineRef {.discardable.}
```

```text
Schedule coroutine for execution. It does not run immediately.
```

## proc run

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/coro.nim#L298) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-ffb4a3e3dd69.html#s-e119f5177437)

```nim
proc run()
```

```text
Starts main coroutine scheduler loop which exits when all coroutines exit.
Calling this proc starts execution of first coroutine.
```

## proc alive

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/coro.nim#L339) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-ffb4a3e3dd69.html#s-a360aa99ca2d)

```nim
proc alive(c: CoroutineRef): bool
```

```text
Returns `true` if coroutine has not returned, `false` otherwise.
```

## proc wait

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/pure/coro.nim#L342) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-ffb4a3e3dd69.html#s-9b9981b4becf)

```nim
proc wait(c: CoroutineRef, interval = 0.01)
```

```text
Returns only after coroutine `c` has returned. `interval` is time in seconds how often.
```
