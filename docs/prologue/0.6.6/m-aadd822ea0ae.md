# prologue/validater/validater — prologue 0.6.6

[Version index](https://nimble.eu.org/docs/prologue/0.6.6/index.md) · [Source](https://github.com/planety/prologue/blob/81c8c1d7c7f4947c28eeeac55648f6edd1be37f1/src/prologue/validater/validater.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## Example

```nim
import prologue/validater/validater

import strtabs

let
  msg = "Int required"
  decide = isInt(msg)
  decideDefaultMsg = isInt()

doAssert decide("12") == (true, "")
doAssert decide("-753") == (true, "")
doAssert decide("0") == (true, "")
doAssert decide("912.6") == (false, msg)
doAssert decide("a912") == (false, msg)
doAssert decide("") == (false, msg)
doAssert decideDefaultMsg("a912") == (false, "a912 is not an integer!")
doAssert decideDefaultMsg("") == (false, " is not an integer!")
```

## type Info

[Source](https://github.com/planety/prologue/blob/81c8c1d7c7f4947c28eeeac55648f6edd1be37f1/src/prologue/validater/validater.nim#L71) · [Declaration](https://nimble.eu.org/docs/prologue/0.6.6/m-aadd822ea0ae.html#s-85b34da1c9c8)

```nim
type Info = tuple[hasValue: bool, msg: string]
```

## type ValidateHandler

[Source](https://github.com/planety/prologue/blob/81c8c1d7c7f4947c28eeeac55648f6edd1be37f1/src/prologue/validater/validater.nim#L72) · [Declaration](https://nimble.eu.org/docs/prologue/0.6.6/m-aadd822ea0ae.html#s-0224bfd19ee1)

```nim
type ValidateHandler = proc(text: string): Info {.closure.}
```

## type FormValidation

[Source](https://github.com/planety/prologue/blob/81c8c1d7c7f4947c28eeeac55648f6edd1be37f1/src/prologue/validater/validater.nim#L74) · [Declaration](https://nimble.eu.org/docs/prologue/0.6.6/m-aadd822ea0ae.html#s-8cbb50459f4b)

```nim
type FormValidation = object
```

## func newFormValidation

[Source](https://github.com/planety/prologue/blob/81c8c1d7c7f4947c28eeeac55648f6edd1be37f1/src/prologue/validater/validater.nim#L78) · [Declaration](https://nimble.eu.org/docs/prologue/0.6.6/m-aadd822ea0ae.html#s-db95ec3c3e47)

```nim
func newFormValidation(validator: openArray[(string, seq[ValidateHandler])]
```

## proc validate

[Source](https://github.com/planety/prologue/blob/81c8c1d7c7f4947c28eeeac55648f6edd1be37f1/src/prologue/validater/validater.nim#L83) · [Declaration](https://nimble.eu.org/docs/prologue/0.6.6/m-aadd822ea0ae.html#s-a958e7d538a6)

```nim
proc validate(formValidation: FormValidation, textTable: StringTableRef, allMsgs = true): Info
```

```text
Validates all (key, value) pairs in ``textTable``.
```

## func isInt

[Source](https://github.com/planety/prologue/blob/81c8c1d7c7f4947c28eeeac55648f6edd1be37f1/src/prologue/validater/validater.nim#L109) · [Declaration](https://nimble.eu.org/docs/prologue/0.6.6/m-aadd822ea0ae.html#s-6d7d74253915)

```nim
func isInt(msg = ""): ValidateHandler {.inline.}
```

```text
The value of ``text`` is a int. If the length of
``msg`` is more than 0, returns this ``msg`` when failed.
```

## func isNumeric

[Source](https://github.com/planety/prologue/blob/81c8c1d7c7f4947c28eeeac55648f6edd1be37f1/src/prologue/validater/validater.nim#L120) · [Declaration](https://nimble.eu.org/docs/prologue/0.6.6/m-aadd822ea0ae.html#s-3e8808671d9d)

```nim
func isNumeric(msg = ""): ValidateHandler {.inline.}
```

```text
The value of ``text`` is  a number. If the length of
``msg`` is more than 0, returns this ``msg`` when failed.
```

## func isBool

[Source](https://github.com/planety/prologue/blob/81c8c1d7c7f4947c28eeeac55648f6edd1be37f1/src/prologue/validater/validater.nim#L131) · [Declaration](https://nimble.eu.org/docs/prologue/0.6.6/m-aadd822ea0ae.html#s-5b748f38f8e4)

```nim
func isBool(msg = ""): ValidateHandler {.inline.}
```

```text
The value of ``text`` is a bool. If the length of
``msg`` is more than 0, returns this ``msg`` when failed.
```

## func minValue

[Source](https://github.com/planety/prologue/blob/81c8c1d7c7f4947c28eeeac55648f6edd1be37f1/src/prologue/validater/validater.nim#L142) · [Declaration](https://nimble.eu.org/docs/prologue/0.6.6/m-aadd822ea0ae.html#s-b7ba460abc8f)

```nim
func minValue(min: float, msg = ""): ValidateHandler {.inline.}
```

```text
The value of ``text`` is more than or equal to ``min``. If the length of
``msg`` is more than 0, returns this ``msg`` when failed.
```

## func maxValue

[Source](https://github.com/planety/prologue/blob/81c8c1d7c7f4947c28eeeac55648f6edd1be37f1/src/prologue/validater/validater.nim#L159) · [Declaration](https://nimble.eu.org/docs/prologue/0.6.6/m-aadd822ea0ae.html#s-15d62a00b479)

```nim
func maxValue(max: float, msg = ""): ValidateHandler {.inline.}
```

```text
The value of ``text`` is less than or equal to ``max``. If the length of
``msg`` is more than 0, returns this ``msg`` when failed.
```

## func rangeValue

[Source](https://github.com/planety/prologue/blob/81c8c1d7c7f4947c28eeeac55648f6edd1be37f1/src/prologue/validater/validater.nim#L176) · [Declaration](https://nimble.eu.org/docs/prologue/0.6.6/m-aadd822ea0ae.html#s-8931fa86d97f)

```nim
func rangeValue(min, max: float, msg = ""): ValidateHandler {.inline.}
```

```text
The value of ``text`` is between ``min`` and ``max``. If the length of
``msg`` is more than 0, returns this ``msg`` when failed.
```

## func minLength

[Source](https://github.com/planety/prologue/blob/81c8c1d7c7f4947c28eeeac55648f6edd1be37f1/src/prologue/validater/validater.nim#L193) · [Declaration](https://nimble.eu.org/docs/prologue/0.6.6/m-aadd822ea0ae.html#s-6a7b01643911)

```nim
func minLength(min: Natural, msg = ""): ValidateHandler {.inline.}
```

```text
The length of ``text`` is more than or equal to ``min``. If the length of
``msg`` is more than 0, returns this ``msg`` when failed.
```

## func maxLength

[Source](https://github.com/planety/prologue/blob/81c8c1d7c7f4947c28eeeac55648f6edd1be37f1/src/prologue/validater/validater.nim#L205) · [Declaration](https://nimble.eu.org/docs/prologue/0.6.6/m-aadd822ea0ae.html#s-dec291f9964c)

```nim
func maxLength(max: Natural, msg = ""): ValidateHandler {.inline.}
```

```text
The length of ``text`` is less than or equal to ``max``. If the length of
``msg`` is more than 0, returns this ``msg`` when failed.
```

## func rangeLength

[Source](https://github.com/planety/prologue/blob/81c8c1d7c7f4947c28eeeac55648f6edd1be37f1/src/prologue/validater/validater.nim#L217) · [Declaration](https://nimble.eu.org/docs/prologue/0.6.6/m-aadd822ea0ae.html#s-6536b6b56a2a)

```nim
func rangeLength(min, max: Natural, msg = ""): ValidateHandler {.inline.}
```

```text
The length of ``text`` is between ``min`` and ``max``. If the length of
``msg`` is more than 0, returns this ``msg`` when failed.
```

## func equals

[Source](https://github.com/planety/prologue/blob/81c8c1d7c7f4947c28eeeac55648f6edd1be37f1/src/prologue/validater/validater.nim#L229) · [Declaration](https://nimble.eu.org/docs/prologue/0.6.6/m-aadd822ea0ae.html#s-ebbd5c456946)

```nim
func equals(value: string, msg = ""): ValidateHandler {.inline.}
```

```text
The content of ``text`` is equal to ``value``. If the length of
``msg`` is more than 0, returns this ``msg`` when failed.
```

## func accepted

[Source](https://github.com/planety/prologue/blob/81c8c1d7c7f4947c28eeeac55648f6edd1be37f1/src/prologue/validater/validater.nim#L240) · [Declaration](https://nimble.eu.org/docs/prologue/0.6.6/m-aadd822ea0ae.html#s-2af755a27913)

```nim
func accepted(msg = ""): ValidateHandler {.inline.}
```

```text
If lowerAscii input in {"yes", "on", "1", or "true"}, return true
If the length of ``msg`` is more than 0,
returns this ``msg`` when failed.
```

## func required

[Source](https://github.com/planety/prologue/blob/81c8c1d7c7f4947c28eeeac55648f6edd1be37f1/src/prologue/validater/validater.nim#L254) · [Declaration](https://nimble.eu.org/docs/prologue/0.6.6/m-aadd822ea0ae.html#s-6a2c5beb43b8)

```nim
func required(msg = ""): ValidateHandler {.inline.}
```

```text
Succeeds if The content of ``text`` is not empty. If the length of
``msg`` is more than 0, returns the ``msg`` when failed.
```

## func matchRegex

[Source](https://github.com/planety/prologue/blob/81c8c1d7c7f4947c28eeeac55648f6edd1be37f1/src/prologue/validater/validater.nim#L265) · [Declaration](https://nimble.eu.org/docs/prologue/0.6.6/m-aadd822ea0ae.html#s-161096ec57f8)

```nim
func matchRegex(value: Regex, msg = ""): ValidateHandler {.inline.}
```

```text
Succeeds if the content of ``text`` matches the regex expression. If the length of
``msg`` is more than 0, returns the ``msg`` when failed.
```

## func matchURL

[Source](https://github.com/planety/prologue/blob/81c8c1d7c7f4947c28eeeac55648f6edd1be37f1/src/prologue/validater/validater.nim#L277) · [Declaration](https://nimble.eu.org/docs/prologue/0.6.6/m-aadd822ea0ae.html#s-c1e0eb8751a5)

```nim
func matchURL(msg = ""): ValidateHandler {.inline.}
```

```text
Succeeds if the content of ``text`` matches the url expression. If the length of
``msg`` is more than 0, returns the ``msg`` when failed.
```
