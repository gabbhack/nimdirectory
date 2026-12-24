# karax 1.6.0 API

Reference: [karax](https://nimble.eu.org/docs/karax/1.6.0/) · source · 501 indexed declarations

Commit: 34029a0641d74dce0001369055996e3d7a2d7961 · Compiler: unknown · Coverage: 7%

Static source index only. Conditional declarations, macros and inferred types may be missing.

Build diagnostic:

```text
No conventional root module found.
```

## Declared requirements

```text
nim >= 0.18.0
ws
dotenv >= 2.0.0
```

## Modules

- [experiments/echartstest](https://nimble.eu.org/docs/karax/1.6.0/m-e6a59ad11326.md): 1 declarations
- [experiments/nextgen](https://nimble.eu.org/docs/karax/1.6.0/m-d7a41810452e.md): 2 declarations
- [experiments/oldwidgets](https://nimble.eu.org/docs/karax/1.6.0/m-ecb9843074f9.md): 22 declarations
- [experiments/trello/knete](https://nimble.eu.org/docs/karax/1.6.0/m-dea7dc4227c8.md): 26 declarations
- [experiments/trello/trello](https://nimble.eu.org/docs/karax/1.6.0/m-02a7eca0f137.md): 1 declarations
- [experiments/trello/widgets](https://nimble.eu.org/docs/karax/1.6.0/m-f1b6b95856cf.md): 11 declarations
- [karax/autocomplete](https://nimble.eu.org/docs/karax/1.6.0/m-0c3cc76ecb21.md): 3 declarations
- [karax/compact](https://nimble.eu.org/docs/karax/1.6.0/m-fd83183157e1.md): 3 declarations
- [karax/errors](https://nimble.eu.org/docs/karax/1.6.0/m-4122701c3589.md): 6 declarations
- [karax/i18n](https://nimble.eu.org/docs/karax/1.6.0/m-2a91ef611b1a.md): 9 declarations
- [karax/jdict](https://nimble.eu.org/docs/karax/1.6.0/m-ebaf2376d2bd.md): 14 declarations
- [karax/jjson](https://nimble.eu.org/docs/karax/1.6.0/m-327ba42cc35f.md): 20 declarations
- [karax/jstrutils](https://nimble.eu.org/docs/karax/1.6.0/m-a24adb694c29.md): 18 declarations
- [karax/jwebsockets](https://nimble.eu.org/docs/karax/1.6.0/m-570f01bcc259.md): 5 declarations
- [karax/kajax](https://nimble.eu.org/docs/karax/1.6.0/m-790fa95a530d.md): 22 declarations
- [karax/karax](https://nimble.eu.org/docs/karax/1.6.0/m-f94ab69910a6.md): 32 declarations
- [karax/karaxdsl](https://nimble.eu.org/docs/karax/1.6.0/m-d834487e5d11.md): 3 declarations
- [karax/kdom\_impl](https://nimble.eu.org/docs/karax/1.6.0/m-c777acb85d87.md): 193 declarations
- [karax/languages](https://nimble.eu.org/docs/karax/1.6.0/m-ba2a753277ee.md): 3 declarations
- [karax/localstorage](https://nimble.eu.org/docs/karax/1.6.0/m-6525cb96b293.md): 5 declarations
- [karax/lookuptables](https://nimble.eu.org/docs/karax/1.6.0/m-0877fce2803f.md): 2 declarations
- [karax/reactive](https://nimble.eu.org/docs/karax/1.6.0/m-1860017cd385.md): 27 declarations
- [karax/shash](https://nimble.eu.org/docs/karax/1.6.0/m-341e0e135712.md): 3 declarations
- [karax/tools/static\_server](https://nimble.eu.org/docs/karax/1.6.0/m-666ff488671d.md): 2 declarations
- [karax/vdom](https://nimble.eu.org/docs/karax/1.6.0/m-c615ff634c48.md): 53 declarations
- [karax/vstyles](https://nimble.eu.org/docs/karax/1.6.0/m-67988b61ec9f.md): 13 declarations
- [karax/xdom](https://nimble.eu.org/docs/karax/1.6.0/m-eed287de0b13.md): 2 declarations

## API diff

1.5.0 → 1.6.0: 1 added, 0 removed, 0 changed. [1.5.0](https://nimble.eu.org/docs/karax/1.5.0/index.md) → [1.6.0](https://nimble.eu.org/docs/karax/1.6.0/index.md)

```diff
+ karax/vdom.nim: proc add(parent: VNode, kids: openarray[VNode])
```
