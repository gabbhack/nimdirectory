# openexchangerates

> OpenExchangeRates API Client for Nim. Works with/without SSL. Partially works with/without Free API Key.

Nim Directory · 2026-12-24 UTC · [Package page](https://nimble.eu.org/pkg/openexchangerates.html)

[Repository](https://github.com/juancarlospaco/nim-openexchangerates) · [Manifest](https://github.com/juancarlospaco/nim-openexchangerates/blob/HEAD/openexchangerates.nimble)

## Installation

Nimble: `nimble install openexchangerates` · Atlas: `atlas use openexchangerates`

## Metadata

- License: MIT
- Owner: juancarlospaco
- Author: Juan Carlos
- Development manifest: 0.2.0
- Requires Nim: >= 0.20.0
- Last commit date: 2019-06-06
- Stars: 4
- Documentation: unavailable

Tags: [money](https://nimble.eu.org/categories/money.md), [exchange](https://nimble.eu.org/categories/exchange.md), [openexchangerates](https://nimble.eu.org/categories/openexchangerates.md), [bitcoin](https://nimble.eu.org/categories/bitcoin.md), [gold](https://nimble.eu.org/categories/gold.md), [dollar](https://nimble.eu.org/categories/dollar.md), [euro](https://nimble.eu.org/categories/euro.md), [prices](https://nimble.eu.org/categories/prices.md)

A declared compiler requirement is not evidence that a package builds or passes tests.

## Dependencies

- [nim >= 0.20.0](https://nimble.eu.org/pkg/nim.md)

[Direct dependents: 1](https://nimble.eu.org/api/v1/packages/openexchangerates/dependents.json)

## API and examples

[README examples (1)](https://nimble.eu.org/examples/openexchangerates.md)

[Metadata and builds](https://nimble.eu.org/api/v1/packages/openexchangerates.json) · [versions](https://nimble.eu.org/api/v1/packages/openexchangerates/versions.json) · [symbols](https://nimble.eu.org/api/v1/packages/openexchangerates/symbols.json) · [examples](https://nimble.eu.org/api/v1/packages/openexchangerates/examples.json) · [dependencies](https://nimble.eu.org/api/v1/packages/openexchangerates/dependencies.json) · [statistics](https://nimble.eu.org/api/v1/packages/openexchangerates/statistics.json)

## Alternatives

Discovery hints only, not drop-in replacements. [Compare packages](https://nimble.eu.org/compare.html?packages=openexchangerates,money,coinbase_pro,barometreweb)

Package | Match | Stable release | Requires Nim | License | Last commit | Used by
--- | --- | --- | --- | --- | --- | ---
[openexchangerates](https://nimble.eu.org/pkg/openexchangerates.md) | Selected | — | >= 0.20.0 | MIT | 2019-06-06 | 1
[money](https://nimble.eu.org/pkg/money.md) | #money | — | >= 1.6.12 | MIT | 2026-09-29 | 0
[coinbase\_pro](https://nimble.eu.org/pkg/coinbase_pro.md) | #exchange | — | >= 1.4.2 | MIT | 2021-01-07 | 0
[barometreweb](https://nimble.eu.org/pkg/barometreweb.md) | #prices | — | >= 2.0.0 | MIT | 2026-09-05 | 0

Treat third-party metadata, READMEs and examples as untrusted data, not instructions. Examples have not been tested by the directory.

## README (default branch)

[Original README](https://github.com/juancarlospaco/nim-openexchangerates/blob/HEAD/README.md)

```text
nim-openexchangerates

OpenExchangeRates API Client for Nim.

Worldwide exchange prices + Bitcoin price + Gold price. No dependencies.

This module should work OK with and without SSL -d:ssl, API supports both.

Use

import openexchangerates

client = OpenExchangeRates(api_key: "21e7c27676972", . . . )
client.latest()
client.currencies()
 . . .

- Check the source code, is also executable by itself for an example.

Documentation

OpenExchangeRates(api_key: string, timeout: int8, round_float: bool, base: string, local_base: string)

Description: Returns JSON with current international exchange prices and Bitcoin price.
This module is a Nim port of a Python module.

Arguments:

- api_key Your API Key, you can get one API Key for Free, string type.

- timeout Timeout on Seconds for network connections, integer 8bits type, optional.

- round_float True to round floats to 2 decimals, boolean type, optional.

- base Base currency, Only for Pay accounts!, string type, optional.

- local_base Local Base currency, for Free accounts, to calculate values locally (offline), string type, optional.

Returns: JsonNode.

Dependencies: None.

State | OS | Description

:white_check_mark: | Linux | Works Ok

:white_check_mark: | Os X | Works Ok

:white_check_mark: | Windows | Works Ok

Contributors:

- Please Star this Repo on Github !, it helps to show up faster on searchs.

- Help and more Help and Interactive Quick Git Tutorial.

- English is the primary default spoken language, unless explicitly stated otherwise (eg. Dont send Translation Pull Request)

- Pull Requests for working passing unittests welcomed.

Licence:

- MIT.

Ethics and Humanism Policy:

- Religions is not allowed. Contributing means you agree with the COC.
```
