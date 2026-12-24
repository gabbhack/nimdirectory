# nimgen devel API

Reference: [nimgen](https://nimble.eu.org/docs/nimgen/devel/) · source · 59 indexed declarations

Commit: 6c24d4a727045313b46165f62a815558ba4e0873 · Compiler: unknown · Coverage: 5%

Static source index only. Conditional declarations, macros and inferred types may be missing.

Build diagnostic:

```text
/src/src/nimgen/runcfg.nim(1, 22) Error: cannot open file: regex
```

## Declared requirements

```text
nim >= 0.19.0
c2nim >= 0.9.14
regex >= 0.12.0
```

## Builds

Isolated builds without dependencies. Not run means unknown.

- 2.4.4 (Linux amd64): docs failed, compile failed, tests not run
- 2.2.4 (Linux amd64): docs failed, compile failed, tests not run

## Modules

- [nimgen/c2nim](https://nimble.eu.org/docs/nimgen/devel/m-e09e886d6cca.md): 1 declarations
- [nimgen/external](https://nimble.eu.org/docs/nimgen/devel/m-bfa80ff98a53.md): 11 declarations
- [nimgen/file](https://nimble.eu.org/docs/nimgen/devel/m-d88be0dfbcc7.md): 8 declarations
- [nimgen/fileops](https://nimble.eu.org/docs/nimgen/devel/m-beac054f3992.md): 9 declarations
- [nimgen/gencore](https://nimble.eu.org/docs/nimgen/devel/m-43111fe23771.md): 3 declarations
- [nimgen/globals](https://nimble.eu.org/docs/nimgen/devel/m-c654b8d851c7.md): 23 declarations
- [nimgen/runcfg](https://nimble.eu.org/docs/nimgen/devel/m-6a80025c95cc.md): 4 declarations

## API diff

0.5.1 → devel: 1 added, 0 removed, 0 changed. [0.5.1](https://nimble.eu.org/docs/nimgen/0.5.1/index.md) → [devel](https://nimble.eu.org/docs/nimgen/devel/index.md)

```diff
- requires regex >= 0.10.0
+ requires regex >= 0.12.0
+ src/nimgen/globals.nim: var gGitBranch = ""
```
