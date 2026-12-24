# inim 1.0.0 API

Reference: [inim](https://nimble.eu.org/docs/inim/1.0.0/) · source · 35 indexed declarations

Commit: e3de600e0e96587aaf71d5695a7daec3f7796ecf · Compiler: unknown · Coverage: 20%

Static source index only. Conditional declarations, macros and inferred types may be missing.

Build diagnostic:

```text
/src/inim.nim(5, 8) Error: cannot open file: noise
```

## Declared requirements

```text
cligen >= 1.5.22
noise >= 0.1.4
```

## Builds

Isolated builds without dependencies. Not run means unknown.

- 2.4.4 (Linux amd64): docs failed, compile failed, tests not run
- 2.2.4 (Linux amd64): docs failed, compile failed, tests not run

## Modules

- [inim](https://nimble.eu.org/docs/inim/1.0.0/m-a052cb4e6491.md): 4 declarations
- [inimpkg/commands](https://nimble.eu.org/docs/inim/1.0.0/m-af9b51bb3a2e.md): 4 declarations
- [inimpkg/logic](https://nimble.eu.org/docs/inim/1.0.0/m-ed989501e50a.md): 27 declarations

## API diff

0.6.1 → 1.0.0: 35 added, 8 removed, 0 changed. [0.6.1](https://nimble.eu.org/docs/inim/0.6.1/index.md) → [1.0.0](https://nimble.eu.org/docs/inim/1.0.0/index.md)

```diff
- requires cligen >= 1.2.0
+ requires cligen >= 1.5.22
- src/inim.nim: var commands: seq[string] = @[]
- src/inim.nim: proc getNimVersion(): string
- src/inim.nim: proc hasIndentTrigger(line: string): bool
- src/inim.nim: proc initApp(nim, srcFile: string, showHeader: bool, flags = "", rcFilePath = RcFilePath, showColor = true, noAutoIndent = false)
- src/inimpkg/commands.nim: proc ls(dir: string = getCurrentDir()): seq[string] {.command.}
- src/inimpkg/commands.nim: proc cd(dir: string = getHomeDir()): string {.command.}
- src/inimpkg/commands.nim: proc pwd(): string {.command.}
- src/inimpkg/commands.nim: proc call(cmd: string) {.command.}
+ inim.nim: var commands: seq[string] = @[]
+ inim.nim: proc getNimVersion(): string
+ inim.nim: proc hasIndentTrigger(line: string): bool
+ inim.nim: proc initApp(nim, srcFile: string, showHeader: bool, flags = "", rcFilePath = RcFilePath, showColor = true, noAutoIndent = false)
+ inimpkg/commands.nim: proc ls(dir: string = getCurrentDir()): seq[string] {.command.}
+ inimpkg/commands.nim: proc cd(dir: string = getHomeDir()): string {.command.}
+ inimpkg/commands.nim: proc pwd(): string {.command.}
+ inimpkg/commands.nim: proc call(cmd: string) {.command.}
+ inimpkg/logic.nim: var commands: seq[string] = @[]
+ inimpkg/logic.nim: type App = ref object
  nim*: string
  srcFile*: string
  showHeader*: bool
  flags*: string
  rcFile*: string
  showColor*: bool
  showTypes*: bool
  noAutoIndent*: bool
  editor*: string
  prompt*: string
  withTools*: bool
+ inimpkg/logic.nim: proc `$`(a: App): string
+ inimpkg/logic.nim: var app: App
+ inimpkg/logic.nim: var indentSpaces = "  "
+ inimpkg/logic.nim: const ConfigDir = getConfigDir() / "inim"
+ inimpkg/logic.nim: const RcFilePath = ConfigDir / "inim.ini"
+ inimpkg/logic.nim: let bufferSource = getTempDir() & "inim_" & $uniquePrefix & ".nim"
+ inimpkg/logic.nim: let validCodeSource = getTempDir() & "inimvc_" & $uniquePrefix & ".nim"
+ inimpkg/logic.nim: let tmpHistory = getTempDir() & "inim_history_" & $uniquePrefix & ".nim"
+ inimpkg/logic.nim: var currentExpression = ""
+ inimpkg/logic.nim: var currentOutputLine = 0
+ inimpkg/logic.nim: var validCode = ""
+ inimpkg/logic.nim: var tempIndentCode = ""
+ inimpkg/logic.nim: var indentLevel = 0
+ inimpkg/logic.nim: var previouslyIndented = false
+ inimpkg/logic.nim: var sessionNoAutoIndent = false
+ inimpkg/logic.nim: var buffer: File
+ inimpkg/logic.nim: proc getNimVersion(): string
+ inimpkg/logic.nim: proc welcomeScreen()
+ inimpkg/logic.nim: proc cleanExit(exitCode = 0)
+ inimpkg/logic.nim: proc getFileData(path: string): string
+ inimpkg/logic.nim: proc init(preload = "")
+ inimpkg/logic.nim: proc hasIndentTrigger(line: string): bool
+ inimpkg/logic.nim: proc initApp(nim, srcFile: string, showHeader: bool, flags = "", rcFilePath = RcFilePath, showColor = true, noAutoIndent = false): App
+ inimpkg/logic.nim: proc runCodeAndExit()
+ inimpkg/logic.nim: proc doRepl()
```
