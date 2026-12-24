# std/jsconsole — std 2.4.4

[Version index](https://nimble.eu.org/docs/std/2.4.4/index.md) · [Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jsconsole.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## Example

```nim
import std/jsconsole

console.jsAssert(42 == 42) # OK
console.jsAssert(42 != 42) # Fail, prints "Assertion failed" and continues
console.jsAssert('`' == '\n' and '\t' == '\0') # Message correctly formatted
assert 42 == 42  # Normal assertions keep working
```

## type Console

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jsconsole.nim#L30) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-73dff50a2be5.html#s-35ce68ae9774)

```nim
type Console = ref object of JsRoot
```

## proc log

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jsconsole.nim#L32) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-73dff50a2be5.html#s-e4510cf9fd92)

```nim
proc log(console: Console) {.importcpp, varargs.}
```

```text
https://developer.mozilla.org/docs/Web/API/Console/log
```

## proc debug

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jsconsole.nim#L35) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-73dff50a2be5.html#s-f17b4ae8fd9e)

```nim
proc debug(console: Console) {.importcpp, varargs.}
```

```text
https://developer.mozilla.org/docs/Web/API/Console/debug
```

## proc info

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jsconsole.nim#L38) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-73dff50a2be5.html#s-5b29570baefb)

```nim
proc info(console: Console) {.importcpp, varargs.}
```

```text
https://developer.mozilla.org/docs/Web/API/Console/info
```

## proc error

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jsconsole.nim#L41) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-73dff50a2be5.html#s-d4833ce0ec0f)

```nim
proc error(console: Console) {.importcpp, varargs.}
```

```text
https://developer.mozilla.org/docs/Web/API/Console/error
```

## template exception

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jsconsole.nim#L44) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-73dff50a2be5.html#s-c8b684b526af)

```nim
template exception(console: Console, args: varargs[untyped])
```

```text
Alias for `console.error()`.
```

## proc trace

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jsconsole.nim#L48) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-73dff50a2be5.html#s-9c998c58d405)

```nim
proc trace(console: Console) {.importcpp, varargs.}
```

```text
https://developer.mozilla.org/docs/Web/API/Console/trace
```

## proc warn

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jsconsole.nim#L51) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-73dff50a2be5.html#s-235301a3aa70)

```nim
proc warn(console: Console) {.importcpp, varargs.}
```

```text
https://developer.mozilla.org/docs/Web/API/Console/warn
```

## proc clear

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jsconsole.nim#L54) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-73dff50a2be5.html#s-91a1528a3e8e)

```nim
proc clear(console: Console) {.importcpp, varargs.}
```

```text
https://developer.mozilla.org/docs/Web/API/Console/clear
```

## proc count

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jsconsole.nim#L57) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-73dff50a2be5.html#s-cec278f67efc)

```nim
proc count(console: Console, label = "".cstring) {.importcpp.}
```

```text
https://developer.mozilla.org/docs/Web/API/Console/count
```

## proc countReset

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jsconsole.nim#L60) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-73dff50a2be5.html#s-bb015eec5985)

```nim
proc countReset(console: Console, label = "".cstring) {.importcpp.}
```

```text
https://developer.mozilla.org/docs/Web/API/Console/countReset
```

## proc group

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jsconsole.nim#L63) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-73dff50a2be5.html#s-5e055445e4df)

```nim
proc group(console: Console, label = "".cstring) {.importcpp.}
```

```text
https://developer.mozilla.org/docs/Web/API/Console/group
```

## proc groupCollapsed

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jsconsole.nim#L66) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-73dff50a2be5.html#s-1e95bbd72b0f)

```nim
proc groupCollapsed(console: Console, label = "".cstring) {.importcpp.}
```

```text
https://developer.mozilla.org/en-US/docs/Web/API/Console/groupCollapsed
```

## proc groupEnd

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jsconsole.nim#L69) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-73dff50a2be5.html#s-427e9c7fa9e1)

```nim
proc groupEnd(console: Console) {.importcpp.}
```

```text
https://developer.mozilla.org/docs/Web/API/Console/groupEnd
```

## proc time

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jsconsole.nim#L72) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-73dff50a2be5.html#s-ce2b6fa14038)

```nim
proc time(console: Console, label = "".cstring) {.importcpp.}
```

```text
https://developer.mozilla.org/docs/Web/API/Console/time
```

## proc timeEnd

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jsconsole.nim#L75) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-73dff50a2be5.html#s-fc8680039435)

```nim
proc timeEnd(console: Console, label = "".cstring) {.importcpp.}
```

```text
https://developer.mozilla.org/docs/Web/API/Console/timeEnd
```

## proc timeLog

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jsconsole.nim#L78) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-73dff50a2be5.html#s-20a7e6adf714)

```nim
proc timeLog(console: Console, label = "".cstring) {.importcpp.}
```

```text
https://developer.mozilla.org/docs/Web/API/Console/timeLog
```

## proc table

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jsconsole.nim#L81) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-73dff50a2be5.html#s-294e700f247d)

```nim
proc table(console: Console) {.importcpp, varargs.}
```

```text
https://developer.mozilla.org/docs/Web/API/Console/table
```

## var console

[Source](https://github.com/nim-lang/Nim/blob/fb70e19b9ad56e973408e95ddbf90eced9c41ce9/lib/js/jsconsole.nim#L125) · [Declaration](https://nimble.eu.org/docs/std/2.4.4/m-73dff50a2be5.html#s-833e93a9ce76)

```nim
var console {.importc, nodecl.}: Console
```
