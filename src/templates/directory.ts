import { esc } from '../../scripts/site.ts';
import { number, type Board, type Rankings } from '../../scripts/rankings.ts';

function boardList(board: Board, limit: number) {
  return `<ol class="ranking">${board.entries
    .slice(0, limit)
    .map(
      (entry, i) => `
    <li><a href="${esc(entry.url)}"><span class="rank" aria-hidden="true">${i + 1}</span><span>${esc(entry.name)}</span><strong>${esc(entry.value)}</strong></a></li>`,
    )
    .join('')}
  </ol>`;
}

const suggestions = [
  ['web', 'web'],
  ['cli', 'stdlib'],
  ['graphics', 'networking'],
  ['async', 'ui'],
  ['parser', 'parser'],
  ['json', 'html'],
];

export function homePage(count: number, data: Rankings, symbols: number, highlights = false) {
  return `
  <h1 class="visually-hidden">Nim packages</h1>
  <form class="search" role="search" action="/">
    <svg class="icon"><use href="/img/icons.svg#search"/></svg>
    <input type="search" id="search" name="q" placeholder="Search packages, API, examples and READMEs" aria-label="Search packages, tags, authors, API, examples and READMEs" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="completions" autocomplete="off" spellcheck="false">
    <kbd>/</kbd>
    <ul id="completions" role="listbox" aria-label="Search suggestions" hidden></ul>
  </form>
  <div class="suggestions">
    <span>Tags</span>
    ${suggestions
      .map(
        ([tag, nimonyTag]) => `
      <a href="/?tag=${esc(tag)}" data-tag="${esc(tag)}" data-nim="${esc(tag)}" data-nimony="${esc(nimonyTag)}">${esc(tag)}</a>
    `,
      )
      .join('')}
  </div>
  <div class="discover-tools">
    <details id="filter-panel">
      <summary>Filters<span id="filter-count"></span></summary>
      <form class="discover-fields" id="filters">
        <label>Tags<input name="tags" placeholder="web, http"></label>
        <label>Owner<input name="owner" placeholder="treeform"></label>
        <label>Author<input name="author" placeholder="John"></label>
        <label>License<input name="license" placeholder="MIT" list="licenses"></label>
        <datalist id="licenses"><option>MIT</option><option>Apache-2.0</option><option>BSD-3-Clause</option><option>GPL-3.0</option></datalist>
        <label>Minimum stars<input name="minStars" type="number" min="0"></label>
        <label>Last commit since<input name="since" type="date"></label>
        <label>Depends on<input name="depends" placeholder="chronos"></label>
        <label>Minimum resolved dependencies<input name="minResolvedDirect" type="number" min="0"></label>
        <label>Minimum declared dependencies<input name="minDeclaredDirect" type="number" min="0"></label>
        <label>Minimum unresolved requirements<input name="minUnresolvedDirect" type="number" min="0"></label>
        <label>Minimum dependents<input name="minDependents" type="number" min="0"></label>
        <label>Repository<select name="host"><option value="">All hosts</option><option value="github">GitHub</option><option value="gitlab">GitLab</option><option value="codeberg">Codeberg</option></select></label>
        <label>Package type<select name="kind"><option value="">All types</option><option value="library">Library</option><option value="application">Application</option></select></label>
        <label>Platform<select name="platform"><option value="">All platforms</option>
          ${['Linux', 'Windows', 'macOS', 'Android', 'iOS', 'FreeBSD', 'Wasm', 'JavaScript']
            .map(
              (os) => `
            <option>${esc(os)}</option>
          `,
            )
            .join('')}
        </select></label>
        <label>Archived<select name="archived"><option value="">Include archived</option><option value="0">Hide archived</option><option value="1">Only archived</option></select></label>
        <label><input type="checkbox" name="docs" value="1"> Documentation</label>
        <label><input type="checkbox" name="examples" value="1"> Examples</label>
        <label><input type="checkbox" name="releases" value="1"> Releases</label>
        <label><input type="checkbox" name="nimony" value="1"> Nimony</label>
        <div class="discover-actions"><button type="submit">Apply filters</button><button type="reset">Reset filters</button></div>
        <p>Combine terms in the search bar, for example <code>tag:web license:MIT stars:&gt;50</code> or <code>updated:2026 has:examples</code>.</p>
      </form>
    </details>
    <a href="/examples/">Examples</a>
    <a href="/imports/">Find by import</a>
    <label class="version-setting">My Nim version <input id="nim-version" placeholder="Any" list="nim-versions" inputmode="decimal" autocomplete="off" aria-describedby="version-hint"></label>
    <datalist id="nim-versions"><option>2.4.4</option><option>2.4.0</option><option>2.2.0</option><option>2.0.0</option><option>1.6.0</option></datalist>
    <label id="version-filter" hidden><input type="checkbox" id="compatible"> Compatible only</label>
    <span id="version-hint" hidden>Based on declared requirements. Compilation and tests are unverified.</span>
  </div>
  ${
    data.boards.length > 0
      ? `
    <section id="highlights" aria-label="Package rankings">
      ${
        highlights
          ? `<a class="year-link" href="/years/2026-review.html">
        <img src="/img/review-crown.svg" alt="" width="96" height="66">
        <span><strong>State of Nim 2026</strong><small>Nimble reached 3,000 packages. See what changed in Nim and Nimony.</small></span>
        <b>Explore highlights →</b>
      </a>`
          : ''
      }
      <div class="rank-head">
        <h2>Package rankings</h2>
        <a href="/analytics.html">Explore the ecosystem →</a>
      </div>
      <div class="front-boards">
        ${data.boards
          .slice(0, 3)
          .map(
            (board, i) => `
            <input id="rank-${esc(i)}" class="visually-hidden" name="ranking" type="radio" ${i === 0 ? `checked` : ''}>
            <label for="rank-${esc(i)}">${esc(board.tab)}</label>
            <section>
              <h3><a href="/analytics.html#${esc(board.id)}">${esc(board.title)}</a></h3>
              <p>${esc(board.caption)}</p>
              ${boardList(board, 3)}
            </section>
        `,
          )
          .join('')}
      </div>
    </section>
  `
      : ''
  }
  <div class="toolbar">
    <nav class="filters" aria-label="Package collections">
      <a href="/" id="all" aria-current="page">All packages <span>${esc(count)}</span></a>
      <a href="/?nimony=1" id="nimony">Nimony <span>${esc(data.nimony)}</span></a>
    </nav>
    <label class="sort">
      <span>Sort by</span>
      <select id="sort" aria-label="Sort packages">
        <option value="relevance">Relevance</option>
        <option value="stars" selected>Most stars</option>
        <option value="updated">Last commit</option>
        <option value="name">Name A–Z</option>
      </select>
    </label>
  </div>
  <p id="nimony-note" hidden>Projects tagged for <strong>Nimony (Nim 3)</strong>. Check each README for compatibility and setup.</p>
  <nav id="result-types" data-symbols="${symbols}" aria-label="Result types" hidden>
    <a data-view="packages">Packages <span></span></a>
    <a data-view="api">API <span></span></a>
    <a data-view="examples">Examples <span></span></a>
    <a data-view="readme">README <span></span></a>
  </nav>
  <div class="result-info">
    <span id="status" role="status">Loading packages…</span>
    <button type="button" id="active-tag" hidden></button>
    <button type="button" id="clear" hidden>Clear filters</button>
  </div>
  <noscript>Enable JavaScript to search the directory.</noscript>
  <section id="results" aria-label="Packages"></section>
  <button class="more" type="button" id="more" hidden>Show more packages</button>
  <template id="card">
    <article class="card">
      <a class="package-link">
        <div class="card-title">
          <h2></h2>
          <span class="version"></span>
        </div>
        <span class="stars"><svg class="icon"><use href="/img/icons.svg#star"/></svg><span></span></span>
        <p></p>
      </a>
      <div class="card-footer">
        <a class="repo"><span></span><svg class="icon"><use href="/img/icons.svg#external"/></svg></a>
        <span class="license"></span>
        <div class="tags"></div>
        <span class="compatibility"></span>
        <time></time>
      </div>
    </article>
  </template>
  <script type="module" src="/js/search.js"></script>`;
}

