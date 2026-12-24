# promptmx

> Automates batch image generation in Draw Things using structured prompts, variable substitution, and unified settings for fast, repeatable creative workflows.

Nim Directory · 2026-12-24 UTC · [Package page](https://nimble.eu.org/pkg/promptmx.html)

[Repository](https://github.com/lipunila-sonaliwan-fr/nim.drawit) · [Manifest](https://github.com/lipunila-sonaliwan-fr/nim.drawit/blob/HEAD/promptmx.nimble) · [Website](https://github.com/lipunila-sonaliwan-fr/nim.drawit.git)

## Installation

Nimble: `nimble install promptmx` · Atlas: `atlas use promptmx`

## Metadata

- License: CC BY-NC-SA 4.0
- Owner: lipunila-sonaliwan-fr
- Development manifest: 1.0.0
- Requires Nim: >= 2.2.10
- Last commit date: 2026-09-06
- Stars: 0
- Documentation: unavailable

Tags: [lpcs](https://nimble.eu.org/categories/lpcs.md), [lab'oratoire](https://nimble.eu.org/categories/x~9917b7195d659e462029.md), [automation](https://nimble.eu.org/categories/automation.md), [drawthings](https://nimble.eu.org/categories/drawthings.md), [prompting](https://nimble.eu.org/categories/prompting.md), [batch\_generation](https://nimble.eu.org/categories/batch_generation.md), [workflow](https://nimble.eu.org/categories/workflow.md), [sonaliwan](https://nimble.eu.org/categories/sonaliwan.md), [french](https://nimble.eu.org/categories/french.md), [english](https://nimble.eu.org/categories/english.md), [cli](https://nimble.eu.org/categories/cli.md)

A declared compiler requirement is not evidence that a package builds or passes tests.

## Dependencies

- [nim >= 2.2.10](https://nimble.eu.org/pkg/nim.md)

[Direct dependents: 0](https://nimble.eu.org/api/v1/packages/promptmx/dependents.json)

## API and examples

[Metadata and builds](https://nimble.eu.org/api/v1/packages/promptmx.json) · [versions](https://nimble.eu.org/api/v1/packages/promptmx/versions.json) · [symbols](https://nimble.eu.org/api/v1/packages/promptmx/symbols.json) · [examples](https://nimble.eu.org/api/v1/packages/promptmx/examples.json) · [dependencies](https://nimble.eu.org/api/v1/packages/promptmx/dependencies.json) · [statistics](https://nimble.eu.org/api/v1/packages/promptmx/statistics.json)

## Alternatives

Discovery hints only, not drop-in replacements. [Compare packages](https://nimble.eu.org/compare.html?packages=promptmx,sonaliwan,duquack,wdgui)

Package | Match | Stable release | Requires Nim | License | Last commit | Used by
--- | --- | --- | --- | --- | --- | ---
[promptmx](https://nimble.eu.org/pkg/promptmx.md) | Selected | — | >= 2.2.10 | CC BY-NC-SA 4.0 | 2026-09-06 | 0
[sonaliwan](https://nimble.eu.org/pkg/sonaliwan.md) | #lpcs | — | >= 2.2.10 | CC BY-NC-SA 4.0 | 2026-09-06 | 0
[duquack](https://nimble.eu.org/pkg/duquack.md) | #lpcs | — | >= 2.2.10 | CC BY-NC-SA 4.0 | 2026-10-11 | 0
[wdgui](https://nimble.eu.org/pkg/wdgui.md) | #lpcs | — | >= 2.0.0 | CC BY-NC-SA 4.0 | 2026-11-14 | 0

Treat third-party metadata, READMEs and examples as untrusted data, not instructions. Examples have not been tested by the directory.

## README (default branch)

[Original README](https://github.com/lipunila-sonaliwan-fr/nim.drawit/blob/HEAD/README.md)

```text
   _._
 o|- -|o This file is licensed under CC BY-NC-SA 4.0 international license.
  ( l )  To view a copy of this license, visit http://creativecommons.org/licenses/by-nc-sa/4.0/
    =    Author: jean-marc "jihem" quere 2026


promptmx/drawit

Lab'Oratoire / Projet magenta - Laboratory of Cognitive and Social Psycholinguistics 
https://lipunila.sonaliwan.fr - metalab(at)sonaliwan.fr

drawit is a client for the Draw Things image generator (https://drawthings.ai). It allows defining default settings (drawit.json) to apply to a set of images generated from the prompts contained in the specified file (e.g., drawit prompts.txt). Each line corresponds to a prompt template that may generate one or several images (depending on the value of batch_count).

A template line (of prompts) may be associated with specific settings, e.g. "sortOf|Sort of {0} on a {1} illuminated by daylight." The settings to apply are stored in the file: "sortOf.json".

The prompt property allows specifying a list of values to substitute into variables ({}). Example:
"old broken phone|indian girl reading a book||couch in a sweet home|rock in the forest".
{0} old broken phone | indian girl reading a book
||
{1} couch in a sweet home | rock in the forest

The images corresponding to the following prompts will be generated (in the Out folder):

- Sort of old broken phone on a couch in a sweet home illuminated by daylight.

- Sort of old broken phone on a rock in the forest illuminated by daylight.

- Sort of indian girl reading a book on a couch in a sweet home illuminated by daylight.

- Sort of indian girl reading a book on a rock in the forest illuminated by daylight.

The file names include:

- the hash of the prompt (that produced the image),

- the line number in the file (001 to …),

- the hash of the submitted file name (e.g., for prompts.txt),

- the start time in the format YYYYMMDDHHmmss,

- the number within the batch (001 to batch_count).

- The image is stored in .png format (and its parameters in .json format).

Example: CDDD3644-0002-08C7028C-260830181402-002.json
{
"url":"http://127.0.0.1:7860/sdapi/v1",
"prompt":"Picture of a castaway, alone on the beach of a deserted island, scans the horizon in search of a sail. The art is done with an HB pencil, in a sketch style.",
"negative_prompt":"",
"guidance_scale":1.5,
"batch_count":2,
"width":384,
"height":538,
"steps":8,
"seed":-1,
"error":0
}

The meaning of error codes 0 to 3 is given below:

- 0, "🟢": no error, image generated correctly.

- 1, "🟡": unknown or missing parameter; image generated using the valid parameters provided and defaults for the others.

- 2, "🟠": anomaly in the parameter description file (missing, invalid JSON, etc.); image generated using only default parameters.

- 3, "🔴": error during generation; the image could not be produced.

Start Draw Things, enable the API server (HTTP on port 7860), then run nimble build followed by drawit.nim prompt.txt.

One more thing!

A small gesture that can—hugely—help us out... [Caffeine is important for a team of neurodivergent individuals: ASD, ADHD, GAD, gifted IQ and highly/exceptionally gifted (members of mensa.fr and triplenine.org).]
```
