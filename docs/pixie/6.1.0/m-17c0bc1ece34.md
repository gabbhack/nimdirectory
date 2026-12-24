# pixie/contexts — pixie 6.1.0

[Version index](https://nimble.eu.org/docs/pixie/6.1.0/index.md) · [Source](https://github.com/treeform/pixie/blob/de230f6d061d0b6d6288fc7988de753f22cdd366/src/pixie/contexts.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type BaselineAlignment

[Source](https://github.com/treeform/pixie/blob/de230f6d061d0b6d6288fc7988de753f22cdd366/src/pixie/contexts.nim#L9) · [Declaration](https://nimble.eu.org/docs/pixie/6.1.0/m-17c0bc1ece34.html#s-b45911449ff7)

```nim
type BaselineAlignment = enum
```

## type Context

[Source](https://github.com/treeform/pixie/blob/de230f6d061d0b6d6288fc7988de753f22cdd366/src/pixie/contexts.nim#L17) · [Declaration](https://nimble.eu.org/docs/pixie/6.1.0/m-17c0bc1ece34.html#s-4d1028eb8a19)

```nim
type Context = ref object
  image*: Image
  fillStyle*, strokeStyle*: Paint
  globalAlpha*: float32
  lineWidth*: float32
  miterLimit*: float32
  lineCap*: LineCap
  lineJoin*: LineJoin
  font*: string
  fontSize*: float32
  textAlign*: HorizontalAlignment
  textBaseline*: BaselineAlignment
```

## type TextMetrics

[Source](https://github.com/treeform/pixie/blob/de230f6d061d0b6d6288fc7988de753f22cdd366/src/pixie/contexts.nim#L50) · [Declaration](https://nimble.eu.org/docs/pixie/6.1.0/m-17c0bc1ece34.html#s-37eb54592a61)

```nim
type TextMetrics = object
  width*: float32
```

## proc newContext

[Source](https://github.com/treeform/pixie/blob/de230f6d061d0b6d6288fc7988de753f22cdd366/src/pixie/contexts.nim#L53) · [Declaration](https://nimble.eu.org/docs/pixie/6.1.0/m-17c0bc1ece34.html#s-7cb978e5b3c8)

```nim
proc newContext(image: Image): Context {.raises: [].}
```

```text
Create a new Context that will draw to the parameter image.
```

## proc newContext

[Source](https://github.com/treeform/pixie/blob/de230f6d061d0b6d6288fc7988de753f22cdd366/src/pixie/contexts.nim#L69) · [Declaration](https://nimble.eu.org/docs/pixie/6.1.0/m-17c0bc1ece34.html#s-f19aab0d5691)

```nim
proc newContext(width, height: int): Context {.inline, raises: [PixieError].}
```

```text
Create a new Context that will draw to a new image of width and height.
```

## proc save

[Source](https://github.com/treeform/pixie/blob/de230f6d061d0b6d6288fc7988de753f22cdd366/src/pixie/contexts.nim#L88) · [Declaration](https://nimble.eu.org/docs/pixie/6.1.0/m-17c0bc1ece34.html#s-d0d7d6e3273d)

```nim
proc save(ctx: Context) {.inline, raises: [].}
```

```text
Saves the entire state of the context by pushing the current state onto
a stack.
```

## proc saveLayer

[Source](https://github.com/treeform/pixie/blob/de230f6d061d0b6d6288fc7988de753f22cdd366/src/pixie/contexts.nim#L95) · [Declaration](https://nimble.eu.org/docs/pixie/6.1.0/m-17c0bc1ece34.html#s-75d6cd3c5bff)

```nim
proc saveLayer(ctx: Context) {.raises: [PixieError].}
```

```text
Saves the entire state of the context by pushing the current state onto
a stack and allocates a new image layer for subsequent drawing. Calling
restore blends the current layer image onto the prior layer or root image.
```

## proc restore

[Source](https://github.com/treeform/pixie/blob/de230f6d061d0b6d6288fc7988de753f22cdd366/src/pixie/contexts.nim#L104) · [Declaration](https://nimble.eu.org/docs/pixie/6.1.0/m-17c0bc1ece34.html#s-b3c5b27e7fe5)

```nim
proc restore(ctx: Context) {.raises: [PixieError].}
```

```text
Restores the most recently saved context state by popping the top entry
in the drawing state stack. If there is no saved state, this method does
nothing.
```

## proc beginPath

[Source](https://github.com/treeform/pixie/blob/de230f6d061d0b6d6288fc7988de753f22cdd366/src/pixie/contexts.nim#L261) · [Declaration](https://nimble.eu.org/docs/pixie/6.1.0/m-17c0bc1ece34.html#s-405fd17bdeb3)

```nim
proc beginPath(ctx: Context) {.inline, raises: [].}
```

```text
Starts a new path by emptying the list of sub-paths.
```

## proc moveTo

[Source](https://github.com/treeform/pixie/blob/de230f6d061d0b6d6288fc7988de753f22cdd366/src/pixie/contexts.nim#L265) · [Declaration](https://nimble.eu.org/docs/pixie/6.1.0/m-17c0bc1ece34.html#s-4533d3b21de3)

```nim
proc moveTo(ctx: Context, v: Vec2) {.inline, raises: [].}
```

```text
Begins a new sub-path at the point (x, y).
```

## proc moveTo

[Source](https://github.com/treeform/pixie/blob/de230f6d061d0b6d6288fc7988de753f22cdd366/src/pixie/contexts.nim#L269) · [Declaration](https://nimble.eu.org/docs/pixie/6.1.0/m-17c0bc1ece34.html#s-81feb8b069e5)

```nim
proc moveTo(ctx: Context, x, y: float32) {.inline, raises: [].}
```

```text
Begins a new sub-path at the point (x, y).
```

## proc lineTo

[Source](https://github.com/treeform/pixie/blob/de230f6d061d0b6d6288fc7988de753f22cdd366/src/pixie/contexts.nim#L273) · [Declaration](https://nimble.eu.org/docs/pixie/6.1.0/m-17c0bc1ece34.html#s-53a9d30b150d)

```nim
proc lineTo(ctx: Context, v: Vec2) {.inline, raises: [].}
```

```text
Adds a straight line to the current sub-path by connecting the sub-path's
last point to the specified (x, y) coordinates.
```

## proc lineTo

[Source](https://github.com/treeform/pixie/blob/de230f6d061d0b6d6288fc7988de753f22cdd366/src/pixie/contexts.nim#L278) · [Declaration](https://nimble.eu.org/docs/pixie/6.1.0/m-17c0bc1ece34.html#s-3336b9849d02)

```nim
proc lineTo(ctx: Context, x, y: float32) {.inline, raises: [].}
```

```text
Adds a straight line to the current sub-path by connecting the sub-path's
last point to the specified (x, y) coordinates.
```

## proc bezierCurveTo

[Source](https://github.com/treeform/pixie/blob/de230f6d061d0b6d6288fc7988de753f22cdd366/src/pixie/contexts.nim#L283) · [Declaration](https://nimble.eu.org/docs/pixie/6.1.0/m-17c0bc1ece34.html#s-ec2dce4b79a8)

```nim
proc bezierCurveTo(ctx: Context, cp1, cp2, to: Vec2) {.inline, raises: [].}
```

```text
Adds a cubic Bézier curve to the current sub-path. It requires three
points: the first two are control points and the third one is the end
point. The starting point is the latest point in the current path,
which can be changed using moveTo() before creating the Bézier curve.
```

## proc bezierCurveTo

[Source](https://github.com/treeform/pixie/blob/de230f6d061d0b6d6288fc7988de753f22cdd366/src/pixie/contexts.nim#L290) · [Declaration](https://nimble.eu.org/docs/pixie/6.1.0/m-17c0bc1ece34.html#s-e5a3266172ff)

```nim
proc bezierCurveTo( ctx: Context, cp1x, cp1y, cp2x, cp2y, x, y: float32
```

## proc quadraticCurveTo

[Source](https://github.com/treeform/pixie/blob/de230f6d061d0b6d6288fc7988de753f22cdd366/src/pixie/contexts.nim#L299) · [Declaration](https://nimble.eu.org/docs/pixie/6.1.0/m-17c0bc1ece34.html#s-fd7229096509)

```nim
proc quadraticCurveTo( ctx: Context, cpx, cpy, x, y: float32
```

## proc quadraticCurveTo

[Source](https://github.com/treeform/pixie/blob/de230f6d061d0b6d6288fc7988de753f22cdd366/src/pixie/contexts.nim#L309) · [Declaration](https://nimble.eu.org/docs/pixie/6.1.0/m-17c0bc1ece34.html#s-50eb94bc6c9f)

```nim
proc quadraticCurveTo( ctx: Context, ctrl, to: Vec2
```

## proc arc

[Source](https://github.com/treeform/pixie/blob/de230f6d061d0b6d6288fc7988de753f22cdd366/src/pixie/contexts.nim#L319) · [Declaration](https://nimble.eu.org/docs/pixie/6.1.0/m-17c0bc1ece34.html#s-a4c91daef694)

```nim
proc arc( ctx: Context, x, y, r, a0, a1: float32, ccw: bool = false
```

## proc arc

[Source](https://github.com/treeform/pixie/blob/de230f6d061d0b6d6288fc7988de753f22cdd366/src/pixie/contexts.nim#L325) · [Declaration](https://nimble.eu.org/docs/pixie/6.1.0/m-17c0bc1ece34.html#s-b5ac7d87bcb5)

```nim
proc arc( ctx: Context, pos: Vec2, r: float32, a: Vec2, ccw: bool = false
```

## proc arcTo

[Source](https://github.com/treeform/pixie/blob/de230f6d061d0b6d6288fc7988de753f22cdd366/src/pixie/contexts.nim#L331) · [Declaration](https://nimble.eu.org/docs/pixie/6.1.0/m-17c0bc1ece34.html#s-1f40927fe21f)

```nim
proc arcTo( ctx: Context, x1, y1, x2, y2, radius: float32
```

## proc arcTo

[Source](https://github.com/treeform/pixie/blob/de230f6d061d0b6d6288fc7988de753f22cdd366/src/pixie/contexts.nim#L337) · [Declaration](https://nimble.eu.org/docs/pixie/6.1.0/m-17c0bc1ece34.html#s-cb57a6fa2e6a)

```nim
proc arcTo( ctx: Context, a, b: Vec2, r: float32
```

## proc closePath

[Source](https://github.com/treeform/pixie/blob/de230f6d061d0b6d6288fc7988de753f22cdd366/src/pixie/contexts.nim#L343) · [Declaration](https://nimble.eu.org/docs/pixie/6.1.0/m-17c0bc1ece34.html#s-9a0cdfdd8d02)

```nim
proc closePath(ctx: Context) {.inline, raises: [].}
```

```text
Attempts to add a straight line from the current point to the start of
the current sub-path. If the shape has already been closed or has only
one point, this function does nothing.
```

## proc rect

[Source](https://github.com/treeform/pixie/blob/de230f6d061d0b6d6288fc7988de753f22cdd366/src/pixie/contexts.nim#L349) · [Declaration](https://nimble.eu.org/docs/pixie/6.1.0/m-17c0bc1ece34.html#s-28d5e471d898)

```nim
proc rect(ctx: Context, rect: Rect) {.inline, raises: [].}
```

```text
Adds a rectangle to the current path.
```

## proc rect

[Source](https://github.com/treeform/pixie/blob/de230f6d061d0b6d6288fc7988de753f22cdd366/src/pixie/contexts.nim#L353) · [Declaration](https://nimble.eu.org/docs/pixie/6.1.0/m-17c0bc1ece34.html#s-e0dc2cd077da)

```nim
proc rect(ctx: Context, x, y, width, height: float32) {.inline, raises: [].}
```

```text
Adds a rectangle to the current path.
```

## proc ellipse

[Source](https://github.com/treeform/pixie/blob/de230f6d061d0b6d6288fc7988de753f22cdd366/src/pixie/contexts.nim#L357) · [Declaration](https://nimble.eu.org/docs/pixie/6.1.0/m-17c0bc1ece34.html#s-dae08d4264eb)

```nim
proc ellipse(ctx: Context, center: Vec2, rx, ry: float32) {.inline, raises: [].}
```

```text
Adds an ellipse to the current sub-path.
```

## proc ellipse

[Source](https://github.com/treeform/pixie/blob/de230f6d061d0b6d6288fc7988de753f22cdd366/src/pixie/contexts.nim#L361) · [Declaration](https://nimble.eu.org/docs/pixie/6.1.0/m-17c0bc1ece34.html#s-008b01ab4f53)

```nim
proc ellipse(ctx: Context, x, y, rx, ry: float32) {.inline, raises: [].}
```

```text
Adds an ellipse to the current sub-path.
```

## proc fill

[Source](https://github.com/treeform/pixie/blob/de230f6d061d0b6d6288fc7988de753f22cdd366/src/pixie/contexts.nim#L365) · [Declaration](https://nimble.eu.org/docs/pixie/6.1.0/m-17c0bc1ece34.html#s-07db9ee6a8f4)

```nim
proc fill( ctx: Context, path: Path, windingRule = NonZero
```

## proc fill

[Source](https://github.com/treeform/pixie/blob/de230f6d061d0b6d6288fc7988de753f22cdd366/src/pixie/contexts.nim#L378) · [Declaration](https://nimble.eu.org/docs/pixie/6.1.0/m-17c0bc1ece34.html#s-54840afb8d94)

```nim
proc fill( ctx: Context, windingRule = NonZero
```

## proc clip

[Source](https://github.com/treeform/pixie/blob/de230f6d061d0b6d6288fc7988de753f22cdd366/src/pixie/contexts.nim#L384) · [Declaration](https://nimble.eu.org/docs/pixie/6.1.0/m-17c0bc1ece34.html#s-d25dee07463e)

```nim
proc clip( ctx: Context, path: Path, windingRule = NonZero
```

## proc clip

[Source](https://github.com/treeform/pixie/blob/de230f6d061d0b6d6288fc7988de753f22cdd366/src/pixie/contexts.nim#L402) · [Declaration](https://nimble.eu.org/docs/pixie/6.1.0/m-17c0bc1ece34.html#s-70f1043f5556)

```nim
proc clip( ctx: Context, windingRule = NonZero
```

## proc stroke

[Source](https://github.com/treeform/pixie/blob/de230f6d061d0b6d6288fc7988de753f22cdd366/src/pixie/contexts.nim#L410) · [Declaration](https://nimble.eu.org/docs/pixie/6.1.0/m-17c0bc1ece34.html#s-eeec3f03bf54)

```nim
proc stroke(ctx: Context, path: Path) {.raises: [PixieError].}
```

```text
Strokes (outlines) the current or given path with the current strokeStyle.
```

## proc stroke

[Source](https://github.com/treeform/pixie/blob/de230f6d061d0b6d6288fc7988de753f22cdd366/src/pixie/contexts.nim#L421) · [Declaration](https://nimble.eu.org/docs/pixie/6.1.0/m-17c0bc1ece34.html#s-19855a34e73c)

```nim
proc stroke(ctx: Context) {.inline, raises: [PixieError].}
```

```text
Strokes (outlines) the current or given path with the current strokeStyle.
```

## proc clearRect

[Source](https://github.com/treeform/pixie/blob/de230f6d061d0b6d6288fc7988de753f22cdd366/src/pixie/contexts.nim#L425) · [Declaration](https://nimble.eu.org/docs/pixie/6.1.0/m-17c0bc1ece34.html#s-467efaaa57cb)

```nim
proc clearRect(ctx: Context, rect: Rect) {.raises: [PixieError].}
```

```text
Erases the pixels in a rectangular area.
```

## proc clearRect

[Source](https://github.com/treeform/pixie/blob/de230f6d061d0b6d6288fc7988de753f22cdd366/src/pixie/contexts.nim#L437) · [Declaration](https://nimble.eu.org/docs/pixie/6.1.0/m-17c0bc1ece34.html#s-b5f8acf71c7e)

```nim
proc clearRect( ctx: Context, x, y, width, height: float32
```

## proc fillRect

[Source](https://github.com/treeform/pixie/blob/de230f6d061d0b6d6288fc7988de753f22cdd366/src/pixie/contexts.nim#L443) · [Declaration](https://nimble.eu.org/docs/pixie/6.1.0/m-17c0bc1ece34.html#s-d8dec44fedd2)

```nim
proc fillRect(ctx: Context, rect: Rect) {.raises: [PixieError].}
```

```text
Draws a rectangle that is filled according to the current fillStyle.
```

## proc fillRect

[Source](https://github.com/treeform/pixie/blob/de230f6d061d0b6d6288fc7988de753f22cdd366/src/pixie/contexts.nim#L449) · [Declaration](https://nimble.eu.org/docs/pixie/6.1.0/m-17c0bc1ece34.html#s-106a5790bfc8)

```nim
proc fillRect( ctx: Context, x, y, width, height: float32
```

## proc strokeRect

[Source](https://github.com/treeform/pixie/blob/de230f6d061d0b6d6288fc7988de753f22cdd366/src/pixie/contexts.nim#L455) · [Declaration](https://nimble.eu.org/docs/pixie/6.1.0/m-17c0bc1ece34.html#s-b96a21fca7a9)

```nim
proc strokeRect(ctx: Context, rect: Rect) {.raises: [PixieError].}
```

```text
Draws a rectangle that is stroked (outlined) according to the current
strokeStyle and other context settings.
```

## proc strokeRect

[Source](https://github.com/treeform/pixie/blob/de230f6d061d0b6d6288fc7988de753f22cdd366/src/pixie/contexts.nim#L462) · [Declaration](https://nimble.eu.org/docs/pixie/6.1.0/m-17c0bc1ece34.html#s-9300e428859b)

```nim
proc strokeRect( ctx: Context, x, y, width, height: float32
```

## proc fillText

[Source](https://github.com/treeform/pixie/blob/de230f6d061d0b6d6288fc7988de753f22cdd366/src/pixie/contexts.nim#L469) · [Declaration](https://nimble.eu.org/docs/pixie/6.1.0/m-17c0bc1ece34.html#s-4d4d76a64ede)

```nim
proc fillText(ctx: Context, text: string, at: Vec2) {.raises: [PixieError].}
```

```text
Draws a text string at the specified coordinates, filling the string's
characters with the current fillStyle
```

## proc fillText

[Source](https://github.com/treeform/pixie/blob/de230f6d061d0b6d6288fc7988de753f22cdd366/src/pixie/contexts.nim#L481) · [Declaration](https://nimble.eu.org/docs/pixie/6.1.0/m-17c0bc1ece34.html#s-b0e87a4fd17f)

```nim
proc fillText( ctx: Context, text: string, x, y: float32
```

## proc strokeText

[Source](https://github.com/treeform/pixie/blob/de230f6d061d0b6d6288fc7988de753f22cdd366/src/pixie/contexts.nim#L488) · [Declaration](https://nimble.eu.org/docs/pixie/6.1.0/m-17c0bc1ece34.html#s-a34489810b91)

```nim
proc strokeText(ctx: Context, text: string, at: Vec2) {.raises: [PixieError].}
```

```text
Draws the outlines of the characters of a text string at the specified
coordinates.
```

## proc strokeText

[Source](https://github.com/treeform/pixie/blob/de230f6d061d0b6d6288fc7988de753f22cdd366/src/pixie/contexts.nim#L500) · [Declaration](https://nimble.eu.org/docs/pixie/6.1.0/m-17c0bc1ece34.html#s-751b1d32ecea)

```nim
proc strokeText( ctx: Context, text: string, x, y: float32
```

## proc measureText

[Source](https://github.com/treeform/pixie/blob/de230f6d061d0b6d6288fc7988de753f22cdd366/src/pixie/contexts.nim#L507) · [Declaration](https://nimble.eu.org/docs/pixie/6.1.0/m-17c0bc1ece34.html#s-76037d4a339f)

```nim
proc measureText(ctx: Context, text: string): TextMetrics {.raises: [PixieError].}
```

```text
Returns a TextMetrics object that contains information about the measured
text (such as its width, for example).
```

## proc getLineDash

[Source](https://github.com/treeform/pixie/blob/de230f6d061d0b6d6288fc7988de753f22cdd366/src/pixie/contexts.nim#L515) · [Declaration](https://nimble.eu.org/docs/pixie/6.1.0/m-17c0bc1ece34.html#s-6f2415b0f8d7)

```nim
proc getLineDash(ctx: Context): seq[float32] {.inline, raises: [].}
```

## proc setLineDash

[Source](https://github.com/treeform/pixie/blob/de230f6d061d0b6d6288fc7988de753f22cdd366/src/pixie/contexts.nim#L518) · [Declaration](https://nimble.eu.org/docs/pixie/6.1.0/m-17c0bc1ece34.html#s-4ff0abe6ef30)

```nim
proc setLineDash(ctx: Context, lineDash: seq[float32]) {.inline, raises: [].}
```

## proc getTransform

[Source](https://github.com/treeform/pixie/blob/de230f6d061d0b6d6288fc7988de753f22cdd366/src/pixie/contexts.nim#L521) · [Declaration](https://nimble.eu.org/docs/pixie/6.1.0/m-17c0bc1ece34.html#s-db9c2c55a63d)

```nim
proc getTransform(ctx: Context): Mat3 {.inline, raises: [].}
```

```text
Retrieves the current transform matrix being applied to the context.
```

## proc setTransform

[Source](https://github.com/treeform/pixie/blob/de230f6d061d0b6d6288fc7988de753f22cdd366/src/pixie/contexts.nim#L525) · [Declaration](https://nimble.eu.org/docs/pixie/6.1.0/m-17c0bc1ece34.html#s-67eeb9c0bee3)

```nim
proc setTransform(ctx: Context, transform: Mat3) {.inline, raises: [].}
```

```text
Overrides the transform matrix being applied to the context.
```

## proc transform

[Source](https://github.com/treeform/pixie/blob/de230f6d061d0b6d6288fc7988de753f22cdd366/src/pixie/contexts.nim#L529) · [Declaration](https://nimble.eu.org/docs/pixie/6.1.0/m-17c0bc1ece34.html#s-9b1b95bcee14)

```nim
proc transform(ctx: Context, transform: Mat3) {.inline, raises: [].}
```

```text
Multiplies the current transform with the matrix described by the
arguments of this method.
```

## proc translate

[Source](https://github.com/treeform/pixie/blob/de230f6d061d0b6d6288fc7988de753f22cdd366/src/pixie/contexts.nim#L534) · [Declaration](https://nimble.eu.org/docs/pixie/6.1.0/m-17c0bc1ece34.html#s-6e216827810d)

```nim
proc translate(ctx: Context, v: Vec2) {.inline, raises: [].}
```

```text
Adds a translation transformation to the current matrix.
```

## proc translate

[Source](https://github.com/treeform/pixie/blob/de230f6d061d0b6d6288fc7988de753f22cdd366/src/pixie/contexts.nim#L538) · [Declaration](https://nimble.eu.org/docs/pixie/6.1.0/m-17c0bc1ece34.html#s-12502b9c6c64)

```nim
proc translate(ctx: Context, x, y: float32) {.inline, raises: [].}
```

```text
Adds a translation transformation to the current matrix.
```

## proc scale

[Source](https://github.com/treeform/pixie/blob/de230f6d061d0b6d6288fc7988de753f22cdd366/src/pixie/contexts.nim#L542) · [Declaration](https://nimble.eu.org/docs/pixie/6.1.0/m-17c0bc1ece34.html#s-b208eba53f96)

```nim
proc scale(ctx: Context, v: Vec2) {.inline, raises: [].}
```

```text
Adds a scaling transformation to the context units horizontally and/or
vertically.
```

## proc scale

[Source](https://github.com/treeform/pixie/blob/de230f6d061d0b6d6288fc7988de753f22cdd366/src/pixie/contexts.nim#L547) · [Declaration](https://nimble.eu.org/docs/pixie/6.1.0/m-17c0bc1ece34.html#s-d27b55525872)

```nim
proc scale(ctx: Context, x, y: float32) {.inline, raises: [].}
```

```text
Adds a scaling transformation to the context units horizontally and/or
vertically.
```

## proc rotate

[Source](https://github.com/treeform/pixie/blob/de230f6d061d0b6d6288fc7988de753f22cdd366/src/pixie/contexts.nim#L552) · [Declaration](https://nimble.eu.org/docs/pixie/6.1.0/m-17c0bc1ece34.html#s-aeda52e83772)

```nim
proc rotate(ctx: Context, angle: float32) {.inline, raises: [].}
```

```text
Adds a rotation to the transformation matrix.
```

## proc resetTransform

[Source](https://github.com/treeform/pixie/blob/de230f6d061d0b6d6288fc7988de753f22cdd366/src/pixie/contexts.nim#L556) · [Declaration](https://nimble.eu.org/docs/pixie/6.1.0/m-17c0bc1ece34.html#s-450f37bc2965)

```nim
proc resetTransform(ctx: Context) {.inline, raises: [].}
```

```text
Resets the current transform to the identity matrix.
```

## proc drawImage

[Source](https://github.com/treeform/pixie/blob/de230f6d061d0b6d6288fc7988de753f22cdd366/src/pixie/contexts.nim#L560) · [Declaration](https://nimble.eu.org/docs/pixie/6.1.0/m-17c0bc1ece34.html#s-9d74e2ada189)

```nim
proc drawImage( ctx: Context, image: Image, dx, dy, dWidth, dHeight: float32
```

## proc drawImage

[Source](https://github.com/treeform/pixie/blob/de230f6d061d0b6d6288fc7988de753f22cdd366/src/pixie/contexts.nim#L581) · [Declaration](https://nimble.eu.org/docs/pixie/6.1.0/m-17c0bc1ece34.html#s-aae8f66739c9)

```nim
proc drawImage( ctx: Context, image: Image, dx, dy: float32
```

## proc drawImage

[Source](https://github.com/treeform/pixie/blob/de230f6d061d0b6d6288fc7988de753f22cdd366/src/pixie/contexts.nim#L587) · [Declaration](https://nimble.eu.org/docs/pixie/6.1.0/m-17c0bc1ece34.html#s-1fed37752bb7)

```nim
proc drawImage(ctx: Context, image: Image, pos: Vec2) {.raises: [PixieError].}
```

```text
Draws a source image onto the destination image.
```

## proc drawImage

[Source](https://github.com/treeform/pixie/blob/de230f6d061d0b6d6288fc7988de753f22cdd366/src/pixie/contexts.nim#L591) · [Declaration](https://nimble.eu.org/docs/pixie/6.1.0/m-17c0bc1ece34.html#s-2521d695fd5c)

```nim
proc drawImage(ctx: Context, image: Image, rect: Rect) {.raises: [PixieError].}
```

```text
Draws a source image onto the destination image.
```

## proc drawImage

[Source](https://github.com/treeform/pixie/blob/de230f6d061d0b6d6288fc7988de753f22cdd366/src/pixie/contexts.nim#L595) · [Declaration](https://nimble.eu.org/docs/pixie/6.1.0/m-17c0bc1ece34.html#s-198e07ad96f8)

```nim
proc drawImage( ctx: Context, image: Image, sx, sy, sWidth, sHeight, dx, dy, dWidth, dHeight: float32
```

## proc drawImage

[Source](https://github.com/treeform/pixie/blob/de230f6d061d0b6d6288fc7988de753f22cdd366/src/pixie/contexts.nim#L605) · [Declaration](https://nimble.eu.org/docs/pixie/6.1.0/m-17c0bc1ece34.html#s-68fd2f400f00)

```nim
proc drawImage(ctx: Context, image: Image, src, dest: Rect) {.raises: [PixieError].}
```

```text
Draws a source image onto the destination image.
```

## proc isPointInPath

[Source](https://github.com/treeform/pixie/blob/de230f6d061d0b6d6288fc7988de753f22cdd366/src/pixie/contexts.nim#L613) · [Declaration](https://nimble.eu.org/docs/pixie/6.1.0/m-17c0bc1ece34.html#s-3626c9f674a9)

```nim
proc isPointInPath( ctx: Context, path: Path, pos: Vec2, windingRule = NonZero
```

## proc isPointInPath

[Source](https://github.com/treeform/pixie/blob/de230f6d061d0b6d6288fc7988de753f22cdd366/src/pixie/contexts.nim#L619) · [Declaration](https://nimble.eu.org/docs/pixie/6.1.0/m-17c0bc1ece34.html#s-1fb4b675cf3d)

```nim
proc isPointInPath( ctx: Context, path: Path, x, y: float32, windingRule = NonZero
```

## proc isPointInPath

[Source](https://github.com/treeform/pixie/blob/de230f6d061d0b6d6288fc7988de753f22cdd366/src/pixie/contexts.nim#L625) · [Declaration](https://nimble.eu.org/docs/pixie/6.1.0/m-17c0bc1ece34.html#s-0f4e813d10bd)

```nim
proc isPointInPath( ctx: Context, pos: Vec2, windingRule = NonZero
```

## proc isPointInPath

[Source](https://github.com/treeform/pixie/blob/de230f6d061d0b6d6288fc7988de753f22cdd366/src/pixie/contexts.nim#L631) · [Declaration](https://nimble.eu.org/docs/pixie/6.1.0/m-17c0bc1ece34.html#s-39ee2ababda8)

```nim
proc isPointInPath( ctx: Context, x, y: float32, windingRule = NonZero
```

## proc isPointInStroke

[Source](https://github.com/treeform/pixie/blob/de230f6d061d0b6d6288fc7988de753f22cdd366/src/pixie/contexts.nim#L637) · [Declaration](https://nimble.eu.org/docs/pixie/6.1.0/m-17c0bc1ece34.html#s-ba17d925c6e8)

```nim
proc isPointInStroke( ctx: Context, path: Path, pos: Vec2
```

## proc isPointInStroke

[Source](https://github.com/treeform/pixie/blob/de230f6d061d0b6d6288fc7988de753f22cdd366/src/pixie/contexts.nim#L652) · [Declaration](https://nimble.eu.org/docs/pixie/6.1.0/m-17c0bc1ece34.html#s-316218c95ab8)

```nim
proc isPointInStroke( ctx: Context, path: Path, x, y: float32
```

## proc isPointInStroke

[Source](https://github.com/treeform/pixie/blob/de230f6d061d0b6d6288fc7988de753f22cdd366/src/pixie/contexts.nim#L659) · [Declaration](https://nimble.eu.org/docs/pixie/6.1.0/m-17c0bc1ece34.html#s-a8986f88f637)

```nim
proc isPointInStroke( ctx: Context, pos: Vec2
```

## proc isPointInStroke

[Source](https://github.com/treeform/pixie/blob/de230f6d061d0b6d6288fc7988de753f22cdd366/src/pixie/contexts.nim#L666) · [Declaration](https://nimble.eu.org/docs/pixie/6.1.0/m-17c0bc1ece34.html#s-eb62a52d2707)

```nim
proc isPointInStroke( ctx: Context, x, y: float32
```

## proc roundedRect

[Source](https://github.com/treeform/pixie/blob/de230f6d061d0b6d6288fc7988de753f22cdd366/src/pixie/contexts.nim#L677) · [Declaration](https://nimble.eu.org/docs/pixie/6.1.0/m-17c0bc1ece34.html#s-1293842d39f7)

```nim
proc roundedRect( ctx: Context, x, y, w, h, nw, ne, se, sw: float32
```

## proc roundedRect

[Source](https://github.com/treeform/pixie/blob/de230f6d061d0b6d6288fc7988de753f22cdd366/src/pixie/contexts.nim#L683) · [Declaration](https://nimble.eu.org/docs/pixie/6.1.0/m-17c0bc1ece34.html#s-d0a4b32a11ec)

```nim
proc roundedRect( ctx: Context, rect: Rect, nw, ne, se, sw: float32
```

## proc circle

[Source](https://github.com/treeform/pixie/blob/de230f6d061d0b6d6288fc7988de753f22cdd366/src/pixie/contexts.nim#L689) · [Declaration](https://nimble.eu.org/docs/pixie/6.1.0/m-17c0bc1ece34.html#s-9716c8021de7)

```nim
proc circle(ctx: Context, cx, cy, r: float32) {.inline, raises: [].}
```

```text
Adds a circle to the current path.
```

## proc circle

[Source](https://github.com/treeform/pixie/blob/de230f6d061d0b6d6288fc7988de753f22cdd366/src/pixie/contexts.nim#L693) · [Declaration](https://nimble.eu.org/docs/pixie/6.1.0/m-17c0bc1ece34.html#s-1c31ce39c5d0)

```nim
proc circle(ctx: Context, circle: Circle) {.inline, raises: [].}
```

```text
Adds a circle to the current path.
```

## proc polygon

[Source](https://github.com/treeform/pixie/blob/de230f6d061d0b6d6288fc7988de753f22cdd366/src/pixie/contexts.nim#L697) · [Declaration](https://nimble.eu.org/docs/pixie/6.1.0/m-17c0bc1ece34.html#s-ac7690faac1a)

```nim
proc polygon( ctx: Context, x, y, size: float32, sides: int
```

## proc polygon

[Source](https://github.com/treeform/pixie/blob/de230f6d061d0b6d6288fc7988de753f22cdd366/src/pixie/contexts.nim#L703) · [Declaration](https://nimble.eu.org/docs/pixie/6.1.0/m-17c0bc1ece34.html#s-a6db3a6d9a61)

```nim
proc polygon( ctx: Context, pos: Vec2, size: float32, sides: int
```

## proc strokeSegment

[Source](https://github.com/treeform/pixie/blob/de230f6d061d0b6d6288fc7988de753f22cdd366/src/pixie/contexts.nim#L709) · [Declaration](https://nimble.eu.org/docs/pixie/6.1.0/m-17c0bc1ece34.html#s-ba72c475c73e)

```nim
proc strokeSegment(ctx: Context, segment: Segment) {.raises: [PixieError].}
```

```text
Strokes a segment (draws a line from segment.at to segment.to) according
to the current strokeStyle and other context settings.
```

## proc strokeSegment

[Source](https://github.com/treeform/pixie/blob/de230f6d061d0b6d6288fc7988de753f22cdd366/src/pixie/contexts.nim#L717) · [Declaration](https://nimble.eu.org/docs/pixie/6.1.0/m-17c0bc1ece34.html#s-05d5efe4fa73)

```nim
proc strokeSegment(ctx: Context, ax, ay, bx, by: float32) {.raises: [PixieError].}
```

```text
Strokes a segment (draws a line from ax, ay to bx, by) according
to the current strokeStyle and other context settings.
```

## proc fillRoundedRect

[Source](https://github.com/treeform/pixie/blob/de230f6d061d0b6d6288fc7988de753f22cdd366/src/pixie/contexts.nim#L722) · [Declaration](https://nimble.eu.org/docs/pixie/6.1.0/m-17c0bc1ece34.html#s-7622ebd4985c)

```nim
proc fillRoundedRect( ctx: Context, rect: Rect, nw, ne, se, sw: float32
```

## proc fillRoundedRect

[Source](https://github.com/treeform/pixie/blob/de230f6d061d0b6d6288fc7988de753f22cdd366/src/pixie/contexts.nim#L730) · [Declaration](https://nimble.eu.org/docs/pixie/6.1.0/m-17c0bc1ece34.html#s-b6d4e2939275)

```nim
proc fillRoundedRect( ctx: Context, rect: Rect, radius: float32
```

## proc strokeRoundedRect

[Source](https://github.com/treeform/pixie/blob/de230f6d061d0b6d6288fc7988de753f22cdd366/src/pixie/contexts.nim#L736) · [Declaration](https://nimble.eu.org/docs/pixie/6.1.0/m-17c0bc1ece34.html#s-2c3ff6645dcf)

```nim
proc strokeRoundedRect( ctx: Context, rect: Rect, nw, ne, se, sw: float32
```

## proc strokeRoundedRect

[Source](https://github.com/treeform/pixie/blob/de230f6d061d0b6d6288fc7988de753f22cdd366/src/pixie/contexts.nim#L745) · [Declaration](https://nimble.eu.org/docs/pixie/6.1.0/m-17c0bc1ece34.html#s-edc9b75a30ad)

```nim
proc strokeRoundedRect( ctx: Context, rect: Rect, radius: float32
```

## proc fillEllipse

[Source](https://github.com/treeform/pixie/blob/de230f6d061d0b6d6288fc7988de753f22cdd366/src/pixie/contexts.nim#L752) · [Declaration](https://nimble.eu.org/docs/pixie/6.1.0/m-17c0bc1ece34.html#s-75d09a702b6b)

```nim
proc fillEllipse( ctx: Context, center: Vec2, rx, ry: float32
```

## proc strokeEllipse

[Source](https://github.com/treeform/pixie/blob/de230f6d061d0b6d6288fc7988de753f22cdd366/src/pixie/contexts.nim#L760) · [Declaration](https://nimble.eu.org/docs/pixie/6.1.0/m-17c0bc1ece34.html#s-a45912cdd413)

```nim
proc strokeEllipse( ctx: Context, center: Vec2, rx, ry: float32
```

## proc fillCircle

[Source](https://github.com/treeform/pixie/blob/de230f6d061d0b6d6288fc7988de753f22cdd366/src/pixie/contexts.nim#L769) · [Declaration](https://nimble.eu.org/docs/pixie/6.1.0/m-17c0bc1ece34.html#s-3fae9d3cd0dc)

```nim
proc fillCircle( ctx: Context, circle: Circle
```

## proc strokeCircle

[Source](https://github.com/treeform/pixie/blob/de230f6d061d0b6d6288fc7988de753f22cdd366/src/pixie/contexts.nim#L777) · [Declaration](https://nimble.eu.org/docs/pixie/6.1.0/m-17c0bc1ece34.html#s-f2e7dce005cb)

```nim
proc strokeCircle( ctx: Context, circle: Circle
```

## proc fillPolygon

[Source](https://github.com/treeform/pixie/blob/de230f6d061d0b6d6288fc7988de753f22cdd366/src/pixie/contexts.nim#L786) · [Declaration](https://nimble.eu.org/docs/pixie/6.1.0/m-17c0bc1ece34.html#s-249b2a707415)

```nim
proc fillPolygon( ctx: Context, pos: Vec2, size: float32, sides: int
```

## proc strokePolygon

[Source](https://github.com/treeform/pixie/blob/de230f6d061d0b6d6288fc7988de753f22cdd366/src/pixie/contexts.nim#L795) · [Declaration](https://nimble.eu.org/docs/pixie/6.1.0/m-17c0bc1ece34.html#s-67b1683afaa0)

```nim
proc strokePolygon( ctx: Context, pos: Vec2, size: float32, sides: int
```