export function ecosystemPage(count: number, data: Rankings, path: string, dashboard: string) {
  return `
<article class="ecosystem">
  <header>
    <h1>The Nim ecosystem</h1>
    <p>${esc(number(count))} packages, including <a href="/?nimony=1">${esc(number(data.nimony))} Nimony projects</a>. Repository statistics cover ${esc(number(data.repositories))} distinct GitHub repositories.</p>
  </header>
  ${dashboard}
  ${
    path === '/analytics.html'
      ? `
  <section id="activity">
    <h2>Repository activity</h2>
    <div class="plots">
        <figure>
          <figcaption>Repository creation</figcaption>
          <p>By founding year · current year to date</p>
          <div class="columns">
            ${data.years
              .map(
                (point) => `
              <div title="${esc(point.label)}: ${esc(number(point.count))}">
                <span>${esc(number(point.count))}</span>
                <svg viewBox="0 0 10 100" preserveAspectRatio="none" aria-hidden="true"><rect x="0" y="${esc(100 - point.height)}" width="10" height="${esc(point.height)}"/></svg>
                <time datetime="${esc(point.label)}">’${esc(point.label.slice(2))}</time>
              </div>
            `,
              )
              .join('')}
          </div>
          <div class="plot-range"><span>${esc(data.years[0].label)}</span><span>${esc(data.years.at(-1)?.label)}</span></div>
        </figure>
    </div>
  </section>
  <section id="rankings">
    <h2>Package rankings</h2>
    <p>Downloads count GitHub release files, not package installs. ${esc(number(data.withAssets))} repositories report ${esc(number(data.downloads))} downloads in total.</p>
    <div class="boards">
      ${data.boards
        .map(
          (board) => `
        <section id="${esc(board.id)}">
          <h3>${esc(board.title)}</h3>
          <p>${esc(board.caption)}</p>
          ${boardList(board, board.entries.length)}
        </section>
      `,
        )
        .join('')}
    </div>
  </section>
  <section id="network">
    <h2>Dependency network</h2>
    <p>${esc(number(data.consumers))} packages directly depend on ${esc(number(data.dependencies))} other packages. That’s ${esc(number(data.links))} distinct links, excluding the Nim compiler.</p>
    <p>${data.dependencies > 0 ? `See <a href="#dependencies">most depended on</a> for the packages that connect the most projects. ` : ''}Unknown and dynamic requirements are not counted.</p>
  </section>
  <section id="topics">
    <h2>Popular topics</h2>
    <p>Package counts by tag. Select a topic to browse its libraries.</p>
    <div class="topics">
      ${data.tags.map((tag) => `<a href="${esc(tag.url)}"><span class="tag">${esc(tag.name)}</span><strong>${esc(tag.value)}</strong></a>`).join('')}
    </div>
  </section>
  <section id="method">
    <h2>How to read these numbers</h2>
    <p>Repository figures count each GitHub project once, even if it provides multiple packages. Repository charts describe today’s catalogue. Registry growth uses historical registry commits. Repository age is measured from GitHub creation, not registration on Nimble.</p>
    <p>Rising projects are non-archived repositories aged 7–180 days. We rank positive net star gains between snapshots seven days apart. Until available, we show current stars divided by age in weeks. Quiet essentials have fewer than 50 stars and are ranked by direct dependents.</p>
    <p>New releases count downloads of files attached to releases published in the last 90 days. The 7- and 30-day download rankings use only uninterrupted daily observations and appear once available. No extrapolation is used. <a href="/about.html#statistics">Sources and limitations →</a></p>
  </section>
  `
      : ''
  }
</article>`;
}

