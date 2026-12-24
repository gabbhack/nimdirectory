# nimx/split\_view — nimx 0.2

[Version index](https://nimble.eu.org/docs/nimx/0.2/index.md) · [Source](https://github.com/yglukhov/nimx/blob/d93a6795a7e473627e52763deee0cb2df2d1a7fc/nimx/split_view.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type SplitView

[Source](https://github.com/yglukhov/nimx/blob/d93a6795a7e473627e52763deee0cb2df2d1a7fc/nimx/split_view.nim#L9) · [Declaration](https://nimble.eu.org/docs/nimx/0.2/m-a4dfc0fd85ce.html#s-2bbb0c7dca75)

```nim
type SplitView = ref object of View
```

## method init

[Source](https://github.com/yglukhov/nimx/blob/d93a6795a7e473627e52763deee0cb2df2d1a7fc/nimx/split_view.nim#L18) · [Declaration](https://nimble.eu.org/docs/nimx/0.2/m-a4dfc0fd85ce.html#s-0aadc5e486aa)

```nim
method init(v: SplitView, r: Rect)
```

## method didAddSubview

[Source](https://github.com/yglukhov/nimx/blob/d93a6795a7e473627e52763deee0cb2df2d1a7fc/nimx/split_view.nim#L85) · [Declaration](https://nimble.eu.org/docs/nimx/0.2/m-a4dfc0fd85ce.html#s-d7f045dcc375)

```nim
method didAddSubview(v: SplitView, s: View)
```

## method didRemoveSubview

[Source](https://github.com/yglukhov/nimx/blob/d93a6795a7e473627e52763deee0cb2df2d1a7fc/nimx/split_view.nim#L89) · [Declaration](https://nimble.eu.org/docs/nimx/0.2/m-a4dfc0fd85ce.html#s-51571d0360da)

```nim
method didRemoveSubview(v: SplitView, s: View)
```

## proc dividerPosition

[Source](https://github.com/yglukhov/nimx/blob/d93a6795a7e473627e52763deee0cb2df2d1a7fc/nimx/split_view.nim#L93) · [Declaration](https://nimble.eu.org/docs/nimx/0.2/m-a4dfc0fd85ce.html#s-626c5a199284)

```nim
proc dividerPosition(v: SplitView, i: int): Coord
```

## proc setDividerPosition

[Source](https://github.com/yglukhov/nimx/blob/d93a6795a7e473627e52763deee0cb2df2d1a7fc/nimx/split_view.nim#L96) · [Declaration](https://nimble.eu.org/docs/nimx/0.2/m-a4dfc0fd85ce.html#s-84c205ad6a0b)

```nim
proc setDividerPosition(v: SplitView, pos: Coord, i: int)
```

## proc dividerPositions

[Source](https://github.com/yglukhov/nimx/blob/d93a6795a7e473627e52763deee0cb2df2d1a7fc/nimx/split_view.nim#L101) · [Declaration](https://nimble.eu.org/docs/nimx/0.2/m-a4dfc0fd85ce.html#s-5543881aa21c)

```nim
proc dividerPositions(v: SplitView): seq[Coord]
```

## proc dividerPositions=

[Source](https://github.com/yglukhov/nimx/blob/d93a6795a7e473627e52763deee0cb2df2d1a7fc/nimx/split_view.nim#L107) · [Declaration](https://nimble.eu.org/docs/nimx/0.2/m-a4dfc0fd85ce.html#s-95ef3649fabd)

```nim
proc `dividerPositions=`(v: SplitView, pos: openarray[Coord])
```

## proc vertical=

[Source](https://github.com/yglukhov/nimx/blob/d93a6795a7e473627e52763deee0cb2df2d1a7fc/nimx/split_view.nim#L110) · [Declaration](https://nimble.eu.org/docs/nimx/0.2/m-a4dfc0fd85ce.html#s-af5c0dac0b04)

```nim
proc `vertical=`(v: SplitView, flag: bool)
```

## proc vertical

[Source](https://github.com/yglukhov/nimx/blob/d93a6795a7e473627e52763deee0cb2df2d1a7fc/nimx/split_view.nim#L115) · [Declaration](https://nimble.eu.org/docs/nimx/0.2/m-a4dfc0fd85ce.html#s-02eef78f474c)

```nim
proc vertical(v: SplitView): bool {.inline.}
```

## proc resizable=

[Source](https://github.com/yglukhov/nimx/blob/d93a6795a7e473627e52763deee0cb2df2d1a7fc/nimx/split_view.nim#L117) · [Declaration](https://nimble.eu.org/docs/nimx/0.2/m-a4dfc0fd85ce.html#s-1d70e9a8b83a)

```nim
proc `resizable=`(v: SplitView, flag: bool)
```

## proc resizable

[Source](https://github.com/yglukhov/nimx/blob/d93a6795a7e473627e52763deee0cb2df2d1a7fc/nimx/split_view.nim#L120) · [Declaration](https://nimble.eu.org/docs/nimx/0.2/m-a4dfc0fd85ce.html#s-ff5ca774ee06)

```nim
proc resizable(v: SplitView): bool {.inline.}
```

## method onMouseOver

[Source](https://github.com/yglukhov/nimx/blob/d93a6795a7e473627e52763deee0cb2df2d1a7fc/nimx/split_view.nim#L139) · [Declaration](https://nimble.eu.org/docs/nimx/0.2/m-a4dfc0fd85ce.html#s-1b68975f5885)

```nim
method onMouseOver(v: SplitView, e: var Event)
```

## method onTouchEv

[Source](https://github.com/yglukhov/nimx/blob/d93a6795a7e473627e52763deee0cb2df2d1a7fc/nimx/split_view.nim#L154) · [Declaration](https://nimble.eu.org/docs/nimx/0.2/m-a4dfc0fd85ce.html#s-3abe4e0157d6)

```nim
method onTouchEv(v: SplitView, e: var Event): bool
```

## method onInterceptTouchEv

[Source](https://github.com/yglukhov/nimx/blob/d93a6795a7e473627e52763deee0cb2df2d1a7fc/nimx/split_view.nim#L174) · [Declaration](https://nimble.eu.org/docs/nimx/0.2/m-a4dfc0fd85ce.html#s-6da494a2f0a9)

```nim
method onInterceptTouchEv(v: SplitView, e: var Event): bool
```

## method replaceSubview

[Source](https://github.com/yglukhov/nimx/blob/d93a6795a7e473627e52763deee0cb2df2d1a7fc/nimx/split_view.nim#L178) · [Declaration](https://nimble.eu.org/docs/nimx/0.2/m-a4dfc0fd85ce.html#s-922fb8829126)

```nim
method replaceSubview(v: SplitView, subviewIndex: int, withView: View)
```
