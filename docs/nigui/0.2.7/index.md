# nigui 0.2.7 API

Reference: [nigui](https://nimble.eu.org/docs/nigui/0.2.7/) · full · 712 indexed declarations

Commit: 8814b51889a6270c94250a6147914f24ebd15aa6 · Compiler: 2.4.4 · Coverage: 1%

## Declared requirements

```text
nim >= 0.19.0
```

## Builds

Isolated builds without dependencies. Not run means unknown.

- 2.4.4 (Linux amd64): docs full, compile passed, tests not run
- 2.2.4 (Linux amd64): docs full, compile passed, tests not run

## Modules

- [nigui](https://nimble.eu.org/docs/nigui/0.2.7/m-7e44e6127d70.md): 400 declarations
- [nigui/private/gtk3/gtk3](https://nimble.eu.org/docs/nigui/0.2.7/m-473340500f12.md): 312 declarations

## API diff

0.2.7 → devel: 23 added, 1 removed, 59 changed. [0.2.7](https://nimble.eu.org/docs/nigui/0.2.7/index.md) → [devel](https://nimble.eu.org/docs/nigui/devel/index.md)

```diff
- requires nim >= 0.19.0
+ requires nim >= 1.0.0
- src/nigui.nim: proc init(window: WindowImpl) {.raises: [Exception], tags: [RootEffect,
    ReadIOEffect, ReadDirEffect], forbids: [].}
+ src/nigui.nim: proc init(window: WindowImpl) {.raises: [CatchableError, Exception], tags: [
    RootEffect, ReadIOEffect, ReadDirEffect], forbids: [].}
- src/nigui.nim: method destroy(canvas: Canvas) {.base, locks: "unknown", raises: [], tags: [],
                                 forbids: [].}
+ src/nigui.nim: method destroy(canvas: Canvas) {.base, raises: [], tags: [], forbids: [].}
- src/nigui.nim: method fontFamily=(canvas: Canvas; fontFamily: string) {.base, locks: "unknown",
    raises: [], tags: [], forbids: [].}
+ src/nigui.nim: method fontFamily=(canvas: Canvas; fontFamily: string) {.base, raises: [],
    tags: [], forbids: [].}
- src/nigui.nim: method fontSize=(canvas: Canvas; fontSize: float) {.base, locks: "unknown",
    raises: [], tags: [], forbids: [].}
+ src/nigui.nim: method fontSize=(canvas: Canvas; fontSize: float) {.base, raises: [], tags: [],
    forbids: [].}
- src/nigui.nim: method fontBold=(canvas: Canvas; fontBold: bool) {.base, locks: "unknown",
    raises: [], tags: [], forbids: [].}
+ src/nigui.nim: method fontBold=(canvas: Canvas; fontBold: bool) {.base, raises: [], tags: [],
    forbids: [].}
- src/nigui.nim: method textColor=(canvas: Canvas; color: Color) {.base, locks: "unknown",
    raises: [], tags: [], forbids: [].}
+ src/nigui.nim: method textColor=(canvas: Canvas; color: Color) {.base, raises: [], tags: [],
    forbids: [].}
- src/nigui.nim: method lineColor=(canvas: Canvas; color: Color) {.base, locks: "unknown",
    raises: [], tags: [], forbids: [].}
+ src/nigui.nim: method lineColor=(canvas: Canvas; color: Color) {.base, raises: [], tags: [],
    forbids: [].}
- src/nigui.nim: method areaColor=(canvas: Canvas; color: Color) {.base, locks: "unknown",
    raises: [], tags: [], forbids: [].}
+ src/nigui.nim: method areaColor=(canvas: Canvas; color: Color) {.base, raises: [], tags: [],
    forbids: [].}
- src/nigui.nim: method drawText(canvas: Canvas; text: string; x, y = 0) {.base,
    raises: [Exception], tags: [RootEffect], forbids: [].}
+ src/nigui.nim: method drawText(canvas: Canvas; text: string; x, y = 0) {.base,
    raises: [CatchableError, Exception], tags: [RootEffect], forbids: [].}
- src/nigui.nim: method drawLine(canvas: Canvas; x1, y1, x2, y2: int) {.base,
    raises: [Exception], tags: [RootEffect], forbids: [].}
+ src/nigui.nim: method drawLine(canvas: Canvas; x1, y1, x2, y2: int) {.base,
    raises: [CatchableError, Exception], tags: [RootEffect], forbids: [].}
- src/nigui.nim: method drawRectArea(canvas: Canvas; x, y, width, height: int) {.base,
    raises: [Exception], tags: [RootEffect], forbids: [].}
+ src/nigui.nim: method drawRectArea(canvas: Canvas; x, y, width, height: int) {.base,
    raises: [CatchableError, Exception], tags: [RootEffect], forbids: [].}
- src/nigui.nim: method drawRectOutline(canvas: Canvas; x, y, width, height: int) {.base,
    raises: [Exception], tags: [RootEffect], forbids: [].}
+ src/nigui.nim: method drawRectOutline(canvas: Canvas; x, y, width, height: int) {.base,
    raises: [CatchableError, Exception], tags: [RootEffect], forbids: [].}
- src/nigui.nim: method drawEllipseArea(canvas: Canvas; x, y, width, height: int) {.base,
    raises: [Exception], tags: [RootEffect], forbids: [].}
+ src/nigui.nim: method drawEllipseArea(canvas: Canvas; x, y, width, height: int) {.base,
    raises: [CatchableError, Exception], tags: [RootEffect], forbids: [].}
- src/nigui.nim: method drawEllipseOutline(canvas: Canvas; x, y, width, height: int) {.base,
    raises: [Exception], tags: [RootEffect], forbids: [].}
+ src/nigui.nim: method drawEllipseOutline(canvas: Canvas; x, y, width, height: int) {.base,
    raises: [CatchableError, Exception], tags: [RootEffect], forbids: [].}
- src/nigui.nim: method drawArcOutline(canvas: Canvas; centerX, centerY: int;
                      radius, startAngle, sweepAngle: float) {.base,
    raises: [Exception], tags: [RootEffect], forbids: [].}
+ src/nigui.nim: method drawArcOutline(canvas: Canvas; centerX, centerY: int;
                      radius, startAngle, sweepAngle: float) {.base,
    raises: [CatchableError, Exception], tags: [RootEffect], forbids: [].}
- src/nigui.nim: method drawImage(canvas: Canvas; image: Image; x, y = 0; width, height = -1) {.
    base, raises: [Exception], tags: [RootEffect], forbids: [].}
+ src/nigui.nim: method drawImage(canvas: Canvas; image: Image; x, y = 0; width, height = -1) {.
    base, raises: [CatchableError, Exception], tags: [RootEffect], forbids: [].}
- src/nigui.nim: method setPixel(canvas: Canvas; x, y: int; color: Color) {.base,
    raises: [Exception], tags: [RootEffect], forbids: [].}
+ src/nigui.nim: method setPixel(canvas: Canvas; x, y: int; color: Color) {.base,
    raises: [CatchableError, Exception], tags: [RootEffect], forbids: [].}
- src/nigui.nim: method getTextLineWidth(canvas: Canvas; text: string): int {.base,
    locks: "unknown", raises: [], tags: [], forbids: [].}
+ src/nigui.nim: method getTextLineWidth(canvas: Canvas; text: string): int {.base, raises: [],
    tags: [], forbids: [].}
- src/nigui.nim: method getTextLineWidth(control: Control; text: string): int {.base,
    locks: "unknown", raises: [], tags: [], forbids: [].}
+ src/nigui.nim: method getTextLineWidth(control: Control; text: string): int {.base, raises: [],
    tags: [], forbids: [].}
- src/nigui.nim: method getTextLineHeight(canvas: Canvas): int {.base, locks: "unknown",
    raises: [], tags: [], forbids: [].}
+ src/nigui.nim: method getTextLineHeight(canvas: Canvas): int {.base, raises: [], tags: [],
    forbids: [].}
- src/nigui.nim: method getTextLineHeight(control: Control): int {.base, locks: "unknown",
    raises: [], tags: [], forbids: [].}
+ src/nigui.nim: method getTextLineHeight(control: Control): int {.base, raises: [], tags: [],
    forbids: [].}
- src/nigui.nim: method loadFromFile(image: Image; filePath: string) {.base, raises: [Exception],
    tags: [RootEffect], forbids: [].}
+ src/nigui.nim: method loadFromFile(image: Image; filePath: string) {.base,
    raises: [Exception, CatchableError], tags: [RootEffect], forbids: [].}
- src/nigui.nim: method saveToBitmapFile(image: Image; filePath: string) {.base,
    raises: [Exception], tags: [RootEffect], forbids: [].}
+ src/nigui.nim: method saveToBitmapFile(image: Image; filePath: string) {.base,
    raises: [Exception, CatchableError], tags: [RootEffect], forbids: [].}
- src/nigui.nim: method saveToPngFile(image: Image; filePath: string) {.base,
    raises: [Exception], tags: [RootEffect], forbids: [].}
+ src/nigui.nim: method saveToPngFile(image: Image; filePath: string) {.base,
    raises: [Exception, CatchableError], tags: [RootEffect], forbids: [].}
- src/nigui.nim: method saveToJpegFile(image: Image; filePath: string; quality = 80) {.base,
    raises: [Exception], tags: [RootEffect], forbids: [].}
+ src/nigui.nim: method saveToJpegFile(image: Image; filePath: string; quality = 80) {.base,
    raises: [Exception, CatchableError], tags: [RootEffect], forbids: [].}
- src/nigui.nim: method control=(window: Window; control: Control) {.base, locks: "unknown",
    raises: [], tags: [], forbids: [].}
+ src/nigui.nim: method control=(window: Window; control: Control) {.base, raises: [], tags: [],
    forbids: [].}
- src/nigui.nim: method add(window: Window; control: Control) {.base, raises: [Exception],
    tags: [RootEffect], forbids: [].}
+ src/nigui.nim: method add(window: Window; control: Control) {.base,
    raises: [Exception, CatchableError], tags: [RootEffect], forbids: [].}
- src/nigui.nim: method add(container: Container; control: Control) {.base, raises: [Exception],
    tags: [RootEffect], forbids: [].}
+ src/nigui.nim: method add(container: Container; control: Control) {.base,
    raises: [CatchableError, Exception], tags: [RootEffect], forbids: [].}
- src/nigui.nim: method title=(window: Window; title: string) {.base, locks: "unknown",
    raises: [], tags: [], forbids: [].}
+ src/nigui.nim: method title=(window: Window; title: string) {.base, raises: [], tags: [],
    forbids: [].}
- src/nigui.nim: method x=(window: Window; x: int) {.base, locks: "unknown", raises: [],
                                    tags: [], forbids: [].}
+ src/nigui.nim: method x=(window: Window; x: int) {.base, raises: [], tags: [], forbids: [].}
- src/nigui.nim: method x=(control: Control; x: int) {.base, raises: [Exception],
                                      tags: [RootEffect], forbids: [].}
+ src/nigui.nim: method x=(control: Control; x: int) {.base, raises: [CatchableError, Exception],
                                      tags: [RootEffect], forbids: [].}
- src/nigui.nim: method y=(window: Window; y: int) {.base, locks: "unknown", raises: [],
                                    tags: [], forbids: [].}
+ src/nigui.nim: method y=(window: Window; y: int) {.base, raises: [], tags: [], forbids: [].}
- src/nigui.nim: method y=(control: Control; y: int) {.base, raises: [Exception],
                                      tags: [RootEffect], forbids: [].}
+ src/nigui.nim: method y=(control: Control; y: int) {.base, raises: [CatchableError, Exception],
                                      tags: [RootEffect], forbids: [].}
- src/nigui.nim: method centerOnScreen(window: Window) {.base, locks: "unknown", raises: [],
                                        tags: [], forbids: [].}
+ src/nigui.nim: method centerOnScreen(window: Window) {.base, raises: [], tags: [], forbids: [].}
- src/nigui.nim: method width=(window: Window; width: int) {.base, locks: "unknown", raises: [],
    tags: [], forbids: [].}
+ src/nigui.nim: method width=(window: Window; width: int) {.base, raises: [], tags: [],
    forbids: [].}
- src/nigui.nim: method height=(window: Window; height: int) {.base, locks: "unknown",
    raises: [], tags: [], forbids: [].}
+ src/nigui.nim: method height=(window: Window; height: int) {.base, raises: [], tags: [],
    forbids: [].}
- src/nigui.nim: method minWidth(control: Control): int {.base, locks: "unknown", raises: [],
    tags: [], forbids: [].}
+ src/nigui.nim: method minWidth(control: Control): int {.base, raises: [], tags: [], forbids: [].}
- src/nigui.nim: method minWidth=(window: Window; minWidth: int) {.base, locks: "unknown",
    raises: [], tags: [], forbids: [].}
+ src/nigui.nim: method minWidth=(window: Window; minWidth: int) {.base, raises: [], tags: [],
    forbids: [].}
- src/nigui.nim: method minHeight(control: Control): int {.base, locks: "unknown", raises: [],
    tags: [], forbids: [].}
+ src/nigui.nim: method minHeight(control: Control): int {.base, raises: [], tags: [],
    forbids: [].}
- src/nigui.nim: method minHeight=(window: Window; minHeight: int) {.base, locks: "unknown",
    raises: [], tags: [], forbids: [].}
+ src/nigui.nim: method minHeight=(window: Window; minHeight: int) {.base, raises: [], tags: [],
    forbids: [].}
- src/nigui.nim: method resizable=(window: Window; resizable: bool) {.base, locks: "unknown",
    raises: [], tags: [], forbids: [].}
+ src/nigui.nim: method resizable=(window: Window; resizable: bool) {.base, raises: [], tags: [],
    forbids: [].}
- src/nigui.nim: method iconPath=(window: Window; iconPath: string) {.base, locks: "unknown",
    raises: [], tags: [], forbids: [].}
+ src/nigui.nim: method iconPath=(window: Window; iconPath: string) {.base, raises: [], tags: [],
    forbids: [].}
- src/nigui.nim: method setPosition(control: Control; x, y: int) {.base, locks: "unknown",
    raises: [], tags: [], forbids: [].}
+ src/nigui.nim: method setPosition(control: Control; x, y: int) {.base, raises: [], tags: [],
    forbids: [].}
- src/nigui.nim: method naturalWidth(control: Control): int {.base, locks: "unknown",
    raises: [Exception], tags: [RootEffect], forbids: [].}
+ src/nigui.nim: method naturalWidth(control: Control): int {.base, raises: [Exception],
    tags: [RootEffect], forbids: [].}
- src/nigui.nim: method naturalHeight(control: Control): int {.base, locks: "unknown",
    raises: [Exception], tags: [RootEffect], forbids: [].}
+ src/nigui.nim: method naturalHeight(control: Control): int {.base, raises: [Exception],
    tags: [RootEffect], forbids: [].}
- src/nigui.nim: method xScrollPos=(control: Control; xScrollPos: int) {.base, locks: "unknown",
    raises: [], tags: [], forbids: [].}
+ src/nigui.nim: method xScrollPos=(control: Control; xScrollPos: int) {.base, raises: [],
    tags: [], forbids: [].}
- src/nigui.nim: method yScrollPos=(control: Control; yScrollPos: int) {.base, locks: "unknown",
    raises: [], tags: [], forbids: [].}
+ src/nigui.nim: method yScrollPos=(control: Control; yScrollPos: int) {.base, raises: [],
    tags: [], forbids: [].}
- src/nigui.nim: method setFontSize(control: Control; fontSize: float) {.base, locks: "unknown",
    raises: [], tags: [], forbids: [].}
+ src/nigui.nim: method setFontSize(control: Control; fontSize: float) {.base, raises: [],
    tags: [], forbids: [].}
- src/nigui.nim: method setFontBold(control: Control; fontBold: bool) {.base, locks: "unknown",
    raises: [], tags: [], forbids: [].}
+ src/nigui.nim: method setFontBold(control: Control; fontBold: bool) {.base, raises: [],
    tags: [], forbids: [].}
- src/nigui.nim: method frame=(container: Container; frame: Frame) {.base, raises: [Exception],
    tags: [RootEffect], forbids: [].}
+ src/nigui.nim: method frame=(container: Container; frame: Frame) {.base,
    raises: [CatchableError, Exception], tags: [RootEffect], forbids: [].}
- src/nigui.nim: method remove(container: Container; control: Control) {.base, locks: "unknown",
    raises: [Exception], tags: [RootEffect], forbids: [].}
+ src/nigui.nim: method remove(container: Container; control: Control) {.base,
    raises: [CatchableError, Exception], tags: [RootEffect], forbids: [].}
- src/nigui.nim: method getPadding(frame: Frame): Spacing {.base, locks: "unknown", raises: [],
    tags: [], forbids: [].}
+ src/nigui.nim: method getPadding(frame: Frame): Spacing {.base, raises: [], tags: [],
    forbids: [].}
- src/nigui.nim: method setInnerSize(container: Container; width, height: int) {.base,
    locks: "unknown", raises: [], tags: [], forbids: [].}
+ src/nigui.nim: method setInnerSize(container: Container; width, height: int) {.base,
    raises: [], tags: [], forbids: [].}
- src/nigui.nim: method text(textBox: TextBox): string {.base, locks: "unknown", raises: [],
                                        tags: [], forbids: [].}
+ src/nigui.nim: method text(textBox: TextBox): string {.base, raises: [], tags: [], forbids: [].}
- src/nigui.nim: method text=(frame: Frame; text: string) {.base, locks: "unknown",
    raises: [Exception], tags: [RootEffect], forbids: [].}
+ src/nigui.nim: method text=(frame: Frame; text: string) {.base, raises: [Exception],
    tags: [RootEffect], forbids: [].}
- src/nigui.nim: method text=(textBox: TextBox; text: string) {.base, locks: "unknown",
    raises: [], tags: [], forbids: [].}
+ src/nigui.nim: method text=(textBox: TextBox; text: string) {.base, raises: [], tags: [],
    forbids: [].}
- src/nigui/private/gtk3/gtk3.nim: proc g_slist_length(list: pointer): int {.importc, cdecl, dynlib: libgtk3Path,
    raises: [], tags: [], forbids: [].}
+ src/nigui/private/gtk3/gtk3.nim: proc g_slist_length(list: pointer): cint {.importc, cdecl, dynlib: libgtk3Path,
    raises: [], tags: [], forbids: [].}
- src/nigui/private/gtk3/gtk3.nim: proc g_slist_nth_data(list: pointer; n: int): cstring {.importc, cdecl,
    dynlib: libgtk3Path, raises: [], tags: [], forbids: [].}
+ src/nigui/private/gtk3/gtk3.nim: proc g_slist_nth_data(list: pointer; n: cint): cstring {.importc, cdecl,
    dynlib: libgtk3Path, raises: [], tags: [], forbids: [].}
- src/nigui/private/gtk3/gtk3.nim: proc gtk_file_chooser_dialog_new(title: cstring; parent: pointer; action: int;
                                 text1: cstring; response1: int; text2: cstring;
                                 response2: int; ending: pointer): pointer {.
    importc, cdecl, dynlib: libgtk3Path, raises: [], tags: [], forbids: [].}
+ src/nigui/private/gtk3/gtk3.nim: proc gtk_file_chooser_dialog_new(title: cstring; parent: pointer; action: cint;
                                 text1: cstring): pointer {.importc, cdecl,
    dynlib: libgtk3Path, varargs, raises: [], tags: [], forbids: [].}
- src/nigui/private/gtk3/gtk3.nim: libgtk3Path = "libgtk-3.so(|.0)"
+ src/nigui.nim: MouseMoveProc = proc (event: MouseEvent)
+ src/nigui.nim: MouseEnterProc = proc (event: MouseEvent)
+ src/nigui.nim: MouseLeaveProc = proc (event: MouseEvent)
+ src/nigui.nim: method handleMouseMoveEvent(control: Control; event: MouseEvent) {.base,
    raises: [Exception], tags: [RootEffect], forbids: [].}
+ src/nigui.nim: method handleMouseEnterEvent(control: Control; event: MouseEvent) {.base,
    raises: [Exception], tags: [RootEffect], forbids: [].}
+ src/nigui.nim: method handleMouseLeaveEvent(control: Control; event: MouseEvent) {.base,
    raises: [Exception], tags: [RootEffect], forbids: [].}
+ src/nigui.nim: method onMouseMove(control: Control): MouseMoveProc {.base, raises: [],
    tags: [], forbids: [].}
+ src/nigui.nim: method onMouseMove=(control: Control; callback: MouseMoveProc) {.base,
    raises: [], tags: [], forbids: [].}
+ src/nigui.nim: method onMouseEnter(control: Control): MouseEnterProc {.base, raises: [],
    tags: [], forbids: [].}
+ src/nigui.nim: method onMouseEnter=(control: Control; callback: MouseEnterProc) {.base,
    raises: [], tags: [], forbids: [].}
+ src/nigui.nim: method onMouseLeave(control: Control): MouseLeaveProc {.base, raises: [],
    tags: [], forbids: [].}
+ src/nigui.nim: method onMouseLeave=(control: Control; callback: MouseLeaveProc) {.base,
    raises: [], tags: [], forbids: [].}
+ src/nigui.nim: method addColoredText(textArea: TextArea; text, color: string) {.base,
    raises: [Exception], tags: [RootEffect], forbids: [].}
+ src/nigui/private/gtk3/gtk3.nim: GdkEventMotion {.bycopy.} = object
  event_type*: cint
  window*: pointer
  send_event*: int8
  time*: cint
  x*, y*: cdouble
  axes*: ptr cdouble
  state*: cint
  is_hint*: int16
  device*: pointer
  x_root*, y_root*: cdouble
+ src/nigui/private/gtk3/gtk3.nim: GdkEventCrossing {.bycopy.} = object
  event_type*: cint
  window*: pointer
  send_event*: int8
  subwindow*: pointer
  time*: cint
  x*, y*: cdouble
  x_root*, y_root*: cdouble
  mode*: cint
  detail*: cint
  focus*: bool
  device*: pointer
  state*: cint
+ src/nigui/private/gtk3/gtk3.nim: GDK_POINTER_MOTION_MASK = 4
+ src/nigui/private/gtk3/gtk3.nim: GDK_ENTER_NOTIFY_MASK = 4096
+ src/nigui/private/gtk3/gtk3.nim: GDK_LEAVE_NOTIFY_MASK = 8192
+ src/nigui/private/gtk3/gtk3.nim: proc gtk_widget_set_tooltip_text(widget: pointer; text: cstring) {.importc,
    cdecl, dynlib: libgtk3Path, raises: [], tags: [], forbids: [].}
+ src/nigui/private/gtk3/gtk3.nim: proc gtk_level_bar_new(): pointer {.importc, cdecl, dynlib: libgtk3Path,
                                    raises: [], tags: [], forbids: [].}
+ src/nigui/private/gtk3/gtk3.nim: proc gtk_level_bar_set_value(pbar: pointer; value: cdouble) {.importc, cdecl,
    dynlib: libgtk3Path, raises: [], tags: [], forbids: [].}
+ src/nigui/private/gtk3/gtk3.nim: proc gtk_text_buffer_create_tag(buffer: pointer;
                                tag_name, property_name, value: cstring;
                                terminator: pointer): pointer {.importc, cdecl,
    dynlib: libgtk3Path, raises: [], tags: [], forbids: [].}
+ src/nigui/private/gtk3/gtk3.nim: proc gtk_text_buffer_insert_with_tags_by_name(buffer: pointer;
    iter: var GtkTextIter; text: cstring; len: cint; first_tag_name: cstring;
    terminator: pointer) {.importc, cdecl, dynlib: libgtk3Path, raises: [],
                           tags: [], forbids: [].}
```
