# shiori\_charset\_convert

> The SHIORI Message charset convert utility

Nim Directory · 2026-12-25 UTC · [Package page](https://nimble.eu.org/pkg/shiori_charset_convert.html)

[Repository](https://github.com/Narazaka/shiori_charset_convert-nim) · [Manifest](https://github.com/Narazaka/shiori_charset_convert-nim/blob/HEAD/shiori_charset_convert.nimble)

## Installation

Nimble: `nimble install shiori_charset_convert` · Atlas: `atlas use shiori_charset_convert`

## Metadata

- License: MIT
- Owner: Narazaka
- Author: Narazaka
- Latest tag: v1.0.0
- Development manifest: 1.0.0
- Requires Nim: >= 0.17.2
- Last commit date: 2018-01-20
- Stars: 0
- Documentation: unavailable

Tags: [shiori](https://nimble.eu.org/categories/shiori.md), [ukagaka](https://nimble.eu.org/categories/ukagaka.md)

A declared compiler requirement is not evidence that a package builds or passes tests.

## Dependencies

- [nim >= 0.17.2](https://nimble.eu.org/pkg/nim.md)

[Direct dependents: 0](https://nimble.eu.org/api/v1/packages/shiori_charset_convert/dependents.json)

## API and examples

[README examples (2)](https://nimble.eu.org/examples/shiori_charset_convert.md)

[Metadata and builds](https://nimble.eu.org/api/v1/packages/shiori_charset_convert.json) · [versions](https://nimble.eu.org/api/v1/packages/shiori_charset_convert/versions.json) · [symbols](https://nimble.eu.org/api/v1/packages/shiori_charset_convert/symbols.json) · [examples](https://nimble.eu.org/api/v1/packages/shiori_charset_convert/examples.json) · [dependencies](https://nimble.eu.org/api/v1/packages/shiori_charset_convert/dependencies.json) · [statistics](https://nimble.eu.org/api/v1/packages/shiori_charset_convert/statistics.json)

## Alternatives

Discovery hints only, not drop-in replacements. [Compare packages](https://nimble.eu.org/compare.html?packages=shiori_charset_convert,shiori,shioridll)

Package | Match | Stable release | Requires Nim | License | Last commit | Used by
--- | --- | --- | --- | --- | --- | ---
[shiori\_charset\_convert](https://nimble.eu.org/pkg/shiori_charset_convert.md) | Selected | — | >= 0.17.2 | MIT | 2018-01-20 | 0
[shiori](https://nimble.eu.org/pkg/shiori.md) | #shiori | — | >= 0.17.2 | MIT | 2018-01-20 | 0
[shioridll](https://nimble.eu.org/pkg/shioridll.md) | #shiori | — | >= 0.17.2 | MIT | 2025-02-18 | 0

Treat third-party metadata, READMEs and examples as untrusted data, not instructions. Examples have not been tested by the directory.

## README (default branch)

[Original README](https://github.com/Narazaka/shiori_charset_convert-nim/blob/HEAD/Readme.md)

```text
shiori_charset_convert

The SHIORI Message charset convert utility for Nim lang

Install

nimble install shiori_charset_convert


Basic Usage

import shiori_charset_convert

let utf8Request = "GET SHIORI/3.0\nCharset: Shift_JIS\nValue: ソ連を表示\n\n"
let sjisRequest = convert(utf8Request, "shift-jis", "utf-8")

echo shioriMessageToUtf8(sjisRequest) == utf8Request
echo shioriMessageFromUtf8(utf8Request) == sjisRequest

With SHIORI making

import shioridll
import shiori_charset_convert
import shiori
import tables

shioriLoadCallback = proc(dirpathStr: string): bool =
  true

# Request messages can always be treated as utf-8 in callback.
# Response messages from callback are encoded with Charset header value.
shioriRequestCallback = autoConvertShioriMessageCharset(proc(requestStr: string): string =
  let request = parseRequest(requestStr)
  var response = newResponse(headers = {"Charset": "Shift_JIS"}.newOrderedTable)
  if request.version != "3.0":
    response.statusCode = 400
    return $response

  case request.id:
    of "version":
      response.value = "0.0.1"
    of "OnBoot":
      response.value = r"\0\s[0]aaaaaa\e"
    else:
      response.status = Status.No_Content

  $response
)

shioriUnloadCallback = proc(): bool =
  true

License

This is released under MIT License.
```
