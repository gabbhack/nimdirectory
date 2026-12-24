# stablecoin\_hot\_submit

> Submit stablecoin businesses and products to the stablecoin.hot directory using an API token.

Nim Directory · 2026-12-24 UTC · [Package page](https://nimble.eu.org/pkg/stablecoin_hot_submit.html)

[Repository](https://github.com/payzum-hq/nim-stablecoin-hot-submit) · [Manifest](https://github.com/payzum-hq/nim-stablecoin-hot-submit/blob/HEAD/stablecoin_hot_submit.nimble) · [Website](https://stablecoin.hot/)

## Installation

Nimble: `nimble install stablecoin_hot_submit` · Atlas: `atlas use stablecoin_hot_submit`

## Metadata

- License: MIT
- Owner: payzum-hq
- Author: stablecoin.hot
- Latest tag: v0.1.0
- Development manifest: 0.1.0
- Requires Nim: >= 1.6.0
- Last commit date: 2026-12-24
- Stars: 0
- Documentation: unavailable

Tags: [stablecoin](https://nimble.eu.org/categories/stablecoin.md), [directory](https://nimble.eu.org/categories/directory.md), [payments](https://nimble.eu.org/categories/payments.md), [submit](https://nimble.eu.org/categories/submit.md), [sdk](https://nimble.eu.org/categories/sdk.md)

A declared compiler requirement is not evidence that a package builds or passes tests.

## Dependencies

- [nim >= 1.6.0](https://nimble.eu.org/pkg/nim.md)

[Direct dependents: 0](https://nimble.eu.org/api/v1/packages/stablecoin_hot_submit/dependents.json)

## API and examples

[README examples (1)](https://nimble.eu.org/examples/stablecoin_hot_submit.md)

[Metadata and builds](https://nimble.eu.org/api/v1/packages/stablecoin_hot_submit.json) · [versions](https://nimble.eu.org/api/v1/packages/stablecoin_hot_submit/versions.json) · [symbols](https://nimble.eu.org/api/v1/packages/stablecoin_hot_submit/symbols.json) · [examples](https://nimble.eu.org/api/v1/packages/stablecoin_hot_submit/examples.json) · [dependencies](https://nimble.eu.org/api/v1/packages/stablecoin_hot_submit/dependencies.json) · [statistics](https://nimble.eu.org/api/v1/packages/stablecoin_hot_submit/statistics.json)

## Alternatives

Discovery hints only, not drop-in replacements. [Compare packages](https://nimble.eu.org/compare.html?packages=stablecoin_hot_submit,lq,gumroad,paddle)

Package | Match | Stable release | Requires Nim | License | Last commit | Used by
--- | --- | --- | --- | --- | --- | ---
[stablecoin\_hot\_submit](https://nimble.eu.org/pkg/stablecoin_hot_submit.md) | Selected | — | >= 1.6.0 | MIT | 2026-12-24 | 0
[lq](https://nimble.eu.org/pkg/lq.md) | #directory | v5\_0\_1 | >= 1.6.0 | GPL-2.0 | 2026-12-13 | 0
[gumroad](https://nimble.eu.org/pkg/gumroad.md) | #payments | — | >= 2.0.0 | MIT | 2026-05-10 | 0
[paddle](https://nimble.eu.org/pkg/paddle.md) | #payments | — | >= 2.2.0 | MIT | 2026-05-07 | 0

Treat third-party metadata, READMEs and examples as untrusted data, not instructions. Examples have not been tested by the directory.

## README (default branch)

[Original README](https://github.com/payzum-hq/nim-stablecoin-hot-submit/blob/HEAD/README.md)

```text
stablecoin_hot_submit (Nim)

Nim SDK for submitting listings to stablecoin.hot using
an API token created at https://stablecoin.hot/developers/.

- Homepage: https://stablecoin.hot

- Source: https://github.com/payzum-hq/stablecoin-hot-sdks

- Nimble: https://nimble.directory/pkg/stablecoin_hot_submit

Install

nimble install stablecoin_hot_submit

The API is HTTPS-only, so compile with OpenSSL enabled: nim c -d:ssl app.nim
(the module raises a compile-time error otherwise).

Usage

import std/[json, os]
import stablecoin_hot_submit

let client = newClient(getEnv("STABLECOIN_HOT_TOKEN"))
let result = client.submit(%*{
  "name": "Acme",
  "tagline": "Pay bills with USDC.",
  "website": "https://acme.example",
  "categories": ["payments"],
  "chains": ["base"],
  "stablecoins": ["usdc"],
  "country": "AR",
  "geo_focus": ["LATAM"],
  "contact_email": "founder@acme.example",
  "tier_requested": "free"
})
echo result.redirect, " ", result.submissionId

Failures raise StablecoinHotError with status (0 for network/timeout),
code (invalid_token, rate_limited, invalid_payload, timeout,
network_error, ...), issues and the raw body. Requests are never retried.

Test

nimble test
```
