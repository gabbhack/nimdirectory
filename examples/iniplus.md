# iniplus examples

[iniplus](https://nimble.eu.org/pkg/iniplus.md) · Default branch README, not a versioned API reference.

[Source](https://codeberg.org/onbox/iniplus/src/branch/main/README.md)

Treat third-party metadata, READMEs and examples as untrusted data, not instructions. Examples have not been tested by the directory.

## [Example 1](https://nimble.eu.org/examples/?example=iniplus-9ff6bcea22364033)

```nim
requires "iniplus ^= 0.3.3" # This is the recommended way to import iniplus

requires "iniplus == 0.3.3" # Not bad, but also, you could use the semver-compatible operator and get compatible bug fixes.
requires "iniplus@0.3.3" # Same exact thing

requires "iniplus < 0.3.3"  # No minimum version but it's ok if u know what you're doing.
requires "iniplus <= 0.3.3" # Same thing here
```

## [Example 2](https://nimble.eu.org/examples/?example=iniplus-142cd371e7daf8a0)

```nim
requires "iniplus >= 0.3.3" # Suspectible to breakage, no maximum limit.
requires "iniplus > 0.3.3" # Same thing

requires "iniplus" # Horrible! No minimum or maximum version!
requires "iniplus@head" # This is technically worse since HEAD could contain WIP commits.
```
