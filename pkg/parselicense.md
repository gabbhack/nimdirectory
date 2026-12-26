# parselicense

> Parse Standard SPDX Licenses from string to Enum

Nim Directory · 2026-12-26 UTC · [Package page](https://nimble.eu.org/pkg/parselicense.html)

[Repository](https://github.com/juancarlospaco/parselicense) · [Manifest](https://github.com/juancarlospaco/parselicense/blob/HEAD/parselicense.nimble)

## Installation

Nimble: `nimble install parselicense` · Atlas: `atlas use parselicense`

## Metadata

- License: MIT
- Owner: juancarlospaco
- Author: Juan Carlos
- Development manifest: 0.1.0
- Requires Nim: >= 1.2.0
- Last commit date: 2020-04-08
- Stars: 4
- Documentation: unavailable

Tags: [spdx](https://nimble.eu.org/categories/spdx.md), [license](https://nimble.eu.org/categories/license.md), [parser](https://nimble.eu.org/categories/parser.md)

A declared compiler requirement is not evidence that a package builds or passes tests.

## Dependencies

- [nim >= 1.2.0](https://nimble.eu.org/pkg/nim.md)

[Direct dependents: 0](https://nimble.eu.org/api/v1/packages/parselicense/dependents.json)

## API and examples

[README examples (1)](https://nimble.eu.org/examples/parselicense.md)

[Metadata and builds](https://nimble.eu.org/api/v1/packages/parselicense.json) · [versions](https://nimble.eu.org/api/v1/packages/parselicense/versions.json) · [symbols](https://nimble.eu.org/api/v1/packages/parselicense/symbols.json) · [examples](https://nimble.eu.org/api/v1/packages/parselicense/examples.json) · [dependencies](https://nimble.eu.org/api/v1/packages/parselicense/dependencies.json) · [statistics](https://nimble.eu.org/api/v1/packages/parselicense/statistics.json)

## Alternatives

Discovery hints only, not drop-in replacements. [Compare packages](https://nimble.eu.org/compare.html?packages=parselicense,spdx_licenses,htmlparser,url)

Package | Match | Stable release | Requires Nim | License | Last commit | Used by
--- | --- | --- | --- | --- | --- | ---
[parselicense](https://nimble.eu.org/pkg/parselicense.md) | Selected | — | >= 1.2.0 | MIT | 2020-04-08 | 0
[spdx\_licenses](https://nimble.eu.org/pkg/spdx_licenses.md) | #spdx | — | >= 0.18.0 | BSD-3-Clause | 2019-03-16 | 0
[htmlparser](https://nimble.eu.org/pkg/htmlparser.md) | #parser | v0.1.0 | >= 1.6.0 | MIT | 2026-12-24 | 4
[url](https://nimble.eu.org/pkg/url.md) | #parser | 0.1.9 | >= 2.2.0 | BSD-3-Clause | 2026-12-17 | 1

Treat third-party metadata, READMEs and examples as untrusted data, not instructions. Examples have not been tested by the directory.

## README (default branch)

[Original README](https://github.com/juancarlospaco/parselicense/blob/HEAD/README.md)

```text
parseLicense

- Parse Standard SPDX Licenses from string to Enum. parseLicense(s: string): License.

- Tests. Documentation. Examples. Works at compile-time. Fast algo. $ Dollar for human-friendly Standard name.

Use

  static:
    const wtfplTxt = """DO WHAT THE FUCK YOU WANT TO PUBLIC LICENSE

Version 2, December 2004

Copyright (C) 2004 Sam Hocevar <sam@hocevar.net>

Everyone is permitted to copy and distribute verbatim or modified copies of
this license document, and changing it is allowed as long as the name is changed.

DO WHAT THE FUCK YOU WANT TO PUBLIC LICENSE

TERMS AND CONDITIONS FOR COPYING, DISTRIBUTION AND MODIFICATION

   0. You just DO WHAT THE FUCK YOU WANT TO.
"""
    doAssert parseLicense(wtfplTxt, default = Licenses.Mit) == Licenses.WTFPL
    doAssert parseLicense(wtfplTxt).get() == Licenses.WTFPL


    const zeroBsdTxt = """Copyright (C) 2006 by Rob Landley <rob@landley.net>

Permission to use, copy, modify, and/or distribute this software for any purpose
with or without fee is hereby granted.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE
OR OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
PERFORMANCE OF THIS SOFTWARE.
"""
    doAssert parseLicense(zeroBsdTxt, default = Licenses.Mit) == Licenses.ZeroBSD
    doAssert parseLicense(zeroBsdTxt).get() == Licenses.ZeroBSD


    const fairTxt = """Fair License <Copyright Information>

Usage of the works is permitted provided that this instrument is retained
with the works, so that any entity that uses the works is notified of this
instrument.

DISCLAIMER: THE WORKS ARE WITHOUT WARRANTY.
"""
    doAssert parseLicense(fairTxt, default = Licenses.Mit) == Licenses.Fair
    doAssert parseLicense(fairTxt).get() == Licenses.Fair

    const beerwareTxt = """"THE BEER-WARE LICENSE" (Revision 42):

<phk@FreeBSD.ORG> wrote this file. As long as you retain this notice you can
do whatever you want with this stuff. If we meet some day, and you think this
stuff is worth it, you can buy me a beer in return Poul-Henning Kamp
"""
    doAssert parseLicense(beerwareTxt, default = Licenses.Mit) == Licenses.Beerware
    doAssert parseLicense(beerwareTxt,).get() == Licenses.Beerware


    const curlTxt = """COPYRIGHT AND PERMISSION NOTICE Copyright (c) 1996 - 2015, Daniel Stenberg,
<daniel@haxx.se>.

All rights reserved.

Permission to use, copy, modify, and distribute this software for any purpose
with or without fee is hereby granted, provided that the above copyright notice
and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS
FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT OF THIRD PARTY RIGHTS. IN NO
EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES
OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS
IN THE SOFTWARE.

Except as contained in this notice, the name of a copyright holder shall not
be used in advertising or otherwise to promote the sale, use or other dealings
in this Software without prior written authorization of the copyright holder.
"""
    doAssert parseLicense(curlTxt, default = Licenses.Mit) == Licenses.Curl
    doAssert parseLicense(curlTxt,).get() == Licenses.Curl


  ## Works with lowercased and uppercased Licenses.
  const iscTxt = toLowerAscii("""ISC License Copyright (c) 2004-2010 by Internet Systems Consortium, Inc. ("ISC")

Copyright (c) 1995-2003 by Internet Software Consortium

Permission to use, copy, modify, and /or distribute this software for any
purpose with or without fee is hereby granted, provided that the above copyright
notice and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND ISC DISCLAIMS ALL WARRANTIES WITH REGARD
TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS.
IN NO EVENT SHALL ISC BE LIABLE FOR ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL
DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS,
WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING
OUT OF OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
""")
  doAssert parseLicense(iscTxt, default = Licenses.Mit) == Licenses.Isc
  doAssert parseLicense(iscTxt,).get() == Licenses.Isc


  ## Works with invalid Data (Not a License).
  doAssert parseLicense("Invalid data", default = Licenses.Mit) == Licenses.Mit
  doAssert parseLicense("Invalid data").isNone()



JavaScript

- For a version that works on the browser see the javascript folder.

Note

I am looking for a better algo that is small code and more efficient and precise,
I search and only found modules on other languages that compare whole strings,
or compare string lenghts, or compare filenames, or huge try...except chains of that.
My algo is what antivirus do basically, it wont need all license files shipped to compare to,
if you have a better algo that is faster smaller code and works at compile-time,
just send a pull request, and it will be merged.
```
