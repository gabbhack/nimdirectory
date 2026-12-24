# nimx/private/windows/x11\_window — nimx devel

[Version index](https://nimble.eu.org/docs/nimx/devel/index.md) · [Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/private/windows/x11_window.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type X11Window

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/private/windows/x11_window.nim#L13) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-d710aae17bb0.html#s-aaa491e0718b)

```nim
type X11Window = ref object of Window
  xdisplay*: PDisplay
  xwindow*: x.Window
```

## var allWindows

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/private/windows/x11_window.nim#L19) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-d710aae17bb0.html#s-9b10edd9dea8)

```nim
var allWindows {.threadvar.}: seq[X11Window]
```

## proc getDefaultDisplay

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/private/windows/x11_window.nim#L72) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-d710aae17bb0.html#s-4e6a9135e885)

```nim
proc getDefaultDisplay(): PDisplay
```

## method init

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/private/windows/x11_window.nim#L78) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-d710aae17bb0.html#s-5add387c2f74)

```nim
method init(w: X11Window)
```

## method title=

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/private/windows/x11_window.nim#L109) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-d710aae17bb0.html#s-1f64fdb26c9b)

```nim
method `title=`(w: X11Window, t: string)
```

## method title

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/private/windows/x11_window.nim#L112) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-d710aae17bb0.html#s-38735067cf7c)

```nim
method title(w: X11Window): string
```

## template runApplication

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/private/windows/x11_window.nim#L267) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-d710aae17bb0.html#s-75f958dc4337)

```nim
template runApplication(initCode: typed)
```

## method draw

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/private/windows/x11_window.nim#L272) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-d710aae17bb0.html#s-b17118fa3f02)

```nim
method draw(w: X11Window, r: Rect)
```

## method onResize

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/private/windows/x11_window.nim#L316) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-d710aae17bb0.html#s-d7cc2c1d94c9)

```nim
method onResize(w: X11Window, newSize: Size)
```

## method markNeedsDisplay

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/private/windows/x11_window.nim#L335) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-d710aae17bb0.html#s-2ec377da0a68)

```nim
method markNeedsDisplay(w: X11Window)
```

## method animationStateChanged

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/private/windows/x11_window.nim#L347) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-d710aae17bb0.html#s-c8613d6481ed)

```nim
method animationStateChanged(w: X11Window, state: bool)
```
