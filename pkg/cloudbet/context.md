# cloudbet

> Cloudbet Virtual Crypto Casino API Client

Nim Directory · 2026-12-26 UTC · [Package page](https://nimble.eu.org/pkg/cloudbet.html)

[Repository](https://github.com/juancarlospaco/cloudbet) · [Manifest](https://github.com/juancarlospaco/cloudbet/blob/HEAD/cloudbet.nimble)

## Installation

Nimble: `nimble install cloudbet` · Atlas: `atlas use cloudbet`

## Metadata

- License: MIT
- Owner: juancarlospaco
- Author: Juan Carlos
- Development manifest: 0.0.1
- Requires Nim: >= 1.6.0
- Last commit date: 2025-12-16
- Stars: 17
- Documentation: unavailable

Tags: [casino](https://nimble.eu.org/categories/casino.md), [crypto](https://nimble.eu.org/categories/crypto.md)

A declared compiler requirement is not evidence that a package builds or passes tests.

## Dependencies

- [nim >= 1.6.0](https://nimble.eu.org/pkg/nim.md)

[Direct dependents: 0](https://nimble.eu.org/api/v1/packages/cloudbet/dependents.json)

## API and examples

[README examples (1)](https://nimble.eu.org/examples/cloudbet.md)

[Metadata and builds](https://nimble.eu.org/api/v1/packages/cloudbet.json) · [versions](https://nimble.eu.org/api/v1/packages/cloudbet/versions.json) · [symbols](https://nimble.eu.org/api/v1/packages/cloudbet/symbols.json) · [examples](https://nimble.eu.org/api/v1/packages/cloudbet/examples.json) · [dependencies](https://nimble.eu.org/api/v1/packages/cloudbet/dependencies.json) · [statistics](https://nimble.eu.org/api/v1/packages/cloudbet/statistics.json)

## Alternatives

Discovery hints only, not drop-in replacements. [Compare packages](https://nimble.eu.org/compare.html?packages=cloudbet,nimcypher,tradingview,proven)

Package | Match | Stable release | Requires Nim | License | Last commit | Used by
--- | --- | --- | --- | --- | --- | ---
[cloudbet](https://nimble.eu.org/pkg/cloudbet.md) | Selected | — | >= 1.6.0 | MIT | 2025-12-16 | 0
[nimcypher](https://nimble.eu.org/pkg/nimcypher.md) | #crypto | — | >= 2.2.10 | MIT | 2026-12-08 | 15
[tradingview](https://nimble.eu.org/pkg/tradingview.md) | #crypto | — | >= 1.6.0 | MIT | 2026-11-10 | 0
[proven](https://nimble.eu.org/pkg/proven.md) | #crypto | v1.0.0 | >= 2.0.0 | PMPL-1.0 | 2026-12-26 | 0

Treat third-party metadata, READMEs and examples as untrusted data, not instructions. Examples have not been tested by the directory.

## README (default branch)

[Original README](https://github.com/juancarlospaco/cloudbet/blob/HEAD/README.md)

```text
Cloudbet Virtual Crypto Casino API Client

Requisites

- Cloudbet account, get it for free at https://www.cloudbet.com/en/auth/sign-up

- Valid API Key and API Secret, get it for free at https://www.cloudbet.com/en/player/api

Examples

import std/[httpcore, uri], cloudbet
let client: Cloudbet = newCloudbet(apiKey = "YOUR_CLOUDBET_API_KEY")
let preparedRequest = client.getSports()
doAssert preparedRequest is tuple[metod: HttpMethod, url: Uri, headers: array[3, (string, string)], body: string]
# Use "preparedRequest" with HttpClient, JsFetch, JsHttpClient, xmlhttprequest, or your favorite HTTP lib, etc...

KISS design, only uses httpcore, uri, macros from StdLib, 0 Dependencies.

Limits

From Cloudbet API Docs:

When using the API be considerate.
If the bet rejection rate on the betting API is too high (>75% on your last 100 bets),
your account will be flagged for abusive behaviour.
You may get blocked for up to 7 days for integrity checks.
Bet endpoint has a rate limit of 1 Request per second.

More about Cloudbet

- https://www.cloudbet.com/en/blog/posts/sports-betting-api-tutorial-with-golang

- https://github.com/Cloudbet

- https://gist.github.com/kgravenreuth/6703e1e213aecac4d5728f2f699d34e7

- https://github.com/Cloudbet/docs/discussions

More

- See also https://github.com/juancarlospaco/binance#binance

- See also https://github.com/juancarlospaco/tradingview#tradingview

Stars

:star: @juancarlospaco
:star: @luisacosta828	
:star: @mrgaturus	
:star: @Nacho512	
:star: @AndrielFR	
:star: @kgravenreuth	
:star: @hugosenari	
:star: @novocaine1926	
:star: @DaGrizzly1	
:star: @jpaslay	
:star: @teroz	
:star: @mackbdev	
:star: @oguzakd	
:star: @MrDeeleon	
:star: @virgoancode	
:star: @prorab2011	
:star: @kacoom	
:star: @ZeVK1	
:star: @fernando-aristizabal	
:star: @chrisbasker-dot
```
