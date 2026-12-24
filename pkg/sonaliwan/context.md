# sonaliwan

> Parser is a syntaxtic analyzer based on a formal grammar. It verifies that a string adheres to defined rules and generates its syntax tree. It is lightweight, extensible, and suitable for analyzing t…

Nim Directory · 2026-12-24 UTC · [Package page](https://nimble.eu.org/pkg/sonaliwan.html)

[Repository](https://github.com/lipunila-sonaliwan-fr/nim.sonaliwan) · [Manifest](https://github.com/lipunila-sonaliwan-fr/nim.sonaliwan/blob/HEAD/sonaliwan.nimble)

## Installation

Nimble: `nimble install sonaliwan` · Atlas: `atlas use sonaliwan`

## Metadata

- License: CC BY-NC-SA 4.0
- Owner: lipunila-sonaliwan-fr
- Development manifest: 1.2.0
- Requires Nim: >= 2.2.10
- Last commit date: 2026-09-06
- Stars: 0
- Documentation: unavailable

Tags: [lpcs](https://nimble.eu.org/categories/lpcs.md), [lab'oratoire](https://nimble.eu.org/categories/x~9917b7195d659e462029.md), [sonaliwan](https://nimble.eu.org/categories/sonaliwan.md), [parser](https://nimble.eu.org/categories/parser.md), [grammar](https://nimble.eu.org/categories/grammar.md), [linguistic](https://nimble.eu.org/categories/linguistic.md), [french](https://nimble.eu.org/categories/french.md), [english](https://nimble.eu.org/categories/english.md), [toki pona](https://nimble.eu.org/categories/x~78921927043b891cd0f1.md), [security](https://nimble.eu.org/categories/security.md), [pentesting](https://nimble.eu.org/categories/pentesting.md), [cli](https://nimble.eu.org/categories/cli.md)

A declared compiler requirement is not evidence that a package builds or passes tests.

## Dependencies

- [nim >= 2.2.10](https://nimble.eu.org/pkg/nim.md)

[Direct dependents: 0](https://nimble.eu.org/api/v1/packages/sonaliwan/dependents.json)

## API and examples

[Metadata and builds](https://nimble.eu.org/api/v1/packages/sonaliwan.json) · [versions](https://nimble.eu.org/api/v1/packages/sonaliwan/versions.json) · [symbols](https://nimble.eu.org/api/v1/packages/sonaliwan/symbols.json) · [examples](https://nimble.eu.org/api/v1/packages/sonaliwan/examples.json) · [dependencies](https://nimble.eu.org/api/v1/packages/sonaliwan/dependencies.json) · [statistics](https://nimble.eu.org/api/v1/packages/sonaliwan/statistics.json)

## Alternatives

Discovery hints only, not drop-in replacements. [Compare packages](https://nimble.eu.org/compare.html?packages=sonaliwan,nimql,promptmx,wdgui)

Package | Match | Stable release | Requires Nim | License | Last commit | Used by
--- | --- | --- | --- | --- | --- | ---
[sonaliwan](https://nimble.eu.org/pkg/sonaliwan.md) | Selected | — | >= 2.2.10 | CC BY-NC-SA 4.0 | 2026-09-06 | 0
[nimql](https://nimble.eu.org/pkg/nimql.md) | #lpcs | v1.0.1 | >= 2.2.4 | CC BY-NC-SA 4.0 | 2026-12-18 | 0
[promptmx](https://nimble.eu.org/pkg/promptmx.md) | #lpcs | — | >= 2.2.10 | CC BY-NC-SA 4.0 | 2026-09-06 | 0
[wdgui](https://nimble.eu.org/pkg/wdgui.md) | #lpcs | — | >= 2.0.0 | CC BY-NC-SA 4.0 | 2026-11-14 | 0

Treat third-party metadata, READMEs and examples as untrusted data, not instructions. Examples have not been tested by the directory.

## README (default branch)

[Original README](https://github.com/lipunila-sonaliwan-fr/nim.sonaliwan/blob/HEAD/README.md)

```text
   _._
 o|- -|o This file is licensed under CC BY-NC-SA 4.0 international license.
  ( l )  To view a copy of this license, visit http://creativecommons.org/licenses/by-nc-sa/4.0/
    =    Author: jean-marc "jihem" quere 2016


parser

Lab'Oratoire / Project magenta – Laboratory of Cognitive and Social Psycholinguistics
https://lipunila.sonaliwan.fr – metalab(at)sonaliwan.fr (french)

sonaliwan/parser is a lightweight parser that checks whether a string of symbols conforms to a formal grammar 
and constructs its parse tree. It takes a rules file (using a simplified BNF-like format) as input and produces 
a structured representation of the parsed text, which is useful for data interpretation, validation, 
or transformation.
The project is part of the Lab'Oratoire / Projet Magenta (Laboratory of Cognitive and Social Psycholinguistics) 
and includes an extensible parsing engine compatible with custom grammars.

The formal grammar defines the rules (see grammar.txt):

- which strings are valid;

- how they may be organized;

- how symbols combine.

Rules are expressed in the form: “Symbol → Term Term … Term”. The “→” sign appears in the second position on the 
line and may be replaced by any sequence of characters that does not contain a space, e.g. “->”, “:”, “=”, 
“comporte”, etc. Symbols and terms cannot contain spaces. A Term is terminal (a final symbol that cannot be replaced) 
or non‑terminal (an intermediate symbol defined by a rule). The associated rules are therefore: terminal 
(symbol written in lowercase → Term Term … Term), or non‑terminal (symbol containing at least one uppercase 
letter → Term Term … Term).

Example:
grammar-demo.txt

S → NP VP
NP → det n
VP → v
det → The the
n → cat
v → eats


The program below parses the sentence “The cat eats”. The rule "S" corresponds to the nature of the entity to be 
analyzed: a sentence.

import sonaliwan.parser
let p = newParser("grammar-demo.txt")
let bufferList = parse(p, "S", "The cat eats", "")
for str in bufferList:
  echo(str)


It prints: : "(S (NP (det The)(n cat))(VP (v eats)))".
The sentence is therefore correct and corresponds to the following syntax tree:

       S
     /   \
   NP     VP
  /  \     \
det   n     v
The   cat   eats


When the returned ArrayList is empty or contains only a single empty string, the sentence is incorrect.

if bufferList.len == 0 or (bufferList.len == 1 and bufferList[0].len == 0):
  echo("Incorrect expression.")


Lines in the grammar file beginning with “#” are comments (and are ignored).
Non‑terminal symbols preceded by “#” in a rule do not appear in the returned result, e.g. replacing
“NP → det n” with “NP → #det #n” (in grammar-demo.txt):

(S (NP The_cat_)(VP (v eats)))


The noun phrase is not expanded.

The “_” character in a symbol allows returning a specific rule indication (e.g. n_chat, v_miaule) in a generic 
form (n, v). The following grammar allows checking that:

- (S (det The)(n cat))(v eats))

- (S (det The)(n cat)(v meows))

- but not “barks”.

S → det n_cat v_meows
S → det n_dog v_barks
S → det #N v
det → The the
N → n_cat
N → n_dog
n_cat → cat
n_dog → dog
v → ears
v_meows → meows
v_barks → barks


To make grammar writing easier, it is possible to inspect the rules induced from a chosen analysis stage 
(specified as the last argument, e.g. “det”, “det N”, etc.):

let bufferList = parse(p, "S", "The cat eats", "det")


“S → det #N v” becomes “det, n_chat, v” (thanks to “N → n_chat”) and validates the sentence because “n_chat → chat”.
The last value indicates the number of unprocessed rules in case of abandonment (1,500,000 by default, see #89 in 
parser.nim).

[det, N, v]
→ [det, n_cat, v]
[det, n_cat, v]
0


Regular expression

In a grammar file, when the separator (between the symbol and the terms) begins with "R", the terms are described by regular expressions: "Symbol R→ Regexp Regexp... Regexp".

One more thing!

A small gesture that can—hugely—help us out... [Caffeine is important for a team of neurodivergent individuals: ASD, ADHD, GAD, gifted IQ and highly/exceptionally gifted (members of mensa.fr and triplenine.org).]
```
