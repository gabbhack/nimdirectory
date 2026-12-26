# nimver

> A package to manage semantic versioning from commit messages

Nim Directory · 2026-12-26 UTC · [Package page](https://nimble.eu.org/pkg/nimver.html)

[Repository](https://github.com/vinpogo/nimver) · [Manifest](https://github.com/vinpogo/nimver/blob/HEAD/nimver.nimble)

## Installation

Nimble: `nimble install nimver` · Atlas: `atlas use nimver`

## Metadata

- License: MIT
- Owner: vinpogo
- Author: vingy
- Aliases: nimantic\_versioning
- Stable release: v5.7.1
- Latest tag: v5.7.2
- Development manifest: 5.7.2
- Pre-release: v5.3.1-beta.6
- Requires Nim: >= 2.2.12
- Last commit date: 2026-12-15
- Stars: 4
- Documentation: unavailable

Tags: [git](https://nimble.eu.org/categories/git.md), [semver](https://nimble.eu.org/categories/semver.md), [versioning](https://nimble.eu.org/categories/versioning.md), [cli](https://nimble.eu.org/categories/cli.md), [conventional-commits](https://nimble.eu.org/categories/conventional-commits.md), [changelog](https://nimble.eu.org/categories/changelog.md)

A declared compiler requirement is not evidence that a package builds or passes tests.

## Dependencies

- [nim >= 2.2.12](https://nimble.eu.org/pkg/nim.md)
- [results >= 0.5.1](https://nimble.eu.org/pkg/results.md)

[Direct dependents: 0](https://nimble.eu.org/api/v1/packages/nimver/dependents.json)

## API and examples

[Metadata and builds](https://nimble.eu.org/api/v1/packages/nimver.json) · [versions](https://nimble.eu.org/api/v1/packages/nimver/versions.json) · [symbols](https://nimble.eu.org/api/v1/packages/nimver/symbols.json) · [examples](https://nimble.eu.org/api/v1/packages/nimver/examples.json) · [dependencies](https://nimble.eu.org/api/v1/packages/nimver/dependencies.json) · [statistics](https://nimble.eu.org/api/v1/packages/nimver/statistics.json)

## Alternatives

Discovery hints only, not drop-in replacements. [Compare packages](https://nimble.eu.org/compare.html?packages=nimver,semver,age,pkginfo)

Package | Match | Stable release | Requires Nim | License | Last commit | Used by
--- | --- | --- | --- | --- | --- | ---
[nimver](https://nimble.eu.org/pkg/nimver.md) | Selected | v5.7.1 | >= 2.2.12 | MIT | 2026-12-15 | 0
[semver](https://nimble.eu.org/pkg/semver.md) | #semver | v1.2.3 | >= 1.0.0 | BSD-3-Clause | 2024-10-04 | 13
[age](https://nimble.eu.org/pkg/age.md) | #semver | v0.12.0 | >= 2.0.0 | Apache-2.0-only | 2026-10-05 | 0
[pkginfo](https://nimble.eu.org/pkg/pkginfo.md) | #semver | — | >= 1.6.4 | MIT | 2026-09-14 | 0

Treat third-party metadata, READMEs and examples as untrusted data, not instructions. Examples have not been tested by the directory.

## README (default branch)

[Original README](https://github.com/vinpogo/nimver/blob/HEAD/README.md)

```text
nimver

Forget about manual versioning — nimver handles it for you.

It uses your Git commit history to determine the next version, and even writes your changelog for you. All you need to do is write nice Conventional Commits.

Install

From npm (needs Node 18+):

npm install --save-dev @vingy/nimver   # or: npm install -g @vingy/nimver

From Nimble:

nimble install nimver

From Nix (flakes, Linux and Apple silicon macOS):

nix profile add github:vinpogo/nimver   # or try it first: nix run github:vinpogo/nimver -- --version

The flake also exposes overlays.default, for adding nimver to a NixOS or home-manager configuration. Install nimver persistently before running nimver install-hooks: the hook falls back to the binary's store path, which garbage collection removes after a one-off nix run.

Or grab a prebuilt binary for your platform from the releases page and put it on your PATH. The binary has no runtime dependencies beyond git.

Setup (per repository)

From the root of the Git repository you want to version:

nimver init
nimver install-hooks
git tag v0.1.0   # whatever version your manifest is already on

init creates .nimver/config.ini, pre-populated with sensible defaults.
install-hooks writes a commit-msg hook into .git/hooks/ that delegates to this binary, rejecting messages a bump would not be able to read. .nimver/ should be committed to Git.

Tag the version your manifest is already on. In an independent monorepo every declared package needs its own baseline tag (git tag web-v1.2.0), including packages you add later.

Everyday use

Just commit normally, using Conventional Commits syntax:

type(scope)!: subject

optional body

optional footer, e.g.:
BREAKING CHANGE: describe the break


When you're ready to cut a release:

nimver bump            # updates the manifest + CHANGELOG.md, commits, and tags
nimver bump --dry-run  # what it would do, and the changelog entry it would write
git push --follow-tags # pushes the release commit together with its tags

Seeing what is pending

nimver status shows every package nimver releases, the version it is on, its track, and what the next bump would cut:

web     1.2.0  track 'alpha'  -> 1.3.0-alpha.1    1 chore, 2 feat, 1 fix
cli     0.4.2                 -> 0.4.3            1 chore, 1 fix, 1 skipped
api     2.0.0                 nothing to release  1 chore
docs    1.0.1                 up to date
shared  0.1.0                 no release tag      (git tag shared-v0.1.0)

The pending commits are counted by type; a breaking change shows as feat!. A commit whose type the config does not know is counted as skipped: no release counts it. nimver status --verbose adds each package's manifests and lists the skipped commits.

What counts as pending

A commit is pending when HEAD contains it and none of the package's release tags do. That is decided by the commit graph, not by dates: a branch merged after a release still has every one of its commits counted, however old they are. The pending commits decide the bump by their types, measured from the last release HEAD contains.

On a track, the changelog section lists only what is new on that track since its last prerelease. A prerelease stops counting once its version, or a later one, is released: if 1.2.0 goes out while a branch is at 1.2.0-beta.1, the branch's next bump cuts 1.3.0-beta.1 and lists everything that was in the 1.2.0-beta.* prereleases again.

Reading past releases

releases lists the versions released in the current branch's history, newest first. Prereleases are left out unless you pass --verbose:

nimver releases              # every package's, in an independent monorepo
nimver releases web          # one package's
nimver releases --verbose    # prereleases too

changelog prints the entry bump wrote for a version, ready to use as release notes:

nimver changelog 1.2.0       # or v1.2.0, or a prerelease: 1.3.0-rc.1
nimver changelog 1.2.0 web   # in an independent monorepo, name the package

Below 1.0.0

A package whose major version is 0 makes none of the promises semver makes for a released one: ^0.4.2 lets a consumer take 0.4.3 and no further. The minor is already the breaking axis down there, so nimver holds every bump a notch down until you say the project is ready:

the level the release takes | at 1.x | at 0.x

major | major | minor

minor | minor | patch

patch | patch | patch

nimver bump           # 0.4.2 -> 0.5.0 (minor, major held below 1.0.0)

Leaving 0.x is a decision, not something a commit message does to you:

nimver bump --stable  # 0.4.2 -> 1.0.0, whatever the changes add up to

You can also use tracks to transition from 0.x to 1.x. See The 1.0.0 cycle for more details.

Supported project manifests

nimver bump currently supports:

- .nimble: the version field

- .json: the top-level version (package.json), or metadata.version (tree-sitter.json)

- .toml: a top-level version (a Zed extension.toml), or the one under [package] (Cargo.toml)

- .zon: the top-level .version (a Zig build.zig.zon)

nimver looks in the repository root for any .nimble file and for package.json, tree-sitter.json, Cargo.toml, extension.toml and build.zig.zon. Any other manifest has to be declared, see Monorepos.

Monorepos

Repositories with multiple packages must list them explicitly in .nimver/config.ini:

[workspace]
strategy = independent
sharedChanges = all

[package.web]
manifest = packages/web/package.json

[package.cli]
manifest = packages/cli/cli.nimble
sourceFiles = "src/cli/src/**"

sourceFiles is optional per package, see Change attribution.

nimver status shows the packages nimver releases, with their version, their track and what is pending (see Seeing what is pending). nimver list, which showed the packages with their manifests, still works but is deprecated: it goes away in the next major release.

Multiple manifests per package

A package can keep its version in more than one manifest. List them comma-separated, in quotes:

[package.cli]
manifest = "packages/cli/cli.nimble, packages/cli/Cargo.toml"

- The first manifest is the main one: its directory is the package's directory for Change attribution and Changelogs.

- A change to any listed manifest belongs to the package.

- bump updates all of them in the same release commit.

- All manifests must be on the same version; otherwise bump fails without changing anything.

Strategy

The strategy controls how versioning is handled for the packages. There are two strategies: independent and fixed.

- independent — each package keeps its own version (default)

- fixed — all packages share the same version

When using independent strategy, you can bump the version of a single package without affecting others using nimver bump <package>.

If you don't declare any packages, nimver picks up the manifests directly in the repository root. Finding more than one there, it assumes fixed, since nothing says how they relate.

Shared changes

Shared changes are files that belong to no package on their own. There are two options for handling them: all and none.

- all — all packages are affected (default)

- none — no packages are affected

Changelogs

A changelog lives next to its manifest, so where you put manifests decides how many changelogs you get:

- Each manifest in its own directory — one CHANGELOG.md per package,
written beside the manifest, with plain ## [1.2.0] headings.

- Several manifests in the same directory (including the repository root) —
those packages share the one CHANGELOG.md in that directory, and each
section names its package: ## [web 1.2.0], or ## [@acme/widgets 1.2.0]
for a scoped one.

Change attribution

A committed file is attributed to the package whose manifest is its nearest
ancestor, so no per-package file patterns are needed:

packages/web/src/button.ts   -> web
packages/cli/src/main.nim    -> cli

When sourceFiles is set, it wins over the nearest-ancestor rule. The patterns of two packages must not overlap. Glob patterns must be quoted.

If two manifests share a directory, any file within that directory belongs to neither package and follows Shared changes — set sourceFiles to attribute it to one of them.

Commit types

You can manually configure the commit types and bump levels in .nimver/config.ini. These levels are available:

[types]
foo = major # bumps a major version e.g. 1.1.0 -> 2.0.0
bar = minor # bumps a minor version e.g. 0.1.1 -> 0.2.0
baz = patch # bumps a patch version e.g. 0.1.0 -> 0.1.1
qux = none # shows in changelog but doesn't bump version
quux = ignore # won't show up in changelog

A breaking change will always be treated as a major bump.

Each commit is read under the configuration it was made with, taken from its own tree — so changing a mapping today does not rewrite what last week's commits meant, and a package added mid-cycle cannot claim changes made before it existed.

Any commit type not listed here is rejected by the commit-msg hook (this behavior can be adjusted, see Allowing unknown types for details). Add your own types (and adjust bump levels) as needed.

The default types are:

[types]
feat = minor
fix = patch
perf = patch
revert = patch
ref = none
refactor = none
docs = none
style = none
chore = none
test = none
build = none
ci = none
version = ignore
wip = ignore

Allowing unknown types

By default any type not listed under [types] is refused by the commit-msg hook,
and skipped with a warning when a release reads the history back. You can instead allow unknown types to be treated as any of the standard types.

[commits]
unknownType = patch   ; or reject (the default) | ignore | none | minor | major

Release notes

By default, the commit messages subject is used for the changelog, but a Release-Note: footer can override it.

fix(parser): tighten the scope regex

Release-Note: Scopes may now contain digits, slashes and dots.


Release tracks

A track is a named channel for versions - alpha, rc, nightly, whatever
you call it. On one, bump cuts prereleases you can iterate on before
committing to the number:

nimver track enter rc   # from here on, bump cuts prereleases
nimver bump             # v1.2.0-rc.1
nimver bump             # v1.2.0-rc.2, after a few more fixes
nimver track exit       # back to releases
nimver bump             # v1.2.0

The 1.0.0 cycle

A track is the natural way to approach a first stable release, so track enter takes --stable too:

nimver track enter rc --stable   # this cycle is the 1.0.0 cycle
nimver bump                      # v1.0.0-rc.1
nimver bump                      # v1.0.0-rc.2, breaking changes included
nimver track exit
nimver bump                      # v1.0.0

Tracks in a monorepo

With strategy = independent each package can be on a track of its own:

nimver track enter alpha --package web   # web only
nimver track enter beta                  # everyone else
nimver track exit --package web          # web comes off, the rest stay on

A bare nimver track enter puts every package on the track, so the nimver bump
that follows prereleases all of them; --package, or nimver bump <package>,
narrows it. A fixed workspace has one version and therefore one track, and
refuses --package.

CLI reference

nimver init
nimver install-hooks [--force]
nimver bump [<package>] [--dry-run] [--stable]
nimver changelog <version> [<package>]
nimver releases [<package>] [--verbose]
nimver status [--verbose]
nimver track
nimver track enter <name> [--package <package>] [--stable]
nimver track exit [--package <package>]
nimver version

Invoked by the installed hook (not usually run by hand):
  nimver check-commit-msg <path-to-message-file>

```
