# nimx/assets/android\_asset\_bundle — nimx 0.2

[Version index](https://nimble.eu.org/docs/nimx/0.2/index.md) · [Source](https://github.com/yglukhov/nimx/blob/d93a6795a7e473627e52763deee0cb2df2d1a7fc/nimx/assets/android_asset_bundle.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type AndroidAssetBundle

[Source](https://github.com/yglukhov/nimx/blob/d93a6795a7e473627e52763deee0cb2df2d1a7fc/nimx/assets/android_asset_bundle.nim#L4) · [Declaration](https://nimble.eu.org/docs/nimx/0.2/m-c48bd2d48cf4.html#s-4486afaac016)

```nim
type AndroidAssetBundle = ref object of AssetBundle
```

## proc newAndroidAssetBundle

[Source](https://github.com/yglukhov/nimx/blob/d93a6795a7e473627e52763deee0cb2df2d1a7fc/nimx/assets/android_asset_bundle.nim#L9) · [Declaration](https://nimble.eu.org/docs/nimx/0.2/m-c48bd2d48cf4.html#s-777a4d1208a2)

```nim
proc newAndroidAssetBundle(): AndroidAssetBundle
```

## method urlForPath

[Source](https://github.com/yglukhov/nimx/blob/d93a6795a7e473627e52763deee0cb2df2d1a7fc/nimx/assets/android_asset_bundle.nim#L12) · [Declaration](https://nimble.eu.org/docs/nimx/0.2/m-c48bd2d48cf4.html#s-aec8ca371244)

```nim
method urlForPath(ab: AndroidAssetBundle, path: string): string
```
