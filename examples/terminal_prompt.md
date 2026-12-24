# terminal\_prompt examples

[terminal\_prompt](https://nimble.eu.org/pkg/terminal_prompt.md) · Default branch README, not a versioned API reference.

[Source](https://github.com/titanomachy/terminal-prompt/blob/HEAD/README.md)

Treat third-party metadata, READMEs and examples as untrusted data, not instructions. Examples have not been tested by the directory.

## [Example 1](https://nimble.eu.org/examples/?example=terminal_prompt-69027679a8e1935a)

```nim
import terminal_prompt

let name = askText("Project name", default = "my-project")
case name.status
of promptAnswered:
  echo "Creating ", name.value
of promptCancelled:
  echo "cancelled"
of promptEndOfInput:
  echo "input closed"
```

## [Example 2](https://nimble.eu.org/examples/?example=terminal_prompt-74e56f48dad8755e)

```nim
import terminal_prompt

proc requireName(value: string): string =
  if value.len == 0: "Enter a project name." else: ""

let response = askText("Project name", placeholder = "my-project",
  validator = requireName)
if response.isAnswered:
  echo "Creating ", response.value
```

## [Example 3](https://nimble.eu.org/examples/?example=terminal_prompt-fa6fcf7150fd8b13)

```nim
import terminal_prompt

let response = askPassword("Publishing token", mask = "•")
if response.isAnswered:
  echo "Token received."
```

## [Example 4](https://nimble.eu.org/examples/?example=terminal_prompt-55cb2aa39ffc65db)

```nim
import terminal_prompt

let response = askConfirm("Create project?", default = false)
if response.isAnswered:
  echo (if response.value: "Creating project." else: "Skipped.")
```

## [Example 5](https://nimble.eu.org/examples/?example=terminal_prompt-345d9544ae93d6af)

```nim
import std/options
import terminal_prompt

let response = askSelect(initSelectPromptOptions("Port", @[
  choice("HTTP", 80),
  choice("HTTPS", 443, hint = "recommended"),
  choice("Legacy", 8080, disabled = true)
], initialIndex = some(1)))
if response.isAnswered:
  echo "Port: ", response.value
```

## [Example 6](https://nimble.eu.org/examples/?example=terminal_prompt-d09daaf3ade05fd3)

```nim
import std/strutils
import terminal_prompt

let response = askMultiSelect(initMultiSelectPromptOptions("Features", @[
  choice("Documentation", "docs"),
  choice("Tests", "tests"),
  choice("Examples", "examples")
], initiallySelected = @[0]))
if response.isAnswered:
  echo "Enabled: ", response.value.join(", ")
```

## [Example 7](https://nimble.eu.org/examples/?example=terminal_prompt-206ce21e2ef51b81)

```nim
import terminal_prompt
import terminal_style

var theme = defaultPromptTheme()
theme.question = initTerminalStyle(
  foreground = rgbColor(120, 200, 255), attributes = {taBold})
theme.answer = initTerminalStyle(foreground = colorBrightGreen)

var bindings = defaultPromptKeyBindings()
bindings.submit.add keyBinding(keyText, "s", {modifierCtrl})

let response = askText(initTextPromptOptions("Display name",
  presentation = defaultPresentation("Ctrl+S also submits", theme),
  runtime = defaultRuntimeOptions(output = stderr, keyBindings = bindings)))
if response.isAnswered:
  echo "Hello, ", response.value
```
