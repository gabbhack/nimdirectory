# nimgen 0.5.0 API

Reference: [nimgen](https://nimble.eu.org/docs/nimgen/0.5.0/) · source · 58 indexed declarations

Commit: 5be86fcd990162724298b4d3c9692fd3acd9f8ed · Compiler: unknown · Coverage: 5%

Static source index only. Conditional declarations, macros and inferred types may be missing.

Build diagnostic:

```text
/src/src/nimgen/runcfg.nim(1, 22) Error: cannot open file: regex
```

## Declared requirements

```text
nim >= 0.17.0
c2nim#3ec45c24585ebaed
regex >= 0.10.0
```

## Builds

Isolated builds without dependencies. Not run means unknown.

- 2.4.4 (Linux amd64): docs failed, compile failed, tests not run
- 2.2.4 (Linux amd64): docs failed, compile failed, tests not run

## Modules

- [nimgen/c2nim](https://nimble.eu.org/docs/nimgen/0.5.0/m-e09e886d6cca.md): 1 declarations
- [nimgen/external](https://nimble.eu.org/docs/nimgen/0.5.0/m-bfa80ff98a53.md): 11 declarations
- [nimgen/file](https://nimble.eu.org/docs/nimgen/0.5.0/m-d88be0dfbcc7.md): 8 declarations
- [nimgen/fileops](https://nimble.eu.org/docs/nimgen/0.5.0/m-beac054f3992.md): 9 declarations
- [nimgen/gencore](https://nimble.eu.org/docs/nimgen/0.5.0/m-43111fe23771.md): 3 declarations
- [nimgen/globals](https://nimble.eu.org/docs/nimgen/0.5.0/m-c654b8d851c7.md): 22 declarations
- [nimgen/runcfg](https://nimble.eu.org/docs/nimgen/0.5.0/m-6a80025c95cc.md): 4 declarations

## API diff

0.5.0 → devel: 1 added, 0 removed, 0 changed. [0.5.0](https://nimble.eu.org/docs/nimgen/0.5.0/index.md) → [devel](https://nimble.eu.org/docs/nimgen/devel/index.md)

```diff
- requires nim >= 0.17.0
- requires c2nim#3ec45c24585ebaed
- requires regex >= 0.10.0
+ requires nim >= 0.19.0
+ requires c2nim >= 0.9.14
+ requires regex >= 0.12.0
+ src/nimgen/globals.nim: var gGitBranch = ""
```
