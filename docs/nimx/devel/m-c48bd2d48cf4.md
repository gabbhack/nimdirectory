# nimx/assets/android\_asset\_bundle — nimx devel

[Version index](https://nimble.eu.org/docs/nimx/devel/index.md) · [Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/assets/android_asset_bundle.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type AndroidAssetBundle

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/assets/android_asset_bundle.nim#L4) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-c48bd2d48cf4.html#s-4486afaac016)

```nim
type AndroidAssetBundle = ref object of AssetBundle
```

## proc newAndroidAssetBundle

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/assets/android_asset_bundle.nim#L9) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-c48bd2d48cf4.html#s-777a4d1208a2)

```nim
proc newAndroidAssetBundle(): AndroidAssetBundle
```

## method urlForPath

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/assets/android_asset_bundle.nim#L12) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-c48bd2d48cf4.html#s-aec8ca371244)

```nim
method urlForPath(ab: AndroidAssetBundle, path: string): string
```
