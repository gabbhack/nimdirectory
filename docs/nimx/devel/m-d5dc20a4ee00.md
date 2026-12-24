# nimx/private/windows/js\_canvas\_window — nimx devel

[Version index](https://nimble.eu.org/docs/nimx/devel/index.md) · [Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/private/windows/js_canvas_window.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type JSCanvasWindow

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/private/windows/js_canvas_window.nim#L9) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-d5dc20a4ee00.html#s-501a52cc28b9)

```nim
type JSCanvasWindow = ref object of Window
```

## method fullscreenAvailable

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/private/windows/js_canvas_window.nim#L13) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-d5dc20a4ee00.html#s-cffec6195c82)

```nim
method fullscreenAvailable(w: JSCanvasWindow): bool
```

## method fullscreen

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/private/windows/js_canvas_window.nim#L30) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-d5dc20a4ee00.html#s-87d12edb57e8)

```nim
method fullscreen(w: JSCanvasWindow): bool
```

## method fullscreen=

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/private/windows/js_canvas_window.nim#L48) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-d5dc20a4ee00.html#s-3582de7e428c)

```nim
method `fullscreen=`(w: JSCanvasWindow, v: bool)
```

## proc initWithCanvas

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/private/windows/js_canvas_window.nim#L240) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-d5dc20a4ee00.html#s-ab771c1b98f7)

```nim
proc initWithCanvas(w: JSCanvasWindow, canvas: Element)
```

## proc initWithCanvasId

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/private/windows/js_canvas_window.nim#L265) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-d5dc20a4ee00.html#s-ca0b768c12b7)

```nim
proc initWithCanvasId(w: JSCanvasWindow, id: cstring)
```

## proc initByFillingBrowserWindow

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/private/windows/js_canvas_window.nim#L268) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-d5dc20a4ee00.html#s-ca8f4d767dca)

```nim
proc initByFillingBrowserWindow(w: JSCanvasWindow)
```

## proc newJSCanvasWindow

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/private/windows/js_canvas_window.nim#L283) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-d5dc20a4ee00.html#s-06e3148229ff)

```nim
proc newJSCanvasWindow(canvasId: string): JSCanvasWindow
```

## proc newJSCanvasWindow

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/private/windows/js_canvas_window.nim#L287) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-d5dc20a4ee00.html#s-d05896081070)

```nim
proc newJSCanvasWindow(r: Rect): JSCanvasWindow
```

## proc newJSWindowByFillingBrowserWindow

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/private/windows/js_canvas_window.nim#L291) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-d5dc20a4ee00.html#s-5416cdc3a972)

```nim
proc newJSWindowByFillingBrowserWindow(): JSCanvasWindow
```

## method init

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/private/windows/js_canvas_window.nim#L301) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-d5dc20a4ee00.html#s-8d6d1c5ce55a)

```nim
method init(w: JSCanvasWindow, r: Rect)
```

## method drawWindow

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/private/windows/js_canvas_window.nim#L312) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-d5dc20a4ee00.html#s-97afcc43f71b)

```nim
method drawWindow(w: JSCanvasWindow)
```

## method onResize

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/private/windows/js_canvas_window.nim#L319) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-d5dc20a4ee00.html#s-30c309f9814e)

```nim
method onResize(w: JSCanvasWindow, newSize: Size)
```

## proc startAnimation

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/private/windows/js_canvas_window.nim#L323) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-d5dc20a4ee00.html#s-f8799aaa60e0)

```nim
proc startAnimation() {.deprecated.}
```

## method startTextInput

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/private/windows/js_canvas_window.nim#L336) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-d5dc20a4ee00.html#s-759ff376a6d4)

```nim
method startTextInput(wnd: JSCanvasWindow, r: Rect)
```

## method stopTextInput

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/private/windows/js_canvas_window.nim#L352) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-d5dc20a4ee00.html#s-2db6cdc27815)

```nim
method stopTextInput(w: JSCanvasWindow)
```

## template runApplication

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/private/windows/js_canvas_window.nim#L360) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-d5dc20a4ee00.html#s-85e8da7cafd5)

```nim
template runApplication(code: typed)
```
