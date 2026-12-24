# nimcrypto 0.7.3 API

Reference: [nimcrypto](https://nimble.eu.org/docs/nimcrypto/0.7.3/) · full · 420 indexed declarations

Commit: b3dbc9c4d08e58c5b7bfad6dc7ef2ee52f2f4c08 · Compiler: 2.4.4 · Coverage: 26%

## Declared requirements

```text
nim >= 1.6
```

## Builds

Isolated builds without dependencies. Not run means unknown.

- 2.4.4 (Linux amd64): docs full, compile passed, tests failed
- 2.2.4 (Linux amd64): docs full, compile passed, tests failed

## Modules

- [nimcrypto/bcmode](https://nimble.eu.org/docs/nimcrypto/0.7.3/m-f64728cbc954.md): 76 declarations
- [nimcrypto/blake2](https://nimble.eu.org/docs/nimcrypto/0.7.3/m-3d426591630c.md): 26 declarations
- [nimcrypto/blowfish](https://nimble.eu.org/docs/nimcrypto/0.7.3/m-8ddc0024f97a.md): 15 declarations
- [nimcrypto/cpufeatures](https://nimble.eu.org/docs/nimcrypto/0.7.3/m-b60fa7520fb2.md): 4 declarations
- [nimcrypto/hash](https://nimble.eu.org/docs/nimcrypto/0.7.3/m-896c6b9cde46.md): 13 declarations
- [nimcrypto/hmac](https://nimble.eu.org/docs/nimcrypto/0.7.3/m-53501b5ba4d1.md): 43 declarations
- [nimcrypto/keccak](https://nimble.eu.org/docs/nimcrypto/0.7.3/m-31562482ce6b.md): 29 declarations
- [nimcrypto/rijndael](https://nimble.eu.org/docs/nimcrypto/0.7.3/m-efafec2866c6.md): 18 declarations
- [nimcrypto/ripemd](https://nimble.eu.org/docs/nimcrypto/0.7.3/m-711ba1e759c7.md): 19 declarations
- [nimcrypto/sha](https://nimble.eu.org/docs/nimcrypto/0.7.3/m-0af57a401a34.md): 15 declarations
- [nimcrypto/sha2/sha2](https://nimble.eu.org/docs/nimcrypto/0.7.3/m-923028948edc.md): 52 declarations
- [nimcrypto/sha2/sha2\_avx](https://nimble.eu.org/docs/nimcrypto/0.7.3/m-b31d614a4d5d.md): 5 declarations
- [nimcrypto/sha2/sha2\_avx2](https://nimble.eu.org/docs/nimcrypto/0.7.3/m-b64995a8df97.md): 6 declarations
- [nimcrypto/sha2/sha2\_common](https://nimble.eu.org/docs/nimcrypto/0.7.3/m-0f2ed1121b25.md): 35 declarations
- [nimcrypto/sha2/sha2\_ref](https://nimble.eu.org/docs/nimcrypto/0.7.3/m-d8ba410668f9.md): 4 declarations
- [nimcrypto/sha2/sha2\_sha](https://nimble.eu.org/docs/nimcrypto/0.7.3/m-5e0f757bee9f.md): 4 declarations
- [nimcrypto/sysrand](https://nimble.eu.org/docs/nimcrypto/0.7.3/m-cf310fe3a954.md): 2 declarations
- [nimcrypto/twofish](https://nimble.eu.org/docs/nimcrypto/0.7.3/m-5ddec7a2219e.md): 15 declarations
- [nimcrypto/utils](https://nimble.eu.org/docs/nimcrypto/0.7.3/m-87eb8747551f.md): 39 declarations

## API diff

0.7.2 → 0.7.3: 0 added, 0 removed, 1 changed. [0.7.2](https://nimble.eu.org/docs/nimcrypto/0.7.2/index.md) → [0.7.3](https://nimble.eu.org/docs/nimcrypto/0.7.3/index.md)

```diff
- nimcrypto/bcmode.nim: func getTag[T](ctx: var GCM[T]): array[16, byte] {.noinit.}
+ nimcrypto/bcmode.nim: func getTag[T](ctx: var GCM[T]): array[GCMBlockSize, byte] {.noinit.}
```
