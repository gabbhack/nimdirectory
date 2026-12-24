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

0.2.7 → devel: 20 added, 1 removed, 23 changed. [0.2.7](https://nimble.eu.org/docs/nigui/0.2.7/index.md) → [devel](https://nimble.eu.org/docs/nigui/devel/index.md)

```diff
- requires nim >= 0.19.0
+ requires nim >= 1.0.0
- src/nigui.nim: proc init(window: WindowImpl) {.raises: [Exception], tags: [RootEffect,
    ReadIOEffect, ReadDirEffect], forbids: [].}
+ src/nigui.nim: proc init(window: WindowImpl) {.raises: [CatchableError, Exception], tags: [
    RootEffect, ReadIOEffect, ReadDirEffect], forbids: [].}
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
- src/nigui.nim: method add(window: Window; control: Control) {.base, raises: [Exception],
    tags: [RootEffect], forbids: [].}
+ src/nigui.nim: method add(window: Window; control: Control) {.base,
    raises: [Exception, CatchableError], tags: [RootEffect], forbids: [].}
- src/nigui.nim: method add(container: Container; control: Control) {.base, raises: [Exception],
    tags: [RootEffect], forbids: [].}
+ src/nigui.nim: method add(container: Container; control: Control) {.base,
    raises: [CatchableError, Exception], tags: [RootEffect], forbids: [].}
- src/nigui.nim: method x=(control: Control; x: int) {.base, raises: [Exception],
                                      tags: [RootEffect], forbids: [].}
+ src/nigui.nim: method x=(control: Control; x: int) {.base, raises: [CatchableError, Exception],
                                      tags: [RootEffect], forbids: [].}
- src/nigui.nim: method y=(control: Control; y: int) {.base, raises: [Exception],
                                      tags: [RootEffect], forbids: [].}
+ src/nigui.nim: method y=(control: Control; y: int) {.base, raises: [CatchableError, Exception],
                                      tags: [RootEffect], forbids: [].}
- src/nigui.nim: method frame=(container: Container; frame: Frame) {.base, raises: [Exception],
    tags: [RootEffect], forbids: [].}
+ src/nigui.nim: method frame=(container: Container; frame: Frame) {.base,
    raises: [CatchableError, Exception], tags: [RootEffect], forbids: [].}
- src/nigui.nim: method remove(container: Container; control: Control) {.base, locks: "unknown",
    raises: [Exception], tags: [RootEffect], forbids: [].}
+ src/nigui.nim: method remove(container: Container; control: Control) {.base, locks: "unknown",
    raises: [CatchableError, Exception], tags: [RootEffect], forbids: [].}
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
