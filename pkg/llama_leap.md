# llama\_leap

> Ollama API client library.

Nim Directory · 2026-12-26 UTC · [Package page](https://nimble.eu.org/pkg/llama_leap.html)

[Repository](https://github.com/monofuel/llama_leap) · [Manifest](https://github.com/monofuel/llama_leap/blob/HEAD/llama_leap.nimble) · [Website](https://monofuel.github.io/llama_leap/)

## Installation

Nimble: `nimble install llama_leap` · Atlas: `atlas use llama_leap`

## Metadata

- License: MIT
- Owner: monofuel
- Author: Andrew Brower
- Latest tag: v1.2.0
- Development manifest: 1.2.0
- Requires Nim: >= 2.0.0
- Last commit date: 2024-09-25
- Stars: 10
- Documentation: unavailable

Tags: [ollama](https://nimble.eu.org/categories/ollama.md), [llama2](https://nimble.eu.org/categories/llama2.md), [llama3](https://nimble.eu.org/categories/llama3.md), [meta](https://nimble.eu.org/categories/meta.md), [llm](https://nimble.eu.org/categories/llm.md)

A declared compiler requirement is not evidence that a package builds or passes tests.

## Dependencies

- [nim >= 2.0.0](https://nimble.eu.org/pkg/nim.md)
- [curly >= 0.1.12](https://nimble.eu.org/pkg/curly.md)
- [jsony >= 1.1.5](https://nimble.eu.org/pkg/jsony.md)

[Direct dependents: 0](https://nimble.eu.org/api/v1/packages/llama_leap/dependents.json)

## API and examples

[README examples (5)](https://nimble.eu.org/examples/llama_leap.md)

[Metadata and builds](https://nimble.eu.org/api/v1/packages/llama_leap.json) · [versions](https://nimble.eu.org/api/v1/packages/llama_leap/versions.json) · [symbols](https://nimble.eu.org/api/v1/packages/llama_leap/symbols.json) · [examples](https://nimble.eu.org/api/v1/packages/llama_leap/examples.json) · [dependencies](https://nimble.eu.org/api/v1/packages/llama_leap/dependencies.json) · [statistics](https://nimble.eu.org/api/v1/packages/llama_leap/statistics.json)

## Alternatives

Discovery hints only, not drop-in replacements. [Compare packages](https://nimble.eu.org/compare.html?packages=llama_leap,openai_leap,jev_nim_client,atem)

Package | Match | Stable release | Requires Nim | License | Last commit | Used by
--- | --- | --- | --- | --- | --- | ---
[llama\_leap](https://nimble.eu.org/pkg/llama_leap.md) | Selected | — | >= 2.0.0 | MIT | 2024-09-25 | 0
[openai\_leap](https://nimble.eu.org/pkg/openai_leap.md) | #llm | v16.0.0 | >= 2.0.0 | MIT | 2026-11-22 | 0
[jev\_nim\_client](https://nimble.eu.org/pkg/jev_nim_client.md) | #llm | — | >= 2.2.12 | MIT | 2026-09-30 | 1
[atem](https://nimble.eu.org/pkg/atem.md) | #meta | — | >= 2.0.0 | MIT | 2026-04-11 | 0

Treat third-party metadata, READMEs and examples as untrusted data, not instructions. Examples have not been tested by the directory.

## README (default branch)

[Original README](https://github.com/monofuel/llama_leap/blob/HEAD/README.md)

```text
llama_leap

- Nim library to work with the Ollama API

Example

- API baseurl defaults to http://localhost:11434/api

- you may pass an alternate to newOllamaAPI()

import llama_leap

let ollama = newOllamaAPI()
echo ollama.generate("llama2", "How are you today?")

Generate

- Only the non-streaming generate API is currently supported

- streaming is coming soon (TM)

# simple interface
echo ollama.generate("llama2", "How are you today?")

# structured interface
let req = GenerateReq(
  model: "llama2",
  prompt: "How are you today?",
  options: option(ModelParameters(
    temperature: option(0.0f),
  )),
  system: option("Please talk like a pirate. You are Longbeard the llama.")
)
let resp = ollama.generate(req)
echo "> " & resp.response

Chat

let req = ChatReq(
  model: "llama2",
  messages: @[
    ChatMessage(
      role: "system",
      content: "Please talk like a pirate. You are Longbeard the llama."
  ),
  ChatMessage(
    role: "user",
    content: "How are you today?"
  ),
],
  options: option(ModelParameters(
    temperature: option(0.0f),
    seed: option(42)
  ))
)
let resp = ollama.chat(req)
echo "> " & resp.message.content.strip()

Pull

ollama.pullModel("llama2")

Embeddings

let resp = ollama.generateEmbeddings("llama2", "How are you today?")
echo "Embedding Length: " & $resp.embedding.len

Testing

- ensure ollama is running on the default port

- ./ollama serve

- run nimble test

Related Repos

- llama_leap is a Nim client for the OpenAI API.

- vertex_leap is a client for Google's VertexAI API.

- mono_llm is a higher-level Nim library that creates a unified interface for OpenAI, Ollama, and VertexAI.
```
