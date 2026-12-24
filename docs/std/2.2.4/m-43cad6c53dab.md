# std/symlinks — std 2.2.4

[Version index](https://nimble.eu.org/docs/std/2.2.4/index.md) · [Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/std/symlinks.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## proc symlinkExists

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/std/symlinks.nim#L9) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-43cad6c53dab.html#s-d8547f1ba11b)

```nim
proc symlinkExists(link: Path): bool {.inline, tags: [ReadDirEffect], sideEffect.}
```

```text
Returns true if the symlink `link` exists. Will return true
regardless of whether the link points to a directory or file.
```

## proc createSymlink

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/std/symlinks.nim#L14) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-43cad6c53dab.html#s-96207acdd489)

```nim
proc createSymlink(src, dest: Path) {.inline.}
```

```text
Create a symbolic link at `dest` which points to the item specified
by `src`. On most operating systems, will fail if a link already exists.

.. warning:: Some OS's (such as Microsoft Windows) restrict the creation
  of symlinks to root users (administrators) or users with developer mode enabled.

See also:
* `createHardlink proc`_
* `expandSymlink proc`_
```

## proc expandSymlink

[Source](https://github.com/nim-lang/Nim/blob/f7145dd26efeeeb6eeae6fff649db244d81b212d/lib/std/symlinks.nim#L26) · [Declaration](https://nimble.eu.org/docs/std/2.2.4/m-43cad6c53dab.html#s-a71d962429b7)

```nim
proc expandSymlink(symlinkPath: Path): Path {.inline.}
```

```text
Returns a string representing the path to which the symbolic link points.

On Windows this is a noop, `symlinkPath` is simply returned.

See also:
* `createSymlink proc`_
```
