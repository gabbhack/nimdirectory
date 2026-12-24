# sdl2 2.0.6 API

Reference: [sdl2](https://nimble.eu.org/docs/sdl2/2.0.6/) · full · 901 indexed declarations

Commit: c878475e04fcdc207985587ea61b2387f18b7b8c · Compiler: 2.4.4 · Coverage: 39%

## Declared requirements

```text
nim >= 0.12.0
```

## Builds

Isolated builds without dependencies. Not run means unknown.

- 2.4.4 (Linux amd64): docs full, compile passed, tests not run
- 2.2.4 (Linux amd64): docs full, compile passed, tests not run

## Modules

- [sdl2](https://nimble.eu.org/docs/sdl2/2.0.6/m-0e5e23bd2e56.md): 901 declarations

## API diff

2.0.5 → 2.0.6: 49 added, 0 removed, 11 changed. [2.0.5](https://nimble.eu.org/docs/sdl2/2.0.5/index.md) → [2.0.6](https://nimble.eu.org/docs/sdl2/2.0.6/index.md)

```diff
- src/sdl2.nim: RWops {.pure, final.} = object
  size*: proc (context: RWopsPtr): int64 {.cdecl, tags: [], raises: [].} ## `Return` the size of the file in this rwops, or `-1` if unknown
  seek*: proc (context: RWopsPtr; offset: int64; whence: cint): int64 {.cdecl,
      tags: [], raises: [].} ## Seek to `offset` relative to `whence`,
                             ## one of stdio's whence values:
                             ## `RW_SEEK_SET`, `RW_SEEK_CUR`, `RW_SEEK_END`
                             ## 
                             ## `Return` the final offset in the data stream, or `-1` on error.
  read*: proc (context: RWopsPtr; destination: pointer; size, maxnum: csize): csize {.
      cdecl, tags: [ReadIOEffect], raises: [].} ## Read up to `maxnum` objects each of size `size` from the data
                                                ## stream to the area pointed at by `p`.
                                                ## 
                                                ## `Return` the number of objects read, or `0` at error or end of file.
  write*: proc (context: RWopsPtr; source: pointer; size: csize; num: csize): csize {.
      cdecl, tags: [WriteIOEffect], raises: [].} ## Write exactly `num` objects each of size `size` from the area
                                                 ## pointed at by `p` to data stream.
                                                 ## 
                                                 ## `Return` the number of objects written,
                                                 ## or `0` at error or end of file.
  close*: proc (context: RWopsPtr): cint {.cdecl, tags: [WriteIOEffect].} ## Close and free an allocated RWops object.
                                                                          ## 
                                                                          ## `Return` `0` if successful,
                                                                          ## or `-1` on write error when flushing data.
  kind*: cint
  mem*: Mem
+ src/sdl2.nim: RWops {.pure, final.} = object
  size*: proc (context: RWopsPtr): int64 {.cdecl, tags: [], raises: [].} ## `Return` the size of the file in this rwops, or `-1` if unknown
  seek*: proc (context: RWopsPtr; offset: int64; whence: cint): int64 {.cdecl,
      tags: [], raises: [].} ## Seek to `offset` relative to `whence`,
                             ## one of stdio's whence values:
                             ## `RW_SEEK_SET`, `RW_SEEK_CUR`, `RW_SEEK_END`
                             ## 
                             ## `Return` the final offset in the data stream, or `-1` on error.
  read*: proc (context: RWopsPtr; destination: pointer; size, maxnum: csize_t): csize_t {.
      cdecl, tags: [ReadIOEffect], raises: [].} ## Read up to `maxnum` objects each of size `size` from the data
                                                ## stream to the area pointed at by `p`.
                                                ## 
                                                ## `Return` the number of objects read, or `0` at error or end of file.
  write*: proc (context: RWopsPtr; source: pointer; size: csize_t; num: csize_t): csize_t {.
      cdecl, tags: [WriteIOEffect], raises: [].} ## Write exactly `num` objects each of size `size` from the area
                                                 ## pointed at by `p` to data stream.
                                                 ## 
                                                 ## `Return` the number of objects written,
                                                 ## or `0` at error or end of file.
  close*: proc (context: RWopsPtr): cint {.cdecl, tags: [WriteIOEffect].} ## Close and free an allocated RWops object.
                                                                          ## 
                                                                          ## `Return` `0` if successful,
                                                                          ## or `-1` on write error when flushing data.
  kind*: cint
  mem*: Mem
- src/sdl2.nim: proc clear(renderer: RendererPtr): cint {.importc: "SDL_RenderClear",
    discardable, raises: [], tags: [], forbids: [].}
+ src/sdl2.nim: proc clear(renderer: RendererPtr): SDL_Return {.importc: "SDL_RenderClear",
    discardable, raises: [], tags: [], forbids: [].}
- src/sdl2.nim: proc writeU8(dst: RWopsPtr; value: uint8): csize {.importc: "SDL_WriteU8",
    raises: [], tags: [], forbids: [].}
+ src/sdl2.nim: proc writeU8(dst: RWopsPtr; value: uint8): csize_t {.importc: "SDL_WriteU8",
    raises: [], tags: [], forbids: [].}
- src/sdl2.nim: proc writeLE16(dst: RWopsPtr; value: uint16): csize {.importc: "SDL_WriteLE16",
    raises: [], tags: [], forbids: [].}
+ src/sdl2.nim: proc writeLE16(dst: RWopsPtr; value: uint16): csize_t {.
    importc: "SDL_WriteLE16", raises: [], tags: [], forbids: [].}
- src/sdl2.nim: proc writeBE16(dst: RWopsPtr; value: uint16): csize {.importc: "SDL_WriteBE16",
    raises: [], tags: [], forbids: [].}
+ src/sdl2.nim: proc writeBE16(dst: RWopsPtr; value: uint16): csize_t {.
    importc: "SDL_WriteBE16", raises: [], tags: [], forbids: [].}
- src/sdl2.nim: proc writeLE32(dst: RWopsPtr; value: uint32): csize {.importc: "SDL_WriteLE32",
    raises: [], tags: [], forbids: [].}
+ src/sdl2.nim: proc writeLE32(dst: RWopsPtr; value: uint32): csize_t {.
    importc: "SDL_WriteLE32", raises: [], tags: [], forbids: [].}
- src/sdl2.nim: proc writeBE32(dst: RWopsPtr; value: uint32): csize {.importc: "SDL_WriteBE32",
    raises: [], tags: [], forbids: [].}
+ src/sdl2.nim: proc writeBE32(dst: RWopsPtr; value: uint32): csize_t {.
    importc: "SDL_WriteBE32", raises: [], tags: [], forbids: [].}
- src/sdl2.nim: proc writeLE64(dst: RWopsPtr; value: uint64): csize {.importc: "SDL_WriteLE64",
    raises: [], tags: [], forbids: [].}
+ src/sdl2.nim: proc writeLE64(dst: RWopsPtr; value: uint64): csize_t {.
    importc: "SDL_WriteLE64", raises: [], tags: [], forbids: [].}
- src/sdl2.nim: proc writeBE64(dst: RWopsPtr; value: uint64): csize {.importc: "SDL_WriteBE64",
    raises: [], tags: [], forbids: [].}
+ src/sdl2.nim: proc writeBE64(dst: RWopsPtr; value: uint64): csize_t {.
    importc: "SDL_WriteBE64", raises: [], tags: [], forbids: [].}
- src/sdl2.nim: proc read(ctx: RWopsPtr; ptr: pointer; size, maxnum: csize): csize {.inline,
    raises: [], tags: [ReadIOEffect], forbids: [].}
+ src/sdl2.nim: proc read(ctx: RWopsPtr; ptr: pointer; size, maxnum: csize_t): csize_t {.inline,
    raises: [], tags: [ReadIOEffect], forbids: [].}
- src/sdl2.nim: proc write(ctx: RWopsPtr; ptr: pointer; size, num: csize): csize {.inline,
    raises: [], tags: [WriteIOEffect], forbids: [].}
+ src/sdl2.nim: proc write(ctx: RWopsPtr; ptr: pointer; size, num: csize_t): csize_t {.inline,
    raises: [], tags: [WriteIOEffect], forbids: [].}
+ src/sdl2.nim: PointF = object
  x*, y*: cfloat
+ src/sdl2.nim: RectF = object
  x*, y*: cfloat
  w*, h*: cfloat
+ src/sdl2.nim: proc setIntegerScale(renderer: RendererPtr; enable: Bool32): cint {.
    importc: "SDL_RenderSetIntegerScale", raises: [], tags: [], forbids: [].}
+ src/sdl2.nim: proc getIntegerScale(renderer: RendererPtr): Bool32 {.
    importc: "SDL_RenderGetIntegerScale", raises: [], tags: [], forbids: [].}
+ src/sdl2.nim: proc query(texture: TexturePtr; format: ptr uint32; access, w, h: ptr cint): SDL_Return {.
    discardable, importc: "SDL_QueryTexture", raises: [], tags: [], forbids: [].}
+ src/sdl2.nim: proc setColorMod(texture: TexturePtr; r, g, b: uint8): SDL_Return {.
    importc: "SDL_SetTextureColorMod", raises: [], tags: [], forbids: [].}
+ src/sdl2.nim: proc setColorMod(surface: SurfacePtr; r, g, b: uint8): cint {.
    importc: "SDL_SetSurfaceColorMod", raises: [], tags: [], forbids: [].}
+ src/sdl2.nim: proc getColorMod(texture: TexturePtr; r, g, b: var uint8): SDL_Return {.
    importc: "SDL_GetTextureColorMod", raises: [], tags: [], forbids: [].}
+ src/sdl2.nim: proc getColorMod(surface: SurfacePtr; r, g, b: var uint8): cint {.
    importc: "SDL_GetSurfaceColorMod", raises: [], tags: [], forbids: [].}
+ src/sdl2.nim: proc setAlphaMod(texture: TexturePtr; alpha: uint8): SDL_Return {.
    importc: "SDL_SetTextureAlphaMod", discardable, raises: [], tags: [],
    forbids: [].}
+ src/sdl2.nim: proc setAlphaMod(surface: SurfacePtr; alpha: uint8): cint {.
    importc: "SDL_SetSurfaceAlphaMod", raises: [], tags: [], forbids: [].}
+ src/sdl2.nim: proc getAlphaMod(texture: TexturePtr; alpha: var uint8): SDL_Return {.
    importc: "SDL_GetTextureAlphaMod", discardable, raises: [], tags: [],
    forbids: [].}
+ src/sdl2.nim: proc getAlphaMod(surface: SurfacePtr; alpha: var uint8): cint {.
    importc: "SDL_GetSurfaceAlphaMod", raises: [], tags: [], forbids: [].}
+ src/sdl2.nim: proc setBlendMode(texture: TexturePtr; blendMode: BlendMode): SDL_Return {.
    importc: "SDL_SetTextureBlendMode", discardable, raises: [], tags: [],
    forbids: [].}
+ src/sdl2.nim: proc setBlendMode(surface: SurfacePtr; blendMode: BlendMode): cint {.
    importc: "SDL_SetSurfaceBlendMode", raises: [], tags: [], forbids: [].}
+ src/sdl2.nim: proc getBlendMode(texture: TexturePtr; blendMode: var BlendMode): SDL_Return {.
    importc: "SDL_GetTextureBlendMode", discardable, raises: [], tags: [],
    forbids: [].}
+ src/sdl2.nim: proc getBlendMode(surface: SurfacePtr; blendMode: ptr BlendMode): cint {.
    importc: "SDL_GetSurfaceBlendMode", raises: [], tags: [], forbids: [].}
+ src/sdl2.nim: proc update(texture: TexturePtr; rect: ptr Rect; pixels: pointer; pitch: cint): SDL_Return {.
    importc: "SDL_UpdateTexture", discardable, raises: [], tags: [], forbids: [].}
+ src/sdl2.nim: proc updateYUV(texture: TexturePtr; rect: ptr Rect; Yplane: pointer;
               Ypitch: cint; Uplane: pointer; Upitch: cint; Vplane: pointer;
               Vpitch: cint): SDL_Return {.importc: "SDL_UpdateYUVTexture",
    discardable, raises: [], tags: [], forbids: [].}
+ src/sdl2.nim: proc lock(texture: TexturePtr; rect: ptr Rect; pixels: ptr pointer;
          pitch: ptr cint): SDL_Return {.importc: "SDL_LockTexture",
    discardable, raises: [], tags: [], forbids: [].}
+ src/sdl2.nim: proc lock(surface: SurfacePtr): cint {.importc: "SDL_LockSurface", raises: [],
                                       tags: [], forbids: [].}
+ src/sdl2.nim: proc unlock(texture: TexturePtr) {.importc: "SDL_UnlockTexture", raises: [],
                                   tags: [], forbids: [].}
+ src/sdl2.nim: proc unlock(surface: SurfacePtr) {.importc: "SDL_UnlockSurface", raises: [],
                                   tags: [], forbids: [].}
+ src/sdl2.nim: proc drawPointF(renderer: RendererPtr; x, y: cfloat): SDL_Return {.
    importc: "SDL_RenderDrawPointF", discardable, raises: [], tags: [],
    forbids: [].}
+ src/sdl2.nim: proc drawPointsF(renderer: RendererPtr; points: ptr PointF; count: cint): SDL_Return {.
    importc: "SDL_RenderDrawPointsF", discardable, raises: [], tags: [],
    forbids: [].}
+ src/sdl2.nim: proc drawLineF(renderer: RendererPtr; x1, y1, x2, y2: cfloat): SDL_Return {.
    importc: "SDL_RenderDrawLineF", discardable, raises: [], tags: [],
    forbids: [].}
+ src/sdl2.nim: proc drawLinesF(renderer: RendererPtr; points: ptr PointF; count: cint): SDL_Return {.
    importc: "SDL_RenderDrawLinesF", discardable, raises: [], tags: [],
    forbids: [].}
+ src/sdl2.nim: proc drawRectF(renderer: RendererPtr; rect: var RectF): SDL_Return {.
    importc: "SDL_RenderDrawRectF", discardable, raises: [], tags: [],
    forbids: [].}
+ src/sdl2.nim: proc drawRectF(renderer: RendererPtr; rect: ptr RectF = nil): SDL_Return {.
    importc: "SDL_RenderDrawRectF", discardable, raises: [], tags: [],
    forbids: [].}
+ src/sdl2.nim: proc drawRectsF(renderer: RendererPtr; rects: ptr RectF; count: cint): SDL_Return {.
    importc: "SDL_RenderDrawRectsF", raises: [], tags: [], forbids: [].}
+ src/sdl2.nim: proc fillRectF(renderer: RendererPtr; rect: var RectF): SDL_Return {.
    importc: "SDL_RenderFillRectF", discardable, raises: [], tags: [],
    forbids: [].}
+ src/sdl2.nim: proc fillRectF(renderer: RendererPtr; rect: ptr RectF = nil): SDL_Return {.
    importc: "SDL_RenderFillRectF", discardable, raises: [], tags: [],
    forbids: [].}
+ src/sdl2.nim: proc fillRectsF(renderer: RendererPtr; rects: ptr RectF; count: cint): SDL_Return {.
    importc: "SDL_RenderFillRectsF", discardable, raises: [], tags: [],
    forbids: [].}
+ src/sdl2.nim: proc copyF(renderer: RendererPtr; texture: TexturePtr; srcrect: ptr Rect;
           dstrect: ptr RectF): SDL_Return {.importc: "SDL_RenderCopyF",
    discardable, raises: [], tags: [], forbids: [].}
+ src/sdl2.nim: proc copyExF(renderer: RendererPtr; texture: TexturePtr; srcrect: ptr Rect;
             dstrect: var RectF; angle: cdouble; center: ptr PointF;
             flip: RendererFlip = SDL_FLIP_NONE): SDL_Return {.
    importc: "SDL_RenderCopyExF", discardable, raises: [], tags: [], forbids: [].}
+ src/sdl2.nim: proc copyExF(renderer: RendererPtr; texture: TexturePtr; srcrect: ptr Rect;
             dstrect: ptr RectF; angle: cdouble; center: ptr PointF;
             flip: RendererFlip = SDL_FLIP_NONE): SDL_Return {.
    importc: "SDL_RenderCopyExF", discardable, raises: [], tags: [], forbids: [].}
+ src/sdl2.nim: proc createRGBSurfaceWithFormatFrom(pixels: pointer;
                                    width, height, depth, pitch: cint;
                                    format: uint32): SurfacePtr {.
    importc: "SDL_CreateRGBSurfaceWithFormatFrom", raises: [], tags: [],
    forbids: [].}
+ src/sdl2.nim: proc setPalette(surface: SurfacePtr; palette: ptr Palette): cint {.
    importc: "SDL_SetSurfacePalette", raises: [], tags: [], forbids: [].}
+ src/sdl2.nim: proc loadBMP(src: RWopsPtr; freesrc: cint): SurfacePtr {.
    importc: "SDL_LoadBMP_RW", raises: [], tags: [], forbids: [].}
+ src/sdl2.nim: proc convert(src: SurfacePtr; fmt: ptr PixelFormat; flags: cint): SurfacePtr {.
    importc: "SDL_ConvertSurface", raises: [], tags: [], forbids: [].}
+ src/sdl2.nim: proc convert(src: SurfacePtr; pixel_format, flags: uint32): SurfacePtr {.
    importc: "SDL_ConvertSurfaceFormat", raises: [], tags: [], forbids: [].}
+ src/sdl2.nim: proc show(window: WindowPtr) {.importc: "SDL_ShowWindow", raises: [], tags: [],
                               forbids: [].}
+ src/sdl2.nim: proc hide(window: WindowPtr) {.importc: "SDL_HideWindow", raises: [], tags: [],
                               forbids: [].}
+ src/sdl2.nim: proc maximize(window: WindowPtr) {.importc: "SDL_MaximizeWindow", raises: [],
                                   tags: [], forbids: [].}
+ src/sdl2.nim: proc minimize(window: WindowPtr) {.importc: "SDL_MinimizeWindow", raises: [],
                                   tags: [], forbids: [].}
+ src/sdl2.nim: proc restore(window: WindowPtr) {.importc: "SDL_RestoreWindow", raises: [],
                                  tags: [], forbids: [].}
+ src/sdl2.nim: proc warpMouse(window: WindowPtr; x, y: cint) {.
    importc: "SDL_WarpMouseInWindow", raises: [], tags: [], forbids: [].}
+ src/sdl2.nim: proc rectf(x, y: cfloat; w = cfloat(0); h = cfloat(0)): RectF {.raises: [],
    tags: [], forbids: [].}
+ src/sdl2.nim: proc pointf[T: SomeNumber](x, y: T): PointF
```
