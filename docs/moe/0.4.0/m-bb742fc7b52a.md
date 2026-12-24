# moepkg/exmodeutils — moe 0.4.0

[Version index](https://nimble.eu.org/docs/moe/0.4.0/index.md) · [Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/exmodeutils.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type ArgsType

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/exmodeutils.nim#L25) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-bb742fc7b52a.html#s-443242beb04d)

```nim
type ArgsType {.pure.} = enum
```

## type ExCommandInfo

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/exmodeutils.nim#L33) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-bb742fc7b52a.html#s-c8c0f18a6464)

```nim
type ExCommandInfo = object
  command*: string
  description*: string
  argsType*: ArgsType
```

## type ReplaceCommandInfo

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/exmodeutils.nim#L38) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-bb742fc7b52a.html#s-4c54adc69abc)

```nim
type ReplaceCommandInfo = tuple[sub, by: Runes, isGlobal: bool]
```

## const ExCommandInfoList

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/exmodeutils.nim#L40) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-bb742fc7b52a.html#s-16e531003de8)

```nim
const ExCommandInfoList = [
```

## proc noArgsCommandList

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/exmodeutils.nim#L331) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-bb742fc7b52a.html#s-cf6cdf27aa40)

```nim
proc noArgsCommandList(): seq[Runes] {.compileTime.}
```

## proc toggleArgsCommandList

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/exmodeutils.nim#L334) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-bb742fc7b52a.html#s-ed872e66a0db)

```nim
proc toggleArgsCommandList(): seq[Runes] {.compileTime.}
```

## proc numberArgsCommandList

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/exmodeutils.nim#L337) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-bb742fc7b52a.html#s-bc37680c8d1c)

```nim
proc numberArgsCommandList(): seq[Runes] {.compileTime.}
```

## proc textArgsCommandList

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/exmodeutils.nim#L340) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-bb742fc7b52a.html#s-d30ec2479799)

```nim
proc textArgsCommandList(): seq[Runes] {.compileTime.}
```

## proc pathArgsCommandList

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/exmodeutils.nim#L343) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-bb742fc7b52a.html#s-5cdf58f584a4)

```nim
proc pathArgsCommandList(): seq[Runes] {.compileTime.}
```

## proc themeArgsCommandList

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/exmodeutils.nim#L346) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-bb742fc7b52a.html#s-b406bcea161d)

```nim
proc themeArgsCommandList(): seq[Runes] {.compileTime.}
```

## proc exCommandList

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/exmodeutils.nim#L349) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-bb742fc7b52a.html#s-ad100872102a)

```nim
proc exCommandList(): array[ExCommandInfoList.len, Runes] {.compileTime.}
```

## proc lowerExCommandList

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/exmodeutils.nim#L353) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-bb742fc7b52a.html#s-c70cb6a55029)

```nim
proc lowerExCommandList(): array[ExCommandInfoList.len, Runes] {.compileTime.}
```

## proc splitExCommandBuffer

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/exmodeutils.nim#L357) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-bb742fc7b52a.html#s-3c414315e756)

```nim
proc splitExCommandBuffer(rawInput: Runes): seq[Runes]
```

```text
Split `runes` that consider single quotes and double quotes.
```

## proc isExCommand

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/exmodeutils.nim#L400) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-bb742fc7b52a.html#s-322616780cfc)

```nim
proc isExCommand(c: Runes, isCaseSensitive: bool = false): bool
```

## proc isNoArgsCommand

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/exmodeutils.nim#L407) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-bb742fc7b52a.html#s-75fb873cc8b1)

```nim
proc isNoArgsCommand(c: Runes, isCaseSensitive: bool = false): bool {.used.}
```

## proc isToggleArgsCommand

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/exmodeutils.nim#L415) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-bb742fc7b52a.html#s-8737662160f7)

```nim
proc isToggleArgsCommand(c: Runes, isCaseSensitive: bool = false): bool {.used.}
```

## proc isNumberArgsCommand

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/exmodeutils.nim#L423) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-bb742fc7b52a.html#s-88a6362788dc)

```nim
proc isNumberArgsCommand(c: Runes, isCaseSensitive: bool = false): bool {.used.}
```

## proc isTextArgsCommand

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/exmodeutils.nim#L431) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-bb742fc7b52a.html#s-ed78d03006b3)

```nim
proc isTextArgsCommand(c: Runes, isCaseSensitive: bool = false): bool {.used.}
```

## proc isPathArgsCommand

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/exmodeutils.nim#L439) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-bb742fc7b52a.html#s-7eb76bca0c5b)

```nim
proc isPathArgsCommand(c: Runes, isCaseSensitive: bool = false): bool {.used.}
```

## proc isThemeArgsCommand

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/exmodeutils.nim#L447) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-bb742fc7b52a.html#s-657a25197d60)

```nim
proc isThemeArgsCommand(c: Runes, isCaseSensitive: bool = false): bool {.used.}
```

## proc isValidFileOpenCommand

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/exmodeutils.nim#L455) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-bb742fc7b52a.html#s-179bef960ffb)

```nim
proc isValidFileOpenCommand(rawInput: Runes): bool
```

```text
Return true If the command is valid command to open the file.
Return false if a path is a directory.
Examples: "e src/moe.nim", "vs moe.nimble".
```

## proc isForceWriteAndQuitCommand

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/exmodeutils.nim#L465) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-bb742fc7b52a.html#s-1f63f785844e)

```nim
proc isForceWriteAndQuitCommand(command: seq[Runes]): bool {.inline.}
```

## proc isForceWriteCommand

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/exmodeutils.nim#L468) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-bb742fc7b52a.html#s-219eda74ff20)

```nim
proc isForceWriteCommand(command: seq[Runes]): bool {.inline.}
```

## proc isPutConfigFileCommand

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/exmodeutils.nim#L471) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-bb742fc7b52a.html#s-bf705430b6f0)

```nim
proc isPutConfigFileCommand(command: seq[Runes]): bool {.inline.}
```

## proc isDeleteTrailingSpacesCommand

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/exmodeutils.nim#L474) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-bb742fc7b52a.html#s-afea43960cc9)

```nim
proc isDeleteTrailingSpacesCommand(command: seq[Runes]): bool {.inline.}
```

## proc isOpenHelpCommand

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/exmodeutils.nim#L477) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-bb742fc7b52a.html#s-4de5cdd5d5f2)

```nim
proc isOpenHelpCommand(command: seq[Runes]): bool {.inline.}
```

## proc isOpenEditorLogViewerCommand

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/exmodeutils.nim#L480) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-bb742fc7b52a.html#s-1dd93adbdc49)

```nim
proc isOpenEditorLogViewerCommand(command: seq[Runes]): bool {.inline.}
```

## proc isOpenLspLogViewerCommand

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/exmodeutils.nim#L483) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-bb742fc7b52a.html#s-3d35dbf8db9d)

```nim
proc isOpenLspLogViewerCommand(command: seq[Runes]): bool {.inline.}
```

## proc isOpenBufferManagerCommand

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/exmodeutils.nim#L486) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-bb742fc7b52a.html#s-f4e92dc9ca17)

```nim
proc isOpenBufferManagerCommand(command: seq[Runes]): bool {.inline.}
```

## proc isChangeCursorLineCommand

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/exmodeutils.nim#L489) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-bb742fc7b52a.html#s-d968604362f4)

```nim
proc isChangeCursorLineCommand(command: seq[Runes]): bool {.inline.}
```

## proc isListAllBufferCommand

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/exmodeutils.nim#L492) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-bb742fc7b52a.html#s-a7b0abb340c8)

```nim
proc isListAllBufferCommand(command: seq[Runes]): bool {.inline.}
```

## proc isWriteAndQuitAllBufferCommand

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/exmodeutils.nim#L495) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-bb742fc7b52a.html#s-eda934b4dcdf)

```nim
proc isWriteAndQuitAllBufferCommand(command: seq[Runes]): bool {.inline.}
```

## proc isForceAllBufferQuitCommand

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/exmodeutils.nim#L498) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-bb742fc7b52a.html#s-d30ab5448704)

```nim
proc isForceAllBufferQuitCommand(command: seq[Runes]): bool {.inline.}
```

## proc isAllBufferQuitCommand

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/exmodeutils.nim#L501) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-bb742fc7b52a.html#s-112a54fa07e3)

```nim
proc isAllBufferQuitCommand(command: seq[Runes]): bool {.inline.}
```

## proc isVerticalSplitWindowCommand

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/exmodeutils.nim#L504) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-bb742fc7b52a.html#s-a87d69338109)

```nim
proc isVerticalSplitWindowCommand(command: seq[Runes]): bool {.inline.}
```

## proc isHorizontalSplitWindowCommand

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/exmodeutils.nim#L507) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-bb742fc7b52a.html#s-d89b6a15cf17)

```nim
proc isHorizontalSplitWindowCommand(command: seq[Runes]): bool {.inline.}
```

## proc isFilerIconSettingCommand

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/exmodeutils.nim#L510) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-bb742fc7b52a.html#s-be3debe8db55)

```nim
proc isFilerIconSettingCommand(command: seq[Runes]): bool {.inline.}
```

## proc isLiveReloadOfConfSettingCommand

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/exmodeutils.nim#L513) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-bb742fc7b52a.html#s-3a98feaa4f24)

```nim
proc isLiveReloadOfConfSettingCommand(command: seq[Runes]): bool {.inline.}
```

## proc isChangeThemeSettingCommand

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/exmodeutils.nim#L516) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-bb742fc7b52a.html#s-89ad3621113c)

```nim
proc isChangeThemeSettingCommand(command: seq[Runes]): bool {.inline.}
```

## proc isTabLineSettingCommand

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/exmodeutils.nim#L519) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-bb742fc7b52a.html#s-37fdba217e76)

```nim
proc isTabLineSettingCommand(command: seq[Runes]): bool {.inline.}
```

## proc isSyntaxSettingCommand

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/exmodeutils.nim#L522) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-bb742fc7b52a.html#s-0e28bb2d4e5b)

```nim
proc isSyntaxSettingCommand(command: seq[Runes]): bool {.inline.}
```

## proc isTabStopSettingCommand

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/exmodeutils.nim#L525) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-bb742fc7b52a.html#s-3b0109798844)

```nim
proc isTabStopSettingCommand(command: seq[Runes]): bool {.inline.}
```

## proc isAutoCloseParenSettingCommand

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/exmodeutils.nim#L530) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-bb742fc7b52a.html#s-0b8b88122816)

```nim
proc isAutoCloseParenSettingCommand(command: seq[Runes]): bool {.inline.}
```

## proc isAutoIndentSettingCommand

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/exmodeutils.nim#L533) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-bb742fc7b52a.html#s-858f28ab4ef0)

```nim
proc isAutoIndentSettingCommand(command: seq[Runes]): bool {.inline.}
```

## proc isIndentationLinesSettingCommand

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/exmodeutils.nim#L536) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-bb742fc7b52a.html#s-a2f70d992183)

```nim
proc isIndentationLinesSettingCommand(command: seq[Runes]): bool {.inline.}
```

## proc isLineNumberSettingCommand

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/exmodeutils.nim#L539) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-bb742fc7b52a.html#s-7a90939ef8d6)

```nim
proc isLineNumberSettingCommand(command: seq[Runes]): bool {.inline.}
```

## proc isStatusLineSettingCommand

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/exmodeutils.nim#L542) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-bb742fc7b52a.html#s-c46b9992725b)

```nim
proc isStatusLineSettingCommand(command: seq[Runes]): bool {.inline.}
```

## proc isIncrementalSearchSettingCommand

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/exmodeutils.nim#L545) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-bb742fc7b52a.html#s-13f3e2d61b2d)

```nim
proc isIncrementalSearchSettingCommand(command: seq[Runes]): bool {.inline.}
```

## proc isHighlightPairOfParenSettingCommand

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/exmodeutils.nim#L548) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-bb742fc7b52a.html#s-234cc980bba3)

```nim
proc isHighlightPairOfParenSettingCommand(command: seq[Runes]): bool {.inline.}
```

## proc isAutoDeleteParenSettingCommand

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/exmodeutils.nim#L551) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-bb742fc7b52a.html#s-ee7ea00ead5d)

```nim
proc isAutoDeleteParenSettingCommand(command: seq[Runes]): bool {.inline.}
```

## proc isSmoothScrollSettingCommand

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/exmodeutils.nim#L554) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-bb742fc7b52a.html#s-b170e08179a5)

```nim
proc isSmoothScrollSettingCommand(command: seq[Runes]): bool {.inline.}
```

## proc isSmoothScrollMinDelaySettingCommand

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/exmodeutils.nim#L557) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-bb742fc7b52a.html#s-df2c1efe6441)

```nim
proc isSmoothScrollMinDelaySettingCommand(command: seq[Runes]): bool {.inline.}
```

## proc isSmoothScrollMaxDelaySettingCommand

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/exmodeutils.nim#L561) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-bb742fc7b52a.html#s-aab71a066063)

```nim
proc isSmoothScrollMaxDelaySettingCommand(command: seq[Runes]): bool {.inline.}
```

## proc isHighlightCurrentWordSettingCommand

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/exmodeutils.nim#L565) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-bb742fc7b52a.html#s-304b51512f29)

```nim
proc isHighlightCurrentWordSettingCommand(command: seq[Runes]): bool {.inline.}
```

## proc isSystemClipboardSettingCommand

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/exmodeutils.nim#L568) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-bb742fc7b52a.html#s-1c9bba468a40)

```nim
proc isSystemClipboardSettingCommand(command: seq[Runes]): bool {.inline.}
```

## proc isHighlightFullWidthSpaceSettingCommand

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/exmodeutils.nim#L571) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-bb742fc7b52a.html#s-ea6aaa3f767b)

```nim
proc isHighlightFullWidthSpaceSettingCommand(command: seq[Runes]): bool {.inline.}
```

## proc isMultipleStatusLineSettingCommand

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/exmodeutils.nim#L574) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-bb742fc7b52a.html#s-5527946899b9)

```nim
proc isMultipleStatusLineSettingCommand(command: seq[Runes]): bool {.inline.}
```

## proc isBuildOnSaveSettingCommand

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/exmodeutils.nim#L577) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-bb742fc7b52a.html#s-8b41b10ae364)

```nim
proc isBuildOnSaveSettingCommand(command: seq[Runes]): bool {.inline.}
```

## proc isShowGitInInactiveSettingCommand

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/exmodeutils.nim#L580) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-bb742fc7b52a.html#s-a7466d6e168d)

```nim
proc isShowGitInInactiveSettingCommand(command: seq[Runes]): bool {.inline.}
```

## proc isIgnorecaseSettingCommand

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/exmodeutils.nim#L583) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-bb742fc7b52a.html#s-b6e339e89102)

```nim
proc isIgnorecaseSettingCommand(command: seq[Runes]): bool {.inline.}
```

## proc isSmartcaseSettingCommand

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/exmodeutils.nim#L586) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-bb742fc7b52a.html#s-b985a9b0911b)

```nim
proc isSmartcaseSettingCommand(command: seq[Runes]): bool {.inline.}
```

## proc isHighlightCurrentLineSettingCommand

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/exmodeutils.nim#L589) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-bb742fc7b52a.html#s-dfaff6268d8b)

```nim
proc isHighlightCurrentLineSettingCommand(command: seq[Runes]): bool {.inline.}
```

## proc isTurnOffHighlightingCommand

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/exmodeutils.nim#L592) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-bb742fc7b52a.html#s-3a25ca4bfbd3)

```nim
proc isTurnOffHighlightingCommand(command: seq[Runes]): bool {.inline.}
```

## proc isDeleteCurrentBufferStatusCommand

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/exmodeutils.nim#L595) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-bb742fc7b52a.html#s-4d313cd4c72e)

```nim
proc isDeleteCurrentBufferStatusCommand(command: seq[Runes]): bool {.inline.}
```

## proc isDeleteBufferStatusCommand

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/exmodeutils.nim#L598) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-bb742fc7b52a.html#s-d8954098654a)

```nim
proc isDeleteBufferStatusCommand(command: seq[Runes]): bool {.inline.}
```

## proc isChangeFirstBufferCommand

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/exmodeutils.nim#L601) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-bb742fc7b52a.html#s-79b2e67c4774)

```nim
proc isChangeFirstBufferCommand(command: seq[Runes]): bool {.inline.}
```

## proc isChangeLastBufferCommand

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/exmodeutils.nim#L604) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-bb742fc7b52a.html#s-0a72ee1ebf42)

```nim
proc isChangeLastBufferCommand(command: seq[Runes]): bool {.inline.}
```

## proc isOpenBufferByNumberCommand

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/exmodeutils.nim#L607) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-bb742fc7b52a.html#s-f8cdab104855)

```nim
proc isOpenBufferByNumberCommand(command: seq[Runes]): bool {.inline.}
```

## proc isChangeNextBufferCommand

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/exmodeutils.nim#L610) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-bb742fc7b52a.html#s-03ebbe70cd75)

```nim
proc isChangeNextBufferCommand(command: seq[Runes]): bool {.inline.}
```

## proc isChangePreveBufferCommand

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/exmodeutils.nim#L613) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-bb742fc7b52a.html#s-030825725e4a)

```nim
proc isChangePreveBufferCommand(command: seq[Runes]): bool {.inline.}
```

## proc isJumpCommand

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/exmodeutils.nim#L616) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-bb742fc7b52a.html#s-adfa3eb31c33)

```nim
proc isJumpCommand(command: seq[Runes]): bool
```

## proc isJumpCommand

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/exmodeutils.nim#L619) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-bb742fc7b52a.html#s-582eb70c4ee9)

```nim
proc isJumpCommand(bufStatus: BufferStatus, command: seq[Runes]): bool
```

## proc isEditCommand

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/exmodeutils.nim#L623) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-bb742fc7b52a.html#s-a7574eb89899)

```nim
proc isEditCommand(command: seq[Runes]): bool {.inline.}
```

## proc isOpenInHorizontalSplitWindowCommand

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/exmodeutils.nim#L626) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-bb742fc7b52a.html#s-6fc4c48f059d)

```nim
proc isOpenInHorizontalSplitWindowCommand(command: seq[Runes]): bool
```

## proc isOpenInVerticalSplitWindowCommand

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/exmodeutils.nim#L629) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-bb742fc7b52a.html#s-9931ad4cc98e)

```nim
proc isOpenInVerticalSplitWindowCommand(command: seq[Runes]): bool {.inline.}
```

## proc isWriteCommand

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/exmodeutils.nim#L632) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-bb742fc7b52a.html#s-8c6efff3432d)

```nim
proc isWriteCommand(command: seq[Runes]): bool
```

## proc isWriteCommand

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/exmodeutils.nim#L635) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-bb742fc7b52a.html#s-66a0adce240b)

```nim
proc isWriteCommand(bufStatus: BufferStatus, command: seq[Runes]): bool
```

## proc isQuitCommand

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/exmodeutils.nim#L639) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-bb742fc7b52a.html#s-6ed4ba67720f)

```nim
proc isQuitCommand(command: seq[Runes]): bool {.inline.}
```

## proc isWriteAndQuitCommand

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/exmodeutils.nim#L642) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-bb742fc7b52a.html#s-08f0c4824e94)

```nim
proc isWriteAndQuitCommand(command: seq[Runes]): bool
```

## proc isWriteAndQuitCommand

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/exmodeutils.nim#L645) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-bb742fc7b52a.html#s-af417ef4909b)

```nim
proc isWriteAndQuitCommand(bufStatus: BufferStatus, command: seq[Runes]): bool
```

## proc isForceQuitCommand

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/exmodeutils.nim#L649) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-bb742fc7b52a.html#s-dc0e7770405e)

```nim
proc isForceQuitCommand(command: seq[Runes]): bool {.inline.}
```

## proc isShellCommand

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/exmodeutils.nim#L652) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-bb742fc7b52a.html#s-9398898958b9)

```nim
proc isShellCommand(command: seq[Runes]): bool {.inline.}
```

## proc isBackgroundCommand

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/exmodeutils.nim#L655) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-bb742fc7b52a.html#s-0c1977a1bdfc)

```nim
proc isBackgroundCommand(command: seq[Runes]): bool {.inline.}
```

## proc isManualCommand

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/exmodeutils.nim#L658) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-bb742fc7b52a.html#s-4b7c4dba495d)

```nim
proc isManualCommand(command: seq[Runes]): bool {.inline.}
```

## proc isReplaceCommand

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/exmodeutils.nim#L662) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-bb742fc7b52a.html#s-c8869d2792cf)

```nim
proc isReplaceCommand(command: seq[Runes]): bool {.inline.}
```

## proc isCreateNewEmptyBufferCommand

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/exmodeutils.nim#L665) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-bb742fc7b52a.html#s-afe447e00c08)

```nim
proc isCreateNewEmptyBufferCommand(command: seq[Runes]): bool {.inline.}
```

## proc isNewEmptyBufferInSplitWindowHorizontallyCommand

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/exmodeutils.nim#L668) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-bb742fc7b52a.html#s-3076281965db)

```nim
proc isNewEmptyBufferInSplitWindowHorizontallyCommand( command: seq[Runes]
```

## proc isNewEmptyBufferInSplitWindowVerticallyCommand

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/exmodeutils.nim#L673) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-bb742fc7b52a.html#s-27625899d152)

```nim
proc isNewEmptyBufferInSplitWindowVerticallyCommand( command: seq[Runes]
```

## proc isQuickRunCommand

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/exmodeutils.nim#L678) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-bb742fc7b52a.html#s-0d3670386678)

```nim
proc isQuickRunCommand(command: seq[Runes]): bool {.inline.}
```

## proc isRecentFileModeCommand

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/exmodeutils.nim#L681) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-bb742fc7b52a.html#s-dda71f519de7)

```nim
proc isRecentFileModeCommand(command: seq[Runes]): bool {.inline.}
```

## proc isBackupManagerCommand

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/exmodeutils.nim#L684) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-bb742fc7b52a.html#s-adc466665c77)

```nim
proc isBackupManagerCommand(command: seq[Runes]): bool {.inline.}
```

## proc isStartConfigModeCommand

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/exmodeutils.nim#L687) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-bb742fc7b52a.html#s-16070ad5acb4)

```nim
proc isStartConfigModeCommand(command: seq[Runes]): bool {.inline.}
```

## proc isStartDebugModeCommand

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/exmodeutils.nim#L690) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-bb742fc7b52a.html#s-e984d952cb85)

```nim
proc isStartDebugModeCommand(command: seq[Runes]): bool {.inline.}
```

## proc isBuildCommand

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/exmodeutils.nim#L693) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-bb742fc7b52a.html#s-30e9698ecf7b)

```nim
proc isBuildCommand(command: seq[Runes]): bool {.inline.}
```

## proc isJumpListCommand

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/exmodeutils.nim#L696) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-bb742fc7b52a.html#s-524bb5f4e4c6)

```nim
proc isJumpListCommand(command: seq[Runes]): bool {.inline.}
```

## proc isLspExeCommand

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/exmodeutils.nim#L700) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-bb742fc7b52a.html#s-fa4c0cbd97f4)

```nim
proc isLspExeCommand(command: seq[Runes]): bool {.inline.}
```

## proc isLspFoldingCommand

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/exmodeutils.nim#L703) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-bb742fc7b52a.html#s-49f022482a52)

```nim
proc isLspFoldingCommand(command: seq[Runes]): bool {.inline.}
```

## proc isLspFormatCommand

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/exmodeutils.nim#L706) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-bb742fc7b52a.html#s-943909561564)

```nim
proc isLspFormatCommand(command: seq[Runes]): bool {.inline.}
```

## proc isLspRestartCommand

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/exmodeutils.nim#L709) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-bb742fc7b52a.html#s-e8fd91a0a37f)

```nim
proc isLspRestartCommand(command: seq[Runes]): bool {.inline.}
```

## proc isLspForceRestartCommand

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/exmodeutils.nim#L712) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-bb742fc7b52a.html#s-1a7a6ee2ed18)

```nim
proc isLspForceRestartCommand(command: seq[Runes]): bool {.inline.}
```

## proc isValidExCommand

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/exmodeutils.nim#L715) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-bb742fc7b52a.html#s-ba1bb0bdf211)

```nim
proc isValidExCommand(commandSplit: seq[Runes]): bool
```

```text
Return true if valid ex command and valid args.
```

## proc getArgsType

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/exmodeutils.nim#L776) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-bb742fc7b52a.html#s-601220789480)

```nim
proc getArgsType(command: Runes): Result[ArgsType, string]
```

```text
Return ArgsType if valid ex command.
```

## proc getDescription

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/exmodeutils.nim#L786) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-bb742fc7b52a.html#s-3edd5dc43f34)

```nim
proc getDescription(command: Runes): Result[Runes, string]
```

```text
Return th command description if valid ex command.
```

## proc parseReplaceCommand

[Source](https://github.com/fox0430/moe/blob/77f29d251d5b5f38af85b3d386fbf4a7674ff890/src/moepkg/exmodeutils.nim#L796) · [Declaration](https://nimble.eu.org/docs/moe/0.4.0/m-bb742fc7b52a.html#s-1ddeafffcee4)

```nim
proc parseReplaceCommand(command: Runes): ReplaceCommandInfo
```

```text
Parse the replace command.
Examples: "%s/xxx", "%s/xxx/yyy", "%s/xxx/yyy/g"
```
