# inimpkg/commands — inim devel

[Version index](https://nimble.eu.org/docs/inim/devel/index.md) · [Source](https://github.com/inim-repl/INim/blob/282b1c5d6623f7cc15f7a6fa6fc27259954f85e7/inimpkg/commands.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## proc ls

[Source](https://github.com/inim-repl/INim/blob/282b1c5d6623f7cc15f7a6fa6fc27259954f85e7/inimpkg/commands.nim#L37) · [Declaration](https://nimble.eu.org/docs/inim/devel/m-af9b51bb3a2e.html#s-b00098aa0ab3)

```nim
proc ls(dir: string = getCurrentDir()): seq[string] {.command.}
```

```text
Print contents of a directory
```

## proc cd

[Source](https://github.com/inim-repl/INim/blob/282b1c5d6623f7cc15f7a6fa6fc27259954f85e7/inimpkg/commands.nim#L44) · [Declaration](https://nimble.eu.org/docs/inim/devel/m-af9b51bb3a2e.html#s-f21f82f8d16b)

```nim
proc cd(dir: string = getHomeDir()): string {.command.}
```

```text
Change dir
```

## proc pwd

[Source](https://github.com/inim-repl/INim/blob/282b1c5d6623f7cc15f7a6fa6fc27259954f85e7/inimpkg/commands.nim#L53) · [Declaration](https://nimble.eu.org/docs/inim/devel/m-af9b51bb3a2e.html#s-e968bde2ee81)

```nim
proc pwd(): string {.command.}
```

```text
Print current path
```

## proc call

[Source](https://github.com/inim-repl/INim/blob/282b1c5d6623f7cc15f7a6fa6fc27259954f85e7/inimpkg/commands.nim#L58) · [Declaration](https://nimble.eu.org/docs/inim/devel/m-af9b51bb3a2e.html#s-76f92a5baa12)

```nim
proc call(cmd: string) {.command.}
```

```text
Execute a shell command
```
