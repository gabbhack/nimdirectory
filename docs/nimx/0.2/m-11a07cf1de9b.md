# nimx/popup\_button — nimx 0.2

[Version index](https://nimble.eu.org/docs/nimx/0.2/index.md) · [Source](https://github.com/yglukhov/nimx/blob/d93a6795a7e473627e52763deee0cb2df2d1a7fc/nimx/popup_button.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type PopupButton

[Source](https://github.com/yglukhov/nimx/blob/d93a6795a7e473627e52763deee0cb2df2d1a7fc/nimx/popup_button.nim#L9) · [Declaration](https://nimble.eu.org/docs/nimx/0.2/m-11a07cf1de9b.html#s-022f373c64b4)

```nim
type PopupButton = ref object of Control
```

## method init

[Source](https://github.com/yglukhov/nimx/blob/d93a6795a7e473627e52763deee0cb2df2d1a7fc/nimx/popup_button.nim#L17) · [Declaration](https://nimble.eu.org/docs/nimx/0.2/m-11a07cf1de9b.html#s-821acdb875b7)

```nim
method init(b: PopupButton, r: Rect)
```

## proc items=

[Source](https://github.com/yglukhov/nimx/blob/d93a6795a7e473627e52763deee0cb2df2d1a7fc/nimx/popup_button.nim#L21) · [Declaration](https://nimble.eu.org/docs/nimx/0.2/m-11a07cf1de9b.html#s-21594f6a7790)

```nim
proc `items=`(b: PopupButton, items: openarray[string])
```

## proc newPopupButton

[Source](https://github.com/yglukhov/nimx/blob/d93a6795a7e473627e52763deee0cb2df2d1a7fc/nimx/popup_button.nim#L38) · [Declaration](https://nimble.eu.org/docs/nimx/0.2/m-11a07cf1de9b.html#s-333e3b7a0c8a)

```nim
proc newPopupButton(parent: View = nil, position: Point = newPoint(0, 0), size: Size = newSize(100, 20), items: openarray[string]=[], selectedIndex: int=0): PopupButton
```

## proc selectedIndex

[Source](https://github.com/yglukhov/nimx/blob/d93a6795a7e473627e52763deee0cb2df2d1a7fc/nimx/popup_button.nim#L45) · [Declaration](https://nimble.eu.org/docs/nimx/0.2/m-11a07cf1de9b.html#s-0e2ce8a9767b)

```nim
proc selectedIndex(b: PopupButton): int
```

```text
Returns selected item index
```

## proc selectedItem

[Source](https://github.com/yglukhov/nimx/blob/d93a6795a7e473627e52763deee0cb2df2d1a7fc/nimx/popup_button.nim#L48) · [Declaration](https://nimble.eu.org/docs/nimx/0.2/m-11a07cf1de9b.html#s-e7e487d933e6)

```nim
proc selectedItem(b: PopupButton): string
```

## proc selectedIndex=

[Source](https://github.com/yglukhov/nimx/blob/d93a6795a7e473627e52763deee0cb2df2d1a7fc/nimx/popup_button.nim#L50) · [Declaration](https://nimble.eu.org/docs/nimx/0.2/m-11a07cf1de9b.html#s-44f880901a28)

```nim
proc `selectedIndex=`(b: PopupButton, index: int)
```

```text
Set selected item manually
```
