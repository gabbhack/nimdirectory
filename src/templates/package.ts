import { esc } from '../../scripts/site.ts';
import { slug, ownerKey } from '../../scripts/insights-data.ts';
import { number, percent, releaseSplit } from '../../scripts/rankings.ts';
import type { AnalyticsPackage } from '../../scripts/insights-data.ts';

export interface PackagePanels {
  community: string;
  versions: string[];
  readme: string;
  insights: string;
  related: string;
}

function activityPanel(pkg: AnalyticsPackage, panel: PackagePanels) {
  const stats = pkg.activity;
  const slices = releaseSplit(stats);
  return `<section id="activity" class="repo-panel" aria-label="Repository activity">
  <dl class="repo-metrics">
    <div><dt>Stars</dt><dd><a href="${esc(pkg.url)}/stargazers">${esc(number(pkg.stars))}</a></dd></div>
    <div><dt>Forks</dt><dd><a href="${esc(pkg.url)}/forks">${esc(number(pkg.forks))}</a></dd></div>
    <div><dt>Open issues</dt><dd><a href="${esc(pkg.url)}/issues">${esc(number(stats.issues))}</a></dd></div>
    <div><dt>Open PRs</dt><dd><a href="${esc(pkg.url)}/pulls">${esc(number(stats.pulls))}</a></dd></div>
  </dl>
  <p>Repository created ${esc(stats.created)}. <a href="/about.html#statistics">How stats are collected</a></p>
  ${
    stats.downloads != null
      ? `
    <p><a href="#releases">${esc(number(stats.downloads))} release asset downloads</a> · not Nimble, Atlas or pnak installs.</p>
  `
      : ''
  }
  ${stats.charts
    .map(
      (chart) => `
    <figure class="chart">
      <figcaption>${esc(chart.title)} <span>Peak: ${esc(number(chart.peak))}</span></figcaption>
      <p>${esc(chart.note)}</p>
      <svg viewBox="0 0 ${esc(chart.width)} 100" preserveAspectRatio="none" role="img" aria-label="${esc(chart.title)}. Peak: ${esc(number(chart.peak))}. Values below.">
        ${chart.samples
          .map(
            (point) => `
          <rect x="${esc(point.x)}" y="${esc(100 - point.height)}" width="8" height="${esc(point.height)}"><title>${esc(point.date)}: ${esc(number(point.value))}</title></rect>
        `,
          )
          .join('')}
      </svg>
      <div class="axis"><span>${esc(chart.samples[0].date)}</span>${chart.samples.length > 1 ? `<span>${esc(chart.samples.at(-1)?.date)}</span>` : ''}</div>
      <details>
        <summary>Show values</summary>
        <dl>${chart.samples.map((point) => `<dt>${esc(point.date)}</dt><dd>${esc(number(point.value))}</dd>`).join('')}</dl>
      </details>
    </figure>
  `,
    )
    .join('')}
  ${panel.insights}
  ${stats.charts.length === 0 ? `<p>No historical observations available yet.</p>` : ''}
</section>
${
  stats.releases.length > 0
    ? `
  <section id="releases" class="repo-panel" aria-label="GitHub releases">
    ${
      stats.downloads != null
        ? `
      <div class="download-summary">
        <div>
          <h2>Release file downloads</h2>
          <strong>${esc(number(stats.downloads))}</strong>
          <span>All versions · all time</span>
        </div>
        ${
          slices.length > 1
            ? `
          <svg viewBox="0 0 102 102" aria-hidden="true" class="split-chart">
            ${slices
              .map(
                (slice) => `
              <circle cx="51" cy="51" r="25" stroke-width="50" fill="none" pathLength="100" stroke-dasharray="${esc(slice.length)} 100" stroke-dashoffset="${esc(slice.offset)}" transform="rotate(-90 51 51)"/>
            `,
              )
              .join('')}
          </svg>
          <dl class="split-key">
            ${slices.map((slice) => `<div><dt>${esc(slice.label)}</dt><dd>${esc(slice.share)}</dd></div>`).join('')}
          </dl>
        `
            : ''
        }
      </div>
      <p>GitHub release files only. Excludes automatic source archives and doesn’t measure installs.</p>
    `
        : `
      <p>Published GitHub releases. No complete download totals available.</p>
    `
    }
    <table class="releases">
      <thead><tr><th>Version</th><th>Published</th><th>Downloads</th>${(stats.downloads ?? 0) > 0 ? `<th>Share</th>` : ''}</tr></thead>
      <tbody>
      ${stats.releases
        .map(
          (r, i) => `
        <tr>
          <td><a href="${esc(panel.versions[i])}">${esc(r.tag)}</a> <a href="${esc(r.url)}" aria-label="Release notes for ${esc(r.tag)}">↗</a>${r.prerelease ? ` <small>Pre-release</small>` : ''}<time datetime="${esc(r.date)}">${esc(r.date)}</time></td>
          <td>${esc(r.date)}</td>
          <td>${r.downloads != null ? `${esc(number(r.downloads))}` : `—`}</td>
          ${(stats.downloads ?? 0) > 0 ? `<td>${esc(percent(r.downloads, stats.downloads))}</td>` : ''}
        </tr>
      `,
        )
        .join('')}
      </tbody>
    </table>
    <p>— No asset count available. <a href="${esc(pkg.url)}/releases">All releases on GitHub ↗</a></p>
  </section>
`
    : ''
}`;
}

