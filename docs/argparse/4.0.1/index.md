# argparse 4.0.1 API

Reference: [argparse](https://nimble.eu.org/docs/argparse/4.0.1/) · full · 87 indexed declarations

Commit: 98c7c99bfbcaae750ac515a6fd603f85ed68668f · Compiler: 2.4.4 · Coverage: 53%

## Declared requirements

```text
nim >= 1.0.10
```

## Builds

Isolated builds without dependencies. Not run means unknown.

- 2.4.4 (Linux amd64): docs full, compile passed, tests not run
- 2.2.4 (Linux amd64): docs full, compile passed, tests not run

## Modules

- [argparse](https://nimble.eu.org/docs/argparse/4.0.1/m-6b897e99d0f6.md): 10 declarations
- [argparse/backend](https://nimble.eu.org/docs/argparse/4.0.1/m-c765f4f510f5.md): 32 declarations
- [argparse/filler](https://nimble.eu.org/docs/argparse/4.0.1/m-db8e72fc36a0.md): 15 declarations
- [argparse/macrohelp](https://nimble.eu.org/docs/argparse/4.0.1/m-b8f3a4b7f5b1.md): 30 declarations

## API diff

4.0.1 → devel: 0 added, 0 removed, 1 changed. [4.0.1](https://nimble.eu.org/docs/argparse/4.0.1/index.md) → [devel](https://nimble.eu.org/docs/argparse/devel/index.md)

```diff
- src/argparse/macrohelp.nim: ident = ident
+ src/argparse/macrohelp.nim: ident = newIdentNode
```
