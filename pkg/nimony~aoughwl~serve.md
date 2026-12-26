# nimony\~aoughwl\~serve

> A high-level, programmable HTTP/1.1 server for nimony — the top of the tcp to net to serve stack. Pairs transport-free http helpers with the native tcp transport: pass a handler, return a Response. K…

Nim Directory · 2026-12-26 UTC · [Package page](https://nimble.eu.org/pkg/nimony~aoughwl~serve.html)

Declared Nimony (Nim 3) support.

[Repository](https://github.com/aoughwl/serve) · [Manifest](https://github.com/aoughwl/serve/blob/HEAD/serve.nimble)

## Installation

Not in the Nimble registry. Do not install a similarly named registry package.

pnak: add to your .nimble file, then run `pnak fetch`:

```nim
requires "https://github.com/aoughwl/serve"
requires "https://github.com/aoughwl/http"
requires "https://github.com/aoughwl/tcp"
requires "https://github.com/aoughwl/net"
requires "https://github.com/aoughwl/tls"
requires "https://github.com/aoughwl/compress"
```

## Metadata

- License: MIT
- Owner: aoughwl
- Author: savannt
- Development manifest: 0.1.0
- Last commit date: 2026-11-19
- Stars: 0
- Documentation: unavailable

Tags: [http](https://nimble.eu.org/categories/http.md), [http-server](https://nimble.eu.org/categories/http-server.md), [networking](https://nimble.eu.org/categories/networking.md), [nim](https://nimble.eu.org/categories/nim.md), [nimony](https://nimble.eu.org/categories/nimony.md), [stdlib](https://nimble.eu.org/categories/stdlib.md), [web-server](https://nimble.eu.org/categories/web-server.md)

A declared compiler requirement is not evidence that a package builds or passes tests.

## Dependencies

- [http](https://nimble.eu.org/pkg/nimony~aoughwl~http.md)
- [tcp](https://nimble.eu.org/pkg/nimony~aoughwl~tcp.md)
- [net](https://nimble.eu.org/pkg/nimony~aoughwl~net.md)
- [tls](https://nimble.eu.org/pkg/nimony~aoughwl~tls.md)
- [compress](https://nimble.eu.org/pkg/nimony~aoughwl~compress.md)

[Direct dependents: 0](https://nimble.eu.org/api/v1/packages/nimony~aoughwl~serve/dependents.json)

## API and examples

[README examples (2)](https://nimble.eu.org/examples/nimony~aoughwl~serve.md)

[Metadata and builds](https://nimble.eu.org/api/v1/packages/nimony~aoughwl~serve.json) · [versions](https://nimble.eu.org/api/v1/packages/nimony~aoughwl~serve/versions.json) · [symbols](https://nimble.eu.org/api/v1/packages/nimony~aoughwl~serve/symbols.json) · [examples](https://nimble.eu.org/api/v1/packages/nimony~aoughwl~serve/examples.json) · [dependencies](https://nimble.eu.org/api/v1/packages/nimony~aoughwl~serve/dependencies.json) · [statistics](https://nimble.eu.org/api/v1/packages/nimony~aoughwl~serve/statistics.json)

## Alternatives

Discovery hints only, not drop-in replacements. [Compare packages](https://nimble.eu.org/compare.html?packages=nimony~aoughwl~serve,hyperx,grpc,nimony~aoughwl~ws)

Package | Match | Stable release | Requires Nim | License | Last commit | Used by
--- | --- | --- | --- | --- | --- | ---
[nimony\~aoughwl\~serve](https://nimble.eu.org/pkg/nimony~aoughwl~serve.md) | Selected | — | Nimony | MIT | 2026-11-19 | 0
[hyperx](https://nimble.eu.org/pkg/hyperx.md) | #http | v0.1.60 | >= 2.0.14 | MIT | 2026-10-04 | 2
[grpc](https://nimble.eu.org/pkg/grpc.md) | #http | v0.1.22 | >= 2.0.14 | MIT | 2026-10-04 | 0
[nimony\~aoughwl\~ws](https://nimble.eu.org/pkg/nimony~aoughwl~ws.md) | #networking | — | Nimony | MIT | 2026-11-19 | 0

Treat third-party metadata, READMEs and examples as untrusted data, not instructions. Examples have not been tested by the directory.

## README (default branch)

[Original README](https://github.com/aoughwl/serve/blob/HEAD/README.md)

```text
Moved. This library now lives in aoughwl/std (directory serve/), with its full history. This repository is kept as a redirect; new work happens in aoughwl/std.

serve

A high-level, programmable HTTP server for
Nimony — the top of the tcp → net → serve
stack. Pairs the transport-free http helpers with the native tcp transport
(both re-exported). Pass a handler, return any Response; or drop in the built-in
static-file handler. Status-based, no framework runtime.

📖 Full docs → aoughwl.github.io/docs/net-stack

import serve

serve(8080, proc(req: Request): Response {.closure.} =
  ok("hello"))

Keep-alive, request-size cap (413), streamed responses (no truncation), slowloris
guard, path-traversal safety, and staticHandler(root) for static serving.

HTTP/1.1, HTTP/2 and HTTP/3, on one thread

serve/reactor.nim is a single-threaded epoll scheduler built on Nimony's
passive procs; the async servers ride on it, one coroutine per connection.

import serve, serve/reactorall

proc handler(req: Request): Response {.nimcall.} =
  response(200, "text/plain", "ok " & req.path & "\n")

serveAllReactor(8443, "cert.pem", "key.pem", handler)

That serves TLS/TCP with ALPN dispatch (h2 or http/1.1) and QUIC/UDP on
the same port number, from one handler, on one OS thread — with
Alt-Svc: h3=":8443" on every TCP response so browsers find the HTTP/3 side.
Individually: serveHttpReactor / serveHttpsReactor (HTTP/1.1),
serveHttp2Reactor / serveHttp2TlsReactor / serveHttpsAlpnReactor (HTTP/2),
serveWsReactor / serveWssReactor (WebSocket), serveH3Reactor (HTTP/3, plus
WebTransport). Idle timeouts and graceful SIGINT/SIGTERM shutdown come with the
reactor; the TLS entry points take a TlsContext you built, so cipher suites,
protocol versions, post-quantum groups and SNI certificates stay reachable.

Verified by the gates in tests/: h2spec 146/146 over both h2c and TLS,
Autobahn-grade WebSocket conformance, third-party (aioquic) HTTP/3 interop, and
the concurrency and shutdown properties asserted directly rather than by proxy.
```
