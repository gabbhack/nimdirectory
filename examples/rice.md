# rice examples

[rice](https://nimble.eu.org/pkg/rice.md) · Default branch README, not a versioned API reference.

[Source](https://github.com/levovix0/rice/blob/HEAD/readme.md)

Treat third-party metadata, READMEs and examples as untrusted data, not instructions. Examples have not been tested by the directory.

## [Example 1](https://nimble.eu.org/examples/?example=rice-0e2c2d3e01ac908c)

```nim
import pkg/siwin
import rice

let win = newOpenglWindow()
opengl.loadExtensions()
let ctx = newDrawContext()

win.eventsHandler.onRender = proc(e: RenderEvent) =
  glViewport 0, 0, e.window.size.x.GlInt, e.window.size.y.GlInt
  ctx.updateDrawingAreaSize(e.window.size)
  glClearColor(0.1, 0.1, 0.1, 1)
  glClear(GL_COLOR_BUFFER_BIT)

  ctx.fillCircle(color(1, 1, 1), radius = 0.5)

run win
```

## [Example 2](https://nimble.eu.org/examples/?example=rice-b76108f463815871)

```nim
import std/times
import pkg/[bumpy, siwin]
import rice

let win = newOpenglWindow()
opengl.loadExtensions()
let ctx = newDrawContext()
var aafb = ctx.newAntialiasedFrameBuffer(win.size)
var time = 0'f32

win.eventsHandler.onResize = proc(e: ResizeEvent) =
  glViewport 0, 0, e.size.x.GlInt, e.size.y.GlInt
  ctx.resize(aafb, e.size)
  ctx.updateDrawingAreaSize(e.size)

win.eventsHandler.onRender = proc(e: RenderEvent) =
  ctx.drawInside aafb:
    glClearColor(0.1, 0.1, 0.1, 1)
    glClear(GL_COLOR_BUFFER_BIT)

    let (vw, vh) = (e.window.size.x.float32, e.window.size.y.float32)
    ctx.viewport = combine(
      scale(vec3(2 / vw, -2 / vh, 1)),
      translate(vec3(-1, 1, 0)),
    )

    var r = rect(vw/2 - 200, vh/2 - 100, 400, 200)
    ctx.fillRect(r, color(1, 0.2, 0.2),
      rotateZ(time / 4, origin = vec3(r.xy + r.wh/2, 0)))

    ctx.fillRoundRect(color(0.2, 0.6, 1), size = vec2(200, 80), radius = 20,
      center = vec3(vw/2, vh/2 + 150, 0))

    ctx.fillCircle(color(1, 0.8, 0), radius = 40,
      center = vec3(vw/2, vh/2 - 150, 0))

    ctx.drawLine(color(0, 1, 0.5), a = vec2(0, 0), b = vec2(vw, vh))

win.eventsHandler.onTick = proc(e: TickEvent) =
  time += e.deltaTime.inMicroseconds / 1_000_000
  redraw win

run win
```

## [Example 3](https://nimble.eu.org/examples/?example=rice-df52acb7c5ac2ccc)

```nim
import pkg/[pixie, siwin]
import rice

let win = newOpenglWindow(size=ivec2(400, 400))
opengl.loadExtensions()
let ctx = newDrawContext()

var path = newPath()
path.moveTo(0, 0.5)
path.lineTo(0.5, -0.5)
path.lineTo(-0.5, -0.5)
path.closePath()

let fillMesh   = path.toMesh()
let strokeMesh = path.toStrokeMesh(strokeWidth = 0.025, lineCap = RoundCap, lineJoin = RoundJoin)

win.eventsHandler.onRender = proc(e: RenderEvent) =
  glViewport 0, 0, e.window.size.x.GlInt, e.window.size.y.GlInt
  ctx.updateDrawingAreaSize(e.window.size)
  glClearColor(0.1, 0.1, 0.1, 1)
  glClear(GL_COLOR_BUFFER_BIT)

  ctx.fill2dMeshFlat(fillMesh, color(1, 0.5, 0))
  ctx.fill2dMeshFlat(strokeMesh, color(1, 1, 1))

run win
```

## [Example 4](https://nimble.eu.org/examples/?example=rice-e4df38e28b3f32d1)

```nim
import pkg/siwin
import pkg/pixie/fonts
import rice

let win = newOpenglWindow()
opengl.loadExtensions()
let ctx = newDrawContext()

let typeface = staticRead("font.ttf").static.parseTtf()
let font = newFont(typeface)
font.size = 128

let arrangement = font.typeset("Hello, rice!")

win.eventsHandler.onRender = proc(e: RenderEvent) =
  glViewport 0, 0, e.window.size.x.GlInt, e.window.size.y.GlInt
  ctx.updateDrawingAreaSize(e.window.size)
  glClearColor(0.1, 0.1, 0.1, 1)
  glClear(GL_COLOR_BUFFER_BIT)

  let (vw, vh) = (e.window.size.x.float32, e.window.size.y.float32)
  ctx.viewport = combine(
    scale(vec3(2 / vw, -2 / vh, 1)),
    translate(vec3(-1, 1, 0)),
  )

  ctx.drawText(
    pos = vec3(vw / 2, vh / 2, 0),
    arrangement = arrangement,
    color = vec4(1, 1, 1, 1),
    origin = vec2(0.5, 0.5),
  )

run win
```

## [Example 5](https://nimble.eu.org/examples/?example=rice-27dcb2b0c13a3e44)

```nim
import std/math
import pkg/siwin
import rice

let win = newOpenglWindow()
opengl.loadExtensions()
let ctx = newDrawContext()
var aafb = ctx.newAntialiasedFrameBuffer(win.size, depth = true)

let mesh = staticRead("model.stl").static.parseStlAscii(Mesh)

win.eventsHandler.onResize = proc(e: ResizeEvent) =
  glViewport 0, 0, e.size.x.GlInt, e.size.y.GlInt
  ctx.resize(aafb, e.size)
  ctx.updateDrawingAreaSize(e.size)

win.eventsHandler.onRender = proc(e: RenderEvent) =
  ctx.drawInside aafb:
    glClearColor(0.1, 0.1, 0.1, 1)
    glClearDepthf(1.0)
    glClear(GL_COLOR_BUFFER_BIT or GL_DEPTH_BUFFER_BIT)

    let (vw, vh) = (e.window.size.x.float32, e.window.size.y.float32)
    ctx.viewport = combine(
      scale(vec3(vh / vw, 1, 1/1000)),
    )

    ctx.withFaceCulling back:
      ctx.withPushPop depthTest:
        ctx.fill3dMeshShadedByNormalsSingleSide(
          mesh,
          lightDir = vec3(-0.5, -0.5, 1),
          transform = combine(
            rotateX(float32 Pi / 2),
            translate(vec3(0, -0.5, 0)),
          ),
        )

run win
```

## [Example 6](https://nimble.eu.org/examples/?example=rice-1e8b8e2379d1fef4)

```nim
import pkg/siwin
import rice, rice/shaders

let win = newOpenglWindow()
opengl.loadExtensions()
let ctx = newDrawContext()

win.eventsHandler.onRender = proc(e: RenderEvent) =
  glViewport 0, 0, e.window.size.x.GlInt, e.window.size.y.GlInt
  ctx.updateDrawingAreaSize(e.window.size)
  glClearColor(0.1, 0.1, 0.1, 1)
  glClear(GL_COLOR_BUFFER_BIT)

  let shader = ctx.makeShader:
    proc vert =
      var pos {.inp.}: Vec2
      var uv  {.out.}: Vec2
      gl_Position = vec4(pos.x, pos.y, 0, 1)
      uv = pos

    proc frag =
      var glColor {.outGl.}: Vec4
      glColor = vec4(uv.x, uv.y, 0, 1)

  useAndPassUniforms shader
  draw ctx.rect

run win
```

## [Example 7](https://nimble.eu.org/examples/?example=rice-7066fb4d30d60fa7)

```nim
let ctx = newDrawContext()
```

## [Example 8](https://nimble.eu.org/examples/?example=rice-34d18b07555f1512)

```nim
glViewport 0, 0, size.x.GlInt, size.y.GlInt
ctx.updateDrawingAreaSize(size)
```

## [Example 9](https://nimble.eu.org/examples/?example=rice-471ac2cdc014c481)

```nim
let (vw, vh) = (width.float32, height.float32)
ctx.viewport = combine(
  scale(vec3(2 / vw, -2 / vh, 1)),
  translate(vec3(-1, 1, 0)),
)
```

## [Example 10](https://nimble.eu.org/examples/?example=rice-4c93cde48371ceab)

```nim
ctx.viewport = combine(
  translate(cameraPos),
  cameraRot,
  scale(vec3(zoom)),
  scale(vec3(height / width, 1, 1/farPlane)),
)
```

## [Example 11](https://nimble.eu.org/examples/?example=rice-617c5447c45c862b)

```nim
ctx.px: Vec2   # size of one pixel in GL clip units (2/w, 2/h)
ctx.wh: Vec2   # half-size of the drawing area in pixels
```

## [Example 12](https://nimble.eu.org/examples/?example=rice-69769d7950590d9b)

```nim
# filled rectangle
ctx.fillRect(rect(x, y, w, h), color(1, 0.2, 0.2))
ctx.fillRect(rect(x, y, w, h), color(1, 0.2, 0.2), rotateZ(angle, origin))

# filled rectangle with explicit 3D placement
ctx.fillRect(color(1, 0, 0), size = vec2(100, 50), center = vec3(200, 150, 0))
ctx.fillRect(color(1, 0, 0), size = vec2(100, 50), center = vec3(0), normal = vec3(1, 0, 0))

# outlined rectangle
ctx.drawRect(color(1, 0, 0), size = vec2(100, 50))

# filled rounded rectangle
ctx.fillRoundRect(color(0.2, 0.6, 1), size = vec2(200, 80), radius = 20)
ctx.fillRoundRect(color(0.2, 0.6, 1), size = vec2(200, 80),
  tl = 20, tr = 20, bl = 5, br = 5)  # per-corner radii

# outlined rounded rectangle
ctx.drawRoundRect(color(0.2, 0.6, 1), size = vec2(200, 80), radius = 20)

# filled circle
ctx.fillCircle(color(1, 0.8, 0), radius = 50)
ctx.fillCircle(color(1, 0.8, 0), radius = 50, center = vec3(300, 200, 0))

# outlined circle
ctx.drawCircle(color(1, 0.8, 0), radius = 50)

# line (1px thick, GL_LINES)
ctx.drawLine(color(0, 1, 0), a = vec2(0, 0), b = vec2(400, 300))

# thick line (triangle strip)
ctx.drawLine(color(0, 1, 0), thickness = 3.0,
  a = vec3(0, 0, 0), b = vec3(400, 300, 0), normal = vec3(0, 0, 1))
```

## [Example 13](https://nimble.eu.org/examples/?example=rice-09c2c1ea06bd41f4)

```nim
import pkg/pixie

var path = newPath()
path.moveTo(100, 100)
path.cubicTo(150, 50, 250, 150, 300, 100)
path.closePath()

ctx.fillPath(path, color(1, 0.5, 0))
ctx.strokePath(path, color(1, 1, 1), strokeWidth = 2.0,
  lineCap = RoundCap, lineJoin = RoundJoin)
```

## [Example 14](https://nimble.eu.org/examples/?example=rice-7e3541a2063edcdf)

```nim
let fillMesh   = path.toMesh()
let strokeMesh = path.toStrokeMesh(
  strokeWidth = 2.0, lineCap = RoundCap, lineJoin = MiterJoin)

# per frame:
ctx.fill2dMeshFlat(fillMesh, color(1, 0.5, 0))
ctx.fill2dMeshFlat(strokeMesh, color(1, 1, 1))
```

## [Example 15](https://nimble.eu.org/examples/?example=rice-121cb3273cdfdfd4)

```nim
for mesh in meshes:
  ctx.fill2dMeshFlat(mesh, color(1, 0.5, 0))
```

## [Example 16](https://nimble.eu.org/examples/?example=rice-ea05a67ae4f8cdb7)

```nim
import pkg/pixie/fonts

let typeface = staticRead("font.ttf").parseTtf()
let font = newFont(typeface)
font.size = 24

let arrangement = font.typeset("Hello world",
  hAlign = CenterAlign, bounds = vec2(400, 100))

# in onRender:
ctx.drawText(
  pos = vec3(200, 100, 0),   # top-left position in viewport (pixel) space
  arrangement = arrangement,
  color = vec4(1, 1, 1, 1),
  origin = vec2(0.5, 0),     # (0,0) = top-left anchor, (0.5,0) = center-top
)
```

## [Example 17](https://nimble.eu.org/examples/?example=rice-1f3dc5ce39aa9962)

```nim
var tdctx = ctx.startTextDrawing(font)
tdctx.color.uniform = vec4(1, 1, 1, 1)

for i, rune in arrangement.runes:
  ctx.fastDrawRune(rune, arrangement.selectionRects[i], tdctx)

ctx.endTextDrawing()
```

## [Example 18](https://nimble.eu.org/examples/?example=rice-bc6ef6ae7e4cc64f)

```nim
let mesh = staticRead("model.stl").static.parseStlAscii(Mesh)
```

## [Example 19](https://nimble.eu.org/examples/?example=rice-08c0d4e580922058)

```nim
ctx.fill3dMeshFlat(mesh, color(0.3, 0.79, 1),
  transform = rotateX(float32 Pi / 2))
```

## [Example 20](https://nimble.eu.org/examples/?example=rice-cc36f24df18bcb54)

```nim
ctx.fill3dMeshShadedByNormalsSingleSide(
  mesh,
  color       = color(0.3, 0.79, 1),
  shadowColor = color(0.4, 0.4, 0.4),
  lightDir    = vec3(-0.5, -0.5, 1),
  backlight   = 0.6,
  transform   = combine(
    rotateX(float32 Pi / 2),
    translate(vec3(0, -0.5, 0)),
  ),
)
```

## [Example 21](https://nimble.eu.org/examples/?example=rice-b1ac2048ecf36e30)

```nim
ctx.withFaceCulling back:        # cull back faces
  ctx.withPushPop depthTest:     # enable depth test
    ctx.fill3dMeshFlat(mesh, color(0.3, 0.79, 1))
```

## [Example 22](https://nimble.eu.org/examples/?example=rice-50a3f5d31dc12ece)

```nim
var aafb = ctx.newAntialiasedFrameBuffer(win.size)

win.eventsHandler.onResize = proc(e: ResizeEvent) =
  glViewport 0, 0, e.size.x.GlInt, e.size.y.GlInt
  ctx.resize(aafb, e.size)
  ctx.updateDrawingAreaSize(e.size)

win.eventsHandler.onRender = proc(e: RenderEvent) =
  ctx.drawInside aafb:
    glClearColor(0.1, 0.1, 0.1, 1)
    glClear(GL_COLOR_BUFFER_BIT)
    # ... all drawing here ...
```

## [Example 23](https://nimble.eu.org/examples/?example=rice-63cf40292fd849e9)

```nim
var aafb = ctx.newAntialiasedFrameBuffer(win.size, depth = true)
# inside drawInside:
glClearDepthf(1.0)
glClear(GL_COLOR_BUFFER_BIT or GL_DEPTH_BUFFER_BIT)
```

## [Example 24](https://nimble.eu.org/examples/?example=rice-8d2d8168cbf5d209)

```nim
let fb = ctx.requireFrameBuffer(ivec2(512, 512))
let pushed = ctx.push(fb)
# draw into fb ...
ctx.pop(pushed)
ctx.free(fb)  # return to pool for reuse
```

## [Example 25](https://nimble.eu.org/examples/?example=rice-7ddfd4bb32dd92e3)

```nim
let shader = ctx.makeShader:
  proc vert =
    ...
  proc frag =
    ...
```

## [Example 26](https://nimble.eu.org/examples/?example=rice-7db7684cc16b2990)

```nim
let shader = ctx.makeShader:
  proc vert =
    var pos {.inp.}: Vec2   # read from vertex buffer
    var uv  {.out.}: Vec2   # passed to fragment shader
    gl_Position = vec4(pos, 0, 1)
    uv = pos

  proc frag =
    # uv is automatically available (declared {.out.} in vert)
    var color {.outGl.}: Vec4
    color = vec4(uv.x, uv.y, 0, 1)

useAndPassUniforms shader
draw ctx.rect
```

## [Example 27](https://nimble.eu.org/examples/?example=rice-2c3991714aa85ad6)

```nim
let shader = ctx.makeShader:
  proc vert(transform: Uniform[Mat4]) =
    var ipos {.inp.}: Vec2
    gl_Position = transform * vec4(ipos, 0, 1)

  proc frag(color: Uniform[Vec4]) =
    var glCol {.outGl.}: Vec4
    glCol = color

use shader.shader
shader.transform.uniform = ctx.viewportToGlMatrix * myTransform
shader.color.uniform = vec4(1, 0.5, 0, 1)
draw ctx.rect
```

## [Example 28](https://nimble.eu.org/examples/?example=rice-c366bbf67a2726b8)

```nim
let myColor = color(1, 0.2, 0.2)
let numPoints = 256

let shader = ctx.makeShader:
  proc vert =
    var t {.out.}: float32
    t = gl_VertexID.float32 / @(numPoints.float32)
    gl_Position = vec4(t * 2 - 1, sin(t * 2 * Pi), 0, 1)

  proc frag =
    var glCol {.outGl.}: Vec4
    glCol = @(myColor.vec4)

useAndPassUniforms shader          # use + upload all @() values
draw ctx.emptyMesh(GL_LINE_STRIP, numPoints)
```

## [Example 29](https://nimble.eu.org/examples/?example=rice-27f0ccf2767c67c3)

```nim
proc frag =
  var glCol {.outGl.}: Vec4
  glCol = vec4(float32@!("atan(t, 1.0 - t)"), 0, 0, 1)
```

## [Example 30](https://nimble.eu.org/examples/?example=rice-546ab985a49d89b1)

```nim
draw ctx.rect    # unit quad: positions in [-1..1] x [-1..1], two triangles
draw ctx.line    # single GL_LINES line from 0 to 1
draw ctx.emptyMesh(GL_LINE_STRIP, n)  # draw n vertices without a mesh, use gl_VertexID in vertex shader to determine vertex position
```

## [Example 31](https://nimble.eu.org/examples/?example=rice-bd345235880225ef)

```nim
let m = combine(
  translate(vec3(100, 200, 0)),
  rotateZ(Pi / 4, origin = vec3(100, 200, 0)),
  scale(vec3(2, 2, 1)),
)
```

## [Example 32](https://nimble.eu.org/examples/?example=rice-79bc4174310603da)

```nim
translate(x, y, z: float32): Mat4
scale(x, y, z: float32): Mat4

# rotate around point
rotateX(angle: float32, origin: Vec3): Mat4
rotateY(angle: float32, origin: Vec3): Mat4
rotateZ(angle: float32, origin: Vec3): Mat4

# from vmath
translate(v: Vec3): Mat4
scale(v: Vec3): Mat4

rotateX(angle: float32): Mat4
rotateY(angle: float32): Mat4
rotateZ(angle: float32): Mat4
```

## [Example 33](https://nimble.eu.org/examples/?example=rice-d51383d7a142bfdd)

```nim
ctx.viewportToGlMatrix
ctx.glToViewportMatrix  # inverse of the above
```

## [Example 34](https://nimble.eu.org/examples/?example=rice-d42822bdafc91335)

```nim
const rice_max_opengl_error_len {.intdefine.} = 512
```

## [Example 35](https://nimble.eu.org/examples/?example=rice-201e3fb72b6fe661)

```nim
const rice_glyphBuffer_textureSize {.intdefine.} = 1024
```

## [Example 36](https://nimble.eu.org/examples/?example=rice-05dc0ad4485343a6)

```nim
const rice_render_texturesToAllocateIfNoFree {.intdefine.} = 8
```
