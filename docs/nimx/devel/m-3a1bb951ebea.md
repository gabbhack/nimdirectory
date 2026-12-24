# nimx/gesture\_detector — nimx devel

[Version index](https://nimble.eu.org/docs/nimx/devel/index.md) · [Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/gesture_detector.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type BaseGestureDetector

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/gesture_detector.nim#L4) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-3a1bb951ebea.html#s-7aad12f8d170)

```nim
type BaseGestureDetector = ref object of GestureDetector
```

## type OnScrollListener

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/gesture_detector.nim#L6) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-3a1bb951ebea.html#s-d9b80e1ffa27)

```nim
type OnScrollListener = ref object of RootObj
```

## type BaseScrollListener

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/gesture_detector.nim#L7) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-3a1bb951ebea.html#s-8a192ef819b6)

```nim
type BaseScrollListener = ref object of OnScrollListener
  tapDownDelegate*: proc(e : var Event) {.gcsafe.}
  scrollProgressDelegate*: proc(dx, dy : float32, e : var Event) {.gcsafe.}
  tapUpDelegate*: proc(dx, dy : float32, e : var Event) {.gcsafe.}
```

## type ScrollDetector

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/gesture_detector.nim#L11) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-3a1bb951ebea.html#s-e19b4ddb4e13)

```nim
type ScrollDetector = ref object of BaseGestureDetector
  listener*: OnScrollListener
```

## type OnTapListener

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/gesture_detector.nim#L20) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-3a1bb951ebea.html#s-51f2b9f4068b)

```nim
type OnTapListener = proc(tapPoint : Point) {.gcsafe.}
```

## type TapGestureDetector

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/gesture_detector.nim#L21) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-3a1bb951ebea.html#s-4688a137cc1b)

```nim
type TapGestureDetector = ref object of BaseGestureDetector
  tapListener*: OnTapListener
```

## type OnZoomListener

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/gesture_detector.nim#L27) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-3a1bb951ebea.html#s-fb09d0d9399e)

```nim
type OnZoomListener = ref object of RootObj
```

## type ZoomGestureDetector

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/gesture_detector.nim#L28) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-3a1bb951ebea.html#s-da5dabe4ec83)

```nim
type ZoomGestureDetector = ref object of BaseGestureDetector
```

## type OnRotateListener

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/gesture_detector.nim#L35) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-3a1bb951ebea.html#s-43cc5b46d70c)

```nim
type OnRotateListener = ref object of RootObj
```

## type RotateGestureDetector

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/gesture_detector.nim#L36) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-3a1bb951ebea.html#s-ceec99c91aaf)

```nim
type RotateGestureDetector = ref object of BaseGestureDetector
```

## type OnFlingListener

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/gesture_detector.nim#L45) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-3a1bb951ebea.html#s-fb08ffb51406)

```nim
type OnFlingListener = ref object of RootObj
```

## type BaseFlingListener

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/gesture_detector.nim#L46) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-3a1bb951ebea.html#s-b117579536c6)

```nim
type BaseFlingListener = ref object of OnFlingListener
  flingDelegate*: proc(vx, vy: float) {.gcsafe.}
```

## type FlingGestureDetector

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/gesture_detector.nim#L48) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-3a1bb951ebea.html#s-daa73598cdeb)

```nim
type FlingGestureDetector = ref object of BaseGestureDetector
  flingListener*: OnFlingListener
```

## method onTapDown

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/gesture_detector.nim#L52) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-3a1bb951ebea.html#s-1f16e2b7d5f2)

```nim
method onTapDown(ls: OnScrollListener, e : var Event) {.base.}
```

## method onScrollProgress

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/gesture_detector.nim#L53) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-3a1bb951ebea.html#s-b1888b86c497)

```nim
method onScrollProgress(ls: OnScrollListener, dx, dy : float32, e : var Event) {.base.}
```

## method onTapUp

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/gesture_detector.nim#L54) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-3a1bb951ebea.html#s-029a4ccb69b7)

```nim
method onTapUp(ls: OnScrollListener, dx, dy : float32, e : var Event) {.base.}
```

## method onZoomStart

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/gesture_detector.nim#L56) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-3a1bb951ebea.html#s-c7577072012f)

```nim
method onZoomStart(ls: OnZoomListener) {.base.}
```

## method onZoomProgress

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/gesture_detector.nim#L57) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-3a1bb951ebea.html#s-d78fcde37cf8)

```nim
method onZoomProgress(ls: OnZoomListener, scale : float32) {.base.}
```

## method onZoomFinish

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/gesture_detector.nim#L58) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-3a1bb951ebea.html#s-5b1cfedbce5e)

```nim
method onZoomFinish(ls: OnZoomListener) {.base.}
```

## method onRotateStart

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/gesture_detector.nim#L60) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-3a1bb951ebea.html#s-02aa1620d796)

```nim
method onRotateStart(ls : OnRotateListener) {.base.}
```

## method onRotateProgress

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/gesture_detector.nim#L61) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-3a1bb951ebea.html#s-cdc9a8ce1b33)

```nim
method onRotateProgress(ls : OnRotateListener, angle : float32) {.base.}
```

## method onRotateFinish

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/gesture_detector.nim#L62) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-3a1bb951ebea.html#s-d9d49a818aab)

```nim
method onRotateFinish(ls : OnRotateListener) {.base.}
```

## method onFling

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/gesture_detector.nim#L64) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-3a1bb951ebea.html#s-bf47be54150a)

```nim
method onFling(ls : OnFlingListener, vx, vy: float) {.base.}
```

## proc newTapGestureDetector

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/gesture_detector.nim#L66) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-3a1bb951ebea.html#s-96fc1ee98374)

```nim
proc newTapGestureDetector(listener : OnTapListener) : TapGestureDetector
```

## proc newScrollGestureDetector

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/gesture_detector.nim#L70) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-3a1bb951ebea.html#s-c70dbc56295a)

```nim
proc newScrollGestureDetector(listener : OnScrollListener) : ScrollDetector
```

## method onTapDown

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/gesture_detector.nim#L80) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-3a1bb951ebea.html#s-eeee0dd9ab87)

```nim
method onTapDown(ls: BaseScrollListener, e : var Event)
```

## method onScrollProgress

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/gesture_detector.nim#L84) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-3a1bb951ebea.html#s-e73d2b06edf9)

```nim
method onScrollProgress(ls: BaseScrollListener, dx, dy : float32, e : var Event)
```

## method onTapUp

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/gesture_detector.nim#L88) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-3a1bb951ebea.html#s-fcd1bf229716)

```nim
method onTapUp(ls: BaseScrollListener, dx, dy : float32, e : var Event)
```

## proc newBaseScrollListener

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/gesture_detector.nim#L92) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-3a1bb951ebea.html#s-4b724ad81cb2)

```nim
proc newBaseScrollListener( tapD : proc(e : var Event) {.gcsafe.}, scrollD: proc(dx, dy : float32, e : var Event) {.gcsafe.}, tapUpD: proc(dx, dy : float32, e : var Event) {.gcsafe.}
```

## proc newFlingGestureDetector

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/gesture_detector.nim#L102) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-3a1bb951ebea.html#s-45c22ca4baa6)

```nim
proc newFlingGestureDetector(listener : OnFlingListener) : FlingGestureDetector
```

## method onFling

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/gesture_detector.nim#L106) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-3a1bb951ebea.html#s-c81c83eda63c)

```nim
method onFling(ls : BaseFlingListener, vx, vy: float)
```

## proc newBaseFlingListener

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/gesture_detector.nim#L110) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-3a1bb951ebea.html#s-fe1b808cd1bc)

```nim
proc newBaseFlingListener(delegate: proc(vx, vy: float) {.gcsafe.}): BaseFlingListener
```

## proc newZoomGestureDetector

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/gesture_detector.nim#L114) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-3a1bb951ebea.html#s-772697601cbe)

```nim
proc newZoomGestureDetector(listener : OnZoomListener) : ZoomGestureDetector
```

## proc newRotateGestureDetector

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/gesture_detector.nim#L121) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-3a1bb951ebea.html#s-454018d73ac2)

```nim
proc newRotateGestureDetector(listener : OnRotateListener) : RotateGestureDetector
```

## method onGestEvent

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/gesture_detector.nim#L158) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-3a1bb951ebea.html#s-554e918f819a)

```nim
method onGestEvent(d: ScrollDetector, e: var Event) : bool
```

## method onGestEvent

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/gesture_detector.nim#L184) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-3a1bb951ebea.html#s-3d24d79dcf1b)

```nim
method onGestEvent(d: TapGestureDetector, e: var Event): bool
```

## method onGestEvent

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/gesture_detector.nim#L221) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-3a1bb951ebea.html#s-c118c21f90c5)

```nim
method onGestEvent(d: ZoomGestureDetector, e: var Event) : bool
```

## method onGestEvent

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/gesture_detector.nim#L264) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-3a1bb951ebea.html#s-95bff4eb8786)

```nim
method onGestEvent(d: RotateGestureDetector, e: var Event) : bool
```

## proc checkFling

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/gesture_detector.nim#L294) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-3a1bb951ebea.html#s-2633a57ed7b2)

```nim
proc checkFling(d: FlingGestureDetector)
```

## method onGestEvent

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/gesture_detector.nim#L303) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-3a1bb951ebea.html#s-2f5831ed18ee)

```nim
method onGestEvent(d: FlingGestureDetector, e: var Event) : bool
```
