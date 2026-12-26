# carejobs

> Client for the free CareJobs.Now healthcare jobs API: search US healthcare jobs, posted pay, employers and states

Nim Directory · 2026-12-26 UTC · [Package page](https://nimble.eu.org/pkg/carejobs.html)

[Repository](https://github.com/founden-bot/carejobs-nim) · [Manifest](https://github.com/founden-bot/carejobs-nim/blob/HEAD/carejobs.nimble)

## Installation

Nimble: `nimble install carejobs` · Atlas: `atlas use carejobs`

## Metadata

- License: MIT
- Owner: founden-bot
- Author: O-mega Enterprise, Inc.
- Latest tag: v1.0.0
- Development manifest: 1.0.0
- Requires Nim: >= 2.0.0
- Last commit date: 2026-10-20
- Stars: 0
- Documentation: unavailable

Tags: [carejobs](https://nimble.eu.org/categories/carejobs.md), [healthcare](https://nimble.eu.org/categories/healthcare.md), [jobs](https://nimble.eu.org/categories/jobs.md), [api-client](https://nimble.eu.org/categories/api-client.md), [mcp](https://nimble.eu.org/categories/mcp.md)

A declared compiler requirement is not evidence that a package builds or passes tests.

## Dependencies

- [nim >= 2.0.0](https://nimble.eu.org/pkg/nim.md)

[Direct dependents: 0](https://nimble.eu.org/api/v1/packages/carejobs/dependents.json)

## API and examples

[README examples (3)](https://nimble.eu.org/examples/carejobs.md)

[Metadata and builds](https://nimble.eu.org/api/v1/packages/carejobs.json) · [versions](https://nimble.eu.org/api/v1/packages/carejobs/versions.json) · [symbols](https://nimble.eu.org/api/v1/packages/carejobs/symbols.json) · [examples](https://nimble.eu.org/api/v1/packages/carejobs/examples.json) · [dependencies](https://nimble.eu.org/api/v1/packages/carejobs/dependencies.json) · [statistics](https://nimble.eu.org/api/v1/packages/carejobs/statistics.json)

## Alternatives

Discovery hints only, not drop-in replacements. [Compare packages](https://nimble.eu.org/compare.html?packages=carejobs,metronome,datcontext,unirate_api)

Package | Match | Stable release | Requires Nim | License | Last commit | Used by
--- | --- | --- | --- | --- | --- | ---
[carejobs](https://nimble.eu.org/pkg/carejobs.md) | Selected | — | >= 2.0.0 | MIT | 2026-10-20 | 0
[metronome](https://nimble.eu.org/pkg/metronome.md) | #jobs | v0.5.2 | >= 2.2.10 | MIT | 2026-10-26 | 0
[datcontext](https://nimble.eu.org/pkg/datcontext.md) | #mcp | — | >= 2.2.12 | MIT | 2026-11-24 | 0
[unirate\_api](https://nimble.eu.org/pkg/unirate_api.md) | #api-client | v0.1.0 | >= 1.6.0 | MIT | 2026-08-30 | 0

Treat third-party metadata, READMEs and examples as untrusted data, not instructions. Examples have not been tested by the directory.

## README (default branch)

[Original README](https://github.com/founden-bot/carejobs-nim/blob/HEAD/README.md)

```text
carejobs-nim

Nim client for the CareJobs.Now healthcare jobs API. Search open US healthcare jobs, see the hourly pay employers post, and look up employers and states.

- Free, no API key.

- Standard library only (std/httpclient, std/json). Nim 2.0 or newer.

- Typed results, one CareJobsError type.

- The same API is a remote MCP server at https://carejobs.now/api/mcp, so any MCP client can use it too.

Install

nimble install carejobs

Or in your .nimble file:

requires "carejobs >= 1.0.0"

The calls go over HTTPS, so compile your program with -d:ssl.

Quick start

import std/options
import carejobs

let client = newClient()

let res = client.searchJobs(query = "ICU", kind = some(Kind.nurses),
                            state = "TX", limit = 5)
echo res.total, " jobs match"
for job in res.jobs:
  echo job.title, " | ", job.employer, " | ", job.location, " | ", job.url

let pay = client.payByKind(Kind.nurses)
if pay.pay.isSome:
  echo "Median posted pay for nurses: $", pay.pay.get.median, "/hr"

nim c -r -d:ssl example.nim

Procs

Proc | What it answers | Result

newClient(baseUrl, timeoutMs, userAgent) | Settings for the calls | Client

searchJobs(client, query, kind, state, limit) | Open jobs by words, kind, state and limit | SearchResult

payByKind(client, kind) | Posted hourly pay for one kind of job, and the employers posting the most | PayResult

employers(client, query, limit) | The employers, AI-training programs and job boards the site reads | EmployerList

states(client) | Open jobs in every US state | seq[StateSummary]

kinds() | The 17 kinds of job (no request) | seq[Kind]

callTool(client, name, arguments) | Any tool of the server, as raw JSON | JsonNode

Every filter is optional: an empty string, none(Kind) or 0 leaves it off. Kind is an enum whose string values are the slugs the API uses ($Kind.nurses == "nurses", Kind.nursePractitioners is "nurse-practitioners").

Every Job carries url, its page on CareJobs.Now, where a person applies. The server has no separate job lookup by id: a job is described by the search answer.

Where the API sends null, a string field is empty and a number is 0. SearchResult.pay and PayResult.pay are Options, none when too few jobs post an hourly rate to measure.

Errors and timeouts

Every failure (network, HTTP status, JSON-RPC error, a tool the server refuses to run) raises a CareJobsError, which has status (the HTTP status or 0) and tool.

try:
  discard client.searchJobs(state = "TX")
except CareJobsError as e:
  echo e.msg, " (HTTP ", e.status, ")"

The default timeout is 60 seconds. The server answers a query it has not seen before in up to about 25 seconds (its database may be waking up), then repeats of it in a fraction of one. Change it with newClient(timeoutMs = 120_000).

Tests

nimble test    # offline, on answers recorded from the live API
nimble live    # the same procs against the real API

Data

Data from CareJobs.Now, CC BY 4.0. Docs and downloads: https://carejobs.now/data.

License

Code: MIT, copyright O-mega Enterprise, Inc. See LICENSE.
```
