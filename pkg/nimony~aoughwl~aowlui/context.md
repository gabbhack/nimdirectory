# nimony\~aoughwl\~aowlui

> The aoughwl/ui component pack, authored in .aowl: a themed UI kit (button, card, dialog, toast, tabs, meter, ...) built on the web: DSL, with token theming (renderTheme), scoped component styles (ren…

Nim Directory · 2026-12-25 UTC · [Package page](https://nimble.eu.org/pkg/nimony~aoughwl~aowlui.html)

Declared Nimony (Nim 3) support.

[Repository](https://github.com/aoughwl/aowlui) · [Manifest](https://github.com/aoughwl/aowlui/blob/HEAD/aowlui.nimble)

## Installation

Not in the Nimble registry. Do not install a similarly named registry package.

pnak: add to your .nimble file, then run `pnak fetch`:

```nim
requires "https://github.com/aoughwl/aowlui"
```

Unavailable dependency: aoughwl/plugin

## Metadata

- License: MIT
- Owner: aoughwl
- Author: savannt
- Development manifest: 0.1.0
- Last commit date: 2026-08-07
- Stars: 0
- Documentation: source

Tags: [aowl](https://nimble.eu.org/categories/aowl.md), [components](https://nimble.eu.org/categories/components.md), [design-system](https://nimble.eu.org/categories/design-system.md), [frontend](https://nimble.eu.org/categories/frontend.md), [nim](https://nimble.eu.org/categories/nim.md), [nimony](https://nimble.eu.org/categories/nimony.md), [ui](https://nimble.eu.org/categories/ui.md), [web](https://nimble.eu.org/categories/web.md)

A declared compiler requirement is not evidence that a package builds or passes tests.

## Dependencies

- [https&#58;//github.com/aoughwl/css](https://nimble.eu.org/pkg/nimony~aoughwl~css.md)
- [https&#58;//github.com/aoughwl/web](https://nimble.eu.org/pkg/nimony~aoughwl~web.md)

[Direct dependents: 0](https://nimble.eu.org/api/v1/packages/nimony~aoughwl~aowlui/dependents.json)

## API and examples

Hosted API: [Latest indexed](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/latest/index.md) · [devel](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/index.md) (source)

[README examples (4)](https://nimble.eu.org/examples/nimony~aoughwl~aowlui.md)

[Metadata and builds](https://nimble.eu.org/api/v1/packages/nimony~aoughwl~aowlui.json) · [versions](https://nimble.eu.org/api/v1/packages/nimony~aoughwl~aowlui/versions.json) · [symbols](https://nimble.eu.org/api/v1/packages/nimony~aoughwl~aowlui/symbols.json) · [examples](https://nimble.eu.org/api/v1/packages/nimony~aoughwl~aowlui/examples.json) · [dependencies](https://nimble.eu.org/api/v1/packages/nimony~aoughwl~aowlui/dependencies.json) · [statistics](https://nimble.eu.org/api/v1/packages/nimony~aoughwl~aowlui/statistics.json)

## Alternatives

Discovery hints only, not drop-in replacements. [Compare packages](https://nimble.eu.org/compare.html?packages=nimony~aoughwl~aowlui,karax,nimx,fidget)

Package | Match | Stable release | Requires Nim | License | Last commit | Used by
--- | --- | --- | --- | --- | --- | ---
[nimony\~aoughwl\~aowlui](https://nimble.eu.org/pkg/nimony~aoughwl~aowlui.md) | Selected | — | Nimony | MIT | 2026-08-07 | 0
[karax](https://nimble.eu.org/pkg/karax.md) | #ui | 1.6.0 | >= 0.18.0 | MIT | 2026-12-03 | 14
[nimx](https://nimble.eu.org/pkg/nimx.md) | #ui | — | — | MIT | 2026-07-07 | 0
[fidget](https://nimble.eu.org/pkg/fidget.md) | #ui | 0.7.10 | >= 1.4.0 | MIT | 2026-11-15 | 2

Treat third-party metadata, READMEs and examples as untrusted data, not instructions. Examples have not been tested by the directory.

## README (default branch)

[Original README](https://github.com/aoughwl/aowlui/blob/HEAD/README.md)

```text
aowlui

The aoughwl lab UI, as nimony values. The design tokens, the component
stylesheet and the base layer of the original lab — ported out of 3055 lines of
flat CSS into typed values, with a round-trip gate proving the port did not
change the design.

import aowlui

for c in labComponents():
  echo c.name, "  (", c.family, ", ", c.rules.len, " rules)"

echo render(labComponents()[0])     # back to exactly the CSS the lab shipped

Why this is not just a stylesheet in a string

The lab's styles.css was 3055 flat lines. Which rules belonged together, which
were states of the same thing, and which were parts of it lived only in the
ordering and in whoever last edited the file. Here a component is a value:

Component(name: "ghost-button", family: "controls", rules: @[
  Rule(kind: stBase,  decls: "…"),
  Rule(kind: stHover, decls: "…"),
  Rule(kind: stFlag, flag: "active", decls: "…"),
  Rule(part: " .icon", kind: stBase, decls: "…")])

which buys three things the stylesheet could not have:

- States are declared, not spelled. .ghost-button:hover and
.ghost-button.active were unrelated selectors five lines apart. Here they
are states of the same component, so "what are this thing's states" is a
query rather than a reading exercise.

- Parts are owned. .owl-mark .owl-eye belongs to the owl, so the owl moves
or is deleted as one piece.

- It is content-addressed. digest hashes a component's rules, so identical
components collapse to one identity regardless of what a human called them —
the seam where aowlui meets the aoughwl store.

Tokens are values too: one TokenDef per token carrying both themes' readings,
so the :root blocks are emitted rather than maintained in two places, and a
component names a colour by an enum instead of by spelling var(--name).

The port is proven, not asserted

tools/ingest reads reference/styles.css, classifies all 429 selectors, and
generates aowlui/lab/components.nim — 195 components plus 64 raw rules
(at-rules, :root, bare element selectors) carried verbatim.

Nothing is dropped and nothing is guessed: a selector the component model does
not explain becomes a stRaw rule rather than a plausible-looking invention, so
the raw count is an honest measure of how much of the sheet the model actually
explains.

tests/tround.nim then renders the components back and compares against the
original declaration by declaration, in both directions:

original declarations: 1739
ported declarations:   1739
missing:  0
invented: 0
ROUND-TRIP OK


The comparison is on the declaration multiset rather than on text, because the
port deliberately regroups rules by component — byte equality would fail for a
faithful port and prove nothing. What must hold is that every
(selector, property, value) the lab shipped is still emitted, and that none
were invented.

This gate earns its keep. It caught the port silently turning every
.owner .part descendant selector into a .owner.part compound one — the
declaration counts matched exactly (1739 = 1739) while the design was broken,
which is precisely the failure a count-based or eyeball check would have passed.

The kit

import kit — a technical UI kit whose entire theme is a handful of CSS
variables.

useStylesheet kitSheet()
echo document("app", @[shell(top, body, bottom)],
              css = renderTheme() & renderReset())

Theming is two ramps and two numbers

variable | does

--primary / --secondary / --tertiary | ink: content, labels, hints

--bg / --bg-2 / --bg-3 | surfaces: page, panel, inset

--accent, --danger | the only saturated colours

--scale | multiplies every length in the system

--round | multiplies every corner

Each tertiary is optional: leave it "" and it falls back to the secondary.

--scale reaches everything because every length derives from --u
(scale × unit) and the multiplication happens in calc() in the browser — so
--scale: 1.25 resizes the whole UI at runtime, with no recompile and no
component touched. --round: 0 squares the kit; --round: 2 doubles every
radius. Type scales too, so a larger UI is not just a more spaced-out one.

One deliberate exception. --hair (1px) and --rail (2px) do not scale: a
border that scales stops reading as a hairline and the surface stops looking
precise. They are still tokens, so a theme can thicken them — what is forbidden
is a rule spelling 2px itself and quietly opting out.

What holds the components together

- Selection is one language. .is-selected is a --rail accent edge over a
12% accent wash, and it is the same rule for a tree row, a tab, a list item
and a menu item.

- Three surfaces, no more. Depth past that is a hairline, never another grey.
--shadow is spent only on things that genuinely float — window, dialog, menu,
toast — so a shadow always means "above the page".

- Focus is never invisible: one :focus-visible rule covers the kit.

- Uniform API: containers take children: HTML last so web: blocks drop
in; every component takes extra = "" for caller classes; state is a bool,
never a pre-spelled class string.

Components

shell window panes pane splitter toolbar toolbarSep
toolbarSpacer statusBar statusItem sidebar explorer treeItem tabs
tab crumbs menu menuItem menuSep inspector inspRow list
listItem well code button iconButton input textarea field chip
dot meter scrim dialog toast callout empty row col pad
spacer

Gated

tests/tkit.nim asserts the system rather than the look:

- no rule hard-codes a length — it greps the emitted CSS for raw px, so a
rule that opted out of --scale fails the build (0 in 93 rules);

- the theme is one knob — changing scale/roundness moves :root and
leaves component CSS byte-identical, because components never see a number;

- every declaration is valid CSS (0 errors across 93 rules).

tests/tdemo.nim writes demo.html — the kit rendered as a devtools surface,
to open and look at.

The component pack

The pack proper — 27 components, all spelled with the web: DSL, public API
without the old ui prefix:

button iconButton textInput badge pill avatar divider card
surface stack cluster sidebar toolbar menuItem sectionHeader
formField stat meter progressBar callout toast dialog
emptyState codeBlock tab tabs breadcrumb

plus renderTheme() for the token stylesheet, renderStylesheet() for the
scoped component styles, and styleErrors() for CSS validation feedback.

New components should reuse the existing web: DSL shape so styling and
pseudo-state handling stay consistent across the pack.

Layout

path | what

ui.nim | the component pack

theme.nim | the pack's theme tokens

variants.nim | variant/size vocabulary

components/ | the pack's components, by family

aowlui/tokens.nim | the palette, per theme, as data

aowlui/base.nim | the ground layer: box model, scrollbars, selection, page gradient

aowlui/component.nim | what a component is — states, parts, digest, render

aowlui/lab/components.nim | generated — the ported lab components

tools/ingest.nim | the CSS → components ingester

reference/ | the original lab styles.css / index.html / lab.js

Run the gates

./tests/run.sh        # regenerates from reference/, then proves the round-trip

The page

aowlui/lab/shell.nim is the port of reference/index.html — the boot overlay,
the mount point, the head and the ordered kernel scripts, as components:

import aowlui
echo labPage()      # the whole lab page, byte-faithful to the original

Three details of the original are load-bearing and preserved exactly:

- The boot overlay is not decoration. It paints on the first byte so a cold
load reads as "working" rather than a dead colour while the kernel parses. It
is role="status" aria-live="polite", and the pulse is aria-hidden because
three bouncing dots are noise to announce.

- The boot CSS is the only CSS in the page, inline and self-contained so it
cannot block on a request. It is carried verbatim rather than built from
Style values, because it is mostly @keyframes and @media — at-rules are
not declarations, and pretending otherwise would emit CSS that does not say
what the original said. labPage() passes useStyles = false for the same
reason: the real theme loads from the substrate, so shipping the generated
component stylesheet here would defeat that.

- data-cfasync="false" on every script. Rocket Loader re-injects classic
scripts, double-executing their top-level const; these are ordered,
interdependent kernel scripts that must run once, in order.

tests/tshell.nim gates it the same way the CSS is gated — not on bytes (the
reference is hand-written, with comments and its own attribute order, so a
faithful port would fail that and prove nothing) but on every element the
reference's body declares, plus the kernel scripts in the reference's own
order. The script list is read out of reference/index.html at test time
rather than transcribed, so the gate cannot drift from what it checks.

Status

Done: tokens, the base layer, the component model, the full CSS port with its
round-trip gate, and the page markup with its own gate.

Not ported: reference/lab.js. That file is bootstrap behaviour — SSE
hydration, the keyed reconciler, widget/style bundle loading — not markup. It
belongs on the JS backend with web-state,
whose reactive DOM binding now exists but is not yet wired to these components.

Built on

- css — the CSS parser the ingester reads with.

- web — the HTML+CSS DSL the markup port will target.

License

MIT.

eabbf23 (aowlui: the lab UI as values, with the port proven)
```

# aowlui devel API

Reference: [nimony\~aoughwl\~aowlui](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/) · source · 158 indexed declarations

Commit: 22002c52cdc6b77f015b1ac703b4a6b918da7f07 · Compiler: unknown · Coverage: 41%

Static source index only. Conditional declarations, macros and inferred types may be missing.

Declared Nimony support. No Nimony compiler was run.

Build diagnostic:

```text
/src/aowlui/lab/shell.nim(27, 8) Error: cannot open file: web
```

## Declared requirements

```text
https://github.com/aoughwl/css
https://github.com/aoughwl/web
```

## Builds

Isolated builds without dependencies. Not run means unknown.

- 2.4.4 (Linux amd64): docs failed, compile failed, tests not run
- 2.2.4 (Linux amd64): docs failed, compile failed, tests not run

## Modules

- [aowlui/base](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-71820151d3f6.md): 5 declarations
- [aowlui/component](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-f4a5da5d2c66.md): 18 declarations
- [aowlui/lab/components](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-00fea3db0799.md): 2 declarations
- [aowlui/lab/shell](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-5998daff0d0a.md): 7 declarations
- [aowlui/tokens](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-b140056483af.md): 13 declarations
- [components/menuitem](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-2670ac633ad7.md): 1 declarations
- [components/panel](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-9a435f1fef51.md): 1 declarations
- [kit/components](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-d153eda7812f.md): 45 declarations
- [kit/sheet](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-a136da9d76f7.md): 3 declarations
- [kit/theme](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-e9e4ea9ac238.md): 16 declarations
- [theme](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-48217990e87d.md): 5 declarations
- [ui](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-b3fb0efe6010.md): 27 declarations
- [variants](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-4abc7bbf1d3c.md): 15 declarations

# aowlui/base — nimony\~aoughwl\~aowlui devel

[Version index](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/index.md) · [Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/aowlui/base.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## const selectableSelectors

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/aowlui/base.nim#L13) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-71820151d3f6.html#s-69470023cf61)

```nim
const selectableSelectors = [
```

```text
The lab is a devtools-style surface: chrome is not selectable, content is.
This is the exact allow-list the original carried.
```

## proc renderReset

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/aowlui/base.nim#L20) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-71820151d3f6.html#s-c848bcb88017)

```nim
proc renderReset(): string
```

```text
Box model + scrollbars + selection.
```

## proc renderSelection

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/aowlui/base.nim#L42) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-71820151d3f6.html#s-462d537a9e30)

```nim
proc renderSelection(): string
```

```text
The chrome-is-not-selectable rule and its allow-list.
```

## proc renderPage

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/aowlui/base.nim#L52) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-71820151d3f6.html#s-893784a735c4)

```nim
proc renderPage(): string
```

```text
The page itself: a radial glow over a three-stop vertical gradient. This is
the single most theme-defining rule in the lab — it is why the surface reads
as depth rather than a flat fill.
```

## proc renderBase

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/aowlui/base.nim#L65) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-71820151d3f6.html#s-44dae7068288)

```nim
proc renderBase(): string
```

```text
The whole ground layer.
```

# aowlui/component — nimony\~aoughwl\~aowlui devel

[Version index](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/index.md) · [Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/aowlui/component.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type StateKind

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/aowlui/component.nim#L30) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-f4a5da5d2c66.html#s-b254d56f1356)

```nim
type StateKind = enum
```

```text
How a rule is selected relative to its component's root class.
```

## type Rule

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/aowlui/component.nim#L46) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-f4a5da5d2c66.html#s-3b2aed485154)

```nim
type Rule = object
  part*: string
  kind*: StateKind
  flag*: string
  sel*: string
  decls*: string
  note*: string
```

```text
One declaration block belonging to a component.
```

## type Component

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/aowlui/component.nim#L55) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-f4a5da5d2c66.html#s-1e2b50df0fc6)

```nim
type Component = object
  name*: string
  family*: string
  doc*: string
  element*: string
  rules*: seq[Rule]
```

## proc base

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/aowlui/component.nim#L64) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-f4a5da5d2c66.html#s-669db8cb2024)

```nim
proc base(decls: string, note: string = ""): Rule
```

## proc part

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/aowlui/component.nim#L67) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-f4a5da5d2c66.html#s-89e930bf2a84)

```nim
proc part(p, decls: string, note: string = ""): Rule
```

## proc state

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/aowlui/component.nim#L70) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-f4a5da5d2c66.html#s-70fbb48a19e8)

```nim
proc state(k: StateKind, decls: string, note: string = ""): Rule
```

## proc partState

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/aowlui/component.nim#L73) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-f4a5da5d2c66.html#s-298930ca9b92)

```nim
proc partState(p: string, k: StateKind, decls: string, note: string = ""): Rule
```

## proc flagged

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/aowlui/component.nim#L76) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-f4a5da5d2c66.html#s-e4e028ba0109)

```nim
proc flagged(f, decls: string, note: string = ""): Rule
```

```text
An application state — a modifier class on the component itself.
```

## proc partFlagged

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/aowlui/component.nim#L80) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-f4a5da5d2c66.html#s-9aa3402e7b43)

```nim
proc partFlagged(p, f, decls: string, note: string = ""): Rule
```

## proc under

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/aowlui/component.nim#L83) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-f4a5da5d2c66.html#s-c8fac1449aa9)

```nim
proc under(f, decls: string, note: string = ""): Rule
```

```text
Styled because some ancestor carries `f` (`.developer-mode .trace`).
```

## proc raw

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/aowlui/component.nim#L87) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-f4a5da5d2c66.html#s-43334e049e83)

```nim
proc raw(s, decls: string, note: string = ""): Rule
```

## proc selectorOf

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/aowlui/component.nim#L108) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-f4a5da5d2c66.html#s-c8b73fc405fe)

```nim
proc selectorOf(c: Component, r: Rule): string
```

```text
The CSS selector this rule compiles to.
```

## proc renderRule

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/aowlui/component.nim#L169) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-f4a5da5d2c66.html#s-bdc3d981fd18)

```nim
proc renderRule(c: Component, r: Rule): string
```

## proc render

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/aowlui/component.nim#L175) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-f4a5da5d2c66.html#s-9efb8908b6a0)

```nim
proc render(c: Component): string
```

```text
Every rule of the component, in declaration order.
```

## proc renderAll

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/aowlui/component.nim#L184) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-f4a5da5d2c66.html#s-afbf0d7c939a)

```nim
proc renderAll(cs: seq[Component]): string
```

## proc digest

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/aowlui/component.nim#L212) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-f4a5da5d2c66.html#s-3e0da9bccd21)

```nim
proc digest(c: Component): string
```

```text
A content address over the component's *rules* — not its name, not its
family, not its documentation. Two components that style the same way have
the same digest even if one is called `ghost-button` and the other
`nav-btn`, which is exactly the question "are these the same thing?".

FNV-1a/64 for now. The aoughwl store keys atoms by SHA-256; when aowlui is
ingested this becomes a truncation of the real atom hash, and the digest and
the store address become one value.
```

## proc statesOf

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/aowlui/component.nim#L233) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-f4a5da5d2c66.html#s-e6f460f4174b)

```nim
proc statesOf(c: Component): seq[string]
```

```text
Every state the component distinguishes — the question the flat stylesheet
could not answer.
```

## proc partsOf

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/aowlui/component.nim#L251) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-f4a5da5d2c66.html#s-53e9edb65ab0)

```nim
proc partsOf(c: Component): seq[string]
```

```text
The descendants the component owns.
```

# aowlui/lab/components — nimony\~aoughwl\~aowlui devel

[Version index](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/index.md) · [Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/aowlui/lab/components.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## proc labComponents

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/aowlui/lab/components.nim#L9) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-00fea3db0799.html#s-872d0992ba49)

```nim
proc labComponents(): seq[Component]
```

## proc labRaw

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/aowlui/lab/components.nim#L779) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-00fea3db0799.html#s-1763914921af)

```nim
proc labRaw(): seq[Rule]
```

```text
Selectors the component model does not explain: at-rules, `:root`,
element and multi-element selectors. Carried verbatim so the port is
complete, and counted so the gap is visible rather than hidden.
```

# aowlui/lab/shell — nimony\~aoughwl\~aowlui devel

[Version index](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/index.md) · [Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/aowlui/lab/shell.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## const bootCss

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/aowlui/lab/shell.nim#L29) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-5998daff0d0a.html#s-a1b67e25860f)

```nim
const bootCss = """
```

## const themeRestoreJs

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/aowlui/lab/shell.nim#L52) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-5998daff0d0a.html#s-89fb2a097951)

```nim
const themeRestoreJs = """
```

## const kernelScripts

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/aowlui/lab/shell.nim#L64) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-5998daff0d0a.html#s-63f8d03e2365)

```nim
const kernelScripts = ["/awcore.js", "/widgets.js", "/host.js", "/engine.js", "/lab.js"]
```

```text
Ordered and interdependent — the order IS the dependency graph.
```

## proc kernelScriptTags

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/aowlui/lab/shell.nim#L99) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-5998daff0d0a.html#s-db58e45b8e82)

```nim
proc kernelScriptTags(): HTML
```

```text
The ordered kernel scripts, each opted out of Rocket Loader.
```

## proc labHead

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/aowlui/lab/shell.nim#L109) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-5998daff0d0a.html#s-cd6a1d8a31ce)

```nim
proc labHead(): HTML
```

```text
Favicon links and the pre-paint theme restore. `document()` already emits
the charset, viewport and title.
```

## proc labBody

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/aowlui/lab/shell.nim#L119) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-5998daff0d0a.html#s-ddd7ab7c8318)

```nim
proc labBody(label = "working…"): HTML
```

```text
Everything the first byte paints, in order.
```

## proc labPage

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/aowlui/lab/shell.nim#L138) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-5998daff0d0a.html#s-2b3da8d093a1)

```nim
proc labPage(title = "aoughwl"; label = "working…"): string
```

```text
The whole lab page.

`useStyles = false` is deliberate: the real theme loads from the substrate
(`theme.pack` → `loads_style "/styles/base.css"`), so the page must ship the
boot CSS and nothing else. Emitting the generated component stylesheet here
would put the entire design in the document and defeat that.
```

# aowlui/tokens — nimony\~aoughwl\~aowlui devel

[Version index](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/index.md) · [Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/aowlui/tokens.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type TokenId

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/aowlui/tokens.nim#L15) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-b140056483af.html#s-8e6e994c78a6)

```nim
type TokenId = enum
```

```text
Every token, in stylesheet order. `ord` indexes `tokenDefs()`.
```

## type TokenDef

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/aowlui/tokens.nim#L35) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-b140056483af.html#s-c1c920f65e3b)

```nim
type TokenDef = object
  name*: string
  dark*: string
  light*: string
```

## type Theme

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/aowlui/tokens.nim#L40) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-b140056483af.html#s-aa2c7ac9b9b9)

```nim
type Theme = enum
```

## proc tokenDefs

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/aowlui/tokens.nim#L43) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-b140056483af.html#s-44f9fb2fc5a0)

```nim
proc tokenDefs(): seq[TokenDef]
```

```text
The palette. Order must match `TokenId`.
```

## proc def

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/aowlui/tokens.nim#L114) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-b140056483af.html#s-c9fcb19fccc9)

```nim
proc def(t: TokenId): TokenDef
```

```text
The definition behind a token id.
```

## proc varName

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/aowlui/tokens.nim#L118) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-b140056483af.html#s-fd987ac860e5)

```nim
proc varName(t: TokenId): string
```

```text
`--bg` — the custom property this token declares.
```

## proc cssVar

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/aowlui/tokens.nim#L122) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-b140056483af.html#s-59427cdf4c85)

```nim
proc cssVar(t: TokenId): string
```

```text
`var(--bg)` — how a component refers to the token. Components should never
spell a literal colour; they name a token and get theming for free.
```

## proc value

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/aowlui/tokens.nim#L127) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-b140056483af.html#s-fa98285fd039)

```nim
proc value(t: TokenId, th: Theme): string
```

```text
The token's reading under a theme. Invariant tokens read the same in both.
```

## proc isInvariant

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/aowlui/tokens.nim#L132) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-b140056483af.html#s-6de07d920d4f)

```nim
proc isInvariant(t: TokenId): bool
```

```text
True when the light theme deliberately inherits the dark reading.
```

## const rootFont

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/aowlui/tokens.nim#L138) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-b140056483af.html#s-e7723f7d5690)

```nim
const rootFont =
```

## proc renderRoot

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/aowlui/tokens.nim#L142) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-b140056483af.html#s-bff749fde111)

```nim
proc renderRoot(): string
```

```text
The `:root` block: every token at its dark reading, plus the base font.
This is what the original stylesheet's first 50 lines were.
```

## proc renderLight

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/aowlui/tokens.nim#L153) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-b140056483af.html#s-0a29666027d6)

```nim
proc renderLight(): string
```

```text
The `:root[data-theme="light"]` override block — only the tokens that
actually differ, which is how the original was written by hand.
```

## proc renderTokens

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/aowlui/tokens.nim#L165) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-b140056483af.html#s-39295b2ce2b8)

```nim
proc renderTokens(): string
```

```text
Both theme blocks — the whole palette as CSS.
```

# components/menuitem — nimony\~aoughwl\~aowlui devel

[Version index](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/index.md) · [Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/components/menuitem.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## proc menuitem

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/components/menuitem.nim#L23) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-2670ac633ad7.html#s-105d808d0c3a)

```nim
proc menuitem(label: string; variant = ""; active = false; disabled = false): HTMLNode
```

```text
Build a menu item row with the resolved variant class.
```

# components/panel — nimony\~aoughwl\~aowlui devel

[Version index](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/index.md) · [Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/components/panel.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## proc panel

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/components/panel.nim#L22) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-9a435f1fef51.html#s-1f0fce24ce80)

```nim
proc panel(title = ""; variant = ""; collapsed = false; active = false; children: HTML = @[]): HTMLNode
```

```text
Build a panel: a header (title) over a body that slots `children`.
```

# kit/components — nimony\~aoughwl\~aowlui devel

[Version index](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/index.md) · [Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/kit/components.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## proc cx

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/kit/components.nim#L20) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-d153eda7812f.html#s-5ba23bf1269d)

```nim
proc cx(base: string; extra = ""): string
```

```text
Join a component's own class with any the caller added.
```

## proc row

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/kit/components.nim#L42) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-d153eda7812f.html#s-0f41e71c76e8)

```nim
proc row(children: HTML = @[]; extra = ""): HTMLNode
```

## proc col

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/kit/components.nim#L45) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-d153eda7812f.html#s-9d5758b83ac1)

```nim
proc col(children: HTML = @[]; extra = ""): HTMLNode
```

## proc pad

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/kit/components.nim#L48) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-d153eda7812f.html#s-7563166ba7eb)

```nim
proc pad(children: HTML = @[]; extra = ""): HTMLNode
```

## proc spacer

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/kit/components.nim#L51) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-d153eda7812f.html#s-7e29f39fad05)

```nim
proc spacer(): HTMLNode
```

## proc shell

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/kit/components.nim#L55) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-d153eda7812f.html#s-39df266dae4d)

```nim
proc shell(top: HTML = @[]; body: HTML = @[]; bottom: HTML = @[]; extra = ""): HTMLNode
```

```text
Three rows: chrome, the working area, status. The middle row is the only
one that grows, so nothing else can push the layout past the viewport.
```

## proc window

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/kit/components.nim#L71) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-d153eda7812f.html#s-3bcd5d32123a)

```nim
proc window(title: string; children: HTML = @[]; actions: HTML = @[]; extra = ""): HTMLNode
```

```text
A titled surface. The one component that floats, so the one that has a
shadow.
```

## proc panes

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/kit/components.nim#L85) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-d153eda7812f.html#s-5b20f0cedf76)

```nim
proc panes(children: HTML = @[]; column = false; extra = ""): HTMLNode
```

## proc pane

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/kit/components.nim#L90) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-d153eda7812f.html#s-31072316174d)

```nim
proc pane(head = ""; children: HTML = @[]; extra = ""): HTMLNode
```

## proc splitter

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/kit/components.nim#L96) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-d153eda7812f.html#s-8f26b13b4c29)

```nim
proc splitter(row = false; extra = ""): HTMLNode
```

```text
A hairline with an invisible grab area wider than itself.
```

## proc toolbar

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/kit/components.nim#L105) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-d153eda7812f.html#s-478983ee0c5a)

```nim
proc toolbar(children: HTML = @[]; extra = ""): HTMLNode
```

## proc toolbarSep

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/kit/components.nim#L108) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-d153eda7812f.html#s-3a919b3fce07)

```nim
proc toolbarSep(): HTMLNode
```

## proc toolbarSpacer

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/kit/components.nim#L109) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-d153eda7812f.html#s-bfffc246b579)

```nim
proc toolbarSpacer(): HTMLNode
```

## proc statusBar

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/kit/components.nim#L111) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-d153eda7812f.html#s-d3ec06913f3a)

```nim
proc statusBar(children: HTML = @[]; extra = ""): HTMLNode
```

## proc statusItem

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/kit/components.nim#L114) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-d153eda7812f.html#s-a5e76f4568a7)

```nim
proc statusItem(label: string; extra = ""): HTMLNode
```

## proc sidebar

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/kit/components.nim#L119) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-d153eda7812f.html#s-3a6fc54d0061)

```nim
proc sidebar(children: HTML = @[]; extra = ""): HTMLNode
```

## proc explorer

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/kit/components.nim#L122) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-d153eda7812f.html#s-873e6b5d2a63)

```nim
proc explorer(children: HTML = @[]; extra = ""): HTMLNode
```

## proc treeItem

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/kit/components.nim#L126) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-d153eda7812f.html#s-138918506975)

```nim
proc treeItem(label: string; depth = 0; selected = false; open = false; expandable = false; hint = ""; extra = ""): HTMLNode
```

```text
One row of the explorer.

Indent is the only inline style in the kit, because it is genuinely per-node
and a class per depth would be a class per depth. It is still expressed in
`--u`, so the tree keeps its alignment when `--scale` changes.
```

## proc tabs

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/kit/components.nim#L153) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-d153eda7812f.html#s-58e56a43332e)

```nim
proc tabs(children: HTML = @[]; extra = ""): HTMLNode
```

## proc tab

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/kit/components.nim#L157) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-d153eda7812f.html#s-4c000f1edbe9)

```nim
proc tab(label: string; active = false; extra = ""): HTMLNode
```

## proc crumbs

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/kit/components.nim#L167) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-d153eda7812f.html#s-2aa155582917)

```nim
proc crumbs(parts: openArray[string]; extra = ""): HTMLNode
```

## proc menu

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/kit/components.nim#L178) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-d153eda7812f.html#s-ad66fbd4e4a6)

```nim
proc menu(children: HTML = @[]; extra = ""): HTMLNode
```

## proc menuItem

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/kit/components.nim#L182) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-d153eda7812f.html#s-e8b50f6fc4c6)

```nim
proc menuItem(label: string; hint = ""; selected = false; extra = ""): HTMLNode
```

## proc menuSep

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/kit/components.nim#L192) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-d153eda7812f.html#s-885f541a328e)

```nim
proc menuSep(): HTMLNode
```

## proc inspector

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/kit/components.nim#L196) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-d153eda7812f.html#s-565e60b79fe2)

```nim
proc inspector(children: HTML = @[]; extra = ""): HTMLNode
```

## proc inspRow

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/kit/components.nim#L199) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-d153eda7812f.html#s-71737e584190)

```nim
proc inspRow(key, value: string; extra = ""): HTMLNode
```

## proc list

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/kit/components.nim#L206) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-d153eda7812f.html#s-9549433c3079)

```nim
proc list(children: HTML = @[]; extra = ""): HTMLNode
```

## proc listItem

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/kit/components.nim#L209) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-d153eda7812f.html#s-851d461c1644)

```nim
proc listItem(children: HTML = @[]; selected = false; extra = ""): HTMLNode
```

## proc well

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/kit/components.nim#L216) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-d153eda7812f.html#s-00f9865e5733)

```nim
proc well(children: HTML = @[]; extra = ""): HTMLNode
```

## proc code

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/kit/components.nim#L219) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-d153eda7812f.html#s-bd9845a49def)

```nim
proc code(source: string; extra = ""): HTMLNode
```

## proc logView

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/kit/components.nim#L231) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-d153eda7812f.html#s-f0c42a71fd42)

```nim
proc logView(children: HTML = @[]; extra = ""): HTMLNode
```

```text
A scrolling output region. `aria-live` is polite rather than assertive:
build output should reach a screen reader without interrupting them.
```

## proc logLine

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/kit/components.nim#L242) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-d153eda7812f.html#s-e4ae75f701cd)

```nim
proc logLine(message: string; time = ""; tone = ""; extra = ""): HTMLNode
```

```text
One line. `tone` is "ok" / "warn" / "err" / "" and maps to the same ramp
the rest of the kit uses, so an error here is the same red as an error
anywhere else.
```

## proc button

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/kit/components.nim#L255) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-d153eda7812f.html#s-d0deaeeb3ee5)

```nim
proc button(label: string; primary = false; danger = false; ghost = false; extra = ""): HTMLNode
```

```text
The unmodified button is the SECONDARY style: the common case should not
need a modifier, and a screen where everything is primary has no primary.
```

## proc iconButton

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/kit/components.nim#L266) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-d153eda7812f.html#s-72960defd967)

```nim
proc iconButton(glyph, label: string; ghost = true; extra = ""): HTMLNode
```

```text
`label` is required, not optional: an icon-only control with no accessible
name is unusable by anything that cannot see the icon.
```

## proc input

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/kit/components.nim#L276) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-d153eda7812f.html#s-cfcf389d4ff2)

```nim
proc input(placeholder = ""; value = ""; kind = "text"; extra = ""): HTMLNode
```

## proc textarea

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/kit/components.nim#L282) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-d153eda7812f.html#s-3f2ded29769b)

```nim
proc textarea(placeholder = ""; value = ""; rows = 3; extra = ""): HTMLNode
```

## proc field

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/kit/components.nim#L288) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-d153eda7812f.html#s-573c033db867)

```nim
proc field(label: string; children: HTML = @[]; help = ""; extra = ""): HTMLNode
```

## proc chip

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/kit/components.nim#L300) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-d153eda7812f.html#s-37ef17cd8569)

```nim
proc chip(label: string; accent = false; danger = false; extra = ""): HTMLNode
```

## proc dot

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/kit/components.nim#L306) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-d153eda7812f.html#s-c85c402104ef)

```nim
proc dot(live = false; danger = false; extra = ""): HTMLNode
```

## proc meter

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/kit/components.nim#L313) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-d153eda7812f.html#s-4eee490522d9)

```nim
proc meter(percent: int; extra = ""): HTMLNode
```

```text
Clamped here rather than trusted: a fill past 100% overflows its track and
a negative one disappears, and both are easy to pass by accident.
```

## proc scrim

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/kit/components.nim#L328) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-d153eda7812f.html#s-8f67c8591a40)

```nim
proc scrim(extra = ""): HTMLNode
```

## proc dialog

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/kit/components.nim#L330) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-d153eda7812f.html#s-7b853e42a506)

```nim
proc dialog(title: string; children: HTML = @[]; actions: HTML = @[]; extra = ""): HTMLNode
```

## proc toast

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/kit/components.nim#L343) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-d153eda7812f.html#s-0385f8bc1add)

```nim
proc toast(title, body: string; extra = ""): HTMLNode
```

## proc callout

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/kit/components.nim#L351) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-d153eda7812f.html#s-d3ef54a7a46e)

```nim
proc callout(title, body: string; extra = ""): HTMLNode
```

## proc empty

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/kit/components.nim#L356) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-d153eda7812f.html#s-a08780526e4c)

```nim
proc empty(title, body: string; action: HTML = @[]; extra = ""): HTMLNode
```

```text
An empty screen is an instruction, not a mood: it says what is missing and
offers the action that fixes it.
```

# kit/sheet — nimony\~aoughwl\~aowlui devel

[Version index](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/index.md) · [Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/kit/sheet.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## const ease

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/kit/sheet.nim#L33) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-a136da9d76f7.html#s-d253e3bffcdd)

```nim
const ease = "cubic-bezier(.2,.8,.2,1)"
```

## const motion

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/kit/sheet.nim#L34) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-a136da9d76f7.html#s-15229d260ddd)

```nim
const motion = "transition:background-color .12s " & ease &
```

## proc kitSheet

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/kit/sheet.nim#L37) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-a136da9d76f7.html#s-18e21fc6927e)

```nim
proc kitSheet(): Stylesheet
```

```text
The whole kit. Rules are grouped the way they compose, not alphabetically.
```

# kit/theme — nimony\~aoughwl\~aowlui devel

[Version index](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/index.md) · [Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/kit/theme.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type Theme

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/kit/theme.nim#L28) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-e9e4ea9ac238.html#s-84ac63d69796)

```nim
type Theme = object
  primary*: string
  secondary*: string
  tertiary*: string
  accent*: string
  warning*: string
  danger*: string
  background*: string
  backgroundSecondary*: string
  backgroundTertiary*: string
  border*: string
  shadow*: string
  scale*: string
  roundness*: string
  unit*: string
  fontSize*: string
  fontUi*: string
  fontMono*: string
```

```text
The complete design system. Every field is a CSS value, so a theme can
carry `color-mix(…)`, a gradient, or a custom property reference.
```

## proc darkTheme

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/kit/theme.nim#L52) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-e9e4ea9ac238.html#s-1432650f916b)

```nim
proc darkTheme(): Theme
```

```text
The lab's palette, re-expressed in the three-level system.
```

## proc lightTheme

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/kit/theme.nim#L65) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-e9e4ea9ac238.html#s-c2eb7bf92099)

```nim
proc lightTheme(): Theme
```

```text
Same geometry, inverted ramps. `scale`/`roundness`/`unit` are deliberately
identical: they are structure, not palette, and a theme switch that also
resized the UI would be a bug.
```

## const Mono

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/kit/theme.nim#L93) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-e9e4ea9ac238.html#s-a1e7f7b4501e)

```nim
const Mono = "'SFMono-Regular', ui-monospace, Menlo, Consolas, monospace"
```

## const Ui

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/kit/theme.nim#L94) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-e9e4ea9ac238.html#s-d7e7bbdc144f)

```nim
const Ui = "Inter, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif"
```

## type NamedTheme

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/kit/theme.nim#L97) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-e9e4ea9ac238.html#s-deb8c8487c66)

```nim
type NamedTheme = object
  name*: string
  label*: string
  theme*: Theme
```

## proc nordTheme

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/kit/theme.nim#L106) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-e9e4ea9ac238.html#s-5e7185582ee2)

```nim
proc nordTheme(): Theme
```

## proc gruvboxTheme

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/kit/theme.nim#L116) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-e9e4ea9ac238.html#s-618cd78fee77)

```nim
proc gruvboxTheme(): Theme
```

## proc solarizedTheme

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/kit/theme.nim#L126) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-e9e4ea9ac238.html#s-8ad79a7a164c)

```nim
proc solarizedTheme(): Theme
```

## proc contrastTheme

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/kit/theme.nim#L136) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-e9e4ea9ac238.html#s-35c53af187ee)

```nim
proc contrastTheme(): Theme
```

```text
Not a taste. Pure black on pure white with a full-strength accent and a
border that is actually visible — for anyone the low-contrast palettes lock
out. A kit with a themable border colour gets this nearly for free, and a
kit without one cannot have it at all.
```

## proc themes

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/kit/theme.nim#L150) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-e9e4ea9ac238.html#s-9fb496271d35)

```nim
proc themes(): seq[NamedTheme]
```

```text
The base FIRST. Order is the order a picker shows them in.
```

## proc themeNames

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/kit/theme.nim#L160) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-e9e4ea9ac238.html#s-48b8554926c3)

```nim
proc themeNames(): seq[string]
```

```text
What a picker cycles through. The base is spelled `dark` here even though
it is emitted as bare `:root`, because a picker needs a name for it.
```

## proc isDarkTheme

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/kit/theme.nim#L171) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-e9e4ea9ac238.html#s-0817c810576b)

```nim
proc isDarkTheme(name: string): bool
```

```text
Whether a theme's page surface is dark, so anything that has to pick a
light/dark VARIANT of something it does not own -- an embedded editor, a
syntax theme -- can ask rather than assume there are only two answers.
```

## proc renderThemeBase

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/kit/theme.nim#L239) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-e9e4ea9ac238.html#s-41dd91e4b1ae)

```nim
proc renderThemeBase(base: Theme): string
```

```text
`:root` (the base) plus one override block per named theme. Metrics are
emitted once, in `:root` only — they are theme-independent, and repeating
them per theme would invite the copies drifting apart. `base` is separate
from `themes()[0]` so the metric knobs (`scale`, `roundness`) can be driven
without touching the palette table.
```

## proc renderTheme

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/kit/theme.nim#L264) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-e9e4ea9ac238.html#s-4cdc5d1e59fc)

```nim
proc renderTheme(): string
```

## proc renderReset

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/kit/theme.nim#L266) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-e9e4ea9ac238.html#s-a8301edaf01d)

```nim
proc renderReset(): string
```

```text
The ground layer. Everything here is a consequence of the token system:
the page takes its font size from `--fs`, so `--scale` resizes text too.
```

# theme — nimony\~aoughwl\~aowlui devel

[Version index](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/index.md) · [Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/theme.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type Token

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/theme.nim#L11) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-48217990e87d.html#s-3f6813a0e8b1)

```nim
type Token = object
  name*: string
  dark*: string
  light*: string
```

## var gTokens

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/theme.nim#L16) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-48217990e87d.html#s-74258d83edf4)

```nim
var gTokens: seq[Token] = @[]
```

## proc tok

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/theme.nim#L18) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-48217990e87d.html#s-516d7c697e4a)

```nim
proc tok(name, dark: string; light = "")
```

```text
register (or override — last write wins) a token
```

## proc washes

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/theme.nim#L82) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-48217990e87d.html#s-674162cb3528)

```nim
proc washes(role: string)
```

```text
surface washes (`role`-tinted transparent) and edges (`role`-tinted hairline)
```

## proc renderTheme

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/theme.nim#L97) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-48217990e87d.html#s-9985dbbc85a6)

```nim
proc renderTheme(): string
```

```text
Emit `:root` (dark) and `:root[data-theme=light]` from the token DATA, plus
the static resets (box-sizing, ui font, reduced-motion clamp).
```

# ui — nimony\~aoughwl\~aowlui devel

[Version index](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/index.md) · [Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/ui.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## proc button

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/ui.nim#L16) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-b3fb0efe6010.html#s-10a04fbaf92f)

```nim
proc button(label: string): HTMLNode
```

## proc iconButton

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/ui.nim#L38) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-b3fb0efe6010.html#s-766879c54d75)

```nim
proc iconButton(glyph: string; title = ""): HTMLNode
```

## proc textInput

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/ui.nim#L60) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-b3fb0efe6010.html#s-2676dcd6d125)

```nim
proc textInput(placeholder = ""; value = ""): HTMLNode
```

## proc badge

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/ui.nim#L81) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-b3fb0efe6010.html#s-bf2619630857)

```nim
proc badge(label: string; tone = "neutral"): HTMLNode
```

## proc avatar

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/ui.nim#L148) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-b3fb0efe6010.html#s-467c2d9d7e5e)

```nim
proc avatar(label: string; tone = "accent"): HTMLNode
```

## proc divider

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/ui.nim#L202) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-b3fb0efe6010.html#s-a18791df6b82)

```nim
proc divider(): HTMLNode
```

## proc card

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/ui.nim#L211) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-b3fb0efe6010.html#s-271172c59a10)

```nim
proc card(title: string; children: HTML = @[]): HTMLNode
```

## proc toolbar

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/ui.nim#L234) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-b3fb0efe6010.html#s-91be79611910)

```nim
proc toolbar(children: HTML = @[]): HTMLNode
```

## proc menuItem

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/ui.nim#L249) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-b3fb0efe6010.html#s-2d243c4831e2)

```nim
proc menuItem(label: string; hint = ""): HTMLNode
```

## proc stat

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/ui.nim#L308) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-b3fb0efe6010.html#s-6f46bf386ea9)

```nim
proc stat(label, value: string): HTMLNode
```

## proc callout

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/ui.nim#L332) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-b3fb0efe6010.html#s-8d12cf5f0c8a)

```nim
proc callout(title, body: string; tone = "accent"): HTMLNode
```

## proc codeBlock

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/ui.nim#L398) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-b3fb0efe6010.html#s-1fc6d2e05dcb)

```nim
proc codeBlock(code: string; lang = ""): HTMLNode
```

## proc tab

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/ui.nim#L417) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-b3fb0efe6010.html#s-202ae9527136)

```nim
proc tab(label: string; active = false): HTMLNode
```

## proc tabs

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/ui.nim#L445) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-b3fb0efe6010.html#s-ec24b6d407a1)

```nim
proc tabs(children: HTML = @[]): HTMLNode
```

## proc stack

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/ui.nim#L461) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-b3fb0efe6010.html#s-888cc22644b3)

```nim
proc stack(children: HTML = @[]): HTMLNode
```

## proc cluster

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/ui.nim#L471) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-b3fb0efe6010.html#s-2e28c224c03d)

```nim
proc cluster(children: HTML = @[]; wrap = true): HTMLNode
```

## proc surface

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/ui.nim#L493) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-b3fb0efe6010.html#s-e8394e150fe5)

```nim
proc surface(children: HTML = @[]; tone = "panel"): HTMLNode
```

## proc sectionHeader

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/ui.nim#L515) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-b3fb0efe6010.html#s-fd7c2c796413)

```nim
proc sectionHeader(title: string; detail = ""; action = ""): HTMLNode
```

## proc progressBar

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/ui.nim#L619) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-b3fb0efe6010.html#s-06bda9a15e9b)

```nim
proc progressBar(value: int; max = 100): HTMLNode
```

## proc meter

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/ui.nim#L725) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-b3fb0efe6010.html#s-302a7c73a45a)

```nim
proc meter(label: string; value: string; detail = ""): HTMLNode
```

## proc toast

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/ui.nim#L788) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-b3fb0efe6010.html#s-47b7ff3c48d0)

```nim
proc toast(title, body: string; tone = "accent"): HTMLNode
```

## proc dialog

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/ui.nim#L869) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-b3fb0efe6010.html#s-f6016f0297c3)

```nim
proc dialog(title, body: string; action = "Close"): HTMLNode
```

## proc emptyState

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/ui.nim#L909) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-b3fb0efe6010.html#s-daa5d9551363)

```nim
proc emptyState(title, body: string; action = ""): HTMLNode
```

## proc pill

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/ui.nim#L962) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-b3fb0efe6010.html#s-e98d09f4cd00)

```nim
proc pill(label: string; tone = "accent"): HTMLNode
```

## proc breadcrumb

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/ui.nim#L1013) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-b3fb0efe6010.html#s-98952e94885e)

```nim
proc breadcrumb(children: HTML = @[]): HTMLNode
```

## proc sidebar

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/ui.nim#L1027) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-b3fb0efe6010.html#s-74223b8ba2f0)

```nim
proc sidebar(children: HTML = @[]): HTMLNode
```

## proc formField

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/ui.nim#L1041) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-b3fb0efe6010.html#s-e1a3f36cccd2)

```nim
proc formField(label: string; help = ""; children: HTML = @[]): HTMLNode
```

# variants — nimony\~aoughwl\~aowlui devel

[Version index](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/index.md) · [Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/variants.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type Decl

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/variants.nim#L20) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-4abc7bbf1d3c.html#s-baa0d6012fb3)

```nim
type Decl = object
  prop*: string
  value*: string
```

## type Section

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/variants.nim#L23) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-4abc7bbf1d3c.html#s-13d9280c48d1)

```nim
type Section = object
  suffix*: string
  decls*: seq[Decl]
```

## type Spec

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/variants.nim#L26) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-4abc7bbf1d3c.html#s-48663d0c1759)

```nim
type Spec = object
  sections*: seq[Section]
```

## proc d

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/variants.nim#L29) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-4abc7bbf1d3c.html#s-a17d97e2a798)

```nim
proc d(prop, value: string): Decl
```

## proc spec

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/variants.nim#L31) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-4abc7bbf1d3c.html#s-3ca6f8ba969a)

```nim
proc spec(decls: seq[Decl]): Spec
```

```text
a base-only spec from a declaration list
```

## proc spec

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/variants.nim#L35) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-4abc7bbf1d3c.html#s-8a8e6a0ca8e5)

```nim
proc spec(): Spec
```

```text
an empty spec (a state that only adds pseudo/media sections uses this)
```

## proc pseudo

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/variants.nim#L39) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-4abc7bbf1d3c.html#s-733633a64692)

```nim
proc pseudo(s: Spec, suffix: string, decls: seq[Decl]): Spec
```

```text
attach a pseudo/media section (":hover", "::placeholder", "@media <q>")
```

## proc merge

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/variants.nim#L65) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-4abc7bbf1d3c.html#s-49841c2ee4d0)

```nim
proc merge(a, b: Spec): Spec
```

```text
`b` overrides `a` per (suffix, prop); a's section order is preserved, new
suffixes from b are appended.
```

## proc encode

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/variants.nim#L77) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-4abc7bbf1d3c.html#s-49be256313b9)

```nim
proc encode(s: Spec): string
```

```text
Spec → the RS/US wire format `webClass` content-addresses.
```

## proc classOf

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/variants.nim#L90) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-4abc7bbf1d3c.html#s-975d2876dd46)

```nim
proc classOf(s: Spec): string
```

```text
one content-addressed class
```

## type KeyedSpec

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/variants.nim#L95) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-4abc7bbf1d3c.html#s-5486a845c7d0)

```nim
type KeyedSpec = object
  key*: string
  spec*: Spec
```

## type ComponentStyles

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/variants.nim#L98) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-4abc7bbf1d3c.html#s-d0558d62bdf2)

```nim
type ComponentStyles = object
  base*: Spec
  variants*: seq[KeyedSpec]
  sizes*: seq[KeyedSpec]
  states*: seq[KeyedSpec]
```

## proc ks

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/variants.nim#L107) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-4abc7bbf1d3c.html#s-af0dc6d4ae62)

```nim
proc ks(key: string, s: Spec): KeyedSpec
```

## proc register

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/variants.nim#L131) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-4abc7bbf1d3c.html#s-c8c53d23272f)

```nim
proc register(component: string, cs: ComponentStyles)
```

```text
register — or merge-into-existing (open decision 7): a later `register` for
the same component overrides base decls by prop and appends/overrides
variant/size/state rows by key, so third-party packs extend without editing
the original component file.
```

## proc variantClass

[Source](https://github.com/aoughwl/aowlui/blob/22002c52cdc6b77f015b1ac703b4a6b918da7f07/variants.nim#L152) · [Declaration](https://nimble.eu.org/docs/nimony~aoughwl~aowlui/devel/m-4abc7bbf1d3c.html#s-c7758e679677)

```nim
proc variantClass(component, variant, size: string; states: seq[string]): string
```

```text
resolve params → merged spec → one content-addressed class.
Unknown component ⇒ "".
```
