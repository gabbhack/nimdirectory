# css/computed — nimony\~aoughwl\~css devel

[Version index](https://nimble.eu.org/docs/nimony~aoughwl~css/devel/index.md) · [Source](https://github.com/aoughwl/css/blob/35b4be407828cd391cb78530863cd90b02d2223c/css/computed.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type Origin

[Source](https://github.com/aoughwl/css/blob/35b4be407828cd391cb78530863cd90b02d2223c/css/computed.nim#L55) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~css/devel/m-d4a1beb584f0.html#s-afa99947910f)

```nim
type Origin = enum
```

## type StyleEngine

[Source](https://github.com/aoughwl/css/blob/35b4be407828cd391cb78530863cd90b02d2223c/css/computed.nim#L87) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~css/devel/m-d4a1beb584f0.html#s-ca8608b666f2)

```nim
type StyleEngine = ref object
  env*: MediaEnv
```

## type ComputedStyle

[Source](https://github.com/aoughwl/css/blob/35b4be407828cd391cb78530863cd90b02d2223c/css/computed.nim#L101) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~css/devel/m-d4a1beb584f0.html#s-d4b2b31d13fa)

```nim
type ComputedStyle = object
  values*: Table[string, string]
```

## proc newStyleEngine

[Source](https://github.com/aoughwl/css/blob/35b4be407828cd391cb78530863cd90b02d2223c/css/computed.nim#L139) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~css/devel/m-d4a1beb584f0.html#s-38164f6689da)

```nim
proc newStyleEngine(env = defaultEnv()): StyleEngine
```

## proc addSheet

[Source](https://github.com/aoughwl/css/blob/35b4be407828cd391cb78530863cd90b02d2223c/css/computed.nim#L523) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~css/devel/m-d4a1beb584f0.html#s-53f6df530a6a)

```nim
proc addSheet(e: StyleEngine, sheet: ParsedSheet, origin = oAuthor, name = "")
```

```text
Add an already-parsed sheet. Later sheets come later in source order.
```

## proc addStylesheet

[Source](https://github.com/aoughwl/css/blob/35b4be407828cd391cb78530863cd90b02d2223c/css/computed.nim#L529) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~css/devel/m-d4a1beb584f0.html#s-bdbd8663a634)

```nim
proc addStylesheet(e: StyleEngine, src: string, origin = oAuthor, name = "")
```

```text
Parse and add a stylesheet. `origin` places it in the cascade.
```

## const userAgentCss

[Source](https://github.com/aoughwl/css/blob/35b4be407828cd391cb78530863cd90b02d2223c/css/computed.nim#L533) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~css/devel/m-d4a1beb584f0.html#s-1ba5dc475511)

```nim
const userAgentCss = """
```

## proc addUserAgentDefaults

[Source](https://github.com/aoughwl/css/blob/35b4be407828cd391cb78530863cd90b02d2223c/css/computed.nim#L586) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~css/devel/m-d4a1beb584f0.html#s-14c8003a7485)

```nim
proc addUserAgentDefaults(e: StyleEngine)
```

```text
The HTML user-agent stylesheet (the parts that matter for computed
display, margins, fonts and lists), in the user-agent origin.
```

## proc physicalOf

[Source](https://github.com/aoughwl/css/blob/35b4be407828cd391cb78530863cd90b02d2223c/css/computed.nim#L630) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~css/devel/m-d4a1beb584f0.html#s-d91ab11a9e26)

```nim
proc physicalOf(prop, wm, dir: string): string
```

```text
The physical property a logical one maps to for this writing mode and
direction (`margin-inline-start` → `margin-left` in ltr horizontal-tb);
a physical or unrelated property maps to itself.
```

## proc get

[Source](https://github.com/aoughwl/css/blob/35b4be407828cd391cb78530863cd90b02d2223c/css/computed.nim#L1190) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~css/devel/m-d4a1beb584f0.html#s-00455d175721)

```nim
proc get(cs: ComputedStyle, prop: string): string
```

## proc isColorProp

[Source](https://github.com/aoughwl/css/blob/35b4be407828cd391cb78530863cd90b02d2223c/css/computed.nim#L1194) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~css/devel/m-d4a1beb584f0.html#s-35ff7155a7c8)

```nim
proc isColorProp(p: string): bool
```

```text
Does the property take a single colour (color, border-top-color, fill…)?
```

## proc get

[Source](https://github.com/aoughwl/css/blob/35b4be407828cd391cb78530863cd90b02d2223c/css/computed.nim#L1231) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~css/devel/m-d4a1beb584f0.html#s-682c89c078f1)

```nim
proc get(cs: ComputedStyle, prop: string): string
```

```text
The computed value of `prop`: set/inherited, or else its initial value.
A logical property answers with its physical counterpart's value; a
shorthand answers when all its longhands agree (`margin` → "0").
```

## proc has

[Source](https://github.com/aoughwl/css/blob/35b4be407828cd391cb78530863cd90b02d2223c/css/computed.nim#L1248) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~css/devel/m-d4a1beb584f0.html#s-88e05c8063dd)

```nim
proc has(cs: ComputedStyle, prop: string): bool
```

```text
Was `prop` set on, or inherited by, this element (vs. initial)?
```

## proc computedStyle

[Source](https://github.com/aoughwl/css/blob/35b4be407828cd391cb78530863cd90b02d2223c/css/computed.nim#L1444) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~css/devel/m-d4a1beb584f0.html#s-a24e5af11d56)

```nim
proc computedStyle(e: StyleEngine, el: Element, pseudo = ""): ComputedStyle
```

```text
The computed style of `el` (or of its `::pseudo` part: "before", "after",
"marker", …), computing its ancestors first for inheritance.
```

## proc why

[Source](https://github.com/aoughwl/css/blob/35b4be407828cd391cb78530863cd90b02d2223c/css/computed.nim#L1482) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~css/devel/m-d4a1beb584f0.html#s-2ca6b4665d2e)

```nim
proc why(e: StyleEngine, el: Element, prop: string, pseudo = ""): string
```

```text
Explain the cascaded value of `prop` on `el`: the winning declaration,
where it came from, and what it beat.
```

## proc computeTree

[Source](https://github.com/aoughwl/css/blob/35b4be407828cd391cb78530863cd90b02d2223c/css/computed.nim#L1512) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~css/devel/m-d4a1beb584f0.html#s-30ea6dd3d516)

```nim
proc computeTree(e: StyleEngine, root: Element): seq[tuple[el: Element, style: ComputedStyle]]
```

```text
The computed style of `root` and every descendant, in document order —
each element computed once, from its already-computed parent.
```
