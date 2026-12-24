# nimx/split\_view — nimx devel

[Version index](https://nimble.eu.org/docs/nimx/devel/index.md) · [Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/split_view.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type SplitView

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/split_view.nim#L8) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-a4dfc0fd85ce.html#s-e8de8ab2130f)

```nim
type SplitView = ref object of View
```

## method init

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/split_view.nim#L17) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-a4dfc0fd85ce.html#s-a19d2e216865)

```nim
method init(v: SplitView)
```

## method viewWillMoveToWindow

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/split_view.nim#L97) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-a4dfc0fd85ce.html#s-920d38c70535)

```nim
method viewWillMoveToWindow(v: SplitView, w: Window)
```

## method viewDidMoveToWindow

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/split_view.nim#L101) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-a4dfc0fd85ce.html#s-03552ca8ee68)

```nim
method viewDidMoveToWindow(v: SplitView)
```

## method didAddSubview

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/split_view.nim#L105) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-a4dfc0fd85ce.html#s-c98cd4a251c2)

```nim
method didAddSubview(v: SplitView, s: View)
```

## method didRemoveSubview

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/split_view.nim#L109) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-a4dfc0fd85ce.html#s-eaeb41efa551)

```nim
method didRemoveSubview(v: SplitView, s: View)
```

## proc dividerPosition

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/split_view.nim#L113) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-a4dfc0fd85ce.html#s-cb43427e5eda)

```nim
proc dividerPosition(v: SplitView, i: int): Coord
```

## proc setDividerPosition

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/split_view.nim#L116) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-a4dfc0fd85ce.html#s-a34ec8d9f14c)

```nim
proc setDividerPosition(v: SplitView, pos: Coord, i: int)
```

## proc dividerPositions

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/split_view.nim#L121) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-a4dfc0fd85ce.html#s-3e44ff60ef3b)

```nim
proc dividerPositions(v: SplitView): seq[Coord]
```

## proc dividerPositions=

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/split_view.nim#L127) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-a4dfc0fd85ce.html#s-7ec8b21d3157)

```nim
proc `dividerPositions=`(v: SplitView, pos: openarray[Coord])
```

## proc vertical=

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/split_view.nim#L130) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-a4dfc0fd85ce.html#s-6c2ef9542b74)

```nim
proc `vertical=`(v: SplitView, flag: bool)
```

## proc vertical

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/split_view.nim#L135) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-a4dfc0fd85ce.html#s-60de1125f3d4)

```nim
proc vertical(v: SplitView): bool {.inline.}
```

## proc resizable=

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/split_view.nim#L137) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-a4dfc0fd85ce.html#s-647d05021182)

```nim
proc `resizable=`(v: SplitView, flag: bool)
```

## proc resizable

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/split_view.nim#L140) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-a4dfc0fd85ce.html#s-da400d4eb6d5)

```nim
proc resizable(v: SplitView): bool {.inline.}
```

## method onMouseOver

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/split_view.nim#L159) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-a4dfc0fd85ce.html#s-99ff037a1fe3)

```nim
method onMouseOver(v: SplitView, e: var Event)
```

## method onTouchEv

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/split_view.nim#L174) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-a4dfc0fd85ce.html#s-43dfd3bb9ecb)

```nim
method onTouchEv(v: SplitView, e: var Event): bool
```

## method onInterceptTouchEv

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/split_view.nim#L194) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-a4dfc0fd85ce.html#s-9b55a067301f)

```nim
method onInterceptTouchEv(v: SplitView, e: var Event): bool
```

## method replaceSubview

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/split_view.nim#L198) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-a4dfc0fd85ce.html#s-b047c748aa67)

```nim
method replaceSubview(v: SplitView, subviewIndex: int, withView: View)
```