export function packagePage(pkg: AnalyticsPackage, position: number, catalogId: string, panel: PackagePanels) {
  const canPnak = pkg.nimony && pkg.pnakUrl;
  const key = ownerKey(pkg);
  const owner = key ? '/author/' + slug(key) + '.html' : '';
  const docs = pkg.docStatus === 'external' ? '' : pkg.docUrl;
  return `
  <a class="back" id="back" href="/">← All packages</a>
  <section class="package-heading" itemscope itemtype="https://schema.org/SoftwareSourceCode" data-pagefind-meta="pid:${esc(pkg.id)}"
           data-pagefind-sort="catalog:${esc(position)}" data-pagefind-filter="catalogId:${esc(catalogId)}">
    <div class="title-line">
      <h1 itemprop="name">${esc(pkg.name)}</h1>
      <meta itemprop="programmingLanguage" content="Nim">
      ${pkg.url ? `<link itemprop="codeRepository" href="${esc(pkg.url)}">` : ''}
      ${pkg.version ? `<span class="version">dev ${esc(pkg.version)}</span>` : ''}
      ${pkg.nimony ? `<a class="badge" href="/nimony/">Nimony · Nim 3</a>` : ''}
      ${pkg.archived ? `<span class="badge">Archived</span>` : ''}
    </div>
    <p itemprop="description">${esc(pkg.description)}</p>
    <div class="package-actions">
      <button type="button" data-follow="${esc(pkg.id)}" hidden>☆ Follow</button>
      <button type="button" data-compare="${esc(pkg.id)}">Compare</button>
    </div>
    <div class="tags">
      ${pkg.tags
        .map(
          (tag) => `
        <a class="tag" href="${esc('/categories/' + slug(tag) + '.html')}">${esc(tag)}</a>
      `,
        )
        .join('')}
    </div>
  </section>
  <div class="package-layout">
    <aside aria-label="Package details">
      <section class="details">
        ${
          !pkg.unlisted
            ? `
          <div class="install-choice" role="radiogroup" aria-labelledby="install-title">
            <h2 id="install-title">Install with</h2>
            <input class="visually-hidden" type="radio" name="installer" id="use-nimble" value="nimble" checked>
            <label for="use-nimble">Nimble</label>
            <input class="visually-hidden" type="radio" name="installer" id="use-atlas" value="atlas">
            <label for="use-atlas">Atlas</label>
            ${
              canPnak
                ? `
              <input class="visually-hidden" type="radio" name="installer" id="use-pnak" value="pnak">
              <label for="use-pnak">pnak</label>
            `
                : ''
            }
          </div>
          <div class="atlas-install">
            <div class="command">
              <input id="atlas-cmd" readonly aria-label="Atlas command" value="atlas use ${esc(pkg.name)}">
              <button type="button" class="icon-button" data-copy="atlas-cmd" aria-label="Copy Atlas command">
                <svg class="icon"><use href="/img/icons.svg#copy"/></svg>
              </button>
            </div>
            <p>Run in your project to add a dependency to its <code>.nimble</code> file.</p>
          </div>
        `
            : !canPnak
              ? `
          <h2>Add with <a href="https://github.com/nim-nation/nimk">nimk</a></h2>
          <p>No verified .nimble tag for pnak. Check the project’s setup instructions.</p>
        `
              : ''
        }
        ${
          !pkg.unlisted || !canPnak
            ? `
          <div class="command">
            <input id="cmd" readonly aria-label="Install command" value="${pkg.unlisted ? `nimk add ${esc(pkg.url)}` : `nimble install ${esc(pkg.name)}`}">
            <button type="button" id="copy" class="icon-button" data-copy="cmd" aria-label="Copy install command">
              <svg class="icon"><use href="/img/icons.svg#copy"/></svg>
            </button>
          </div>
        `
            : ''
        }
        ${
          canPnak
            ? `
          <div class="pnak-install">
            ${pkg.unlisted ? `<h2>Install with pnak</h2>` : ''}
            ${
              pkg.missingRepo
                ? `
              <p class="install-note"><strong>Dependency unavailable:</strong> <code>${esc(pkg.missingRepo)}</code> was not found on GitHub. Fetching this package may fail.</p>
            `
                : ''
            }
            ${pkg.pnakRequirements.length > 1 ? `<p>Includes same-owner dependencies by URL to avoid name collisions.</p>` : ''}
            <p>Add to your project’s <code>.nimble</code> file:</p>
            <div class="command">
              <code id="requirement">${esc(pkg.pnakRequirements.join('\n'))}</code>
              <button type="button" class="icon-button" data-copy="requirement" aria-label="Copy dependency">
                <svg class="icon"><use href="/img/icons.svg#copy"/></svg>
              </button>
            </div>
            <p>Then run in the project directory:</p>
            <div class="command">
              <input id="pnak-cmd" readonly aria-label="pnak command" value="pnak fetch">
              <button type="button" class="icon-button" data-copy="pnak-cmd" aria-label="Copy pnak command">
                <svg class="icon"><use href="/img/icons.svg#copy"/></svg>
              </button>
            </div>
            <p>Already have <code>pnak.nif</code>? Run <code>pnak pin</code> first to refresh the lockfile.</p>
          </div>
        `
            : ''
        }
        <span role="status" id="copy-result"></span>
        <div class="project-links">
          ${pkg.url ? `<a href="${esc(pkg.url)}">Repository <svg class="icon"><use href="/img/icons.svg#external"/></svg></a>` : ''}
          ${pkg.docs ? `<a href="${esc(pkg.docs)}">Documentation <svg class="icon"><use href="/img/icons.svg#external"/></svg></a>` : ''}
          ${pkg.web ? `<a href="${esc(pkg.web)}">Website <svg class="icon"><use href="/img/icons.svg#external"/></svg></a>` : ''}
        </div>
      </section>
      <section class="ai-context" aria-label="Package context">
        <button type="button" id="copy-context" hidden><svg class="icon"><use href="/img/icons.svg#copy"/></svg>Copy for AI</button>
        <a id="view-markdown" href="/pkg/${esc(pkg.id)}.md">View Markdown</a>
        <a href="/pkg/${esc(pkg.id)}/context.md" download="${esc(pkg.id)}-context.md">Download context</a>
        ${pkg.examples.length > 0 ? `<a href="/examples/${esc(pkg.id)}.md">Examples.md</a>` : ''}
        <small>Copy the package summary or download the available README and indexed API in one file.</small>
        <span role="status" id="context-status"></span>
      </section>
      <details class="metadata" open>
        <summary>Package details</summary>
        <dl>
          ${pkg.author ? `<dt>Author</dt> <dd>${esc(pkg.author)}</dd>` : ''}
          ${owner ? `<dt>Owner</dt> <dd><a href="${esc(owner)}">${esc(pkg.owner)}</a></dd>` : ''}
          ${pkg.license ? `<dt>License</dt> <dd>${esc(pkg.license)}</dd>` : ''}
          ${pkg.updated ? `<dt>Last commit</dt> <dd>${esc(pkg.updated)}</dd>` : ''}
          ${pkg.stars != null ? `<dt>Stars</dt> <dd>${esc(number(pkg.stars))}</dd>` : ''}
          ${pkg.activity.created && pkg.activity.downloads != null ? `<dt>Asset downloads</dt> <dd><a href="#releases">${esc(number(pkg.activity.downloads))}</a></dd>` : ''}
          ${pkg.forks != null ? `<dt>Forks</dt> <dd>${esc(number(pkg.forks))}</dd>` : ''}
          ${pkg.nimRequirement ? `<dt>Requires Nim</dt> <dd>${esc(pkg.nimRequirement)}</dd>` : ''}
          ${pkg.version ? `<dt>Development</dt> <dd>${esc(pkg.version)}</dd>` : ''}
          ${pkg.stableUrl ? `<dt>Stable release</dt> <dd><a href="${esc(pkg.stableUrl)}">${esc(pkg.stable)}</a></dd>` : ''}
          ${pkg.prereleaseUrl ? `<dt>Pre-release</dt> <dd><a href="${esc(pkg.prereleaseUrl)}">${esc(pkg.prerelease)}</a></dd>` : ''}
          ${pkg.latestTag ? `<dt>Latest Git tag</dt> <dd>${esc(pkg.latestTag)}</dd>` : ''}
          ${pkg.pnakTag ? `<dt>pnak tag</dt> <dd>${esc(pkg.pnakTag)}</dd>` : ''}
          ${pkg.manifest ? `<dt>Manifest</dt> <dd><a href="${esc(pkg.manifest)}">${esc(pkg.manifestName)}</a></dd>` : ''}
          ${pkg.cachedManifestAt !== undefined ? `<dt>Cached manifest</dt> <dd>${esc(pkg.cachedManifestAt ?? 'Date unknown')}</dd>` : ''}
          ${pkg.aliases.length ? `<dt>Aliases</dt> <dd>${esc(pkg.aliases.join(', '))}</dd>` : ''}
        </dl>
      </details>
      ${
        pkg.dependencies.length
          ? `
        <details class="related">
          <summary>Requirements (${esc(pkg.dependencies.length)})</summary>
          <ul>
            ${pkg.dependencies
              .map(
                (dep) => `
              <li>${dep.id ? `<a href="/pkg/${esc(dep.id)}.html">${esc(dep.text)}</a>` : `${esc(dep.text)}`}</li>
            `,
              )
              .join('')}
          </ul>
        </details>
      `
          : ''
      }
      ${
        pkg.dependents.length
          ? `
        <details class="related" id="used-by">
          <summary>Used by (${esc(pkg.dependents.length)})</summary>
          <ul>${pkg.dependents.map((dep) => `<li><a href="/pkg/${esc(dep.id)}.html">${esc(dep.text)}</a></li>`).join('')}</ul>
        </details>
      `
          : ''
      }
      ${panel.community}
    </aside>
    <section class="readme-panel" aria-label="Package information">
      <nav class="package-nav" aria-label="Package sections">
        <a href="#readme">README</a>
        <a href="#dependencies">Dependencies</a>
        ${pkg.examples.length > 0 ? `<a href="${esc(pkg.examplesUrl)}">Examples <span>${esc(pkg.examples.length)}</span></a>` : ''}
        ${docs ? `<a href="${esc(docs)}">Documentation</a>` : ''}
        <a href="#activity">Activity</a>
        ${
          pkg.activity.created
            ? `
          ${pkg.activity.releases.length > 0 ? `<a href="#releases">Releases <span>${esc(pkg.activity.releases.length)}</span></a>` : ''}
        `
            : ''
        }
        ${pkg.readmeUrl ? `<a href="${esc(pkg.readmeUrl)}" class="source-link" aria-label="View README source">Source ↗</a>` : ''}
      </nav>
      ${
        pkg.activity.created
          ? `${activityPanel(pkg, panel)}`
          : `
        <section id="activity" class="repo-panel" aria-label="Package activity">${panel.insights}</section>
      `
      }
      <section id="dependencies" class="repo-panel" aria-label="Dependencies and similar packages">${panel.related}</section>
      <article id="readme" class="readme" data-pagefind-body>
        ${
          panel.readme
            ? `
          ${panel.readme}
        `
            : `
          <p>No README preview available.${pkg.url ? ` <a href="${esc(pkg.url)}">Browse the repository</a>.` : ''}</p>
        `
        }
      </article>
    </section>
  </div>`;
}
