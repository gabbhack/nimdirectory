# happyx/sugar/style — happyx 4.7.4

[Version index](https://nimble.eu.org/docs/happyx/4.7.4/index.md) · [Source](https://github.com/HapticX/happyx/blob/6298ad771ed8132ad78372e851f4789a1e34b2c4/src/happyx/sugar/style.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## Example

```nim
import happyx/sugar/style

import strformat
var
  nimVariable = "#fefefe"
  otherNimVariable = "rgb(100, 255, 100)"
  myCss = buildStyle:
    # Translates into @import url(...)
    import url("path/to/font")
    # Translates into .myClass
    class myClass:
      color: {{nimVariable}}
      background-color: {{otherNimVariable}}
    # Translates into #myId
    id myId:
      color: red
    # Translates into body
    tag body:
      color: white
      background: rgb(33, 33, 33)
    # Translates into @keyframes
    @keyframes animation:
      0:  # translates into 0%
        opacity: 0
        tranform: translateX(-150.px)
      100:  # translates into 100%
        opacity: 1
        transform: translateX(0.px)
    # Translates into @media ...
    @media screen and (min-width: 900.px):
      tag article:
        padding: 1.rem 3.rem
    # Translates into button:hover
    button@hover:
      color: red
```

## const nnkNumbers

[Source](https://github.com/HapticX/happyx/blob/6298ad771ed8132ad78372e851f4789a1e34b2c4/src/happyx/sugar/style.nim#L83) · [Declaration](https://nimble.eu.org/docs/happyx/4.7.4/m-abe022df48fb.html#s-f3c79e64d576)

```nim
const nnkNumbers = nnkIntLit..nnkFloat128Lit
```

## macro buildStyle

[Source](https://github.com/HapticX/happyx/blob/6298ad771ed8132ad78372e851f4789a1e34b2c4/src/happyx/sugar/style.nim#L207) · [Declaration](https://nimble.eu.org/docs/happyx/4.7.4/m-abe022df48fb.html#s-860f9e39e374)

```nim
macro buildStyle(body: untyped): untyped
```

```text
Builds CSS in pure Nim

Support:
- pseudo classes;
- simple and complex properties;
- @keyframes;
- @media queries;
- @charset, @supports, @container;
- nim variables in double curly brackets
```
