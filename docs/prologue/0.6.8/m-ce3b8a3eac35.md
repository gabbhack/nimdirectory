# prologue/core/route — prologue 0.6.8

[Version index](https://nimble.eu.org/docs/prologue/0.6.8/index.md) · [Source](https://github.com/planety/prologue/blob/406b076284d2edc9379bd7eb0510648050341b7c/src/prologue/core/route.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type UrlPattern

[Source](https://github.com/planety/prologue/blob/406b076284d2edc9379bd7eb0510648050341b7c/src/prologue/core/route.nim#L43) · [Declaration](https://nimble.eu.org/docs/prologue/0.6.8/m-ce3b8a3eac35.html#s-147e47526a9b)

```nim
type UrlPattern = tuple
```

## func initPath

[Source](https://github.com/planety/prologue/blob/406b076284d2edc9379bd7eb0510648050341b7c/src/prologue/core/route.nim#L51) · [Declaration](https://nimble.eu.org/docs/prologue/0.6.8/m-ce3b8a3eac35.html#s-ab2cf9c049ef)

```nim
func initPath(route: string, httpMethod = HttpGet): Path {.inline.}
```

## func initRePath

[Source](https://github.com/planety/prologue/blob/406b076284d2edc9379bd7eb0510648050341b7c/src/prologue/core/route.nim#L54) · [Declaration](https://nimble.eu.org/docs/prologue/0.6.8/m-ce3b8a3eac35.html#s-31413dbb3aae)

```nim
func initRePath(route: Regex, httpMethod = HttpGet): RePath {.inline.}
```

## func pattern

[Source](https://github.com/planety/prologue/blob/406b076284d2edc9379bd7eb0510648050341b7c/src/prologue/core/route.nim#L57) · [Declaration](https://nimble.eu.org/docs/prologue/0.6.8/m-ce3b8a3eac35.html#s-464c00d856f7)

```nim
func pattern(route: string, handler: HandlerAsync, httpMethod = HttpGet, name = "", middlewares: openArray[HandlerAsync] = @[]
```

## func pattern

[Source](https://github.com/planety/prologue/blob/406b076284d2edc9379bd7eb0510648050341b7c/src/prologue/core/route.nim#L62) · [Declaration](https://nimble.eu.org/docs/prologue/0.6.8/m-ce3b8a3eac35.html#s-bb31c13f74a7)

```nim
func pattern(route: string, handler: HandlerAsync, httpMethod: openArray[HttpMethod], name = "", middlewares: openArray[HandlerAsync] = @[]
```

## func hash

[Source](https://github.com/planety/prologue/blob/406b076284d2edc9379bd7eb0510648050341b7c/src/prologue/core/route.nim#L68) · [Declaration](https://nimble.eu.org/docs/prologue/0.6.8/m-ce3b8a3eac35.html#s-16f6d1cea722)

```nim
func hash(x: Path): Hash {.inline.}
```

## func newReRouter

[Source](https://github.com/planety/prologue/blob/406b076284d2edc9379bd7eb0510648050341b7c/src/prologue/core/route.nim#L74) · [Declaration](https://nimble.eu.org/docs/prologue/0.6.8/m-ce3b8a3eac35.html#s-5b13d67a4df8)

```nim
func newReRouter(): ReRouter {.inline.}
```

## func add

[Source](https://github.com/planety/prologue/blob/406b076284d2edc9379bd7eb0510648050341b7c/src/prologue/core/route.nim#L77) · [Declaration](https://nimble.eu.org/docs/prologue/0.6.8/m-ce3b8a3eac35.html#s-c132a5c81444)

```nim
func add(reRouter: var ReRouter, pairs: (RePath, PathHandler)) {.inline.}
```

## iterator items

[Source](https://github.com/planety/prologue/blob/406b076284d2edc9379bd7eb0510648050341b7c/src/prologue/core/route.nim#L80) · [Declaration](https://nimble.eu.org/docs/prologue/0.6.8/m-ce3b8a3eac35.html#s-05007167306d)

```nim
iterator items(reRouter: ReRouter): (RePath, PathHandler)
```

## func $

[Source](https://github.com/planety/prologue/blob/406b076284d2edc9379bd7eb0510648050341b7c/src/prologue/core/route.nim#L84) · [Declaration](https://nimble.eu.org/docs/prologue/0.6.8/m-ce3b8a3eac35.html#s-d50ac4fa1c81)

```nim
func `$`(piece: BasePatternNode): string
```

## func $

[Source](https://github.com/planety/prologue/blob/406b076284d2edc9379bd7eb0510648050341b7c/src/prologue/core/route.nim#L91) · [Declaration](https://nimble.eu.org/docs/prologue/0.6.8/m-ce3b8a3eac35.html#s-e351e1ef9fcb)

```nim
func `$`(node: PatternNode): string
```

## func printRoutingTree

[Source](https://github.com/planety/prologue/blob/406b076284d2edc9379bd7eb0510648050341b7c/src/prologue/core/route.nim#L117) · [Declaration](https://nimble.eu.org/docs/prologue/0.6.8/m-ce3b8a3eac35.html#s-d9e1fc41dc5b)

```nim
func printRoutingTree(router: Router)
```

```text
Prints the route.
```

## func newRouter

[Source](https://github.com/planety/prologue/blob/406b076284d2edc9379bd7eb0510648050341b7c/src/prologue/core/route.nim#L123) · [Declaration](https://nimble.eu.org/docs/prologue/0.6.8/m-ce3b8a3eac35.html#s-cafa9727e637)

```nim
func newRouter(): Router {.inline.}
```

```text
Creates a new ``Router`` instance.
```

## func newPathHandler

[Source](https://github.com/planety/prologue/blob/406b076284d2edc9379bd7eb0510648050341b7c/src/prologue/core/route.nim#L351) · [Declaration](https://nimble.eu.org/docs/prologue/0.6.8/m-ce3b8a3eac35.html#s-fe3f8323437d)

```nim
func newPathHandler(handler: HandlerAsync, middlewares: seq[HandlerAsync]): PathHandler {.inline.}
```

## func addRoute

[Source](https://github.com/planety/prologue/blob/406b076284d2edc9379bd7eb0510648050341b7c/src/prologue/core/route.nim#L354) · [Declaration](https://nimble.eu.org/docs/prologue/0.6.8/m-ce3b8a3eac35.html#s-1044d3fcad32)

```nim
func addRoute( router: Router, route: string, httpMethod: HttpMethod, handler: HandlerAsync, middlewares: seq[HandlerAsync]
```

## func compress

[Source](https://github.com/planety/prologue/blob/406b076284d2edc9379bd7eb0510648050341b7c/src/prologue/core/route.nim#L394) · [Declaration](https://nimble.eu.org/docs/prologue/0.6.8/m-ce3b8a3eac35.html#s-5c527b713601)

```nim
func compress(router: Router)
```

```text
Compresses the entire contents of the given ``Router``. Successive calls will recompress, but may not be efficient, so use this only when mapping is complete for the best effect
```

## func findHandler

[Source](https://github.com/planety/prologue/blob/406b076284d2edc9379bd7eb0510648050341b7c/src/prologue/core/route.nim#L470) · [Declaration](https://nimble.eu.org/docs/prologue/0.6.8/m-ce3b8a3eac35.html#s-081ba81d68c6)

```nim
func findHandler( ctx: Context, reqMethod: HttpMethod, path: string
```

## func stripRoute

[Source](https://github.com/planety/prologue/blob/406b076284d2edc9379bd7eb0510648050341b7c/src/prologue/core/route.nim#L478) · [Declaration](https://nimble.eu.org/docs/prologue/0.6.8/m-ce3b8a3eac35.html#s-cb44d31b9245)

```nim
func stripRoute(route: string): string {.inline.}
```

## func findHandler

[Source](https://github.com/planety/prologue/blob/406b076284d2edc9379bd7eb0510648050341b7c/src/prologue/core/route.nim#L485) · [Declaration](https://nimble.eu.org/docs/prologue/0.6.8/m-ce3b8a3eac35.html#s-bb1abd49530d)

```nim
func findHandler(ctx: Context): PathHandler {.inline.}
```

```text
fixed route -> params route -> regex route
Follow the order of addition.
```
