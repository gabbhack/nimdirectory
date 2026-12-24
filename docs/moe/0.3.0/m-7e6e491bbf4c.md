# moepkg/register — moe 0.3.0

[Version index](https://nimble.eu.org/docs/moe/0.3.0/index.md) · [Source](https://github.com/fox0430/moe/blob/b246c84fe533d81ecfaab8d3dfccadecef22a2df/src/moepkg/register.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type Register

[Source](https://github.com/fox0430/moe/blob/b246c84fe533d81ecfaab8d3dfccadecef22a2df/src/moepkg/register.nim#L4) · [Declaration](https://nimble.eu.org/docs/moe/0.3.0/m-7e6e491bbf4c.html#s-6738ac8c97a4)

```nim
type Register = object
  buffer*: seq[seq[Rune]]
  isLine*: bool
  name*: string
```

## type Registers

[Source](https://github.com/fox0430/moe/blob/b246c84fe533d81ecfaab8d3dfccadecef22a2df/src/moepkg/register.nim#L9) · [Declaration](https://nimble.eu.org/docs/moe/0.3.0/m-7e6e491bbf4c.html#s-05e7cd9139c3)

```nim
type Registers = object
  noNameRegister*: Register
  smallDeleteRegister*: Register
  numberRegister*: array[10, Register]
  namedRegister*: seq[Register]
```

## proc addRegister

[Source](https://github.com/fox0430/moe/blob/b246c84fe533d81ecfaab8d3dfccadecef22a2df/src/moepkg/register.nim#L39) · [Declaration](https://nimble.eu.org/docs/moe/0.3.0/m-7e6e491bbf4c.html#s-a0626f2fc3ea)

```nim
proc addRegister(registers: var Registers, buffer: seq[Rune], settings: EditorSettings)
```

## proc addRegister

[Source](https://github.com/fox0430/moe/blob/b246c84fe533d81ecfaab8d3dfccadecef22a2df/src/moepkg/register.nim#L47) · [Declaration](https://nimble.eu.org/docs/moe/0.3.0/m-7e6e491bbf4c.html#s-36daf9ec029c)

```nim
proc addRegister(registers: var Registers, buffer: seq[Rune], isLine: bool, settings: EditorSettings)
```

## proc addRegister

[Source](https://github.com/fox0430/moe/blob/b246c84fe533d81ecfaab8d3dfccadecef22a2df/src/moepkg/register.nim#L56) · [Declaration](https://nimble.eu.org/docs/moe/0.3.0/m-7e6e491bbf4c.html#s-17721ff57833)

```nim
proc addRegister(registers: var Registers, buffer: seq[seq[Rune]], settings: EditorSettings)
```

## proc addRegister

[Source](https://github.com/fox0430/moe/blob/b246c84fe533d81ecfaab8d3dfccadecef22a2df/src/moepkg/register.nim#L64) · [Declaration](https://nimble.eu.org/docs/moe/0.3.0/m-7e6e491bbf4c.html#s-b0444e4e2e4e)

```nim
proc addRegister(registers: var Registers, buffer: seq[seq[Rune]], isLine: bool, settings: EditorSettings)
```

## proc addRegister

[Source](https://github.com/fox0430/moe/blob/b246c84fe533d81ecfaab8d3dfccadecef22a2df/src/moepkg/register.nim#L73) · [Declaration](https://nimble.eu.org/docs/moe/0.3.0/m-7e6e491bbf4c.html#s-f9b3e4fcb8d9)

```nim
proc addRegister(registers: var Registers, buffer: seq[Rune], isLine, isDelete: bool, settings: EditorSettings)
```

## proc addRegister

[Source](https://github.com/fox0430/moe/blob/b246c84fe533d81ecfaab8d3dfccadecef22a2df/src/moepkg/register.nim#L81) · [Declaration](https://nimble.eu.org/docs/moe/0.3.0/m-7e6e491bbf4c.html#s-6e2d0b3c49ab)

```nim
proc addRegister(registers: var Registers, buffer: seq[seq[Rune]], isLine, isDelete: bool, settings: EditorSettings)
```

## proc addRegister

[Source](https://github.com/fox0430/moe/blob/b246c84fe533d81ecfaab8d3dfccadecef22a2df/src/moepkg/register.nim#L114) · [Declaration](https://nimble.eu.org/docs/moe/0.3.0/m-7e6e491bbf4c.html#s-f087d0693f4d)

```nim
proc addRegister(registers: var Registers, buffer: seq[Rune], name: string, settings: EditorSettings)
```

## proc addRegister

[Source](https://github.com/fox0430/moe/blob/b246c84fe533d81ecfaab8d3dfccadecef22a2df/src/moepkg/register.nim#L123) · [Declaration](https://nimble.eu.org/docs/moe/0.3.0/m-7e6e491bbf4c.html#s-1518a4c2175e)

```nim
proc addRegister(registers: var Registers, buffer: seq[Rune], isLine: bool, name: string, settings: EditorSettings)
```

## proc addRegister

[Source](https://github.com/fox0430/moe/blob/b246c84fe533d81ecfaab8d3dfccadecef22a2df/src/moepkg/register.nim#L133) · [Declaration](https://nimble.eu.org/docs/moe/0.3.0/m-7e6e491bbf4c.html#s-ec5505b63953)

```nim
proc addRegister(registers: var Registers, buffer: seq[seq[Rune]], name: string, settings: EditorSettings)
```

## proc addRegister

[Source](https://github.com/fox0430/moe/blob/b246c84fe533d81ecfaab8d3dfccadecef22a2df/src/moepkg/register.nim#L142) · [Declaration](https://nimble.eu.org/docs/moe/0.3.0/m-7e6e491bbf4c.html#s-ed1d49502a14)

```nim
proc addRegister(registers: var Registers, buffer: seq[seq[Rune]], isLine: bool, name: string, settings: EditorSettings)
```

## proc searchByName

[Source](https://github.com/fox0430/moe/blob/b246c84fe533d81ecfaab8d3dfccadecef22a2df/src/moepkg/register.nim#L153) · [Declaration](https://nimble.eu.org/docs/moe/0.3.0/m-7e6e491bbf4c.html#s-cc1f3a58c5ca)

```nim
proc searchByName(registers: Registers, name: string): Option[Register]
```
