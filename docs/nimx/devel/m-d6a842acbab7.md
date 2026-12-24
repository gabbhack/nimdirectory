# nimx/drag\_and\_drop — nimx devel

[Version index](https://nimble.eu.org/docs/nimx/devel/index.md) · [Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/drag_and_drop.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type DragSystem

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/drag_and_drop.nim#L9) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-d6a842acbab7.html#s-08eccbcb2037)

```nim
type DragSystem = ref object
  rect*: Rect
  itemPosition*: Point
  pItem*: PasteboardItem
  prevTarget*: View
  image*: Image
```

## proc currentDragSystem

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/drag_and_drop.nim#L18) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-d6a842acbab7.html#s-91a0f1386727)

```nim
proc currentDragSystem(): DragSystem
```

## proc startDrag

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/drag_and_drop.nim#L26) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-d6a842acbab7.html#s-ebd8f95e468a)

```nim
proc startDrag(item: PasteboardItem, image: Image = nil)
```

## proc stopDrag

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/drag_and_drop.nim#L31) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-d6a842acbab7.html#s-ee39dbd01b81)

```nim
proc stopDrag()
```

## proc newDragDestinationDelegate

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/drag_and_drop.nim#L35) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-d6a842acbab7.html#s-d9048fbf6097)

```nim
proc newDragDestinationDelegate(): DragDestinationDelegate
```

## method onDrag

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/drag_and_drop.nim#L38) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-d6a842acbab7.html#s-92efe7a9b84b)

```nim
method onDrag(dd: DragDestinationDelegate, target: View, i: PasteboardItem) {.base, gcsafe.}
```

## method onDrop

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/drag_and_drop.nim#L39) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-d6a842acbab7.html#s-5258b80c7f5e)

```nim
method onDrop(dd: DragDestinationDelegate, target: View, i: PasteboardItem) {.base, gcsafe.}
```

## method onDragEnter

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/drag_and_drop.nim#L40) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-d6a842acbab7.html#s-4cc64611ac4f)

```nim
method onDragEnter(dd: DragDestinationDelegate, target: View, i: PasteboardItem) {.base, gcsafe.}
```

## method onDragExit

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/drag_and_drop.nim#L41) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-d6a842acbab7.html#s-54daa2cfea9d)

```nim
method onDragExit(dd: DragDestinationDelegate, target: View, i: PasteboardItem) {.base, gcsafe.}
```

## proc findSubviewAtPoint

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/drag_and_drop.nim#L43) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-d6a842acbab7.html#s-41b3cd7191d1)

```nim
proc findSubviewAtPoint(v: View, p: Point, res: var View)
```

## proc findSubviewAtPointAux

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/drag_and_drop.nim#L53) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-d6a842acbab7.html#s-4cf71db52357)

```nim
proc findSubviewAtPointAux(v: View, p: Point, target: var View): View
```

## proc findSubviewAtPoint

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/drag_and_drop.nim#L70) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-d6a842acbab7.html#s-f80e1e7a7a4c)

```nim
proc findSubviewAtPoint(v: View, p: Point): View
```
