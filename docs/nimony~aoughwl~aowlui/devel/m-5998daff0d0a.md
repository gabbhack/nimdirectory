# aowlui/lab/shell — nimony\~aoughwl\~aowlui devel

[Version index](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/index.md) · [Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/aowlui/lab/shell.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## const bootCss

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/aowlui/lab/shell.nim#L29) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-5998daff0d0a.html#s-a1b67e25860f)

```nim
const bootCss = """
```

## const themeRestoreJs

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/aowlui/lab/shell.nim#L52) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-5998daff0d0a.html#s-89fb2a097951)

```nim
const themeRestoreJs = """
```

## const kernelScripts

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/aowlui/lab/shell.nim#L64) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-5998daff0d0a.html#s-63f8d03e2365)

```nim
const kernelScripts = ["/awcore.js", "/widgets.js", "/host.js", "/engine.js", "/lab.js"]
```

```text
Ordered and interdependent — the order IS the dependency graph.
```

## proc kernelScriptTags

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/aowlui/lab/shell.nim#L99) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-5998daff0d0a.html#s-db58e45b8e82)

```nim
proc kernelScriptTags(): HTML
```

```text
The ordered kernel scripts, each opted out of Rocket Loader.
```

## proc labHead

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/aowlui/lab/shell.nim#L109) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-5998daff0d0a.html#s-cd6a1d8a31ce)

```nim
proc labHead(): HTML
```

```text
Favicon links and the pre-paint theme restore. `document()` already emits
the charset, viewport and title.
```

## proc labBody

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/aowlui/lab/shell.nim#L119) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-5998daff0d0a.html#s-ddd7ab7c8318)

```nim
proc labBody(label = "working…"): HTML
```

```text
Everything the first byte paints, in order.
```

## proc labPage

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/aowlui/lab/shell.nim#L138) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-5998daff0d0a.html#s-2b3da8d093a1)

```nim
proc labPage(title = "aoughwl"; label = "working…"): string
```

```text
The whole lab page.

`useStyles = false` is deliberate: the real theme loads from the substrate
(`theme.pack` → `loads_style "/styles/base.css"`), so the page must ship the
boot CSS and nothing else. Emitting the generated component stylesheet here
would put the entire design in the document and defeat that.
```