export const aboutPage = `
  <article class="about">
    <h1>About Nim Directory</h1>
    <p>A searchable, static directory of libraries and tools for <a href="https://nim-lang.org/">Nim</a>. Search runs in your browser. The site is built daily on GitHub Actions and hosted on GitHub Pages.</p>
    <h2>Where do the packages come from?</h2>
    <p>The main list comes from the <a href="https://github.com/nim-lang/packages/">Nimble registry</a>. Submit a package there to get listed here.</p>
    <p>Choose <a href="https://github.com/nim-lang/nimble">Nimble</a> to install a package with <code>nimble install</code>, or <a href="https://github.com/nim-lang/atlas">Atlas</a> to add it to your project with <code>atlas use</code>. Your choice is saved in this browser.</p>
    <h2>Nimony (Nim 3)</h2>
    <p>Browse the <a href="/?nimony=1">Nimony collection</a> for packages tagged <code>nimony</code> or <code>nim3</code> and packages that declare the Nimony compiler. Like <a href="https://github.com/nim-lang/nimony/tree/master/src/pnak">pnak</a>, we also look for Nim projects with these GitHub topics. We include public, non-archived, non-fork projects with a root <code>.nimble</code> or <code>.nimk</code> manifest.</p>
    <p>These are author-provided signals, not compilation tests. Projects outside Nimble are marked separately. Check their README for setup instructions.</p>
    <p>Copy the <code>requires</code> lines into your project’s <code>.nimble</code> and run <code>pnak fetch</code>. If a project uses only <code>.nimk</code>, the directory checks recent tags for a compatible <code>.nimble</code> manifest. The suggested tag may differ from the default branch.</p>
    <h2 id="statistics">Repository statistics</h2>
    <p>Nimble, Atlas and pnak fetch source from repositories. There is no registry-wide install counter. Downloads are <a href="https://docs.github.com/en/rest/releases/assets">GitHub counts for uploaded release files</a>, not installs, source archives or unique users. We omit totals when files are absent or coverage is incomplete.</p>
    <p>The directory keeps daily repository observations for two years and monthly snapshots for older periods. Stars are the total at each snapshot. Daily downloads are increases for individual files between consecutive UTC dates; missing observations are left blank. The first snapshot establishes a baseline.</p>
    <p>Yearly stars count public <code>WatchEvent</code> additions from <a href="https://www.gharchive.org/">GH Archive</a> via <a href="https://clickhouse.com/docs/getting-started/example-datasets/github">ClickHouse</a> for completed years. They exclude unstars, may miss earlier repository names and are not a historical total. All statistics are per repository, including shared repositories.</p>
    <h2>Reading package details</h2>
    <p>Versions and requirements are literal declarations from the default branch, not necessarily the latest release. Computed or conditional values may be missing. “Used by” only includes dependencies we could match. Repository stats and README previews depend on source availability.</p>
    <h2>License</h2>
    <p>The <a href="https://github.com/gabbhack/nimdirectory/blob/master/LICENSE">MIT License</a> covers Nim Directory’s own code and documentation. READMEs, examples, API documentation and other content from third-party repositories remain subject to each repository’s own license and copyright notices. Follow the repository link on the package page to check its terms.</p>
    <p>This project is inspired by <a href="https://github.com/FedericoCeratto/nim-package-directory">nimble.directory</a>. <a href="https://github.com/gabbhack/nimdirectory">Contribute or report a problem on GitHub</a>.</p>
  </article>`;
