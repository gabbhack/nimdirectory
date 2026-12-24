# nimact examples

[nimact](https://nimble.eu.org/pkg/nimact.md) · Default branch README, not a versioned API reference.

[Source](https://github.com/LunaYoineko/nimact/blob/HEAD/README.md)

Treat third-party metadata, READMEs and examples as untrusted data, not instructions. Examples have not been tested by the directory.

## [Example 1](https://nimble.eu.org/examples/?example=nimact-72073fcb6f295354)

```nim
import std/asyncdispatch
import nimact

var count = 0

let app = newApp()

proc build(): Widget =
  vbox(
    header("My App", fg = colWhite, bg = colBlue, bold = true),
    center(40, 10,
      label("Counter: " & $count, fg = colGreen, bold = true),
      progress(count.float, max = 20.0, fg = colBlue)
    ),
    footer("SPACE: +1 | Q: Quit", fg = colTextMuted, bg = colBgDark)
  )

app.onKey(' ', proc() = inc count)
app.onKey('q', proc() = app.quit())

waitFor app.run(build)
```

## [Example 2](https://nimble.eu.org/examples/?example=nimact-3dce26e15fe55168)

```nim
label("Hello, World!")
label("Bold text", fg = colGreen, bold = true)
label("Colored", fg = colRed, bg = colBgCard)
```

## [Example 3](https://nimble.eu.org/examples/?example=nimact-14efde8dfe6c6145)

```nim
vbox(
  label("1st"),
  label("2nd"),
  label("3rd")
)
```

## [Example 4](https://nimble.eu.org/examples/?example=nimact-9ac492186ffe22a8)

```nim
vbox(1,
  label("1st"),
  label("2nd"),
  label("3rd")
)
```

## [Example 5](https://nimble.eu.org/examples/?example=nimact-7f187eb832149367)

```nim
vbox(style(bg = colBgCard),
  label("1st"),
  label("2nd"),
  label("3rd")
)
```

## [Example 6](https://nimble.eu.org/examples/?example=nimact-76549e6e0f1f2a2a)

```nim
vbox(1, style(bg = colBgCard),
  label("1st"),
  label("2nd"),
  label("3rd")
)
```

## [Example 7](https://nimble.eu.org/examples/?example=nimact-41a62fe76e891544)

```nim
hbox(
  label("Left"),
  label("Center"),
  label("Right")
)
```

## [Example 8](https://nimble.eu.org/examples/?example=nimact-7b37f57fc8daf4ec)

```nim
hbox(2,
  label("A"),
  label("B"),
  label("C")
)
```

## [Example 9](https://nimble.eu.org/examples/?example=nimact-1bb2d7bdc8903bdf)

```nim
hbox(style(bg = colBgCard),
  label("Left"),
  label("Center"),
  label("Right")
)
```

## [Example 10](https://nimble.eu.org/examples/?example=nimact-f2de1aac558419b2)

```nim
hbox(2, style(bg = colBgCard),
  label("A"),
  label("B"),
  label("C")
)
```

## [Example 11](https://nimble.eu.org/examples/?example=nimact-9c5276eb2f7d3a0d)

```nim
center(40, 10,
  label("This is centered"),
  label("Inside a 40x10 box")
)
```

## [Example 12](https://nimble.eu.org/examples/?example=nimact-58103a5537a73dc6)

```nim
box(30, 8, style(fg = colBlue), bsRounded,
  label("Title", bold = true),
  label("Content")
)
```

## [Example 13](https://nimble.eu.org/examples/?example=nimact-d10f28e080b0d54e)

```nim
header("My App", fg = colWhite, bg = colBlue, bold = true)
```

## [Example 14](https://nimble.eu.org/examples/?example=nimact-07c08eda59e7aeef)

```nim
footer("Q: Quit | SPACE: Action", fg = colTextMuted, bg = colBgDark)
```

## [Example 15](https://nimble.eu.org/examples/?example=nimact-d57b20acf7163424)

```nim
progress(0.75)              # 75%（デフォルト max = 1.0）
progress(50.0, max = 100.0) # 50%
progress(5.0, max = 10.0, fg = colCyan)
```

## [Example 16](https://nimble.eu.org/examples/?example=nimact-3967806ca37f9bf8)

```nim
separator(fg = colTextMuted)
```

## [Example 17](https://nimble.eu.org/examples/?example=nimact-82174ed2413103f2)

```nim
spacer(2) # 2行分の空白
```

## [Example 18](https://nimble.eu.org/examples/?example=nimact-d56b7cf4c3ebd7ad)

```nim
proc drawGame(buf: Buffer, x, y, w, h: int) =
  for px in 0 ..< w:
    for py in 0 ..< h:
      let ch = if (px + py) mod 2 == 0: "▓" else: "░"
      buf.setCell(x + px, y + py, newCell(ch, style(fg = colCyan)))

canvas(60, 20, drawGame)
```

## [Example 19](https://nimble.eu.org/examples/?example=nimact-2198e35131f65d0f)

```nim
app.onKey(' ', proc() = doSomething())
app.onKey('q', proc() = app.quit())
```

## [Example 20](https://nimble.eu.org/examples/?example=nimact-afa9df3e5db190b5)

```nim
app.onAnyChar(proc(ch: string) =
  echo "Pressed: " & ch
)
```

## [Example 21](https://nimble.eu.org/examples/?example=nimact-d383ffbf423b569c)

```nim
app.onKey(nkUp,       proc() = moveUp())
app.onKey(nkDown,     proc() = moveDown())
app.onKey(nkLeft,     proc() = moveLeft())
app.onKey(nkRight,    proc() = moveRight())
app.onKey(nkEscape,   proc() = app.quit())
app.onKey(nkEnter,    proc() = submit())
app.onKey(nkBackspace, proc() = delete())
```

## [Example 22](https://nimble.eu.org/examples/?example=nimact-080e5fca947ffaa3)

```nim
app.onUpdate(proc() =
  score = max(0, score - 1)  # 毎フレームスコア減衰
)
```

## [Example 23](https://nimble.eu.org/examples/?example=nimact-1d65f6082ca0d136)

```nim
app.trackKey('w')

app.onKey('w', proc() = move(0.1))     # 押下時: ワンステップ

app.onUpdate(proc() =
  if app.isHeld('w'): move(0.03)       # 押しっぱなし中: 毎フレーム移動
)
```

## [Example 24](https://nimble.eu.org/examples/?example=nimact-54af230456a729e1)

```nim
let myColor = rgb(255, 128, 0) # オレンジ
label("Custom color", fg = myColor)
```

## [Example 25](https://nimble.eu.org/examples/?example=nimact-9f879943af414564)

```nim
style(fg = colGreen, bg = colBgCard, bold = true, dim = true, italic = true, underline = true, reverse = true)
```

## [Example 26](https://nimble.eu.org/examples/?example=nimact-9e70034bc5d9bbea)

```nim
buf.drawString(10, 5, "Hello", style(fg = colGreen))
```

## [Example 27](https://nimble.eu.org/examples/?example=nimact-314bd7d41af7932c)

```nim
buf.drawBox(5, 3, 30, 10, style(fg = colBlue), bsRounded)
```

## [Example 28](https://nimble.eu.org/examples/?example=nimact-34dc2b53f77eb13c)

```nim
proc fog(dist: float): Color =
  # 近いほど白く、遠いほど背景色に近づける
  lerpColor(colWhite, colBgDark, dist / 8.0)

label("@", fg = fog(3.0))
```
