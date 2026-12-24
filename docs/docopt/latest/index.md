# docopt 0.7.1 API

Reference: [docopt](https://nimble.eu.org/docs/docopt/0.7.1/) · source · 20 indexed declarations

Commit: efaa112b6df172a9168c4eb581ab8dda1fbcfe2a · Compiler: unknown · Coverage: 85%

Static source index only. Conditional declarations, macros and inferred types may be missing.

Build diagnostic:

```text
/src/src/docopt.nim(7, 8) Error: cannot open file: regex
```

## Declared requirements

```text
nim >= 0.20.0
regex >= 0.11.1
```

## Builds

Isolated builds without dependencies. Not run means unknown.

- 2.4.4 (Linux amd64): docs failed, compile failed, tests not run
- 2.2.4 (Linux amd64): docs failed, compile failed, tests not run

## Modules

- [docopt](https://nimble.eu.org/docs/docopt/0.7.1/m-da983488d86a.md): 3 declarations
- [docopt/dispatch](https://nimble.eu.org/docs/docopt/0.7.1/m-784114950f96.md): 1 declarations
- [docopt/util](https://nimble.eu.org/docs/docopt/0.7.1/m-8002cc19724a.md): 6 declarations
- [docopt/value](https://nimble.eu.org/docs/docopt/0.7.1/m-c11e7ff6e91f.md): 10 declarations

## API diff

0.7.0 → 0.7.1: 0 added, 0 removed, 2 changed. [0.7.0](https://nimble.eu.org/docs/docopt/0.7.0/index.md) → [0.7.1](https://nimble.eu.org/docs/docopt/0.7.1/index.md)

```diff
- src/docopt.nim: type DocoptLanguageError = object of Exception
+ src/docopt.nim: type DocoptLanguageError = object of CatchableError
- src/docopt.nim: type DocoptExit = object of Exception
  usage*: string
+ src/docopt.nim: type DocoptExit = object of CatchableError
  usage*: string
```
