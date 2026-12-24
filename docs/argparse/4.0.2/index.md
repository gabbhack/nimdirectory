# argparse 4.0.2 API

Reference: [argparse](https://nimble.eu.org/docs/argparse/4.0.2/) · full · 87 indexed declarations

Commit: 8485f8cb9d86de9bfa2406ebf3b06691f8066c35 · Compiler: 2.4.4 · Coverage: 53%

## Declared requirements

```text
nim >= 1.0.10
```

## Builds

Isolated builds without dependencies. Not run means unknown.

- 2.4.4 (Linux amd64): docs full, compile passed, tests not run
- 2.2.4 (Linux amd64): docs full, compile passed, tests not run

## Modules

- [argparse](https://nimble.eu.org/docs/argparse/4.0.2/m-6b897e99d0f6.md): 10 declarations
- [argparse/backend](https://nimble.eu.org/docs/argparse/4.0.2/m-c765f4f510f5.md): 32 declarations
- [argparse/filler](https://nimble.eu.org/docs/argparse/4.0.2/m-db8e72fc36a0.md): 15 declarations
- [argparse/macrohelp](https://nimble.eu.org/docs/argparse/4.0.2/m-b8f3a4b7f5b1.md): 30 declarations

## API diff

4.0.1 → 4.0.2: 0 added, 0 removed, 1 changed. [4.0.1](https://nimble.eu.org/docs/argparse/4.0.1/index.md) → [4.0.2](https://nimble.eu.org/docs/argparse/4.0.2/index.md)

```diff
- src/argparse/macrohelp.nim: ident = ident
+ src/argparse/macrohelp.nim: ident = newIdentNode
```
