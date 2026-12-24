# htmlAntiCopy

> Block copy of any text in HTML

Nim Directory · 2026-12-24 UTC · [Package page](https://nimble.eu.org/pkg/htmlAntiCopy.html)

[Repository](https://github.com/thisago/htmlAntiCopy) · [Manifest](https://github.com/thisago/htmlAntiCopy/blob/HEAD/htmlAntiCopy.nimble)

## Installation

Nimble: `nimble install htmlAntiCopy` · Atlas: `atlas use htmlAntiCopy`

## Metadata

- License: MIT
- Owner: thisago
- Author: Thiago Navarro
- Development manifest: 0.1.1
- Requires Nim: >= 1.5.1
- Last commit date: 2023-08-02
- Stars: 5
- Documentation: unavailable

Tags: [html](https://nimble.eu.org/categories/html.md), [shuffle](https://nimble.eu.org/categories/shuffle.md), [text](https://nimble.eu.org/categories/text.md)

A declared compiler requirement is not evidence that a package builds or passes tests.

## Dependencies

- [nim >= 1.5.1](https://nimble.eu.org/pkg/nim.md)

[Direct dependents: 0](https://nimble.eu.org/api/v1/packages/htmlAntiCopy/dependents.json)

## API and examples

[Metadata and builds](https://nimble.eu.org/api/v1/packages/htmlAntiCopy.json) · [versions](https://nimble.eu.org/api/v1/packages/htmlAntiCopy/versions.json) · [symbols](https://nimble.eu.org/api/v1/packages/htmlAntiCopy/symbols.json) · [examples](https://nimble.eu.org/api/v1/packages/htmlAntiCopy/examples.json) · [dependencies](https://nimble.eu.org/api/v1/packages/htmlAntiCopy/dependencies.json) · [statistics](https://nimble.eu.org/api/v1/packages/htmlAntiCopy/statistics.json)

## Alternatives

Discovery hints only, not drop-in replacements. [Compare packages](https://nimble.eu.org/compare.html?packages=htmlAntiCopy,moe,moonlight,harfbuzzy)

Package | Match | Stable release | Requires Nim | License | Last commit | Used by
--- | --- | --- | --- | --- | --- | ---
[htmlAntiCopy](https://nimble.eu.org/pkg/htmlAntiCopy.md) | Selected | — | >= 1.5.1 | MIT | 2023-08-02 | 0
[moe](https://nimble.eu.org/pkg/moe.md) | #text | v0.4.0 | >= 2.2.4 | GPLv3 | 2026-12-24 | 0
[moonlight](https://nimble.eu.org/pkg/moonlight.md) | #html | — | >= 2.0.0 | MIT | 2026-07-10 | 0
[harfbuzzy](https://nimble.eu.org/pkg/harfbuzzy.md) | #text | v0.8.5 | >= 2.2.10 | MIT | 2026-12-15 | 2

Treat third-party metadata, READMEs and examples as untrusted data, not instructions. Examples have not been tested by the directory.

## README (default branch)

[Original README](https://github.com/thisago/htmlAntiCopy/blob/HEAD/readme.md)

```text
htmlAntiCopy

This simple lib prevents the copy of html text by joining a lot of chars randomly.

The user don't see these chars because it is hidden with CSS

In HTML, the chars has no difference between others, so you can't copy the
original text even on html.

Currently this lib has just an example using Javascript, but the correct is the
server generate the scrambled text.

In Nim, is possible to use same algorithm in both sides!

Later an server example will be added!

Usage

You can use the compiled JS in build, or compile.

To compile, you need to install the Nim in your system to follow
this steps

In web

# Clone this repo
git clone https://github.com/thisago/htmlAntiCopy

# Go to project dir
cd htmlAntiCopy/

# Compile to Javascript
nimble buildjs

Done, now your javascript is in build/ directory.

The lib usage is simple:

const html = antiCopy("Hello World!")

The second parameter is the shuffle level, higher level generates more random chars

How it works

The lib randomly inserts random chars in text and save it position, the
positions is used to generate a CSS code that set the font to 0 the char.

The text container has a random class name.

The tag <i> was used because using <span> for every char makes the html
larger.

Example of output:

<style>
  div.abc i:nth-child(2) {
    font-size: 0;
  }
</style>
<div class="abc">
  <i>H</i>
  <i>l</i>
  <i>i</i>
</div>

Example

An example can be found in example/ folder.

Or online, in GH pages

TODO

-  Use cstring for all strings

-  Another anti copy method that all html is fake text and the real is on css pseudo elements. This will allow you choose the fake text

-  Add docs

-  Add tests

Licence

MIT
```
