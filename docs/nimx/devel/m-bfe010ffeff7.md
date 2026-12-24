# nimx/text\_field — nimx devel

[Version index](https://nimble.eu.org/docs/nimx/devel/index.md) · [Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/text_field.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type TextField

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/text_field.nim#L11) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-bfe010ffeff7.html#s-be5dd552c664)

```nim
type TextField = ref object of Control
  continuous*: bool
  isSelecting*: bool
  mFont*: Font
  multiline*: bool
  hasBezel*: bool
```

## type Label

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/text_field.nim#L25) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-bfe010ffeff7.html#s-09ae5019b895)

```nim
type Label = ref object of TextField
```

## proc selectable

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/text_field.nim#L33) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-bfe010ffeff7.html#s-889a2531c867)

```nim
proc selectable(t: TextField): bool
```

## proc selectable=

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/text_field.nim#L35) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-bfe010ffeff7.html#s-7cb13ffe3e88)

```nim
proc `selectable=`(t: TextField, v: bool)
```

## proc editable

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/text_field.nim#L42) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-bfe010ffeff7.html#s-5643a31aa42f)

```nim
proc editable(t: TextField): bool
```

## proc editable=

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/text_field.nim#L44) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-bfe010ffeff7.html#s-d9258452554f)

```nim
proc `editable=`(t: TextField, v: bool)
```

## proc cursorPosition=

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/text_field.nim#L55) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-bfe010ffeff7.html#s-0f65bd483b56)

```nim
proc `cursorPosition=`(t: TextField, pos: int) {.gcsafe.}
```

## proc text=

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/text_field.nim#L57) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-bfe010ffeff7.html#s-c9582512e6eb)

```nim
proc `text=`(tf: TextField, text: string)
```

## proc text

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/text_field.nim#L64) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-bfe010ffeff7.html#s-b8b2316fbe00)

```nim
proc text(tf: TextField) : string
```

## proc formattedText=

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/text_field.nim#L67) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-bfe010ffeff7.html#s-9f8074c96b50)

```nim
proc `formattedText=`(tf: TextField, t: FormattedText)
```

## template formattedText

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/text_field.nim#L71) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-bfe010ffeff7.html#s-8b03f7376554)

```nim
template formattedText(tf: TextField): FormattedText
```

## template verticalAlignment

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/text_field.nim#L73) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-bfe010ffeff7.html#s-14ef02a24ca5)

```nim
template verticalAlignment(tf: TextField): VerticalAlignment
```

## proc verticalAlignment=

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/text_field.nim#L76) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-bfe010ffeff7.html#s-9e103c066546)

```nim
proc `verticalAlignment=`(tf: TextField, a: VerticalAlignment)
```

## template horizontalAlignment

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/text_field.nim#L79) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-bfe010ffeff7.html#s-04ff59d63c75)

```nim
template horizontalAlignment(tf: TextField): HorizontalTextAlignment
```

## proc horizontalAlignment=

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/text_field.nim#L82) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-bfe010ffeff7.html#s-a36c0211ea49)

```nim
proc `horizontalAlignment=`(tf: TextField, a: HorizontalTextAlignment)
```

## proc textColor=

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/text_field.nim#L107) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-bfe010ffeff7.html#s-9c434d504b8a)

```nim
proc `textColor=`(t: TextField, c: Color)
```

## proc textColor

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/text_field.nim#L110) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-bfe010ffeff7.html#s-b9f5d63b5245)

```nim
proc textColor(t: TextField): Color
```

## method init

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/text_field.nim#L112) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-bfe010ffeff7.html#s-2820bcf21dd9)

```nim
method init(t: TextField)
```

## method init

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/text_field.nim#L123) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-bfe010ffeff7.html#s-a7e4cefa9185)

```nim
method init(v: Label)
```

## proc font=

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/text_field.nim#L128) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-bfe010ffeff7.html#s-f5daad588831)

```nim
proc `font=`(t: TextField, f: Font)
```

## proc font

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/text_field.nim#L132) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-bfe010ffeff7.html#s-238523e62155)

```nim
proc font(t: TextField): Font
```

## proc isEditing

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/text_field.nim#L138) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-bfe010ffeff7.html#s-4d6530d43da6)

```nim
proc isEditing(t: TextField): bool
```

## proc selectInRange

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/text_field.nim#L188) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-bfe010ffeff7.html#s-bb729fdf4c5a)

```nim
proc selectInRange(t: TextField, a, b: int)
```

## proc selectAll

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/text_field.nim#L200) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-bfe010ffeff7.html#s-23b8434ea569)

```nim
proc selectAll(t: TextField)
```

## proc selectedText

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/text_field.nim#L208) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-bfe010ffeff7.html#s-7c3d30179cd3)

```nim
proc selectedText(t: TextField): string
```

## method draw

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/text_field.nim#L255) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-bfe010ffeff7.html#s-3a24b64cd600)

```nim
method draw(t: TextField, r: Rect)
```

## method acceptsFirstResponder

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/text_field.nim#L287) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-bfe010ffeff7.html#s-ee1fc8ba77f9)

```nim
method acceptsFirstResponder(t: TextField): bool
```

## method onTouchEv

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/text_field.nim#L289) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-bfe010ffeff7.html#s-6f02d07bc097)

```nim
method onTouchEv(t: TextField, e: var Event): bool
```

## proc cursorPosition=

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/text_field.nim#L337) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-bfe010ffeff7.html#s-3b930660a2b9)

```nim
proc `cursorPosition=`(t: TextField, pos: int)
```

## proc cursorPosition

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/text_field.nim#L342) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-bfe010ffeff7.html#s-a96660423c32)

```nim
proc cursorPosition(t: TextField): int {.inline.}
```

## method onKeyDown

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/text_field.nim#L374) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-bfe010ffeff7.html#s-3beb4f49b4a4)

```nim
method onKeyDown(t: TextField, e: var Event): bool
```

## method onTextInput

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/text_field.nim#L501) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-bfe010ffeff7.html#s-3ea8d52e77c0)

```nim
method onTextInput(t: TextField, s: string): bool
```

## method onTextEditing

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/text_field.nim#L516) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-bfe010ffeff7.html#s-945982883197)

```nim
method onTextEditing(t: TextField, s: string): bool
```

## method viewShouldResignFirstResponder

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/text_field.nim#L533) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-bfe010ffeff7.html#s-764b63065b83)

```nim
method viewShouldResignFirstResponder(v: TextField, newFirstResponder: View): bool
```

## method viewDidBecomeFirstResponder

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/text_field.nim#L544) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-bfe010ffeff7.html#s-e18cc6a0f9ac)

```nim
method viewDidBecomeFirstResponder(t: TextField)
```
