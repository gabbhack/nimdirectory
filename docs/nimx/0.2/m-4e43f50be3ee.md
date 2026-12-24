# nimx/assets/asset\_cache — nimx 0.2

[Version index](https://nimble.eu.org/docs/nimx/0.2/index.md) · [Source](https://github.com/yglukhov/nimx/blob/d93a6795a7e473627e52763deee0cb2df2d1a7fc/nimx/assets/asset_cache.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type AssetCache

[Source](https://github.com/yglukhov/nimx/blob/d93a6795a7e473627e52763deee0cb2df2d1a7fc/nimx/assets/asset_cache.nim#L4) · [Declaration](https://nimble.eu.org/docs/nimx/0.2/m-4e43f50be3ee.html#s-173158ba85f9)

```nim
type AssetCache = TableRef[string, Variant]
```

## template newAssetCache

[Source](https://github.com/yglukhov/nimx/blob/d93a6795a7e473627e52763deee0cb2df2d1a7fc/nimx/assets/asset_cache.nim#L6) · [Declaration](https://nimble.eu.org/docs/nimx/0.2/m-4e43f50be3ee.html#s-4cc81f996bac)

```nim
template newAssetCache(): AssetCache
```

## template registerAsset

[Source](https://github.com/yglukhov/nimx/blob/d93a6795a7e473627e52763deee0cb2df2d1a7fc/nimx/assets/asset_cache.nim#L8) · [Declaration](https://nimble.eu.org/docs/nimx/0.2/m-4e43f50be3ee.html#s-010705f2704c)

```nim
template registerAsset(ac: AssetCache, path: string, asset: typed)
```
