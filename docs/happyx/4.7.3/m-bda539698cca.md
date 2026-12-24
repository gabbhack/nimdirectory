# happyx/spa/spa\_utils — happyx 4.7.3

[Version index](https://nimble.eu.org/docs/happyx/4.7.3/index.md) · [Source](https://github.com/HapticX/happyx/blob/06437f69ffb5aafae8411dac0dd92d4e6217a6f8/src/happyx/spa/spa_utils.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## const utilCounter

[Source](https://github.com/HapticX/happyx/blob/06437f69ffb5aafae8411dac0dd92d4e6217a6f8/src/happyx/spa/spa_utils.nim#L17) · [Declaration](https://nimble.eu.org/docs/happyx/4.7.3/m-bda539698cca.html#s-7eecc8261e81)

```nim
const utilCounter = CacheCounter"HappyXUtilsCounter"
```

## proc await

[Source](https://github.com/HapticX/happyx/blob/06437f69ffb5aafae8411dac0dd92d4e6217a6f8/src/happyx/spa/spa_utils.nim#L19) · [Declaration](https://nimble.eu.org/docs/happyx/4.7.3/m-bda539698cca.html#s-a0e4d7c6bf05)

```nim
proc await(obj: JsObject): JsObject {.discardable, importjs: "(await #)".}
```

## macro await

[Source](https://github.com/HapticX/happyx/blob/06437f69ffb5aafae8411dac0dd92d4e6217a6f8/src/happyx/spa/spa_utils.nim#L20) · [Declaration](https://nimble.eu.org/docs/happyx/4.7.3/m-bda539698cca.html#s-4cf11637f9f5)

```nim
macro await(p: untyped): untyped
```

```text
Waits for a promise to resolve before continuing execution, similar to `await` in JS.
```

## proc clearTimeout

[Source](https://github.com/HapticX/happyx/blob/06437f69ffb5aafae8411dac0dd92d4e6217a6f8/src/happyx/spa/spa_utils.nim#L36) · [Declaration](https://nimble.eu.org/docs/happyx/4.7.3/m-bda539698cca.html#s-00a582ec1650)

```nim
proc clearTimeout(x: JsObject): JsObject {.discardable, importjs: "clearTimeout(#)".}
```

```text
Clears a timeout previously set with `withTimeout`.
```

## proc clearInterval

[Source](https://github.com/HapticX/happyx/blob/06437f69ffb5aafae8411dac0dd92d4e6217a6f8/src/happyx/spa/spa_utils.nim#L38) · [Declaration](https://nimble.eu.org/docs/happyx/4.7.3/m-bda539698cca.html#s-f24caeeda0b6)

```nim
proc clearInterval(x: JsObject): JsObject {.discardable, importjs: "clearInterval(#)".}
```

```text
Clears an interval previously set with `withInterval`.
```

## macro eventListener

[Source](https://github.com/HapticX/happyx/blob/06437f69ffb5aafae8411dac0dd92d4e6217a6f8/src/happyx/spa/spa_utils.nim#L42) · [Declaration](https://nimble.eu.org/docs/happyx/4.7.3/m-bda539698cca.html#s-93ac598f92ff)

```nim
macro eventListener(obj: untyped, event: string, body: untyped): untyped
```

````text
Creates an event listener in Nim that corresponds to `addEventListener` in JS.

## Example
```nim
var e = document.querySelector("#some-element-id")
e.eventListener("click"):
  echo "clicked!"
```
````

## macro withVariables

[Source](https://github.com/HapticX/happyx/blob/06437f69ffb5aafae8411dac0dd92d4e6217a6f8/src/happyx/spa/spa_utils.nim#L80) · [Declaration](https://nimble.eu.org/docs/happyx/4.7.3/m-bda539698cca.html#s-06aa70faf16f)

```nim
macro withVariables(variables: varargs[untyped]): untyped
```

```text
Passes variables to other macros (`withTimeout`, `withInterval`, `withPromise`).
```

## macro withTimeout

[Source](https://github.com/HapticX/happyx/blob/06437f69ffb5aafae8411dac0dd92d4e6217a6f8/src/happyx/spa/spa_utils.nim#L100) · [Declaration](https://nimble.eu.org/docs/happyx/4.7.3/m-bda539698cca.html#s-b66f7e2ac4bc)

```nim
macro withTimeout(time: int, id, body: untyped): untyped
```

````text
Executes code after a specified timeout, similar to `setTimeout` in JS.

## Example
```nim
withTimeout 1000, t:
  clearInterval(t)
  {.emit: "res(true)".}
```
````

## macro js

[Source](https://github.com/HapticX/happyx/blob/06437f69ffb5aafae8411dac0dd92d4e6217a6f8/src/happyx/spa/spa_utils.nim#L137) · [Declaration](https://nimble.eu.org/docs/happyx/4.7.3/m-bda539698cca.html#s-bbcfe5ba42ed)

```nim
macro js(obj: untyped): untyped
```

```text
Converts Nim code into JavaScript equivalent.

This macro allows embedding Nim code directly into JavaScript context.
```

## macro @>

[Source](https://github.com/HapticX/happyx/blob/06437f69ffb5aafae8411dac0dd92d4e6217a6f8/src/happyx/spa/spa_utils.nim#L155) · [Declaration](https://nimble.eu.org/docs/happyx/4.7.3/m-bda539698cca.html#s-3ca77d638580)

```nim
macro `@>`(body: untyped): untyped
```

## macro withInterval

[Source](https://github.com/HapticX/happyx/blob/06437f69ffb5aafae8411dac0dd92d4e6217a6f8/src/happyx/spa/spa_utils.nim#L158) · [Declaration](https://nimble.eu.org/docs/happyx/4.7.3/m-bda539698cca.html#s-46c50ebfeb85)

```nim
macro withInterval(time: static[int], ident, body: untyped): untyped
```

````text
Executes code repeatedly with a specified interval, similar to `setInterval` in JS.

## Example
```nim
withInterval 1000, i:
  clearInterval(i)
  {.emit: "res(true)".}
```
````

## macro withPromise

[Source](https://github.com/HapticX/happyx/blob/06437f69ffb5aafae8411dac0dd92d4e6217a6f8/src/happyx/spa/spa_utils.nim#L192) · [Declaration](https://nimble.eu.org/docs/happyx/4.7.3/m-bda539698cca.html#s-72db156be988)

```nim
macro withPromise(ident, body: untyped): untyped
```

````text
Executes code asynchronously and returns a promise, similar to creating a promise in JS.

## Example
```nim
let promise = withPromise res:
  withTimeout 1000, t:
    clearTimeout(t)
    {.emit: "res(true)".}
```
````

## proc sleepAsyncJs

[Source](https://github.com/HapticX/happyx/blob/06437f69ffb5aafae8411dac0dd92d4e6217a6f8/src/happyx/spa/spa_utils.nim#L235) · [Declaration](https://nimble.eu.org/docs/happyx/4.7.3/m-bda539698cca.html#s-2a3fb579736e)

```nim
proc sleepAsyncJs(time: int) {.async, discardable.}
```
