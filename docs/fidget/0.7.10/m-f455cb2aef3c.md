# fidget/htmlbackend — fidget 0.7.10

[Version index](https://nimble.eu.org/docs/fidget/0.7.10/index.md) · [Source](https://github.com/treeform/fidget/blob/ccbf6169686ce99c02d09c66e59a905de793d554/src/fidget/htmlbackend.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type PerfCounter

[Source](https://github.com/treeform/fidget/blob/ccbf6169686ce99c02d09c66e59a905de793d554/src/fidget/htmlbackend.nim#L21) · [Declaration](https://nimble.eu.org/docs/fidget/0.7.10/m-f455cb2aef3c.html#s-8e4b492f6365)

```nim
type PerfCounter = object
  drawMain*: float
  numLowLevelCalls*: int
```

## var rootDomNode

[Source](https://github.com/treeform/fidget/blob/ccbf6169686ce99c02d09c66e59a905de793d554/src/fidget/htmlbackend.nim#L29) · [Declaration](https://nimble.eu.org/docs/fidget/0.7.10/m-f455cb2aef3c.html#s-5c7874c09bfa)

```nim
var rootDomNode: Element
```

## var canvasNode

[Source](https://github.com/treeform/fidget/blob/ccbf6169686ce99c02d09c66e59a905de793d554/src/fidget/htmlbackend.nim#L30) · [Declaration](https://nimble.eu.org/docs/fidget/0.7.10/m-f455cb2aef3c.html#s-57eec9d3cd95)

```nim
var canvasNode: Element
```

## var ctx

[Source](https://github.com/treeform/fidget/blob/ccbf6169686ce99c02d09c66e59a905de793d554/src/fidget/htmlbackend.nim#L31) · [Declaration](https://nimble.eu.org/docs/fidget/0.7.10/m-f455cb2aef3c.html#s-e9b16615b52e)

```nim
var ctx: CanvasRenderingContext2D
```

## var forceTextReLayout

[Source](https://github.com/treeform/fidget/blob/ccbf6169686ce99c02d09c66e59a905de793d554/src/fidget/htmlbackend.nim#L33) · [Declaration](https://nimble.eu.org/docs/fidget/0.7.10/m-f455cb2aef3c.html#s-a219cbbdcb57)

```nim
var forceTextReLayout: bool
```

## var perf

[Source](https://github.com/treeform/fidget/blob/ccbf6169686ce99c02d09c66e59a905de793d554/src/fidget/htmlbackend.nim#L35) · [Declaration](https://nimble.eu.org/docs/fidget/0.7.10/m-f455cb2aef3c.html#s-f800bc182f33)

```nim
var perf: PerfCounter
```

## proc focus

[Source](https://github.com/treeform/fidget/blob/ccbf6169686ce99c02d09c66e59a905de793d554/src/fidget/htmlbackend.nim#L44) · [Declaration](https://nimble.eu.org/docs/fidget/0.7.10/m-f455cb2aef3c.html#s-28d1e9a04df1)

```nim
proc focus(keyboard: Keyboard, node: Node)
```

```text
uses JS events
```

## proc unFocus

[Source](https://github.com/treeform/fidget/blob/ccbf6169686ce99c02d09c66e59a905de793d554/src/fidget/htmlbackend.nim#L48) · [Declaration](https://nimble.eu.org/docs/fidget/0.7.10/m-f455cb2aef3c.html#s-0b6e95d609bc)

```nim
proc unFocus(keyboard: Keyboard, node: Node)
```

```text
uses JS events
```

## proc removeTextSelection

[Source](https://github.com/treeform/fidget/blob/ccbf6169686ce99c02d09c66e59a905de793d554/src/fidget/htmlbackend.nim#L56) · [Declaration](https://nimble.eu.org/docs/fidget/0.7.10/m-f455cb2aef3c.html#s-b56be602b648)

```nim
proc removeTextSelection() {.exportc.}
```

## proc computeTextBox

[Source](https://github.com/treeform/fidget/blob/ccbf6169686ce99c02d09c66e59a905de793d554/src/fidget/htmlbackend.nim#L62) · [Declaration](https://nimble.eu.org/docs/fidget/0.7.10/m-f455cb2aef3c.html#s-385d933885e3)

```nim
proc computeTextBox( text: string, width: float, fontName: string, fontSize: float, fontWeight: float, lineHeight: float, ): Vec2
```

```text
Give text, font and a width of the box, compute how far the
text will fill down the hight of the box.
```

## type TextMetrics

[Source](https://github.com/treeform/fidget/blob/ccbf6169686ce99c02d09c66e59a905de793d554/src/fidget/htmlbackend.nim#L107) · [Declaration](https://nimble.eu.org/docs/fidget/0.7.10/m-f455cb2aef3c.html#s-042c6974c88a)

```nim
type TextMetrics {.importc.} = ref object
  actualBoundingBoxAscent*: float
  actualBoundingBoxDescent*: float
  actualBoundingBoxLeft*: float
  actualBoundingBoxRight*: float
  alphabeticBaseline*: float
  emHeightAscent*: float
  emHeightDescent*: float
  fontBoundingBoxAscent*: float
  fontBoundingBoxDescent*: float
  hangingBaseline*: float
  ideographicBaseline*: float
```

## proc getBaseLine

[Source](https://github.com/treeform/fidget/blob/ccbf6169686ce99c02d09c66e59a905de793d554/src/fidget/htmlbackend.nim#L127) · [Declaration](https://nimble.eu.org/docs/fidget/0.7.10/m-f455cb2aef3c.html#s-8591d578a5ea)

```nim
proc getBaseLine( fontName: string, fontSize: float, fontWeight: float, ): float
```

## proc remove

[Source](https://github.com/treeform/fidget/blob/ccbf6169686ce99c02d09c66e59a905de793d554/src/fidget/htmlbackend.nim#L174) · [Declaration](https://nimble.eu.org/docs/fidget/0.7.10/m-f455cb2aef3c.html#s-170fb23bccad)

```nim
proc remove(element: Element)
```

## proc remove

[Source](https://github.com/treeform/fidget/blob/ccbf6169686ce99c02d09c66e59a905de793d554/src/fidget/htmlbackend.nim#L177) · [Declaration](https://nimble.eu.org/docs/fidget/0.7.10/m-f455cb2aef3c.html#s-72b03fd663dc)

```nim
proc remove(node: Node)
```

```text
Removes non needed HTML elements right before node is removed.
```

## proc removeExtraChildren

[Source](https://github.com/treeform/fidget/blob/ccbf6169686ce99c02d09c66e59a905de793d554/src/fidget/htmlbackend.nim#L188) · [Declaration](https://nimble.eu.org/docs/fidget/0.7.10/m-f455cb2aef3c.html#s-e5a4d3c5233f)

```nim
proc removeExtraChildren(node: Node)
```

```text
Deal with removed nodes.
```

## proc draw

[Source](https://github.com/treeform/fidget/blob/ccbf6169686ce99c02d09c66e59a905de793d554/src/fidget/htmlbackend.nim#L195) · [Declaration](https://nimble.eu.org/docs/fidget/0.7.10/m-f455cb2aef3c.html#s-c5364d1f6ebc)

```nim
proc draw(index: int, node: Node, parent: Node)
```

```text
Draws the node (diffs HTML elements).
```

## proc refresh

[Source](https://github.com/treeform/fidget/blob/ccbf6169686ce99c02d09c66e59a905de793d554/src/fidget/htmlbackend.nim#L487) · [Declaration](https://nimble.eu.org/docs/fidget/0.7.10/m-f455cb2aef3c.html#s-4db159c0004d)

```nim
proc refresh()
```

## proc startFidget

[Source](https://github.com/treeform/fidget/blob/ccbf6169686ce99c02d09c66e59a905de793d554/src/fidget/htmlbackend.nim#L492) · [Declaration](https://nimble.eu.org/docs/fidget/0.7.10/m-f455cb2aef3c.html#s-82c6890bdd82)

```nim
proc startFidget(draw: proc(), load: proc() = nil, w = 0, h = 0)
```

```text
Start the HTML backend
NOTE: returns instantly!
```

## proc openBrowser

[Source](https://github.com/treeform/fidget/blob/ccbf6169686ce99c02d09c66e59a905de793d554/src/fidget/htmlbackend.nim#L653) · [Declaration](https://nimble.eu.org/docs/fidget/0.7.10/m-f455cb2aef3c.html#s-ff6764f526d5)

```nim
proc openBrowser(url: string)
```

```text
Opens a URL in a browser
```

## proc openBrowserWithText

[Source](https://github.com/treeform/fidget/blob/ccbf6169686ce99c02d09c66e59a905de793d554/src/fidget/htmlbackend.nim#L657) · [Declaration](https://nimble.eu.org/docs/fidget/0.7.10/m-f455cb2aef3c.html#s-d85c1cbba58b)

```nim
proc openBrowserWithText(text: string)
```

```text
Opens a URL in a browser
```

## proc getTitle

[Source](https://github.com/treeform/fidget/blob/ccbf6169686ce99c02d09c66e59a905de793d554/src/fidget/htmlbackend.nim#L663) · [Declaration](https://nimble.eu.org/docs/fidget/0.7.10/m-f455cb2aef3c.html#s-0c2ef2abb70c)

```nim
proc getTitle(): string
```

```text
Gets window title
```

## proc setTitle

[Source](https://github.com/treeform/fidget/blob/ccbf6169686ce99c02d09c66e59a905de793d554/src/fidget/htmlbackend.nim#L667) · [Declaration](https://nimble.eu.org/docs/fidget/0.7.10/m-f455cb2aef3c.html#s-aa5b4d1fff20)

```nim
proc setTitle(title: string)
```

```text
Sets window title
```

## proc getUrl

[Source](https://github.com/treeform/fidget/blob/ccbf6169686ce99c02d09c66e59a905de793d554/src/fidget/htmlbackend.nim#L673) · [Declaration](https://nimble.eu.org/docs/fidget/0.7.10/m-f455cb2aef3c.html#s-9b6d972851b8)

```nim
proc getUrl(): string
```

```text
Gets the current URL
```

## proc setUrl

[Source](https://github.com/treeform/fidget/blob/ccbf6169686ce99c02d09c66e59a905de793d554/src/fidget/htmlbackend.nim#L679) · [Declaration](https://nimble.eu.org/docs/fidget/0.7.10/m-f455cb2aef3c.html#s-b3aaaaff3594)

```nim
proc setUrl(url: string, scrollToTop = true)
```

```text
Goes to a new URL, inserts it into history so that back button works.
Also scrolls to the top of the page to mimic how an HTML reload would look.
```

## proc loadFont

[Source](https://github.com/treeform/fidget/blob/ccbf6169686ce99c02d09c66e59a905de793d554/src/fidget/htmlbackend.nim#L689) · [Declaration](https://nimble.eu.org/docs/fidget/0.7.10/m-f455cb2aef3c.html#s-8a2d6db5cc37)

```nim
proc loadFont(name: string, pathOrUrl: string)
```

```text
Loads a font.
```

## proc setItem

[Source](https://github.com/treeform/fidget/blob/ccbf6169686ce99c02d09c66e59a905de793d554/src/fidget/htmlbackend.nim#L695) · [Declaration](https://nimble.eu.org/docs/fidget/0.7.10/m-f455cb2aef3c.html#s-09601e467750)

```nim
proc setItem(key, value: string)
```

```text
Saves value into local storage or file.
```

## proc getItem

[Source](https://github.com/treeform/fidget/blob/ccbf6169686ce99c02d09c66e59a905de793d554/src/fidget/htmlbackend.nim#L699) · [Declaration](https://nimble.eu.org/docs/fidget/0.7.10/m-f455cb2aef3c.html#s-b1e298a54661)

```nim
proc getItem(key: string): string
```

```text
Gets a value into local storage or file.
```

## proc loadGoogleFontUrl

[Source](https://github.com/treeform/fidget/blob/ccbf6169686ce99c02d09c66e59a905de793d554/src/fidget/htmlbackend.nim#L703) · [Declaration](https://nimble.eu.org/docs/fidget/0.7.10/m-f455cb2aef3c.html#s-38373a7ffa34)

```nim
proc loadGoogleFontUrl(url: string)
```

## proc setWindowBounds

[Source](https://github.com/treeform/fidget/blob/ccbf6169686ce99c02d09c66e59a905de793d554/src/fidget/htmlbackend.nim#L709) · [Declaration](https://nimble.eu.org/docs/fidget/0.7.10/m-f455cb2aef3c.html#s-3b111933fbd8)

```nim
proc setWindowBounds(min, max: Vec2)
```

```text
setWindowBounds does not work in JS mode.
```

## proc httpGet

[Source](https://github.com/treeform/fidget/blob/ccbf6169686ce99c02d09c66e59a905de793d554/src/fidget/htmlbackend.nim#L713) · [Declaration](https://nimble.eu.org/docs/fidget/0.7.10/m-f455cb2aef3c.html#s-36a00ee57afb)

```nim
proc httpGet(url: string): HttpCall
```
