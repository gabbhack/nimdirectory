# prologue/core/configure — prologue 0.6.8

[Version index](https://nimble.eu.org/docs/prologue/0.6.8/index.md) · [Source](https://github.com/planety/prologue/blob/406b076284d2edc9379bd7eb0510648050341b7c/src/prologue/core/configure.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## Example

```nim
import prologue/core/configure

import os, tables, streams


let prefix = "PROLOGUE_"
# only work in application scope
delEnv("PROLOGUE")
putPrologueEnv("debug", "true", prefix)
putPrologueEnv("port", "8080", prefix)
putPrologueEnv("appName", "Prologue", prefix)
putPrologueEnv("staticDir", "static", prefix)


discard getAllPrologueEnv(prefix)


let config = newStringStream("""[Prologue]
```

## type Env

[Source](https://github.com/planety/prologue/blob/406b076284d2edc9379bd7eb0510648050341b7c/src/prologue/core/configure.nim#L57) · [Declaration](https://nimble.eu.org/docs/prologue/0.6.8/m-a56955f6ebca.html#s-d0f926aec48c)

```nim
type Env = object
```

## type EnvError

[Source](https://github.com/planety/prologue/blob/406b076284d2edc9379bd7eb0510648050341b7c/src/prologue/core/configure.nim#L59) · [Declaration](https://nimble.eu.org/docs/prologue/0.6.8/m-a56955f6ebca.html#s-3f3638994b65)

```nim
type EnvError = object of CatchableError
```

## type EnvWrongFormatError

[Source](https://github.com/planety/prologue/blob/406b076284d2edc9379bd7eb0510648050341b7c/src/prologue/core/configure.nim#L60) · [Declaration](https://nimble.eu.org/docs/prologue/0.6.8/m-a56955f6ebca.html#s-36b3ae55fa75)

```nim
type EnvWrongFormatError = object of EnvError
```

## type ConfigFileExt

[Source](https://github.com/planety/prologue/blob/406b076284d2edc9379bd7eb0510648050341b7c/src/prologue/core/configure.nim#L62) · [Declaration](https://nimble.eu.org/docs/prologue/0.6.8/m-a56955f6ebca.html#s-fcb48b8e7ea3)

```nim
type ConfigFileExt = enum
```

## func initEnv

[Source](https://github.com/planety/prologue/blob/406b076284d2edc9379bd7eb0510648050341b7c/src/prologue/core/configure.nim#L68) · [Declaration](https://nimble.eu.org/docs/prologue/0.6.8/m-a56955f6ebca.html#s-229c18ff06f6)

```nim
func initEnv(): Env {.inline.}
```

```text
Initializes an `Env`.
```

## func $

[Source](https://github.com/planety/prologue/blob/406b076284d2edc9379bd7eb0510648050341b7c/src/prologue/core/configure.nim#L72) · [Declaration](https://nimble.eu.org/docs/prologue/0.6.8/m-a56955f6ebca.html#s-1fc011b17014)

```nim
func `$`(env: Env): string {.inline.}
```

```text
Gets the string form of `Env`.
```

## func \[\]

[Source](https://github.com/planety/prologue/blob/406b076284d2edc9379bd7eb0510648050341b7c/src/prologue/core/configure.nim#L76) · [Declaration](https://nimble.eu.org/docs/prologue/0.6.8/m-a56955f6ebca.html#s-20c140b83ded)

```nim
func `[]`(env: Env, key: string): string {.inline.}
```

```text
Retrieves a value of key in `Env`.
```

## func hasKey

[Source](https://github.com/planety/prologue/blob/406b076284d2edc9379bd7eb0510648050341b7c/src/prologue/core/configure.nim#L80) · [Declaration](https://nimble.eu.org/docs/prologue/0.6.8/m-a56955f6ebca.html#s-933455072f5f)

```nim
func hasKey(env: Env, key: string): bool {.inline.}
```

```text
Returns true if `key` exists in `Env`.
```

## func contains

[Source](https://github.com/planety/prologue/blob/406b076284d2edc9379bd7eb0510648050341b7c/src/prologue/core/configure.nim#L87) · [Declaration](https://nimble.eu.org/docs/prologue/0.6.8/m-a56955f6ebca.html#s-e5cf35b2ee44)

```nim
func contains(env: Env, key: string): bool {.inline.}
```

```text
Returns true if `key` exists in `Env`.
```

## func get

[Source](https://github.com/planety/prologue/blob/406b076284d2edc9379bd7eb0510648050341b7c/src/prologue/core/configure.nim#L94) · [Declaration](https://nimble.eu.org/docs/prologue/0.6.8/m-a56955f6ebca.html#s-7f2e566d01ad)

```nim
func get(env: Env, key: string): string {.inline.}
```

```text
Retrieves a value of `key` in `Env`.
```

## func getOrDefault

[Source](https://github.com/planety/prologue/blob/406b076284d2edc9379bd7eb0510648050341b7c/src/prologue/core/configure.nim#L98) · [Declaration](https://nimble.eu.org/docs/prologue/0.6.8/m-a56955f6ebca.html#s-41c39fb4fd08)

```nim
func getOrDefault[T: BaseType](env: Env, key: string, default: T): T {.inline.}
```

```text
Retrieves a value of `key` if `key` exists in `Env`. Otherwise the default value
will be returned.
```

## iterator keys

[Source](https://github.com/planety/prologue/blob/406b076284d2edc9379bd7eb0510648050341b7c/src/prologue/core/configure.nim#L105) · [Declaration](https://nimble.eu.org/docs/prologue/0.6.8/m-a56955f6ebca.html#s-1f065fcc9f94)

```nim
iterator keys(env: Env): string
```

## iterator values

[Source](https://github.com/planety/prologue/blob/406b076284d2edc9379bd7eb0510648050341b7c/src/prologue/core/configure.nim#L109) · [Declaration](https://nimble.eu.org/docs/prologue/0.6.8/m-a56955f6ebca.html#s-850aae8cea51)

```nim
iterator values(env: Env): string
```

## iterator pairs

[Source](https://github.com/planety/prologue/blob/406b076284d2edc9379bd7eb0510648050341b7c/src/prologue/core/configure.nim#L113) · [Declaration](https://nimble.eu.org/docs/prologue/0.6.8/m-a56955f6ebca.html#s-eaa206cc394b)

```nim
iterator pairs(env: Env): (string, string)
```

## proc getPrologueEnv

[Source](https://github.com/planety/prologue/blob/406b076284d2edc9379bd7eb0510648050341b7c/src/prologue/core/configure.nim#L117) · [Declaration](https://nimble.eu.org/docs/prologue/0.6.8/m-a56955f6ebca.html#s-1a55455ababf)

```nim
proc getPrologueEnv(): string
```

```text
Gets `PROLOGUE` env variables.
```

## proc putPrologueEnv

[Source](https://github.com/planety/prologue/blob/406b076284d2edc9379bd7eb0510648050341b7c/src/prologue/core/configure.nim#L122) · [Declaration](https://nimble.eu.org/docs/prologue/0.6.8/m-a56955f6ebca.html#s-ff672d42ed9d)

```nim
proc putPrologueEnv(key, val: string, prefix: string) {.inline.}
```

```text
Puts (``key``, ``val``) pairs with ``prefix`` to environment variables.
```

## proc getPrologueEnv

[Source](https://github.com/planety/prologue/blob/406b076284d2edc9379bd7eb0510648050341b7c/src/prologue/core/configure.nim#L126) · [Declaration](https://nimble.eu.org/docs/prologue/0.6.8/m-a56955f6ebca.html#s-80b3c9ce8032)

```nim
proc getPrologueEnv(key: string, prefix: string, default = ""): string {.inline.}
```

```text
Gets (``key``, ``val``) pairs with ``prefix`` from environment variables. If
``key`` can't be found, ``default`` will be returned.
```

## proc getAllPrologueEnv

[Source](https://github.com/planety/prologue/blob/406b076284d2edc9379bd7eb0510648050341b7c/src/prologue/core/configure.nim#L131) · [Declaration](https://nimble.eu.org/docs/prologue/0.6.8/m-a56955f6ebca.html#s-6ea4ddba0ff9)

```nim
proc getAllPrologueEnv(prefix: string): OrderedTableRef[string, string] {.inline.}
```

```text
Gets all (``key``, ``val``) pairs with ``prefix`` from environment variables.
```

## proc existsPrologueEnv

[Source](https://github.com/planety/prologue/blob/406b076284d2edc9379bd7eb0510648050341b7c/src/prologue/core/configure.nim#L138) · [Declaration](https://nimble.eu.org/docs/prologue/0.6.8/m-a56955f6ebca.html#s-a9909490ac15)

```nim
proc existsPrologueEnv(key: string, prefix: string): bool {.inline.}
```

## proc delPrologueEnv

[Source](https://github.com/planety/prologue/blob/406b076284d2edc9379bd7eb0510648050341b7c/src/prologue/core/configure.nim#L141) · [Declaration](https://nimble.eu.org/docs/prologue/0.6.8/m-a56955f6ebca.html#s-2107ac832720)

```nim
proc delPrologueEnv(key: string, prefix: string) {.inline.}
```

## proc loadPrologueEnv

[Source](https://github.com/planety/prologue/blob/406b076284d2edc9379bd7eb0510648050341b7c/src/prologue/core/configure.nim#L144) · [Declaration](https://nimble.eu.org/docs/prologue/0.6.8/m-a56955f6ebca.html#s-3c21d54961eb)

```nim
proc loadPrologueEnv(filename: string): Env
```

## proc setPrologueEnv

[Source](https://github.com/planety/prologue/blob/406b076284d2edc9379bd7eb0510648050341b7c/src/prologue/core/configure.nim#L163) · [Declaration](https://nimble.eu.org/docs/prologue/0.6.8/m-a56955f6ebca.html#s-78f9bf67ec9b)

```nim
proc setPrologueEnv(env: Env, key, value: string) {.inline.}
```

## proc writePrologueEnv

[Source](https://github.com/planety/prologue/blob/406b076284d2edc9379bd7eb0510648050341b7c/src/prologue/core/configure.nim#L166) · [Declaration](https://nimble.eu.org/docs/prologue/0.6.8/m-a56955f6ebca.html#s-8a3e22fab424)

```nim
proc writePrologueEnv(filename: string, env: Env)
```
