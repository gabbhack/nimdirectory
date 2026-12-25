export interface PageInput {
  title: string;
  description: string;
  canonical: string;
  image?: { url: string; alt: string };
  // Only these two slots contain HTML; metadata is escaped by page().
  head: string;
  content: string;
  buildTime: string;
}

export function layout({ title, description, canonical, head, content, buildTime, image }: PageInput) {
  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="referrer" content="no-referrer">
    <meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self' 'wasm-unsafe-eval'; img-src 'self' https:; object-src 'none'; base-uri 'none'; form-action 'self'">
    <title>${title}</title>
    <meta name="description" content="${description}">
    <link rel="canonical" href="${canonical}">
    ${head}
    <meta property="og:type" content="website">
    <meta property="og:site_name" content="Nim Directory">
    <meta property="og:title" content="${title}">
    <meta property="og:description" content="${description}">
    <meta property="og:url" content="${canonical}">${
      image
        ? `
    <meta property="og:image" content="${image.url}">
    <meta property="og:image:type" content="image/png">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">
    <meta property="og:image:alt" content="${image.alt}">
    <meta name="twitter:image" content="${image.url}">
    <meta name="twitter:image:alt" content="${image.alt}">`
        : ''
    }
    <meta name="twitter:card" content="${image ? 'summary_large_image' : 'summary'}">
    <meta name="twitter:title" content="${title}">
    <meta name="twitter:description" content="${description}">
    <link rel="icon" href="/img/crown.svg" type="image/svg+xml">
    <link rel="preload" href="/fonts/inter.woff2" as="font" type="font/woff2" crossorigin>
    <link rel="stylesheet" href="/css/style.css">
    <script src="/js/app.js"></script>
    <script type="module" src="/js/compare.js"></script>
    <link rel="stylesheet" href="/css/compare.css">
    <link rel="stylesheet" href="/css/follow.css">
    <script type="module" src="/js/follow.js"></script>
    <link rel="alternate" type="application/rss+xml" href="/feed.xml" title="Nim Directory">
    <link rel="alternate" type="application/atom+xml" href="/feed.atom.xml" title="Nim Directory">
  </head>
  <body>
    <a href="#main" class="skip">
      Skip to content
    </a>
    <header class="top">
      <div class="wrap top-inner">
        <a class="brand" href="/">
          <img alt="" src="/img/crown.svg" width="30" height="30">
          Nim Directory
        </a>
        <nav aria-label="Main" id="nav">
          <a href="/">Packages</a>
          <a href="/docs/">Docs</a>
          <a href="/examples/">Examples</a>
          <a href="/compare.html" id="compare-link">
            Compare
          </a>
          <a href="/analytics.html" id="analytics-link">
            Ecosystem
          </a>
          <a href="/nimony/" id="nimony-link">
            Nimony
          </a>
          <a href="/following/" id="following-link">
            ☆ Following
          </a>
        </nav>
        <button class="icon-button" id="theme" type="button" aria-label="Toggle dark theme">
          <svg class="icon moon">
            <use href="/img/icons.svg#moon"></use>
          </svg>
          <svg class="icon sun">
            <use href="/img/icons.svg#sun"></use>
          </svg>
        </button>
        <button class="icon-button" id="menu" type="button" aria-label="Menu" aria-controls="nav" aria-expanded="false">
          <svg class="icon">
            <use href="/img/icons.svg#menu"></use>
          </svg>
        </button>
      </div>
    </header>
    <main class="wrap" id="main">
      <noscript>
        <p>
          <a href="/packages/">Browse all packages alphabetically</a> · <a href="/categories/">Explore categories</a> ·${' '}
          <a href="/docs/">Documentation</a> · <a href="/nimony/">Nimony</a>
        </p>
      </noscript>
      ${content}
    </main>
    <footer>
      <div class="wrap footer-inner">
        <span>Index updated ${buildTime}</span>
        <a href="/packages/">All packages</a>
        <a href="/categories/">Categories</a>
        <a href="/author/">Owners</a>
        <a href="/weekly/">Nim Weekly</a>
        <a href="/years/">State of Nim</a>
        <a href="/imports/">Find by import</a>
        <a href="/developers/">API &amp; feeds</a>
        <a href="/llms.txt">llms.txt</a>
        <a href="/about.html">About</a>
        <a href="https://github.com/nim-lang/packages/">Submit a package ↗</a>
        <a href="https://nim-lang.org/docs/learn.html">Learn Nim</a>
        <a href="https://github.com/nim-lang/nimble">Nimble</a>
        <a href="https://github.com/gabbhack/nimdirectory">Source on GitHub</a>
      </div>
    </footer>
  </body>
</html>`;
}
