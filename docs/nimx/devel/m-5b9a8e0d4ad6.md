# nimx/private/windows/winapi\_window — nimx devel

[Version index](https://nimble.eu.org/docs/nimx/devel/index.md) · [Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/private/windows/winapi_window.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type WinapiWindow

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/private/windows/winapi_window.nim#L16) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-5b9a8e0d4ad6.html#s-773537937f36)

```nim
type WinapiWindow = ref object of Window
```

## method fullscreen=

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/private/windows/winapi_window.nim#L22) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-5b9a8e0d4ad6.html#s-44b45a334a2a)

```nim
method `fullscreen=`(w: WinapiWindow, v: bool)
```

## type PROCESS\_DPI\_AWARENESS

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/private/windows/winapi_window.nim#L81) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-5b9a8e0d4ad6.html#s-a455422a2d96)

```nim
type PROCESS_DPI_AWARENESS {.size: sizeof(cint).} = enum
```

## method init

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/private/windows/winapi_window.nim#L88) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-5b9a8e0d4ad6.html#s-791c47b61f7f)

```nim
method init(w: WinapiWindow)
```

## method draw

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/private/windows/winapi_window.nim#L116) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-5b9a8e0d4ad6.html#s-2cb67c203db5)

```nim
method draw(w: WinapiWindow, r: types.Rect)
```

## method onResize

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/private/windows/winapi_window.nim#L140) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-5b9a8e0d4ad6.html#s-ee0d05c829e2)

```nim
method onResize(w: WinapiWindow, newSize: Size)
```

## proc runUntilQuit

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/private/windows/winapi_window.nim#L276) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-5b9a8e0d4ad6.html#s-c1c3135d6ff3)

```nim
proc runUntilQuit()
```

## method animationStateChanged

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/private/windows/winapi_window.nim#L331) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-5b9a8e0d4ad6.html#s-cb4a6405cbf2)

```nim
method animationStateChanged(w: WinapiWindow, state: bool)
```

## method title=

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/private/windows/winapi_window.nim#L334) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-5b9a8e0d4ad6.html#s-fd78adb9d4bd)

```nim
method `title=`(w: WinapiWindow, t: string)
```

## method title

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/private/windows/winapi_window.nim#L337) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-5b9a8e0d4ad6.html#s-b759ae93e212)

```nim
method title(w: WinapiWindow): string
```

## template runApplication

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/private/windows/winapi_window.nim#L349) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-5b9a8e0d4ad6.html#s-13238c9dc140)

```nim
template runApplication(body: typed)
```
