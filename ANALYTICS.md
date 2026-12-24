# Ecosystem analytics

The directory generates five time windows, category and repository-owner pages, compiler statistics, weekly digests and annual reports as static HTML. The default window is 90 UTC days including the build date. The other windows cover 7, 30 or 365 days and all available history. Release and registration totals compare with the preceding equal window. A dash means that the observation is unavailable.

The month charts always show the last 12 complete UTC months. Select a bar to see the busiest publisher, its share, the median per publisher and the changes since the prior month. Large tables support local search, sorting and pagination. All rows and chart values are available without JavaScript.

## Reproduce the registry history

For a first local build, obtain the full repository history and run the extractor before building the directory.

```sh
gh repo clone nim-lang/packages .cache/registry -- --single-branch --no-checkout
node scripts/insights-registry.ts .cache/registry
NIMDIR_REGISTRY_HISTORY=.cache/registry-history.json NIMDIR_GITHUB=1 npm run collect
npm run build
```

The extractor reads Git objects directly. It follows first-parent commits to `packages.json` in commit order, excluding alias-only records. Unreadable historical JSON increments a visible skipped counter. An unreadable final snapshot stops the build. Dates reflect the first readable commit for each change. A rename links registrations when the same commit introduces an alias or a unique repository match. A removal followed by a later re-registration starts a new registration. Retagging and owners first seen in GitHub repository URLs are tracked separately.

An offline replay can point `NIMDIR_SOURCE` at a saved source file, `NIMDIR_HISTORY` at a published stats snapshot and `NIMDIR_REGISTRY_HISTORY` at the generated history. Use `NIMDIR_AS_OF=2026-12-24T00:00:00Z` to fix the UTC build date. The supplied history must belong to that day or an earlier one. Deployment requires the restored production snapshot. A missing, corrupt, future or regressed baseline stops publication. The 730-day benchmark model is rejected as a deployment baseline. Without registry history, registration dates remain unknown. Repository creation and last commit dates have separate meanings.

## How to read the reports

- **Adoption** counts distinct direct consumers. Active repositories have a default-branch commit in the period and exclude archives and the library's own repository. External repositories belong to different GitHub owners. The package page and adoption rankings use 365 days. Reach includes direct and indirect consuming packages, counting each once even in a cycle. Growth comparisons require the same dependency resolution method at both endpoints. Method 4 handles block comments in literal requirements. Like method 3, it resolves unambiguous `gh:owner/repository` references and excludes compiler requirements from dependency counts.
- **Manifest coverage** counts fresh reads, including empty files. An empty file records a graph with no dependencies. Confirmed absence can reduce the consumer count without adding a graph row. Even a cache matching the last graph can therefore predate a deletion. When a lookup fails, libraries with existing history wait for a reliable weekly sample. This includes a library first identified from a cached requirement after registration.
- **Nimony dependencies** may temporarily resolve to a registered namesake while a project under the same owner is unavailable. The graph records the resolved ID, including on a same-day rebuild. History keeps unresolved targets separately until a reliable observation or confirmed absence, even when a new consumer first names a library during an outage.
- **Consumer IDs** keep separate histories across renames and registry changes. During a failed read, an absent alias or former GitHub project ID can delay the weekly sample for its known dependencies. When a project leaves the registry, history lacks its former URL. A missing registration with the same name can delay sampling but cannot establish identity.
- **Releases** count published GitHub releases by repository ID and tag, including retained historical events. For a repeated tag the current record takes priority. Month charts use stable releases from the same merged events as rankings, reports and the API. Archive-only tags carry no current download count. Intervals use UTC days between releases in the same repository and period. Major, minor and patch changes require increasing numeric stable tags. Incomplete historical coverage can affect rankings, especially for repositories with many releases.
- **Activity** uses each repository's latest successful collection. The calendar requires a complete year of commit dates. Contributor counts cover identified GitHub accounts. New contributors are relative to the preceding year. A revival follows at least 90 full days without commits. Issue response time uses comments from someone other than the opener. Pull request responses include reviews. The maintenance panel flags sampled lists.
- **Compiler and tooling** groups simple minimum and exact Nim requirements by major version. The verified environment table and the `builds` summary in `/api/v1/analytics.json` count a single job per package ID, commit, compiler and platform. Tags and `devel` can link to the same job. The version API preserves these labels. Each percentage divides passed attempts by attempts with an explicit outcome for that operation. A tool marker records the presence of a project file.
- **Categories and owners** aggregate the current catalogue. Repository counts and stars deduplicate GitHub IDs. Other forges keep distinct owner identities. An account may be an individual or organization. Ownership does not establish who maintains a package.
- **Nim Weekly** covers completed Monday–Sunday periods. **State of Nim** uses calendar years and labels the current year to date. Both reconstruct registry changes and releases from available history. Growth, Nimony discoveries, compiler use and adoption rely on recorded snapshots. The initial Nimony baseline cannot establish when those projects first appeared. Historical GitHub rankings cover projects still tracked today. GH Archive star additions and daily net star changes are separate measures.
