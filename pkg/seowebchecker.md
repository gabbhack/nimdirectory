# seowebchecker

> Technical SEO audit library and CLI for on-page performance, tags, and content health

Nim Directory · 2026-12-25 UTC · [Package page](https://nimble.eu.org/pkg/seowebchecker.html)

[Repository](https://github.com/jaiganesh6999/seowebchecker-seoaudit-sdk) · [Manifest](https://github.com/jaiganesh6999/seowebchecker-seoaudit-sdk/blob/HEAD/nim/seowebchecker.nimble) · [Website](https://seowebchecker.com/)

## Installation

Nimble: `nimble install seowebchecker` · Atlas: `atlas use seowebchecker`

## Metadata

- License: MIT
- Owner: jaiganesh6999
- Author: SEOWebChecker
- Stable release: 1.0.1
- Latest tag: 1.0.1
- Development manifest: 1.0.0
- Requires Nim: >= 1.6.0
- Last commit date: 2026-10-27
- Stars: 4
- Documentation: unavailable

Tags: [seo](https://nimble.eu.org/categories/seo.md), [audit](https://nimble.eu.org/categories/audit.md), [analyzer](https://nimble.eu.org/categories/analyzer.md), [crawler](https://nimble.eu.org/categories/crawler.md), [seowebchecker](https://nimble.eu.org/categories/seowebchecker.md)

A declared compiler requirement is not evidence that a package builds or passes tests.

## Dependencies

- [nim >= 1.6.0](https://nimble.eu.org/pkg/nim.md)

[Direct dependents: 0](https://nimble.eu.org/api/v1/packages/seowebchecker/dependents.json)

## API and examples

[README examples (1)](https://nimble.eu.org/examples/seowebchecker.md)

[Metadata and builds](https://nimble.eu.org/api/v1/packages/seowebchecker.json) · [versions](https://nimble.eu.org/api/v1/packages/seowebchecker/versions.json) · [symbols](https://nimble.eu.org/api/v1/packages/seowebchecker/symbols.json) · [examples](https://nimble.eu.org/api/v1/packages/seowebchecker/examples.json) · [dependencies](https://nimble.eu.org/api/v1/packages/seowebchecker/dependencies.json) · [statistics](https://nimble.eu.org/api/v1/packages/seowebchecker/statistics.json)

## Alternatives

Discovery hints only, not drop-in replacements. [Compare packages](https://nimble.eu.org/compare.html?packages=seowebchecker,flowlogbook,constantine,powpow)

Package | Match | Stable release | Requires Nim | License | Last commit | Used by
--- | --- | --- | --- | --- | --- | ---
[seowebchecker](https://nimble.eu.org/pkg/seowebchecker.md) | Selected | 1.0.1 | >= 1.6.0 | MIT | 2026-10-27 | 0
[flowlogbook](https://nimble.eu.org/pkg/flowlogbook.md) | #audit | v0.3.1 | >= 2.2.0 | Apache-2.0 | 2026-07-12 | 1
[constantine](https://nimble.eu.org/pkg/constantine.md) | performance | v0.2.0 | >= 2.2.0 | MIT or Apache License 2.0 | 2026-12-07 | 0
[powpow](https://nimble.eu.org/pkg/powpow.md) | performance | — | >= 2.2.0 | LGPL-3.0-or-later | 2026-12-19 | 13

Treat third-party metadata, READMEs and examples as untrusted data, not instructions. Examples have not been tested by the directory.

## README (default branch)

[Original README](https://github.com/jaiganesh6999/seowebchecker-seoaudit-sdk/blob/HEAD/nim/README.md)

```text
SEOWebChecker for Nim

A high-performance technical SEO audit library and CLI binary for the Nim programming language, powered by SEOWebChecker.

Evaluates on-page search engine optimization, meta tags, mobile viewport configuration, canonical URL consistency, heading hierarchies, content volume, and HTTPS security with zero external runtime dependencies.

Features

- ⚡ Zero External Dependencies: Built entirely with Nim's native standard library (httpclient, json, strutils, times, parseopt).

- 🎯 Algorithmic Health Scoring: 0–100 health score with academic grade evaluation (A+ to F).

- 🛠️ Dual Mode: Use programmatically as a library (import seowebchecker) or as a standalone CLI tool (seowebchecker).

- 📊 Multi-Format Export: Generates console tables, raw JSON for CI/CD pipelines, and GitHub-flavored Markdown for pull request comments.

- 🚦 CI/CD Quality Gates: Enforce SEO health score minimum thresholds in deployment pipelines with automated exit codes.

Installation

Install using Nimble:

nimble install seowebchecker

Or install directly from GitHub:

nimble install https://github.com/jaiganesh6999/seowebchecker-seoaudit-sdk

CLI Usage

1. Visual Terminal Report

seowebchecker https://seowebchecker.com/

2. JSON Output for Automated Pipelines

seowebchecker https://seowebchecker.com/ --json

3. Markdown Report for Documentation & PRs

seowebchecker https://seowebchecker.com/ --md

4. CI/CD Threshold Score Gate

# Returns exit code 0 if score >= 90, otherwise exit code 1
seowebchecker --score https://seowebchecker.com/ --threshold=90

Programmatic Library Usage

import seowebchecker

# 1. Initialize auditor
let auditor = newSeoAuditor(alertThreshold = 85)

# 2. Audit a live website
let result = auditor.audit("https://seowebchecker.com/")

echo "SEO Health Score : ", result.score, " / 100 (", result.grade, ")"
echo "Audit Status     : ", result.status
echo "Title            : ", result.title, " (", result.titleLength, " chars)"
echo "Mobile Viewport  : ", result.hasViewport
echo "Passed Checks    : ", result.passes.len
echo "Issues Found     : ", result.issues.len

# 3. Export to JSON or Markdown
let jsonReport = result.toJson()
let mdReport = result.toMarkdown()

# 4. Audit raw HTML string directly
let rawHtml = "<html><head><title>My Title</title></head><body><h1>Heading</h1><p>...</p></body></html>"
let stringAudit = auditor.auditHtml(rawHtml, "https://example.com/")

Audit Criteria

Category | Audit Metric | Optimal Range / Recommendation

Meta | Title Tag Length | 30–65 characters, descriptive

Meta | Meta Description Length | 70–160 characters, engaging summary

Technical | Mobile Viewport | <meta name="viewport" content="..."> declared

Technical | Canonical URL | <link rel="canonical" href="..."> declared

Technical | HTTPS Security | Secure encrypted protocol active

Content | Heading Hierarchy | Exactly 1 primary <h1> heading

Content | Word Count | ≥ 100 words of relevant on-page copy

Official Platform

For web-based auditing, API keys, and enterprise crawling, visit:

- Official Site: https://seowebchecker.com/

License

MIT License. See LICENSE for details.
```
