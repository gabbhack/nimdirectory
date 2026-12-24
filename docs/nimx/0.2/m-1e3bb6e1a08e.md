# nimx/private/windows/web\_window — nimx 0.2

[Version index](https://nimble.eu.org/docs/nimx/0.2/index.md) · [Source](https://github.com/yglukhov/nimx/blob/d93a6795a7e473627e52763deee0cb2df2d1a7fc/nimx/private/windows/web_window.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type WebWindow

[Source](https://github.com/yglukhov/nimx/blob/d93a6795a7e473627e52763deee0cb2df2d1a7fc/nimx/private/windows/web_window.nim#L15) · [Declaration](https://nimble.eu.org/docs/nimx/0.2/m-1e3bb6e1a08e.html#s-b0ef36f31784)

```nim
type WebWindow = ref object of Window
```

## method fullscreenAvailable

[Source](https://github.com/yglukhov/nimx/blob/d93a6795a7e473627e52763deee0cb2df2d1a7fc/nimx/private/windows/web_window.nim#L25) · [Declaration](https://nimble.eu.org/docs/nimx/0.2/m-1e3bb6e1a08e.html#s-c13ddf3450b9)

```nim
method fullscreenAvailable(w: WebWindow): bool
```

## method fullscreen

[Source](https://github.com/yglukhov/nimx/blob/d93a6795a7e473627e52763deee0cb2df2d1a7fc/nimx/private/windows/web_window.nim#L33) · [Declaration](https://nimble.eu.org/docs/nimx/0.2/m-1e3bb6e1a08e.html#s-f310ddf1951d)

```nim
method fullscreen(w: WebWindow): bool
```

## method fullscreen=

[Source](https://github.com/yglukhov/nimx/blob/d93a6795a7e473627e52763deee0cb2df2d1a7fc/nimx/private/windows/web_window.nim#L52) · [Declaration](https://nimble.eu.org/docs/nimx/0.2/m-1e3bb6e1a08e.html#s-cd5db9e00bbe)

```nim
method `fullscreen=`(w: WebWindow, v: bool)
```

## proc initWithCanvasId

[Source](https://github.com/yglukhov/nimx/blob/d93a6795a7e473627e52763deee0cb2df2d1a7fc/nimx/private/windows/web_window.nim#L300) · [Declaration](https://nimble.eu.org/docs/nimx/0.2/m-1e3bb6e1a08e.html#s-22fa8b942482)

```nim
proc initWithCanvasId(w: WebWindow, canvasId: string)
```

## proc initByFillingBrowserWindow

[Source](https://github.com/yglukhov/nimx/blob/d93a6795a7e473627e52763deee0cb2df2d1a7fc/nimx/private/windows/web_window.nim#L322) · [Declaration](https://nimble.eu.org/docs/nimx/0.2/m-1e3bb6e1a08e.html#s-b6ef92a6917d)

```nim
proc initByFillingBrowserWindow(w: WebWindow)
```

## proc newWebWindow

[Source](https://github.com/yglukhov/nimx/blob/d93a6795a7e473627e52763deee0cb2df2d1a7fc/nimx/private/windows/web_window.nim#L332) · [Declaration](https://nimble.eu.org/docs/nimx/0.2/m-1e3bb6e1a08e.html#s-40addbf8f598)

```nim
proc newWebWindow(r: Rect): Window
```

## proc newWebWindowByFillingBrowserWindow

[Source](https://github.com/yglukhov/nimx/blob/d93a6795a7e473627e52763deee0cb2df2d1a7fc/nimx/private/windows/web_window.nim#L340) · [Declaration](https://nimble.eu.org/docs/nimx/0.2/m-1e3bb6e1a08e.html#s-37075681b422)

```nim
proc newWebWindowByFillingBrowserWindow(): Window
```

## method init

[Source](https://github.com/yglukhov/nimx/blob/d93a6795a7e473627e52763deee0cb2df2d1a7fc/nimx/private/windows/web_window.nim#L349) · [Declaration](https://nimble.eu.org/docs/nimx/0.2/m-1e3bb6e1a08e.html#s-b707bcac5938)

```nim
method init(w: WebWindow, r: Rect)
```

## method drawWindow

[Source](https://github.com/yglukhov/nimx/blob/d93a6795a7e473627e52763deee0cb2df2d1a7fc/nimx/private/windows/web_window.nim#L355) · [Declaration](https://nimble.eu.org/docs/nimx/0.2/m-1e3bb6e1a08e.html#s-8d7a8ed47fe1)

```nim
method drawWindow(w: WebWindow)
```

## method onResize

[Source](https://github.com/yglukhov/nimx/blob/d93a6795a7e473627e52763deee0cb2df2d1a7fc/nimx/private/windows/web_window.nim#L362) · [Declaration](https://nimble.eu.org/docs/nimx/0.2/m-1e3bb6e1a08e.html#s-d41f0c8d908a)

```nim
method onResize(w: WebWindow, newSize: Size)
```

## template runApplication

[Source](https://github.com/yglukhov/nimx/blob/d93a6795a7e473627e52763deee0cb2df2d1a7fc/nimx/private/windows/web_window.nim#L408) · [Declaration](https://nimble.eu.org/docs/nimx/0.2/m-1e3bb6e1a08e.html#s-fdd49c427ad3)

```nim
template runApplication(code: typed)
```
