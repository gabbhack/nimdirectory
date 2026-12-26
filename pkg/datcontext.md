# datcontext

> MCP Client/Server based on PowPow. Supporting streamable HTTP, TCP, and Unix Domain

Nim Directory · 2026-12-26 UTC · [Package page](https://nimble.eu.org/pkg/datcontext.html)

[Repository](https://github.com/openpeeps/datcontext) · [Manifest](https://github.com/openpeeps/datcontext/blob/HEAD/datcontext.nimble)

## Installation

Nimble: `nimble install datcontext` · Atlas: `atlas use datcontext`

## Metadata

- License: MIT
- Owner: openpeeps
- Author: George Lemon
- Latest tag: 0.1.0
- Development manifest: 0.1.0
- Requires Nim: >= 2.2.12
- Last commit date: 2026-11-24
- Stars: 3
- Documentation: unavailable

Tags: [mcp](https://nimble.eu.org/categories/mcp.md), [powpow](https://nimble.eu.org/categories/powpow.md), [unix](https://nimble.eu.org/categories/unix.md), [socket](https://nimble.eu.org/categories/socket.md), [stream](https://nimble.eu.org/categories/stream.md), [agent](https://nimble.eu.org/categories/agent.md), [agentic](https://nimble.eu.org/categories/agentic.md), [ai](https://nimble.eu.org/categories/ai.md), [http](https://nimble.eu.org/categories/http.md), [server](https://nimble.eu.org/categories/server.md), [tcp](https://nimble.eu.org/categories/tcp.md)

A declared compiler requirement is not evidence that a package builds or passes tests.

## Dependencies

- [nim >= 2.2.12](https://nimble.eu.org/pkg/nim.md)
- [powpow >= 0.2.1](https://nimble.eu.org/pkg/powpow.md)
- [openparser >= 0.3.9](https://nimble.eu.org/pkg/openparser.md)
- [flysystem >= 0.2.1](https://nimble.eu.org/pkg/flysystem.md)

[Direct dependents: 0](https://nimble.eu.org/api/v1/packages/datcontext/dependents.json)

## API and examples

[README examples (9)](https://nimble.eu.org/examples/datcontext.md)

[Metadata and builds](https://nimble.eu.org/api/v1/packages/datcontext.json) · [versions](https://nimble.eu.org/api/v1/packages/datcontext/versions.json) · [symbols](https://nimble.eu.org/api/v1/packages/datcontext/symbols.json) · [examples](https://nimble.eu.org/api/v1/packages/datcontext/examples.json) · [dependencies](https://nimble.eu.org/api/v1/packages/datcontext/dependencies.json) · [statistics](https://nimble.eu.org/api/v1/packages/datcontext/statistics.json)

## Alternatives

Discovery hints only, not drop-in replacements. [Compare packages](https://nimble.eu.org/compare.html?packages=datcontext,mummy,nimctx,nimcp)

Package | Match | Stable release | Requires Nim | License | Last commit | Used by
--- | --- | --- | --- | --- | --- | ---
[datcontext](https://nimble.eu.org/pkg/datcontext.md) | Selected | — | >= 2.2.12 | MIT | 2026-11-24 | 0
[mummy](https://nimble.eu.org/pkg/mummy.md) | #http | 0.4.8 | >= 1.6.8 | MIT | 2026-04-30 | 7
[nimctx](https://nimble.eu.org/pkg/nimctx.md) | #mcp | — | >= 1.6.0 | MIT | 2026-07-01 | 0
[nimcp](https://nimble.eu.org/pkg/nimcp.md) | #mcp | — | >= 2.2.4 | MIT | 2026-01-11 | 1

Treat third-party metadata, READMEs and examples as untrusted data, not instructions. Examples have not been tested by the directory.

## README (default branch)

[Original README](https://github.com/openpeeps/datcontext/blob/HEAD/README.md)

```text
A Nim library for building MCP clients and servers over powpow transports

  nimble install datcontext / clue install datcontext

  API reference

    

😍 Key Features

- 
Generic MCP server and client building blocks in Nim
Useful for high level apps that need tools, resources, prompts and subscriptions without writing protocol framing

- 
Four transports on both client and server
Standard input/output, Streamable HTTP, Unix socket and TCP, useful for local
subprocess use, web services and socket based agents

- 
Dual era protocol support for the 2026-07-28 revision
Plus the legacy initialize handshake, useful for connecting current and older hosts without extra setup

- 
Empty by default, app defined everything
A bare server registers no tools, resources or prompts. Higher level libs add their own,
for example an openparser backed document bundle, without forking the core

- 
Tool registry with JSON Schema helpers and guarded handlers
Useful for exposing model callable functions with precise schemas while keeping
handler failures as model fixable tool errors instead of dropped connections

- 
Shared input helpers for inline source or file path loading with size bounds
Useful for tools that accept document text without duplicating validation logic

- 
Read side resources with optional file backed resources
Useful for giving a model safe context about project files

- 
Guided prompts registered by the app
Useful as slash commands in MCP hosts for multi step workflows

- 
Notification subscriptions on every transport
Useful for learning when the tool, resource or prompt catalogue changes

- 
Safe filesystem access backed by flysystem with read only policy
Hidden file denial and containment checks, useful for exposing a project directory
without risk of escape through parent paths, symlinks or sibling prefix tricks

- 
Clear separation of protocol errors and model fixable tool errors
Useful because a model can see exactly what went wrong and correct itself

Examples

datcontext ships no binary. High level apps integrate it as a library.
See examples/mcp_full_server.nim for a complete app.

Start with a bare server and add your own tool:

import datcontext/server/core

let srv = newMcpServer(name = "my-app", version = "0.1.0")
srv.registry.register("greet",
  "Greet someone by name.",
  objSchema(properties = props(
    ("name", stringProp("Who to greet.")))),
  proc(args: JsonNode): ToolResult =
    okResult("Hello, " & argStr(args, "name")))

Add a resource and a prompt on top:

srv.resources.add(Resource(uri: "example://greeting", name: "greeting",
  title: "Example greeting",
  description: "A static greeting showing a custom resource and reader.",
  mimeType: "text/plain"))
srv.resources.addReader("example://",
  proc(uri: string): ResourceContents =
    ResourceContents(uri: uri, mimeType: "text/plain",
                     text: "hello from the example server"))

srv.prompts.add(
  Prompt(name: "tour_server",
    title: "Tour this example server",
    description: "Walk through everything this example server offers.",
    arguments: @[]),
  proc(args: JsonNode): PromptResult =
    PromptResult(description: "Tour the example server",
      messages: @[userMsg("Call `tools/list` first.")]))

Serve over your preferred transport from your own app binary:

import datcontext/server/[core, stdio, http, stream]

let srv = newMcpServer(name = "my-app", version = "0.1.0")
srv.runStdio()          # speak MCP on stdin/stdout
srv.runHttp(9000)       # Streamable HTTP
srv.runUnix("/tmp/mcp.sock")  # Unix domain socket
srv.runTcp(9001)        # TCP

Call a tool over HTTP, client side:

import datcontext/client/[core, http]

let c = connectHttp("http://127.0.0.1:9000")
doAssert c.probe() == "modern"
let reply = c.callTool("greet", %*{"name": "ada"})

Read a resource and fetch a prompt:

import flysystem

let srv = newMcpServer(fileRoot = "/srv/data")
let greeting = srv.resources.read("example://greeting")
let prompt = srv.prompts.find("tour_server").resolve(newJObject())

# Narrow the file disk to config formats only.
let narrow = buildResourceRegistry("/srv/data",
  policy = FilePolicy(maxFileSize: 1 << 20, denyHiddenFiles: true,
                      allowedExtensions: @["yaml", "toml"]))

Build and try the bundled example server and Unix socket client:

clue build examples/mcp_full_server.nim --out:bin/example_full_server
clue build examples/mcp_unix_client.nim --out:bin/example_unix_client

./bin/example_full_server unix /tmp/example.sock &
./bin/example_unix_client /tmp/example.sock

Subscribe to catalogue changes over Streamable HTTP:

$ curl -N -X POST http://127.0.0.1:9000/mcp -H 'Accept: text/event-stream' \
    -d '{"jsonrpc":"2.0","id":"sub-1","method":"subscriptions/listen","params":{
          "notifications":{"toolsListChanged":true},
          "_meta":{"io.modelcontextprotocol/protocolVersion":"2026-07-28",
                   "io.modelcontextprotocol/clientCapabilities":{}}}}'

event: message
data: {"jsonrpc":"2.0","method":"notifications/subscriptions/acknowledged","params":{
  "_meta":{"io.modelcontextprotocol/subscriptionId":"sub-1"},
  "notifications":{"toolsListChanged":true}}}

What it is

datcontext is a library for building MCP clients and servers, not a CLI app.
A bare server starts with empty tool, resource and prompt registries. Higher
level apps register their own tools, resources and prompts, for example by
adding openparser backed document tools in their own core.

It targets the 2026-07-28 revision of the MCP specification and is
dual era: it serves modern stateless requests and also answers the legacy
initialize handshake, so current and older hosts both connect.

JSON handling inside uses openparser for JSON.

Resources

A bare server ships no resources. Apps register their own URI schemes:

srv.resources.add(Resource(uri: "example://greeting", name: "greeting",
  description: "A static greeting.", mimeType: "text/plain"))
srv.resources.addReader("example://",
  proc
```

Excerpt only. [Full context](https://nimble.eu.org/pkg/datcontext/context.md)
