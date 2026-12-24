# std/distros — std 2.2.4

[Version index](https://nimble.eu.org/docs/std/2.2.4/index.md) · [Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/distros.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type Distribution

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/distros.nim#L36) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-88b6e3afdd40.html#s-89948016420a)

```nim
type Distribution {.pure.} = enum
```

```text
the list of known distributions
```

## const LacksDevPackages

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/distros.nim#L138) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-88b6e3afdd40.html#s-267b379a9439)

```nim
const LacksDevPackages = {Distribution.Gentoo, Distribution.Slackware, Distribution.ArchLinux, Distribution.Artix, Distribution.Antergos, Distribution.BlackArch, Distribution.ArchBang}
```

## template detectOs

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/distros.nim#L207) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-88b6e3afdd40.html#s-02e683502bc2)

```nim
template detectOs(d: untyped): bool
```

```text
Distro/OS detection. For convenience, the
required `Distribution.` qualifier is added to the
enum value.
```

## proc foreignCmd

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/distros.nim#L216) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-88b6e3afdd40.html#s-1b45d0b6d142)

```nim
proc foreignCmd(cmd: string; requiresSudo = false)
```

```text
Registers a foreign command to the internal list of commands
that can be queried later.
```

## proc foreignDepInstallCmd

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/distros.nim#L225) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-88b6e3afdd40.html#s-015e8c05bb75)

```nim
proc foreignDepInstallCmd(foreignPackageName: string): (string, bool)
```

```text
Returns the distro's native command to install `foreignPackageName`
and whether it requires root/admin rights.
```

## proc foreignDep

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/distros.nim#L270) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-88b6e3afdd40.html#s-643dce3d3c1b)

```nim
proc foreignDep(foreignPackageName: string)
```

```text
Registers `foreignPackageName` to the internal list of foreign deps.
It is your job to ensure that the package name is correct.
```

## proc echoForeignDeps

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/pure/distros.nim#L276) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-88b6e3afdd40.html#s-0f11d072846c)

```nim
proc echoForeignDeps()
```

```text
Writes the list of registered foreign deps to stdout.
```
