# nimx/popup\_button — nimx devel

[Version index](https://nimble.eu.org/docs/nimx/devel/index.md) · [Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/popup_button.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type PopupButton

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/popup_button.nim#L9) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-11a07cf1de9b.html#s-022f373c64b4)

```nim
type PopupButton = ref object of Control
```

## method init

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/popup_button.nim#L13) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-11a07cf1de9b.html#s-fb24b5894843)

```nim
method init(b: PopupButton)
```

## proc items=

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/popup_button.nim#L17) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-11a07cf1de9b.html#s-bbec1a393d60)

```nim
proc `items=`(b: PopupButton, items: openarray[string])
```

## proc selectedIndex

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/popup_button.nim#L34) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-11a07cf1de9b.html#s-c3dc70123a75)

```nim
proc selectedIndex(b: PopupButton): int
```

```text
Returns selected item index
```

## proc selectedItem

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/popup_button.nim#L37) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-11a07cf1de9b.html#s-3c6f98344a5a)

```nim
proc selectedItem(b: PopupButton): string
```

## proc selectedIndex=

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/popup_button.nim#L39) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-11a07cf1de9b.html#s-b82ff52d7628)

```nim
proc `selectedIndex=`(b: PopupButton, index: int)
```

```text
Set selected item manually
```
