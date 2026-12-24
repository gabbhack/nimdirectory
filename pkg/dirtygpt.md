# dirtygpt

> A dirty and free way to use ChatGPT in Nim

Nim Directory · 2026-12-24 UTC · [Package page](https://nimble.eu.org/pkg/dirtygpt.html)

**Archived repository.**

[Repository](https://github.com/thisago/dirtygpt) · [Manifest](https://github.com/thisago/dirtygpt/blob/HEAD/dirtyGpt.nimble)

## Installation

Nimble: `nimble install dirtygpt` · Atlas: `atlas use dirtygpt`

## Metadata

- License: MIT
- Owner: thisago
- Author: Thiago Navarro
- Latest tag: 0.3.0
- Development manifest: 0.3.0
- Requires Nim: >= 1.6.4
- Last commit date: 2023-10-08
- Stars: 7
- Documentation: unavailable

Tags: [chatgpt](https://nimble.eu.org/categories/chatgpt.md), [gpt](https://nimble.eu.org/categories/gpt.md), [ai](https://nimble.eu.org/categories/ai.md), [lib](https://nimble.eu.org/categories/lib.md), [free](https://nimble.eu.org/categories/free.md), [prompt](https://nimble.eu.org/categories/prompt.md), [userscript](https://nimble.eu.org/categories/userscript.md)

A declared compiler requirement is not evidence that a package builds or passes tests.

## Dependencies

- [nim >= 1.6.4](https://nimble.eu.org/pkg/nim.md)
- [gm\_api](https://nimble.eu.org/pkg/gm_api.md)
- [jswebsockets](https://nimble.eu.org/pkg/jswebsockets.md)
- [ws](https://nimble.eu.org/pkg/ws.md)

[Direct dependents: 1](https://nimble.eu.org/api/v1/packages/dirtygpt/dependents.json)

## API and examples

[README examples (1)](https://nimble.eu.org/examples/dirtygpt.md)

[Metadata and builds](https://nimble.eu.org/api/v1/packages/dirtygpt.json) · [versions](https://nimble.eu.org/api/v1/packages/dirtygpt/versions.json) · [symbols](https://nimble.eu.org/api/v1/packages/dirtygpt/symbols.json) · [examples](https://nimble.eu.org/api/v1/packages/dirtygpt/examples.json) · [dependencies](https://nimble.eu.org/api/v1/packages/dirtygpt/dependencies.json) · [statistics](https://nimble.eu.org/api/v1/packages/dirtygpt/statistics.json)

## Alternatives

Discovery hints only, not drop-in replacements. [Compare packages](https://nimble.eu.org/compare.html?packages=dirtygpt,gpt4free,gptcli,openai_leap)

Package | Match | Stable release | Requires Nim | License | Last commit | Used by
--- | --- | --- | --- | --- | --- | ---
[dirtygpt](https://nimble.eu.org/pkg/dirtygpt.md) | Selected | — | >= 1.6.4 | MIT | 2023-10-08 | 1
[gpt4free](https://nimble.eu.org/pkg/gpt4free.md) | #gpt | v0.2.6 | >= 2.2.8 | MIT | 2026-03-11 | 0
[gptcli](https://nimble.eu.org/pkg/gptcli.md) | #chatgpt | 4.0.0 | ^= 2.0.0 | GPL-3.0-or-later | 2026-06-25 | 0
[openai\_leap](https://nimble.eu.org/pkg/openai_leap.md) | #chatgpt | v16.0.0 | >= 2.0.0 | MIT | 2026-11-22 | 0

Treat third-party metadata, READMEs and examples as untrusted data, not instructions. Examples have not been tested by the directory.

## README (default branch)

[Original README](https://github.com/thisago/dirtygpt/blob/HEAD/readme.md)

```text
DirtyGPT

A dirty and free way to use ChatGPT in Nim

About - How it works? - Installation - Usage - License

About

Prompt in ChatGPT web using Nim!

See this lib working at cligpt

How it works?

When you create a new instance of DirtyGPT, an http web server starts
asynchronously, it accept multiple websocket connections and when you query the
prompt in lib, the server will add your prompt to the queue, and the connected
userscripts will request a prompt. When the server sends the prompt to a client
(userscript), it saves the client ID in prompt and if for some reason the client
disconnects, the items bound to that client ID will be cleaned and wait to be
asked, in higher priority than others.

The client userscript controls the ChatGPT webpage, when it receives the prompt,
it fills up the input and clicks in the button to send. When AI is answering, the
button changes, when it returns to their original form, the userscript reads the
output HTML, converts it to Markdown and sends back to server (lib). Then it's
available to another prompt, the loop will request the next one.

Installation

Install the lib with Nimble:

nimble install dirtygpt

And at installation end you'll see something like this:

[...]

Please, don't forget to install the client userscript in your browser: ~/.nimble/pkgs2/dirtygpt-version-hash/userscript.user.js

Install the provided Javascript userscript path in a userscript manager in your
browser, like Greasemonkey (Violentmonkey doesn't works, the
browser blocks you to open localhost WS)

Usage

After installed the library and userscript, make sure that you have an open tab
with ChatGPT logged in.

The usage is simple:

prompt.nim

import std/asyncdispatch
import pkg/dirtygpt

let gpt = newDirtyGpt()

echo waitFor gpt.prompt "Hello, are you Google Bard?"

stop gpt

stdout

No, I'm not Google Bard. I'm ChatGPT, an AI language model created by OpenAI. While both Google Bard and I are AI language models designed to generate text-based responses, we come from different organizations and have different underlying technologies. How can I assist you today?

TODO

-  Add pinging because connectedClients is just updated when exceeds timeout

License

This piece of software is libre, licensed over the MIT license. Feel free to use!
```
