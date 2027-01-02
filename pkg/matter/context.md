# matter

> TextMate grammar engine

Nim Directory · 2027-01-02 UTC · [Package page](https://nimble.eu.org/pkg/matter.html)

[Repository](https://github.com/elcritch/matter) · [Manifest](https://github.com/elcritch/matter/blob/HEAD/matter.nimble)

## Installation

Nimble: `nimble install matter` · Atlas: `atlas use matter`

## Metadata

- License: MIT
- Owner: elcritch
- Author: Jaremy Creechley
- Stable release: v0.7.0
- Latest tag: v0.7.0
- Development manifest: 0.7.0
- Requires Nim: >= 2.0.0
- Last commit date: 2026-12-31
- Stars: 0
- Documentation: unavailable

Tags: [textmate](https://nimble.eu.org/categories/textmate.md), [syntax-highlighting](https://nimble.eu.org/categories/syntax-highlighting.md), [tokenizer](https://nimble.eu.org/categories/tokenizer.md), [grammar](https://nimble.eu.org/categories/grammar.md)

A declared compiler requirement is not evidence that a package builds or passes tests.

## Dependencies

- [nim >= 2.0.0](https://nimble.eu.org/pkg/nim.md)
- [https&#58;//github.com/fox0430/reni >= 0.2.0](https://nimble.eu.org/pkg/reni.md)
- [https&#58;//github.com/guzba/zippy#cd562ba](https://nimble.eu.org/pkg/zippy.md)

[Direct dependents: 1](https://nimble.eu.org/api/v1/packages/matter/dependents.json)

## API and examples

[README examples (9)](https://nimble.eu.org/examples/matter.md)

[Metadata and builds](https://nimble.eu.org/api/v1/packages/matter.json) · [versions](https://nimble.eu.org/api/v1/packages/matter/versions.json) · [symbols](https://nimble.eu.org/api/v1/packages/matter/symbols.json) · [examples](https://nimble.eu.org/api/v1/packages/matter/examples.json) · [dependencies](https://nimble.eu.org/api/v1/packages/matter/dependencies.json) · [statistics](https://nimble.eu.org/api/v1/packages/matter/statistics.json)

## Alternatives

Discovery hints only, not drop-in replacements. [Compare packages](https://nimble.eu.org/compare.html?packages=matter,textmate,lrparser,sonaliwan)

Package | Match | Stable release | Requires Nim | License | Last commit | Used by
--- | --- | --- | --- | --- | --- | ---
[matter](https://nimble.eu.org/pkg/matter.md) | Selected | v0.7.0 | >= 2.0.0 | MIT | 2026-12-31 | 1
[textmate](https://nimble.eu.org/pkg/textmate.md) | #textmate | — | >= 2.0.0 | MIT | 2026-05-03 | 0
[lrparser](https://nimble.eu.org/pkg/lrparser.md) | #tokenizer | — | >= 1.4.0 | MIT | 2022-01-21 | 0
[sonaliwan](https://nimble.eu.org/pkg/sonaliwan.md) | #grammar | — | >= 2.2.10 | CC BY-NC-SA 4.0 | 2026-09-06 | 0

Treat third-party metadata, READMEs and examples as untrusted data, not instructions. Examples have not been tested by the directory.

## README (default branch)

[Original README](https://github.com/elcritch/matter/blob/HEAD/README.md)

```text
Matter

Matter is a synchronous TextMate grammar tokenizer for native Nim applications.
It reads JSON and XML plist .tmLanguage grammars and emits plain scope tokens
with UTF-8 byte offsets.

Setup

Matter uses Atlas for dependencies:

atlas install
atlas-run tests

Run the public API smoke test directly when iterating on the example:

nim r tests/tmatter.nim

Bundled grammar packages

grammarpackages contains pinned source, license, archive, and direct-download
metadata for all 35 syntax modes in Moe at commit
0dcc33b87cf672e727c54d39b48bd81cc68e6c2c, plus additional catalogued
grammars. The stripped, DEFLATE-compressed ZIP archives live under
src/data/grammars/ in the checkout so they ship with the Nim package.
The catalog's archive paths are relative to the package source directory.
The ZIPs retain only allowlisted TextMate grammar files plus the source package
manifest, license, and provenance. They never need npx to download or use.

import matter

let grammarPackage = vscodeCppPackage
let downloadUrl = grammarPackage.sourceArchiveUrl()
echo downloadUrl
# https://open-vsx.org/api/vscode/cpp/1.95.3/file/vscode.cpp-1.95.3.vsix
for grammar in importedGrammars("cpp"):
  echo grammar.dataArchivePath, ":", grammar.archiveMember
# data/grammars/vscode-cpp-1.95.3.zip:grammar/syntaxes/cpp.tmLanguage.json

importedGrammars("cpp") yields the primary grammar and the support grammars
from its archive. The catalog includes Matter and upstream archive SHA-256 values;
src/data/grammars/NOTICES.md records the complete
redistribution notice and provenance list.

Terraform configuration and rendered plan output are available independently:

echo terraformGrammar.scopeName     # source.hcl.terraform
echo terraformPlanGrammar.scopeName # source.tofu-plan

terraformPlanGrammar targets human-readable output rendered with -no-color.
An opaque plan created by terraform plan -out=tfplan must be rendered to text
first, for example with terraform show -no-color tfplan.

Load bundled grammar packages

The optional matter/grammarloader module registers a requested catalogued
grammar, its same-package support and injection grammars, and available
external grammar includes. It is deliberately not re-exported from matter:
the tokenizer itself does not perform filesystem or archive I/O.

import std/os
import matter/[engine, grammarloader]

let registry = newRegistry()
let loaded = registry.loadGrammarPackage(
  zipResourceSource(getCurrentDir()), ["text.html.markdown", "source.nim"]
)
for missing in loaded.unresolvedIncludes:
  echo missing.includingScope, " includes ", missing.includeSource,
    " (missing ", missing.externalScope, ")"

let markdown = registry.loadGrammar("text.html.markdown")

zipResourceSource reads standard ZIP archives, verifies member CRCs through
Zippy, and caches each extracted member after its first successful read.
Embedded resources can supply GrammarResourceSource directly. Missing
requested roots raise MatterError; missing transitive external scopes are
reported in unresolvedIncludes because many upstream grammars intentionally
refer to optional languages outside the bundled catalog. The loader reports
missing external scopes, not missing scope#repository-member targets.
The loader also registers each loaded grammar's catalogued language ID. Loading
Markdown together with source.nim, for example, lets its fenced-code rule
resolve nim at runtime without adding a static TextMate include.

Download grammar archives

Every Matter release tag named v<major>.<minor>.<patch> publishes every
packaged grammar ZIP as a GitHub Release asset. Select a specific Matter
release when reproducibility matters; the latest URL intentionally follows
whichever release GitHub marks latest. The upstream choice is instead the exact
pinned VSIX or repository archive used to build Matter's stripped grammar ZIP.

import std/options
import matter

let found = findGrammarReleaseAsset("vscode.cpp")
if found.isSome:
  let cpp = found.get
  echo cpp.githubReleaseAssetUrl("v0.2.1")
  # https://github.com/elcritch/matter/releases/download/v0.2.1/vscode-cpp-1.95.3.zip
  echo cpp.githubLatestReleaseAssetUrl()
  # https://github.com/elcritch/matter/releases/latest/download/vscode-cpp-1.95.3.zip
  echo cpp.upstreamArchiveUrl()
  # https://open-vsx.org/api/vscode/cpp/1.95.3/file/vscode.cpp-1.95.3.vsix

  # Equivalent source selection through one helper:
  echo cpp.downloadUrl(MatterRelease, "v0.2.1") # Exact Matter ZIP
  echo cpp.downloadUrl(MatterRelease)           # Latest Matter ZIP
  echo cpp.downloadUrl(Upstream)                # Pinned upstream source archive

grammarReleaseAssets() returns one GrammarReleaseAsset per packaged ZIP;
use findGrammarReleaseAsset("namespace.name") to select one. The generated
catalog JSON is embedded with staticRead and each call parses that embedded
data, so selecting a URL performs no runtime metadata file or network I/O.
Programs that call neither proc do not embed the catalog. The
release workflow runs the test suite and offline archive verification before it
creates a v* GitHub Release and uploads every
src/data/grammars/*.zip asset. If the release already exists, the workflow uploads
or replaces its grammar archives, so publishing can resume after a partial run.

To refresh pinned source files after intentionally editing
tools/grammar_manifest.json, use Python 3 and nph (network access required).
The generator invokes nph itself so the generated Nim catalog remains formatted:

nim regenerateGrammars

The task rejects a downloaded source archive whose pinned SHA-256 differs.
Verify a clean checkout without network access with:

nim verifyGrammars

The generator may apply deterministic Matter compatibility patches after the
upstream source checksum is verified. Such patches are recorded in the
archive's PROVENANCE.json; the bundled Markdown grammar adds one runtime
fenced-code dispatch rule. It works with any language registered before the
Markdown grammar is loaded, rather than expanding the archive for each
catalogued language.

NIF grammar

grammars/nif/nif.tmLanguage.json is a
standalone TextMate grammar for .nif files with scope source.nif. It follows
the NIF 2027 specification
for parenthesized nodes, extensible tags and directives, identifiers, symbols
and definitions, decimal/hexadecimal/octal/binary integers, digit separators,
exponent floats, literals, escapes, and suffix locations and comments. Quoted
#, :, and ; remain string content, including in CSS selectors and timestamps.
A (.nif26) cookie at the beginning of the document selects legacy
prefix locations and signed numbers. Headerless files use NIF 2027 syntax.
A bare top-level tag enables line-based command/log highlighting for the rest
of the document, including unquoted path/date strings continued by -, /,
or :. Parenthesized nodes may span lines inside a line-based rule.

Load the bundled grammar with the regular package loader:

import std/os
import matter/[engine, grammarloader, grammarpackages]

let registry = newRegistry()
discard registry.loadGrammarPackage(zipResourceSource(getCurrentDir()), nifGrammar.scopeName)
let grammar = registry.loadGrammar(nifGrammar.scopeName)
let tokens = grammar.tokenizeLine("(call write.1.sys \"Hello World!\")")

Loading it together with Markdown also enables nif fenced-code highlighting.
nifPackage is authored locally under grammars/nif/ and distributed as
matter-nif-1.1.0.zip. Local packages have sourceKind == "local", with empty
upstream URL and source archive checksum fields; use Matter release URLs to
download their ZIPs. Regeneration packages the local files directly, and offline
verification checks that the archive matches them.

Parse, register, and tokenize

import matter

let source = """
{
  "scopeName": "source.example",
  "patterns": [{
    "begin": "/\\*", "end": "\\*/", "name": "comment.block.example"
  }]
}
"""

let raw = parseRawGrammar(source, "example.tmLanguage.json")
let registry = newRegistry()
registry.addGrammar(raw)
let grammar = registry.loadGrammar("source.example")

let first = grammar.tokenizeLine("/* open")
let second = grammar.tokenizeLine("close */", first.ruleStack)

for token in second.tokens:
  echo token.startIndex, "..", token.endIndex, " ", token.scopes

Pass the previous result's ruleStack to preserve multiline constructs. Omit
that argument (or pass nil) to start a new document. Successful results keep
a root ruleStack, even after all nested rules close. Each token uses a
half-open UTF-8 byte range, so the end offset is suitable for Nim string
slicing.

When using a positive timeLimitMs, check stoppedEarly before reusing a
result's ruleStack: an interrupted result is not guaranteed to be normalized
for the next line. completedRuleStack returns a safe next-line state or raises
MatterError for an interrupted result. The wall-clock limit is cooperative
between tokenization iterations. Timed calls also cap each individual regex
probe at MatterTimedRegexStepLimit matching steps so one pathological grammar
expression cannot block the cooperative check indefinitely. Override that
positive compile-time constant with -d:MatterTimedRegexStepLimit=N when a
platform needs a different tradeoff.

For empty lines, query the state rather than the previous line's final token:

let state = first.completedRuleStack
if state.hasActiveScope("markup.fenced_code"):
  echo state.activeScopes

activeScopes returns a defensive outer-to-inner scope copy; hasActiveScope
matches complete dotted scope prefixes.

Matter grammars may set matterEmbeddedLanguage on a begin rule to a dynamic
capture expression such as ${4:/downcase}. If that expression resolves to a
language ID registered with registerLanguage, Matter tokenizes the rule's
content with that grammar while retaining the host scopes and delimiter. An
unregistered ID leaves the rule unmatched so later grammar rules can handle it.
This is a Matter extension, not a TextMate include; register all participating
grammars and language IDs before loading the host grammar.

registry.addGrammar(embeddedRawGrammar)
registry.registerLanguage("nim", "source.nim")
registry.addGrammar(hostRawGrammar)
let host = registry.loadGrammar(hostRawGrammar.scopeName)

Current scope

Matter supports JSON and XML plist grammars, match and begin/end or begin/while
rules, captures (including nested capture patterns), repositories/includes,
injections, selectors, dynamic capture substitutions, runtime embedded-language
dispatch, and incremental line tokenization. parseRawGrammar raises
RawGrammarError for malformed input;
grammar registration and compilation failures raise MatterError. Both are
catchable errors.

The API provides both plain scope tokens and theme-aware binary tokens.

Themes and binary tokens

Parse and apply a TextMate theme before loading a configured grammar:

let rawTheme = parseRawTheme("""
{"settings": [
  {"settings": {"foreground": "#D4D4D4", "background": "#1E1E1E"}},
  {"scope": "comment.block.example", "settings": {
    "foreground": "#6A9955", "fontStyle": "italic", "fontFamily": "Mono"
  }}
]}
""", "example.tmTheme.json")
registry.setTheme(rawTheme)

let configuration = GrammarConfiguration(
  initialLanguageId: 1,
  tokenTypes: @[
    TokenTypeOverride(
      selector: "comment.block.example", tokenType: StandardTokenType.Comment
    )
  ]
)
let themedGrammar = registry.loadGrammar("source.example", configuration)
let binary = themedGrammar.tokenizeLine2("/* open")

let startIndex = binary.tokens[0]
let metadata = binary.tokens[1]
echo startIndex, " ", getLanguageId(metadata), " ", getTokenType(metadata)
echo getForeground(metadata), " ", getBackground(metadata), " ",
  fontStyleValue(getFontStyle(metadata))

tokenizeLine2 returns alternating uint32 start offsets and metadata values:
[start0, metadata0, start1, metadata1, ...]. Start offsets remain UTF-8 byte
offsets. Its fonts sequence contains coalesced font-family, font-size, and
line-height spans. Use diffStateStacksRefEq and applyStateStackDiff to
transport immutable rule-stack changes between tokenization calls.

Compiled rules share an owned graph with non-owning recursive edges, so dropping
a grammar releases its rules under ARC as well as ORC. Saved rule stacks and
stack diffs retain the graph until they are released; callers can keep them
after releasing the original grammar.

CSS, HTML, and Markdown compatibility

The catalog exports cssGrammar, htmlGrammar, htmlBasicGrammar, and their
vscodeCssPackage and vscodeHtmlPackage entries. Loading HTML or Markdown
with loadGrammarPackage automatically registers the bundled CSS and JavaScript
grammars for embedded highlighting. Other optional languages are reported through
unresolvedIncludes; register additional grammars before loading the host.

Token.scopes exposes complete scope paths, including Markdown headings, emphasis,
strikethrough, links, images, lists, quotes, tables, punctuation, and fenced-code
language names. See the Markdown scope guide
for selectors and examples. The HTML scope guide
covers tags, attributes, entities, punctuation, embedded languages, and known
upstream grammar limitations. Binary tokens export bold, italic, underline, and
strikethrough through getFontStyle and the fontStyle* constants.

The checked-in CSS fixtures,
HTML fixtures, and
Markdown fixtures include unchanged Merenda
examples. tools/bench_css.nim, tools/bench_html.nim, and
tools/bench_markdown.nim report compilation,
document throughput, interrupted lines, token checksums, and the slowest lines.
Recorded measurements and profiling findings are available for
CSS,
HTML, and
Markdown.
The engine comparison measures main, this branch, and
VS Code TextMate on identical grammars and inputs, with output correctness checks.

CSS, HTML, and Markdown tests compare every visible UTF-8 token range and scope
path against pinned VS Code TextMate/Oniguruma reference snapshots. HTML coverage
includes embedded languages, SVG, MathML, entities, and attributes. Markdown also
checks scope boundaries after front matter, lists, and fences. Reni's native
capture-group option preserves mixed ordinary/named capture numbering, including
numeric references to duplicate names. Per-search anchor options avoid compiling
separate regex variants. Matter pins upstream
Reni a4c6f39,
including the native capture-group and per-search \A/\G controls merged in
Reni PR #84 and the subsequent
absent-range anchor fix.
The remaining source adaptation handles TextMate's end-of-input and
property-escape spellings.

Check stoppedEarly when using a time limit. The fixtures now complete with the
existing regex step limit, but an interrupted result still has partial tokens
and cannot supply a reusable next-line state.
```
