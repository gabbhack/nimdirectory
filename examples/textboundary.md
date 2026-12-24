# textboundary examples

[textboundary](https://nimble.eu.org/pkg/textboundary.md) · Default branch README, not a versioned API reference.

[Source](https://github.com/poyeshsoftware/textboundary/blob/HEAD/README.md)

Treat third-party metadata, READMEs and examples as untrusted data, not instructions. Examples have not been tested by the directory.

## [Example 1](https://nimble.eu.org/examples/?example=textboundary-a0e79eb0c3037610)

```nim
import textboundary
let report = audit("é\n\xFF")
doAssert report.samples[0].offset == 3
doAssert report.samples[0].line == 2
```

## [Example 2](https://nimble.eu.org/examples/?example=textboundary-254d5209034daa11)

```nim
var scan = initScanner(maxSamples = 3)
scan.feed("\xEF\xBB")
scan.feed("\xBFx\r")
scan.feed("\n\xF0\x9F")
let r = scan.finish()
doAssert r.bom and r.crlf == 1
doAssert r.samples[0].kind == incomplete
doAssert scan.finish() == r
```

## [Example 3](https://nimble.eu.org/examples/?example=textboundary-8b9a2a90618a4851)

```nim
let batch = auditFile("sample.bin", chunkSize = 32768, maxSamples = 0)
doAssert batch.errors == 1 and batch.samples.len == 0
```

## [Example 4](https://nimble.eu.org/examples/?example=textboundary-b971f94fbc173503)

```nim
let lines = audit("first\r\nsecond\nlast\r")
doAssert lines.crlf == 1 and lines.lf == 1 and lines.cr == 1
```

## [Example 5](https://nimble.eu.org/examples/?example=textboundary-9e42117bb47f55ab)

```nim
let damaged = audit("\xE2A")
doAssert damaged.samples[0].kind == badContinuation
doAssert damaged.scalars == 1
```
