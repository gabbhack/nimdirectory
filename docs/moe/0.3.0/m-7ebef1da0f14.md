# moepkg/movement — moe 0.3.0

[Version index](https://nimble.eu.org/docs/moe/0.3.0/index.md) · [Source](https://github.com/fox0430/moe/blob/b246c84fe533d81ecfaab8d3dfccadecef22a2df/src/moepkg/movement.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## proc keyLeft

[Source](https://github.com/fox0430/moe/blob/b246c84fe533d81ecfaab8d3dfccadecef22a2df/src/moepkg/movement.nim#L6) · [Declaration](https://nimble.eu.org/docs/moe/0.3.0/m-7ebef1da0f14.html#s-d73a353420d0)

```nim
proc keyLeft(windowNode: var WindowNode)
```

## proc keyRight

[Source](https://github.com/fox0430/moe/blob/b246c84fe533d81ecfaab8d3dfccadecef22a2df/src/moepkg/movement.nim#L12) · [Declaration](https://nimble.eu.org/docs/moe/0.3.0/m-7ebef1da0f14.html#s-d84fca9b2353)

```nim
proc keyRight(bufStatus: var BufferStatus, windowNode: var WindowNode)
```

## proc keyUp

[Source](https://github.com/fox0430/moe/blob/b246c84fe533d81ecfaab8d3dfccadecef22a2df/src/moepkg/movement.nim#L22) · [Declaration](https://nimble.eu.org/docs/moe/0.3.0/m-7ebef1da0f14.html#s-c300939bc47a)

```nim
proc keyUp(bufStatus: var BufferStatus, windowNode: var WindowNode)
```

## proc keyDown

[Source](https://github.com/fox0430/moe/blob/b246c84fe533d81ecfaab8d3dfccadecef22a2df/src/moepkg/movement.nim#L31) · [Declaration](https://nimble.eu.org/docs/moe/0.3.0/m-7ebef1da0f14.html#s-ecabd5d9d086)

```nim
proc keyDown(bufStatus: var BufferStatus, windowNode: var WindowNode)
```

## proc getFirstNonBlankOfLine

[Source](https://github.com/fox0430/moe/blob/b246c84fe533d81ecfaab8d3dfccadecef22a2df/src/moepkg/movement.nim#L40) · [Declaration](https://nimble.eu.org/docs/moe/0.3.0/m-7ebef1da0f14.html#s-be93d40b664e)

```nim
proc getFirstNonBlankOfLine(bufStatus: BufferStatus, windowNode: WindowNode): int
```

## proc getFirstNonBlankOfLineOrLastColumn

[Source](https://github.com/fox0430/moe/blob/b246c84fe533d81ecfaab8d3dfccadecef22a2df/src/moepkg/movement.nim#L50) · [Declaration](https://nimble.eu.org/docs/moe/0.3.0/m-7ebef1da0f14.html#s-6236d333bc97)

```nim
proc getFirstNonBlankOfLineOrLastColumn(bufStatus  : BufferStatus, windowNode : WindowNode): int
```

## proc getFirstNonBlankOfLineOrFirstColumn

[Source](https://github.com/fox0430/moe/blob/b246c84fe533d81ecfaab8d3dfccadecef22a2df/src/moepkg/movement.nim#L57) · [Declaration](https://nimble.eu.org/docs/moe/0.3.0/m-7ebef1da0f14.html#s-1f6ef1208d58)

```nim
proc getFirstNonBlankOfLineOrFirstColumn(bufStatus  : BufferStatus, windowNode : WindowNode): int
```

## proc getLastNonBlankOfLine

[Source](https://github.com/fox0430/moe/blob/b246c84fe533d81ecfaab8d3dfccadecef22a2df/src/moepkg/movement.nim#L63) · [Declaration](https://nimble.eu.org/docs/moe/0.3.0/m-7ebef1da0f14.html#s-a470268fcce9)

```nim
proc getLastNonBlankOfLine(bufStatus: BufferStatus, windowNode: WindowNode): Natural
```

## proc moveToFirstNonBlankOfLine

[Source](https://github.com/fox0430/moe/blob/b246c84fe533d81ecfaab8d3dfccadecef22a2df/src/moepkg/movement.nim#L71) · [Declaration](https://nimble.eu.org/docs/moe/0.3.0/m-7ebef1da0f14.html#s-f8d2ac992f8d)

```nim
proc moveToFirstNonBlankOfLine(bufStatus: var BufferStatus, windowNode: var WindowNode)
```

## proc moveToLastNonBlankOfLine

[Source](https://github.com/fox0430/moe/blob/b246c84fe533d81ecfaab8d3dfccadecef22a2df/src/moepkg/movement.nim#L79) · [Declaration](https://nimble.eu.org/docs/moe/0.3.0/m-7ebef1da0f14.html#s-a4fdc41e59d9)

```nim
proc moveToLastNonBlankOfLine(bufStatus: var BufferStatus, windowNode: var WindowNode)
```

## proc moveToFirstOfLine

[Source](https://github.com/fox0430/moe/blob/b246c84fe533d81ecfaab8d3dfccadecef22a2df/src/moepkg/movement.nim#L85) · [Declaration](https://nimble.eu.org/docs/moe/0.3.0/m-7ebef1da0f14.html#s-0f5597f3d6cc)

```nim
proc moveToFirstOfLine(windowNode: var WindowNode)
```

## proc moveToLastOfLine

[Source](https://github.com/fox0430/moe/blob/b246c84fe533d81ecfaab8d3dfccadecef22a2df/src/moepkg/movement.nim#L89) · [Declaration](https://nimble.eu.org/docs/moe/0.3.0/m-7ebef1da0f14.html#s-e940279a1a65)

```nim
proc moveToLastOfLine(bufStatus: var BufferStatus, windowNode: var WindowNode)
```

## proc moveToFirstOfPreviousLine

[Source](https://github.com/fox0430/moe/blob/b246c84fe533d81ecfaab8d3dfccadecef22a2df/src/moepkg/movement.nim#L100) · [Declaration](https://nimble.eu.org/docs/moe/0.3.0/m-7ebef1da0f14.html#s-bd2c12c1d3f2)

```nim
proc moveToFirstOfPreviousLine(bufStatus: var BufferStatus, windowNode: var WindowNode)
```

## proc moveToFirstOfNextLine

[Source](https://github.com/fox0430/moe/blob/b246c84fe533d81ecfaab8d3dfccadecef22a2df/src/moepkg/movement.nim#L107) · [Declaration](https://nimble.eu.org/docs/moe/0.3.0/m-7ebef1da0f14.html#s-8f5171c67ccd)

```nim
proc moveToFirstOfNextLine(bufStatus: var BufferStatus, windowNode: var WindowNode)
```

## proc jumpLine

[Source](https://github.com/fox0430/moe/blob/b246c84fe533d81ecfaab8d3dfccadecef22a2df/src/moepkg/movement.nim#L114) · [Declaration](https://nimble.eu.org/docs/moe/0.3.0/m-7ebef1da0f14.html#s-fe6e954125f4)

```nim
proc jumpLine(status: var EditorStatus, destination: int)
```

## proc findNextBlankLine

[Source](https://github.com/fox0430/moe/blob/b246c84fe533d81ecfaab8d3dfccadecef22a2df/src/moepkg/movement.nim#L134) · [Declaration](https://nimble.eu.org/docs/moe/0.3.0/m-7ebef1da0f14.html#s-0134d1ffcc3b)

```nim
proc findNextBlankLine(bufStatus: BufferStatus, currentLine: int): int
```

## proc findPreviousBlankLine

[Source](https://github.com/fox0430/moe/blob/b246c84fe533d81ecfaab8d3dfccadecef22a2df/src/moepkg/movement.nim#L148) · [Declaration](https://nimble.eu.org/docs/moe/0.3.0/m-7ebef1da0f14.html#s-4777dc4c216f)

```nim
proc findPreviousBlankLine(bufStatus: BufferStatus, currentLine: int): int
```

## proc moveToNextBlankLine

[Source](https://github.com/fox0430/moe/blob/b246c84fe533d81ecfaab8d3dfccadecef22a2df/src/moepkg/movement.nim#L162) · [Declaration](https://nimble.eu.org/docs/moe/0.3.0/m-7ebef1da0f14.html#s-3c212317c89b)

```nim
proc moveToNextBlankLine(status: var EditorStatus)
```

## proc moveToPreviousBlankLine

[Source](https://github.com/fox0430/moe/blob/b246c84fe533d81ecfaab8d3dfccadecef22a2df/src/moepkg/movement.nim#L168) · [Declaration](https://nimble.eu.org/docs/moe/0.3.0/m-7ebef1da0f14.html#s-b16c0bdc8e58)

```nim
proc moveToPreviousBlankLine(status: var EditorStatus)
```

## proc moveToFirstLine

[Source](https://github.com/fox0430/moe/blob/b246c84fe533d81ecfaab8d3dfccadecef22a2df/src/moepkg/movement.nim#L174) · [Declaration](https://nimble.eu.org/docs/moe/0.3.0/m-7ebef1da0f14.html#s-67482e51dbdf)

```nim
proc moveToFirstLine(status: var EditorStatus) {.inline.}
```

## proc moveToLastLine

[Source](https://github.com/fox0430/moe/blob/b246c84fe533d81ecfaab8d3dfccadecef22a2df/src/moepkg/movement.nim#L176) · [Declaration](https://nimble.eu.org/docs/moe/0.3.0/m-7ebef1da0f14.html#s-31bdb95bdcd7)

```nim
proc moveToLastLine(status: var EditorStatus)
```

## proc pageUp

[Source](https://github.com/fox0430/moe/blob/b246c84fe533d81ecfaab8d3dfccadecef22a2df/src/moepkg/movement.nim#L202) · [Declaration](https://nimble.eu.org/docs/moe/0.3.0/m-7ebef1da0f14.html#s-e425ec593189)

```nim
proc pageUp(status: var EditorStatus)
```

## proc halfPageUp

[Source](https://github.com/fox0430/moe/blob/b246c84fe533d81ecfaab8d3dfccadecef22a2df/src/moepkg/movement.nim#L205) · [Declaration](https://nimble.eu.org/docs/moe/0.3.0/m-7ebef1da0f14.html#s-e1eb1bc1e1ce)

```nim
proc halfPageUp(status: var EditorStatus)
```

## proc pageDown

[Source](https://github.com/fox0430/moe/blob/b246c84fe533d81ecfaab8d3dfccadecef22a2df/src/moepkg/movement.nim#L240) · [Declaration](https://nimble.eu.org/docs/moe/0.3.0/m-7ebef1da0f14.html#s-f4821d7ff14b)

```nim
proc pageDown(status: var EditorStatus)
```

## proc halfPageDown

[Source](https://github.com/fox0430/moe/blob/b246c84fe533d81ecfaab8d3dfccadecef22a2df/src/moepkg/movement.nim#L243) · [Declaration](https://nimble.eu.org/docs/moe/0.3.0/m-7ebef1da0f14.html#s-c50bfd055687)

```nim
proc halfPageDown(status: var EditorStatus)
```

## proc moveToForwardWord

[Source](https://github.com/fox0430/moe/blob/b246c84fe533d81ecfaab8d3dfccadecef22a2df/src/moepkg/movement.nim#L246) · [Declaration](https://nimble.eu.org/docs/moe/0.3.0/m-7ebef1da0f14.html#s-99f7792b2461)

```nim
proc moveToForwardWord(bufStatus: var BufferStatus, windowNode: var WindowNode)
```

## proc moveToBackwardWord

[Source](https://github.com/fox0430/moe/blob/b246c84fe533d81ecfaab8d3dfccadecef22a2df/src/moepkg/movement.nim#L292) · [Declaration](https://nimble.eu.org/docs/moe/0.3.0/m-7ebef1da0f14.html#s-2af02b7c0e08)

```nim
proc moveToBackwardWord(bufStatus: var BufferStatus, windowNode: var WindowNode)
```

## proc moveToForwardEndOfWord

[Source](https://github.com/fox0430/moe/blob/b246c84fe533d81ecfaab8d3dfccadecef22a2df/src/moepkg/movement.nim#L326) · [Declaration](https://nimble.eu.org/docs/moe/0.3.0/m-7ebef1da0f14.html#s-af91d54decfc)

```nim
proc moveToForwardEndOfWord(bufStatus: var BufferStatus, windowNode: var WindowNode)
```

## proc moveCenterScreen

[Source](https://github.com/fox0430/moe/blob/b246c84fe533d81ecfaab8d3dfccadecef22a2df/src/moepkg/movement.nim#L374) · [Declaration](https://nimble.eu.org/docs/moe/0.3.0/m-7ebef1da0f14.html#s-98172da70bae)

```nim
proc moveCenterScreen(bufStatus: var BufferStatus, windowNode: WindowNode)
```

## proc scrollScreenTop

[Source](https://github.com/fox0430/moe/blob/b246c84fe533d81ecfaab8d3dfccadecef22a2df/src/moepkg/movement.nim#L384) · [Declaration](https://nimble.eu.org/docs/moe/0.3.0/m-7ebef1da0f14.html#s-30ca7884f831)

```nim
proc scrollScreenTop(bufStatus: var BufferStatus, windowNode: var WindowNode) {.inline.}
```

## proc scrollScreenBottom

[Source](https://github.com/fox0430/moe/blob/b246c84fe533d81ecfaab8d3dfccadecef22a2df/src/moepkg/movement.nim#L390) · [Declaration](https://nimble.eu.org/docs/moe/0.3.0/m-7ebef1da0f14.html#s-147a4f378a64)

```nim
proc scrollScreenBottom(bufStatus: var BufferStatus, windowNode: WindowNode)
```
