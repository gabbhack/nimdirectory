# unicodedb devel API

Reference: [unicodedb](https://nimble.eu.org/docs/unicodedb/devel/) · source · 358 indexed declarations

Commit: c8ac23555a0149b0740492a213c33fec275a5a24 · Compiler: unknown · Coverage: 11%

Static source index only. Conditional declarations, macros and inferred types may be missing.

Build diagnostic:

```text
/src/src/unicodedb/names.nim(9, 8) Error: cannot open file: ./names_data
```

## Declared requirements

```text
nim >= 1.6.20
```

## Builds

Isolated builds without dependencies. Not run means unknown.

- 2.4.4 (Linux amd64): docs failed, compile failed, tests not run
- 2.2.4 (Linux amd64): docs failed, compile failed, tests not run

## Modules

- [unicodedb](https://nimble.eu.org/docs/unicodedb/devel/m-ed53651961a4.md): 1 declarations
- [unicodedb/blocks](https://nimble.eu.org/docs/unicodedb/devel/m-068acbe6c296.md): 10 declarations
- [unicodedb/blocks\_data](https://nimble.eu.org/docs/unicodedb/devel/m-1b3ff6603a24.md): 2 declarations
- [unicodedb/casing](https://nimble.eu.org/docs/unicodedb/devel/m-9e78e395990f.md): 7 declarations
- [unicodedb/casing\_data](https://nimble.eu.org/docs/unicodedb/devel/m-9e3561cfe347.md): 26 declarations
- [unicodedb/collation](https://nimble.eu.org/docs/unicodedb/devel/m-35e4d05b0205.md): 3 declarations
- [unicodedb/compositions](https://nimble.eu.org/docs/unicodedb/devel/m-edcd67cfd309.md): 2 declarations
- [unicodedb/compositions\_data](https://nimble.eu.org/docs/unicodedb/devel/m-bfe6cda5e2b8.md): 2 declarations
- [unicodedb/decompositions](https://nimble.eu.org/docs/unicodedb/devel/m-29b7421bec7a.md): 4 declarations
- [unicodedb/decompositions\_data](https://nimble.eu.org/docs/unicodedb/devel/m-361e854bb711.md): 4 declarations
- [unicodedb/names](https://nimble.eu.org/docs/unicodedb/devel/m-c943d1dc02a6.md): 2 declarations
- [unicodedb/properties](https://nimble.eu.org/docs/unicodedb/devel/m-62e12d86dc2d.md): 28 declarations
- [unicodedb/properties\_data](https://nimble.eu.org/docs/unicodedb/devel/m-dd0213f43cf8.md): 37 declarations
- [unicodedb/scripts](https://nimble.eu.org/docs/unicodedb/devel/m-a1d3ce421df1.md): 3 declarations
- [unicodedb/scripts\_data](https://nimble.eu.org/docs/unicodedb/devel/m-a802b191e9f0.md): 178 declarations
- [unicodedb/segmentation](https://nimble.eu.org/docs/unicodedb/devel/m-174fb9bb312d.md): 2 declarations
- [unicodedb/segmentation\_data](https://nimble.eu.org/docs/unicodedb/devel/m-d99ae35ecffb.md): 25 declarations
- [unicodedb/types](https://nimble.eu.org/docs/unicodedb/devel/m-3955d556b7b6.md): 3 declarations
- [unicodedb/types\_data](https://nimble.eu.org/docs/unicodedb/devel/m-36f19336dd87.md): 14 declarations
- [unicodedb/widths](https://nimble.eu.org/docs/unicodedb/devel/m-684227d7f96c.md): 1 declarations
- [unicodedb/widths\_data](https://nimble.eu.org/docs/unicodedb/devel/m-fdb5a2d7e317.md): 4 declarations

## API diff

0.14.1 → devel: 1 added, 0 removed, 0 changed. [0.14.1](https://nimble.eu.org/docs/unicodedb/0.14.1/index.md) → [devel](https://nimble.eu.org/docs/unicodedb/devel/index.md)

```diff
+ src/unicodedb/scripts.nim: proc scriptMap(s: string): UnicodeScript {.raises: [ValueError].}
```
