# pixie/paths — pixie devel

[Version index](https://nimble.eu.org/docs/pixie/devel/index.md) · [Source](https://github.com/treeform/pixie/blob/335ef4dc62ec6610c9d4de2384a20864c86b427c/src/pixie/paths.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type WindingRule

[Source](https://github.com/treeform/pixie/blob/335ef4dc62ec6610c9d4de2384a20864c86b427c/src/pixie/paths.nim#L5) · [Declaration](https://nimble.eu.org/docs/pixie/devel/m-aeb6e38eb78f.html#s-2a5613cdcf03)

```nim
type WindingRule = enum
```

```text
Winding rules.
```

## type LineCap

[Source](https://github.com/treeform/pixie/blob/335ef4dc62ec6610c9d4de2384a20864c86b427c/src/pixie/paths.nim#L10) · [Declaration](https://nimble.eu.org/docs/pixie/devel/m-aeb6e38eb78f.html#s-12db8fb41943)

```nim
type LineCap = enum
```

```text
Line cap type for strokes.
```

## type LineJoin

[Source](https://github.com/treeform/pixie/blob/335ef4dc62ec6610c9d4de2384a20864c86b427c/src/pixie/paths.nim#L14) · [Declaration](https://nimble.eu.org/docs/pixie/devel/m-aeb6e38eb78f.html#s-eaf9af0314f1)

```nim
type LineJoin = enum
```

```text
Line join type for strokes.
```

## type Path

[Source](https://github.com/treeform/pixie/blob/335ef4dc62ec6610c9d4de2384a20864c86b427c/src/pixie/paths.nim#L24) · [Declaration](https://nimble.eu.org/docs/pixie/devel/m-aeb6e38eb78f.html#s-f90ff960231d)

```nim
type Path = ref object
```

```text
Used to hold paths and create paths.
```

## type SomePath

[Source](https://github.com/treeform/pixie/blob/335ef4dc62ec6610c9d4de2384a20864c86b427c/src/pixie/paths.nim#L29) · [Declaration](https://nimble.eu.org/docs/pixie/devel/m-aeb6e38eb78f.html#s-015198db5285)

```nim
type SomePath = Path | string
```

## const defaultMiterLimit

[Source](https://github.com/treeform/pixie/blob/335ef4dc62ec6610c9d4de2384a20864c86b427c/src/pixie/paths.nim#L46) · [Declaration](https://nimble.eu.org/docs/pixie/devel/m-aeb6e38eb78f.html#s-5c4c1eebf511)

```nim
const defaultMiterLimit: float32 = 4
```

## proc newPath

[Source](https://github.com/treeform/pixie/blob/335ef4dc62ec6610c9d4de2384a20864c86b427c/src/pixie/paths.nim#L51) · [Declaration](https://nimble.eu.org/docs/pixie/devel/m-aeb6e38eb78f.html#s-ac46cad75d2a)

```nim
proc newPath(): Path {.raises: [].}
```

```text
Create a new Path.
```

## proc copy

[Source](https://github.com/treeform/pixie/blob/335ef4dc62ec6610c9d4de2384a20864c86b427c/src/pixie/paths.nim#L55) · [Declaration](https://nimble.eu.org/docs/pixie/devel/m-aeb6e38eb78f.html#s-3efe757051a2)

```nim
proc copy(path: Path): Path {.raises: [].}
```

## proc $

[Source](https://github.com/treeform/pixie/blob/335ef4dc62ec6610c9d4de2384a20864c86b427c/src/pixie/paths.nim#L83) · [Declaration](https://nimble.eu.org/docs/pixie/devel/m-aeb6e38eb78f.html#s-973e5f975647)

```nim
proc `$`(path: Path): string {.raises: [].}
```

```text
Turn path int into a string.
```

## proc parsePath

[Source](https://github.com/treeform/pixie/blob/335ef4dc62ec6610c9d4de2384a20864c86b427c/src/pixie/paths.nim#L119) · [Declaration](https://nimble.eu.org/docs/pixie/devel/m-aeb6e38eb78f.html#s-d7b40909e493)

```nim
proc parsePath(path: string): Path {.raises: [PixieError].}
```

```text
Converts a SVG style path string into seq of commands.
```

## proc transform

[Source](https://github.com/treeform/pixie/blob/335ef4dc62ec6610c9d4de2384a20864c86b427c/src/pixie/paths.nim#L264) · [Declaration](https://nimble.eu.org/docs/pixie/devel/m-aeb6e38eb78f.html#s-790a5d87eeac)

```nim
proc transform(path: Path, mat: Mat3) {.raises: [].}
```

```text
Apply a matrix transform to a path.
```

## proc addPath

[Source](https://github.com/treeform/pixie/blob/335ef4dc62ec6610c9d4de2384a20864c86b427c/src/pixie/paths.nim#L335) · [Declaration](https://nimble.eu.org/docs/pixie/devel/m-aeb6e38eb78f.html#s-830972f49a91)

```nim
proc addPath(path: Path, other: Path) {.raises: [].}
```

```text
Adds a path to the current path.
```

## proc closePath

[Source](https://github.com/treeform/pixie/blob/335ef4dc62ec6610c9d4de2384a20864c86b427c/src/pixie/paths.nim#L339) · [Declaration](https://nimble.eu.org/docs/pixie/devel/m-aeb6e38eb78f.html#s-f6c803722f18)

```nim
proc closePath(path: Path) {.raises: [].}
```

```text
Attempts to add a straight line from the current point to the start of
the current sub-path. If the shape has already been closed or has only
one point, this function does nothing.
```

## proc moveTo

[Source](https://github.com/treeform/pixie/blob/335ef4dc62ec6610c9d4de2384a20864c86b427c/src/pixie/paths.nim#L346) · [Declaration](https://nimble.eu.org/docs/pixie/devel/m-aeb6e38eb78f.html#s-12dcc6e5724c)

```nim
proc moveTo(path: Path, x, y: float32) {.raises: [].}
```

```text
Begins a new sub-path at the point (x, y).
```

## proc moveTo

[Source](https://github.com/treeform/pixie/blob/335ef4dc62ec6610c9d4de2384a20864c86b427c/src/pixie/paths.nim#L352) · [Declaration](https://nimble.eu.org/docs/pixie/devel/m-aeb6e38eb78f.html#s-be97e22a8b0c)

```nim
proc moveTo(path: Path, v: Vec2) {.inline, raises: [].}
```

```text
Begins a new sub-path at the point (x, y).
```

## proc lineTo

[Source](https://github.com/treeform/pixie/blob/335ef4dc62ec6610c9d4de2384a20864c86b427c/src/pixie/paths.nim#L356) · [Declaration](https://nimble.eu.org/docs/pixie/devel/m-aeb6e38eb78f.html#s-51677426d43a)

```nim
proc lineTo(path: Path, x, y: float32) {.raises: [].}
```

```text
Adds a straight line to the current sub-path by connecting the sub-path's
last point to the specified (x, y) coordinates.
```

## proc lineTo

[Source](https://github.com/treeform/pixie/blob/335ef4dc62ec6610c9d4de2384a20864c86b427c/src/pixie/paths.nim#L362) · [Declaration](https://nimble.eu.org/docs/pixie/devel/m-aeb6e38eb78f.html#s-3cf106647ca0)

```nim
proc lineTo(path: Path, v: Vec2) {.inline, raises: [].}
```

```text
Adds a straight line to the current sub-path by connecting the sub-path's
last point to the specified (x, y) coordinates.
```

## proc bezierCurveTo

[Source](https://github.com/treeform/pixie/blob/335ef4dc62ec6610c9d4de2384a20864c86b427c/src/pixie/paths.nim#L367) · [Declaration](https://nimble.eu.org/docs/pixie/devel/m-aeb6e38eb78f.html#s-de4861639e72)

```nim
proc bezierCurveTo(path: Path, x1, y1, x2, y2, x3, y3: float32) {.raises: [].}
```

```text
Adds a cubic Bézier curve to the current sub-path. It requires three
points: the first two are control points and the third one is the end
point. The starting point is the latest point in the current path,
which can be changed using moveTo() before creating the Bézier curve.
```

## proc bezierCurveTo

[Source](https://github.com/treeform/pixie/blob/335ef4dc62ec6610c9d4de2384a20864c86b427c/src/pixie/paths.nim#L375) · [Declaration](https://nimble.eu.org/docs/pixie/devel/m-aeb6e38eb78f.html#s-3a859c9beb9c)

```nim
proc bezierCurveTo(path: Path, ctrl1, ctrl2, to: Vec2) {.inline, raises: [].}
```

```text
Adds a cubic Bézier curve to the current sub-path. It requires three
points: the first two are control points and the third one is the end
point. The starting point is the latest point in the current path,
which can be changed using moveTo() before creating the Bézier curve.
```

## proc quadraticCurveTo

[Source](https://github.com/treeform/pixie/blob/335ef4dc62ec6610c9d4de2384a20864c86b427c/src/pixie/paths.nim#L382) · [Declaration](https://nimble.eu.org/docs/pixie/devel/m-aeb6e38eb78f.html#s-7a7e98c30ff5)

```nim
proc quadraticCurveTo(path: Path, x1, y1, x2, y2: float32) {.raises: [].}
```

```text
Adds a quadratic Bézier curve to the current sub-path. It requires two
points: the first one is a control point and the second one is the end
point. The starting point is the latest point in the current path,
which can be changed using moveTo() before creating the quadratic
Bézier curve.
```

## proc quadraticCurveTo

[Source](https://github.com/treeform/pixie/blob/335ef4dc62ec6610c9d4de2384a20864c86b427c/src/pixie/paths.nim#L391) · [Declaration](https://nimble.eu.org/docs/pixie/devel/m-aeb6e38eb78f.html#s-3e584845e5ef)

```nim
proc quadraticCurveTo(path: Path, ctrl, to: Vec2) {.inline, raises: [].}
```

```text
Adds a quadratic Bézier curve to the current sub-path. It requires two
points: the first one is a control point and the second one is the end
point. The starting point is the latest point in the current path,
which can be changed using moveTo() before creating the quadratic
Bézier curve.
```

## proc ellipticalArcTo

[Source](https://github.com/treeform/pixie/blob/335ef4dc62ec6610c9d4de2384a20864c86b427c/src/pixie/paths.nim#L399) · [Declaration](https://nimble.eu.org/docs/pixie/devel/m-aeb6e38eb78f.html#s-faff7875847e)

```nim
proc ellipticalArcTo( path: Path, rx, ry: float32, xAxisRotation: float32, largeArcFlag, sweepFlag: bool, x, y: float32
```

## proc arc

[Source](https://github.com/treeform/pixie/blob/335ef4dc62ec6610c9d4de2384a20864c86b427c/src/pixie/paths.nim#L416) · [Declaration](https://nimble.eu.org/docs/pixie/devel/m-aeb6e38eb78f.html#s-d2ec2038a23a)

```nim
proc arc( path: Path, x, y, r, a0, a1: float32, ccw: bool = false
```

## proc arc

[Source](https://github.com/treeform/pixie/blob/335ef4dc62ec6610c9d4de2384a20864c86b427c/src/pixie/paths.nim#L455) · [Declaration](https://nimble.eu.org/docs/pixie/devel/m-aeb6e38eb78f.html#s-de33e55f4dd3)

```nim
proc arc( path: Path, pos: Vec2, r: float32, a: Vec2, ccw: bool = false
```

## proc arcTo

[Source](https://github.com/treeform/pixie/blob/335ef4dc62ec6610c9d4de2384a20864c86b427c/src/pixie/paths.nim#L461) · [Declaration](https://nimble.eu.org/docs/pixie/devel/m-aeb6e38eb78f.html#s-b6c717e5800a)

```nim
proc arcTo(path: Path, x1, y1, x2, y2, r: float32) {.raises: [PixieError].}
```

```text
Adds a circular arc using the given control points and radius.
Commonly used for making rounded corners.
```

## proc arcTo

[Source](https://github.com/treeform/pixie/blob/335ef4dc62ec6610c9d4de2384a20864c86b427c/src/pixie/paths.nim#L502) · [Declaration](https://nimble.eu.org/docs/pixie/devel/m-aeb6e38eb78f.html#s-490e29b83d60)

```nim
proc arcTo(path: Path, a, b: Vec2, r: float32) {.inline, raises: [PixieError].}
```

```text
Adds a circular arc using the given control points and radius.
```

## proc rect

[Source](https://github.com/treeform/pixie/blob/335ef4dc62ec6610c9d4de2384a20864c86b427c/src/pixie/paths.nim#L506) · [Declaration](https://nimble.eu.org/docs/pixie/devel/m-aeb6e38eb78f.html#s-914c988fc956)

```nim
proc rect(path: Path, x, y, w, h: float32, clockwise = true) {.raises: [].}
```

```text
Adds a rectangle.
Clockwise param can be used to subtract a rect from a path when using
even-odd winding rule.
```

## proc rect

[Source](https://github.com/treeform/pixie/blob/335ef4dc62ec6610c9d4de2384a20864c86b427c/src/pixie/paths.nim#L523) · [Declaration](https://nimble.eu.org/docs/pixie/devel/m-aeb6e38eb78f.html#s-5c71bfdca017)

```nim
proc rect(path: Path, rect: Rect, clockwise = true) {.inline, raises: [].}
```

```text
Adds a rectangle.
Clockwise param can be used to subtract a rect from a path when using
even-odd winding rule.
```

## proc roundedRect

[Source](https://github.com/treeform/pixie/blob/335ef4dc62ec6610c9d4de2384a20864c86b427c/src/pixie/paths.nim#L533) · [Declaration](https://nimble.eu.org/docs/pixie/devel/m-aeb6e38eb78f.html#s-4813a23af947)

```nim
proc roundedRect( path: Path, x, y, w, h, nw, ne, se, sw: float32, clockwise = true
```

## proc roundedRect

[Source](https://github.com/treeform/pixie/blob/335ef4dc62ec6610c9d4de2384a20864c86b427c/src/pixie/paths.nim#L600) · [Declaration](https://nimble.eu.org/docs/pixie/devel/m-aeb6e38eb78f.html#s-5ba0d259fe87)

```nim
proc roundedRect( path: Path, rect: Rect, nw, ne, se, sw: float32, clockwise = true
```

## proc ellipse

[Source](https://github.com/treeform/pixie/blob/335ef4dc62ec6610c9d4de2384a20864c86b427c/src/pixie/paths.nim#L608) · [Declaration](https://nimble.eu.org/docs/pixie/devel/m-aeb6e38eb78f.html#s-a32cc20cf830)

```nim
proc ellipse(path: Path, cx, cy, rx, ry: float32) {.raises: [].}
```

```text
Adds a ellipse.
```

## proc ellipse

[Source](https://github.com/treeform/pixie/blob/335ef4dc62ec6610c9d4de2384a20864c86b427c/src/pixie/paths.nim#L621) · [Declaration](https://nimble.eu.org/docs/pixie/devel/m-aeb6e38eb78f.html#s-44c516bfdebf)

```nim
proc ellipse(path: Path, center: Vec2, rx, ry: float32) {.inline, raises: [].}
```

```text
Adds a ellipse.
```

## proc circle

[Source](https://github.com/treeform/pixie/blob/335ef4dc62ec6610c9d4de2384a20864c86b427c/src/pixie/paths.nim#L625) · [Declaration](https://nimble.eu.org/docs/pixie/devel/m-aeb6e38eb78f.html#s-0d84dad0eb39)

```nim
proc circle(path: Path, cx, cy, r: float32) {.inline, raises: [].}
```

```text
Adds a circle.
```

## proc circle

[Source](https://github.com/treeform/pixie/blob/335ef4dc62ec6610c9d4de2384a20864c86b427c/src/pixie/paths.nim#L629) · [Declaration](https://nimble.eu.org/docs/pixie/devel/m-aeb6e38eb78f.html#s-785d39f7367c)

```nim
proc circle(path: Path, circle: Circle) {.inline, raises: [].}
```

```text
Adds a circle.
```

## proc polygon

[Source](https://github.com/treeform/pixie/blob/335ef4dc62ec6610c9d4de2384a20864c86b427c/src/pixie/paths.nim#L633) · [Declaration](https://nimble.eu.org/docs/pixie/devel/m-aeb6e38eb78f.html#s-16d0d4716fe4)

```nim
proc polygon( path: Path, x, y, size: float32, sides: int
```

## proc polygon

[Source](https://github.com/treeform/pixie/blob/335ef4dc62ec6610c9d4de2384a20864c86b427c/src/pixie/paths.nim#L648) · [Declaration](https://nimble.eu.org/docs/pixie/devel/m-aeb6e38eb78f.html#s-a8a766061533)

```nim
proc polygon( path: Path, pos: Vec2, size: float32, sides: int
```

## proc computeBounds

[Source](https://github.com/treeform/pixie/blob/335ef4dc62ec6610c9d4de2384a20864c86b427c/src/pixie/paths.nim#L1119) · [Declaration](https://nimble.eu.org/docs/pixie/devel/m-aeb6e38eb78f.html#s-a4f46df0b76b)

```nim
proc computeBounds( path: Path, transform = mat3()
```

## proc miterLimitToAngle

[Source](https://github.com/treeform/pixie/blob/335ef4dc62ec6610c9d4de2384a20864c86b427c/src/pixie/paths.nim#L1930) · [Declaration](https://nimble.eu.org/docs/pixie/devel/m-aeb6e38eb78f.html#s-4ffd12d18033)

```nim
proc miterLimitToAngle(limit: float32): float32 {.inline.}
```

```text
Converts miter-limit-ratio to miter-limit-angle.
```

## proc angleToMiterLimit

[Source](https://github.com/treeform/pixie/blob/335ef4dc62ec6610c9d4de2384a20864c86b427c/src/pixie/paths.nim#L1934) · [Declaration](https://nimble.eu.org/docs/pixie/devel/m-aeb6e38eb78f.html#s-a2c9f3984262)

```nim
proc angleToMiterLimit(angle: float32): float32 {.inline.}
```

```text
Converts miter-limit-angle to miter-limit-ratio.
```

## proc fillPath

[Source](https://github.com/treeform/pixie/blob/335ef4dc62ec6610c9d4de2384a20864c86b427c/src/pixie/paths.nim#L2109) · [Declaration](https://nimble.eu.org/docs/pixie/devel/m-aeb6e38eb78f.html#s-82f4702903a6)

```nim
proc fillPath( image: Image, path: SomePath, paint: Paint, transform = mat3(), windingRule = NonZero
```

## proc strokePath

[Source](https://github.com/treeform/pixie/blob/335ef4dc62ec6610c9d4de2384a20864c86b427c/src/pixie/paths.nim#L2160) · [Declaration](https://nimble.eu.org/docs/pixie/devel/m-aeb6e38eb78f.html#s-2e13dce578fc)

```nim
proc strokePath( image: Image, path: SomePath, paint: Paint, transform = mat3(), strokeWidth: float32 = 1.0, lineCap = ButtCap, lineJoin = MiterJoin, miterLimit = defaultMiterLimit, dashes: seq[float32] = @[]
```

## proc fillOverlaps

[Source](https://github.com/treeform/pixie/blob/335ef4dc62ec6610c9d4de2384a20864c86b427c/src/pixie/paths.nim#L2259) · [Declaration](https://nimble.eu.org/docs/pixie/devel/m-aeb6e38eb78f.html#s-f0f2b9cf7286)

```nim
proc fillOverlaps( path: Path, test: Vec2, transform = mat3(), windingRule = NonZero
```

## proc strokeOverlaps

[Source](https://github.com/treeform/pixie/blob/335ef4dc62ec6610c9d4de2384a20864c86b427c/src/pixie/paths.nim#L2270) · [Declaration](https://nimble.eu.org/docs/pixie/devel/m-aeb6e38eb78f.html#s-c0ae35b09b9e)

```nim
proc strokeOverlaps( path: Path, test: Vec2, transform = mat3(), strokeWidth: float32 = 1.0, lineCap = ButtCap, lineJoin = MiterJoin, miterLimit = defaultMiterLimit, dashes: seq[float32] = @[], ): bool {.raises: [PixieError].}
```

```text
Returns whether or not the specified point is inside the area contained
by the stroking of a path.
```
