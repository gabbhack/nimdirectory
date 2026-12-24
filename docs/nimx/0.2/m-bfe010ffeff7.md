# nimx/text\_field — nimx 0.2

[Version index](https://nimble.eu.org/docs/nimx/0.2/index.md) · [Source](https://github.com/yglukhov/nimx/blob/d93a6795a7e473627e52763deee0cb2df2d1a7fc/nimx/text_field.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type TextField

[Source](https://github.com/yglukhov/nimx/blob/d93a6795a7e473627e52763deee0cb2df2d1a7fc/nimx/text_field.nim#L11) · [Declaration](https://nimble.eu.org/docs/nimx/0.2/m-bfe010ffeff7.html#s-be5dd552c664)

```nim
type TextField = ref object of Control
  continuous*: bool
  isSelecting*: bool
  mFont*: Font
  multiline*: bool
  hasBezel*: bool
```

## type Label

[Source](https://github.com/yglukhov/nimx/blob/d93a6795a7e473627e52763deee0cb2df2d1a7fc/nimx/text_field.nim#L24) · [Declaration](https://nimble.eu.org/docs/nimx/0.2/m-bfe010ffeff7.html#s-32501b24442c)

```nim
type Label = ref object of TextField
```

## proc selectable

[Source](https://github.com/yglukhov/nimx/blob/d93a6795a7e473627e52763deee0cb2df2d1a7fc/nimx/text_field.nim#L32) · [Declaration](https://nimble.eu.org/docs/nimx/0.2/m-bfe010ffeff7.html#s-62eeb5d3b5f8)

```nim
proc selectable(t: TextField): bool
```

## proc selectable=

[Source](https://github.com/yglukhov/nimx/blob/d93a6795a7e473627e52763deee0cb2df2d1a7fc/nimx/text_field.nim#L34) · [Declaration](https://nimble.eu.org/docs/nimx/0.2/m-bfe010ffeff7.html#s-0909ab4699b4)

```nim
proc `selectable=`(t: TextField, v: bool)
```

## proc editable

[Source](https://github.com/yglukhov/nimx/blob/d93a6795a7e473627e52763deee0cb2df2d1a7fc/nimx/text_field.nim#L41) · [Declaration](https://nimble.eu.org/docs/nimx/0.2/m-bfe010ffeff7.html#s-bf71348d1c14)

```nim
proc editable(t: TextField): bool
```

## proc editable=

[Source](https://github.com/yglukhov/nimx/blob/d93a6795a7e473627e52763deee0cb2df2d1a7fc/nimx/text_field.nim#L43) · [Declaration](https://nimble.eu.org/docs/nimx/0.2/m-bfe010ffeff7.html#s-1605d8a1b12e)

```nim
proc `editable=`(t: TextField, v: bool)
```

## proc cursorPosition=

[Source](https://github.com/yglukhov/nimx/blob/d93a6795a7e473627e52763deee0cb2df2d1a7fc/nimx/text_field.nim#L54) · [Declaration](https://nimble.eu.org/docs/nimx/0.2/m-bfe010ffeff7.html#s-f57cbd454d79)

```nim
proc `cursorPosition=`(t: TextField, pos: int) {.gcsafe.}
```

## proc text=

[Source](https://github.com/yglukhov/nimx/blob/d93a6795a7e473627e52763deee0cb2df2d1a7fc/nimx/text_field.nim#L56) · [Declaration](https://nimble.eu.org/docs/nimx/0.2/m-bfe010ffeff7.html#s-3659bf02b52e)

```nim
proc `text=`(tf: TextField, text: string)
```

## proc text

[Source](https://github.com/yglukhov/nimx/blob/d93a6795a7e473627e52763deee0cb2df2d1a7fc/nimx/text_field.nim#L63) · [Declaration](https://nimble.eu.org/docs/nimx/0.2/m-bfe010ffeff7.html#s-eb9aa46d9268)

```nim
proc text(tf: TextField) : string
```

## proc formattedText=

[Source](https://github.com/yglukhov/nimx/blob/d93a6795a7e473627e52763deee0cb2df2d1a7fc/nimx/text_field.nim#L66) · [Declaration](https://nimble.eu.org/docs/nimx/0.2/m-bfe010ffeff7.html#s-e3480383a24b)

```nim
proc `formattedText=`(tf: TextField, t: FormattedText)
```

## template formattedText

[Source](https://github.com/yglukhov/nimx/blob/d93a6795a7e473627e52763deee0cb2df2d1a7fc/nimx/text_field.nim#L70) · [Declaration](https://nimble.eu.org/docs/nimx/0.2/m-bfe010ffeff7.html#s-95b38cf56999)

```nim
template formattedText(tf: TextField): FormattedText
```

## template verticalAlignment

[Source](https://github.com/yglukhov/nimx/blob/d93a6795a7e473627e52763deee0cb2df2d1a7fc/nimx/text_field.nim#L72) · [Declaration](https://nimble.eu.org/docs/nimx/0.2/m-bfe010ffeff7.html#s-a614dd7aad7b)

```nim
template verticalAlignment(tf: TextField): VerticalAlignment
```

## proc verticalAlignment=

[Source](https://github.com/yglukhov/nimx/blob/d93a6795a7e473627e52763deee0cb2df2d1a7fc/nimx/text_field.nim#L75) · [Declaration](https://nimble.eu.org/docs/nimx/0.2/m-bfe010ffeff7.html#s-58131dd26048)

```nim
proc `verticalAlignment=`(tf: TextField, a: VerticalAlignment)
```

## template horizontalAlignment

[Source](https://github.com/yglukhov/nimx/blob/d93a6795a7e473627e52763deee0cb2df2d1a7fc/nimx/text_field.nim#L78) · [Declaration](https://nimble.eu.org/docs/nimx/0.2/m-bfe010ffeff7.html#s-f49804da0331)

```nim
template horizontalAlignment(tf: TextField): HorizontalTextAlignment
```

## proc horizontalAlignment=

[Source](https://github.com/yglukhov/nimx/blob/d93a6795a7e473627e52763deee0cb2df2d1a7fc/nimx/text_field.nim#L81) · [Declaration](https://nimble.eu.org/docs/nimx/0.2/m-bfe010ffeff7.html#s-3df307a6f96c)

```nim
proc `horizontalAlignment=`(tf: TextField, a: HorizontalTextAlignment)
```

## proc newTextField

[Source](https://github.com/yglukhov/nimx/blob/d93a6795a7e473627e52763deee0cb2df2d1a7fc/nimx/text_field.nim#L84) · [Declaration](https://nimble.eu.org/docs/nimx/0.2/m-bfe010ffeff7.html#s-55d60048b079)

```nim
proc newTextField(r: Rect): TextField
```

## proc newTextField

[Source](https://github.com/yglukhov/nimx/blob/d93a6795a7e473627e52763deee0cb2df2d1a7fc/nimx/text_field.nim#L88) · [Declaration](https://nimble.eu.org/docs/nimx/0.2/m-bfe010ffeff7.html#s-c463f73f9ef1)

```nim
proc newTextField(parent: View = nil, position: Point = newPoint(0, 0), size: Size = newSize(100, 20), text: string = ""): TextField
```

## proc newLabel

[Source](https://github.com/yglukhov/nimx/blob/d93a6795a7e473627e52763deee0cb2df2d1a7fc/nimx/text_field.nim#L96) · [Declaration](https://nimble.eu.org/docs/nimx/0.2/m-bfe010ffeff7.html#s-7b4246bacddd)

```nim
proc newLabel(r: Rect): TextField
```

## proc newLabel

[Source](https://github.com/yglukhov/nimx/blob/d93a6795a7e473627e52763deee0cb2df2d1a7fc/nimx/text_field.nim#L102) · [Declaration](https://nimble.eu.org/docs/nimx/0.2/m-bfe010ffeff7.html#s-539759614d1e)

```nim
proc newLabel(parent: View = nil, position: Point = newPoint(0, 0), size: Size = newSize(100, 20), text: string = "label"): TextField
```

## proc textColor=

[Source](https://github.com/yglukhov/nimx/blob/d93a6795a7e473627e52763deee0cb2df2d1a7fc/nimx/text_field.nim#L110) · [Declaration](https://nimble.eu.org/docs/nimx/0.2/m-bfe010ffeff7.html#s-6437af618efb)

```nim
proc `textColor=`(t: TextField, c: Color)
```

## proc textColor

[Source](https://github.com/yglukhov/nimx/blob/d93a6795a7e473627e52763deee0cb2df2d1a7fc/nimx/text_field.nim#L113) · [Declaration](https://nimble.eu.org/docs/nimx/0.2/m-bfe010ffeff7.html#s-f9f8e94dd656)

```nim
proc textColor(t: TextField): Color
```

## method init

[Source](https://github.com/yglukhov/nimx/blob/d93a6795a7e473627e52763deee0cb2df2d1a7fc/nimx/text_field.nim#L115) · [Declaration](https://nimble.eu.org/docs/nimx/0.2/m-bfe010ffeff7.html#s-d51d5224e01f)

```nim
method init(t: TextField, r: Rect)
```

## method init

[Source](https://github.com/yglukhov/nimx/blob/d93a6795a7e473627e52763deee0cb2df2d1a7fc/nimx/text_field.nim#L125) · [Declaration](https://nimble.eu.org/docs/nimx/0.2/m-bfe010ffeff7.html#s-88c52b9daafc)

```nim
method init(v: Label, r: Rect)
```

## proc font=

[Source](https://github.com/yglukhov/nimx/blob/d93a6795a7e473627e52763deee0cb2df2d1a7fc/nimx/text_field.nim#L130) · [Declaration](https://nimble.eu.org/docs/nimx/0.2/m-bfe010ffeff7.html#s-bce45f357427)

```nim
proc `font=`(t: TextField, f: Font)
```

## proc font

[Source](https://github.com/yglukhov/nimx/blob/d93a6795a7e473627e52763deee0cb2df2d1a7fc/nimx/text_field.nim#L134) · [Declaration](https://nimble.eu.org/docs/nimx/0.2/m-bfe010ffeff7.html#s-b4687c985237)

```nim
proc font(t: TextField): Font
```

## proc isEditing

[Source](https://github.com/yglukhov/nimx/blob/d93a6795a7e473627e52763deee0cb2df2d1a7fc/nimx/text_field.nim#L140) · [Declaration](https://nimble.eu.org/docs/nimx/0.2/m-bfe010ffeff7.html#s-ebbd5a9cf476)

```nim
proc isEditing(t: TextField): bool
```

## proc selectInRange

[Source](https://github.com/yglukhov/nimx/blob/d93a6795a7e473627e52763deee0cb2df2d1a7fc/nimx/text_field.nim#L190) · [Declaration](https://nimble.eu.org/docs/nimx/0.2/m-bfe010ffeff7.html#s-b8c8de3d648e)

```nim
proc selectInRange(t: TextField, a, b: int)
```

## proc selectAll

[Source](https://github.com/yglukhov/nimx/blob/d93a6795a7e473627e52763deee0cb2df2d1a7fc/nimx/text_field.nim#L202) · [Declaration](https://nimble.eu.org/docs/nimx/0.2/m-bfe010ffeff7.html#s-d49385b5cee2)

```nim
proc selectAll(t: TextField)
```

## proc selectedText

[Source](https://github.com/yglukhov/nimx/blob/d93a6795a7e473627e52763deee0cb2df2d1a7fc/nimx/text_field.nim#L210) · [Declaration](https://nimble.eu.org/docs/nimx/0.2/m-bfe010ffeff7.html#s-c141850084e7)

```nim
proc selectedText(t: TextField): string
```

## method draw

[Source](https://github.com/yglukhov/nimx/blob/d93a6795a7e473627e52763deee0cb2df2d1a7fc/nimx/text_field.nim#L257) · [Declaration](https://nimble.eu.org/docs/nimx/0.2/m-bfe010ffeff7.html#s-d72a3fc63187)

```nim
method draw(t: TextField, r: Rect)
```

## method acceptsFirstResponder

[Source](https://github.com/yglukhov/nimx/blob/d93a6795a7e473627e52763deee0cb2df2d1a7fc/nimx/text_field.nim#L289) · [Declaration](https://nimble.eu.org/docs/nimx/0.2/m-bfe010ffeff7.html#s-c18e263573c3)

```nim
method acceptsFirstResponder(t: TextField): bool
```

## method onTouchEv

[Source](https://github.com/yglukhov/nimx/blob/d93a6795a7e473627e52763deee0cb2df2d1a7fc/nimx/text_field.nim#L291) · [Declaration](https://nimble.eu.org/docs/nimx/0.2/m-bfe010ffeff7.html#s-42c55422fb28)

```nim
method onTouchEv(t: TextField, e: var Event): bool
```

## proc cursorPosition=

[Source](https://github.com/yglukhov/nimx/blob/d93a6795a7e473627e52763deee0cb2df2d1a7fc/nimx/text_field.nim#L338) · [Declaration](https://nimble.eu.org/docs/nimx/0.2/m-bfe010ffeff7.html#s-3b74f543191a)

```nim
proc `cursorPosition=`(t: TextField, pos: int)
```

## method onKeyDown

[Source](https://github.com/yglukhov/nimx/blob/d93a6795a7e473627e52763deee0cb2df2d1a7fc/nimx/text_field.nim#L372) · [Declaration](https://nimble.eu.org/docs/nimx/0.2/m-bfe010ffeff7.html#s-e3ad18003d82)

```nim
method onKeyDown(t: TextField, e: var Event): bool
```

## method onTextInput

[Source](https://github.com/yglukhov/nimx/blob/d93a6795a7e473627e52763deee0cb2df2d1a7fc/nimx/text_field.nim#L499) · [Declaration](https://nimble.eu.org/docs/nimx/0.2/m-bfe010ffeff7.html#s-4656afe698f6)

```nim
method onTextInput(t: TextField, s: string): bool
```

## method viewShouldResignFirstResponder

[Source](https://github.com/yglukhov/nimx/blob/d93a6795a7e473627e52763deee0cb2df2d1a7fc/nimx/text_field.nim#L504) · [Declaration](https://nimble.eu.org/docs/nimx/0.2/m-bfe010ffeff7.html#s-3896b984761c)

```nim
method viewShouldResignFirstResponder(v: TextField, newFirstResponder: View): bool
```

## method viewDidBecomeFirstResponder

[Source](https://github.com/yglukhov/nimx/blob/d93a6795a7e473627e52763deee0cb2df2d1a7fc/nimx/text_field.nim#L515) · [Declaration](https://nimble.eu.org/docs/nimx/0.2/m-bfe010ffeff7.html#s-03ecc7fd075d)

```nim
method viewDidBecomeFirstResponder(t: TextField)
```
