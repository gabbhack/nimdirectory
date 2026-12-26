# nimony\~aoughwl\~aowlui

> The aoughwl/ui component pack, authored in .aowl: a themed UI kit (button, card, dialog, toast, tabs, meter, ...) built on the web: DSL, with token theming (renderTheme), scoped component styles (ren…

Nim Directory · 2026-12-26 UTC · [Package page](https://nimble.eu.org/pkg/nimony~aoughwl~aowlui.html)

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

button iconButton textInput badge pil
```

Excerpt only. [Full context](https://nimble.eu.org/pkg/nimony~aoughwl~aowlui/context.md)
