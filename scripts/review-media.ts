import { existsSync, readFileSync } from 'node:fs';
import { chromium } from 'playwright';
import { esc, origin, write } from './site.ts';

interface Media {
  cards: { image: string; topic?: string; headline: string; graphic: string }[];
  period: string;
  hero: string;
  items: { html: string }[];
  method: string;
  packages: string;
  released: string;
  nimony: number;
}

export async function renderMedia({ cards, period, hero, items, method, packages, released, nimony }: Media) {
  const font = readFileSync('dist/fonts/inter.woff2').toString('base64');
  const css = ['style', 'insights', 'review']
    .map((name) => readFileSync('dist/css/' + name + '.css', 'utf8'))
    .join('\n')
    .replace('/fonts/inter.woff2', 'data:font/woff2;base64,' + font);
  const browser = await chromium.launch({
    executablePath:
      process.env.CHROMIUM || (existsSync('/usr/bin/google-chrome') ? '/usr/bin/google-chrome' : '/usr/bin/chromium'),
  });
  try {
    const page = await browser.newPage({
      viewport: { width: 1200, height: 630 },
      offline: true,
      javaScriptEnabled: false,
    });
    const render = async (body: string, style: string, dark = false) => {
      await page.setContent(`<!doctype html><html lang="en" data-theme="${dark ? 'dark' : 'light'}"><meta charset="utf-8">
        <meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; font-src data:">
        <base href="${origin}/"><title>State of Nim 2026</title><style>${css}${style}</style><body class="ix rv">${body}</body></html>`);
      await page.evaluate(async () => {
        await document.fonts.ready;
      });
    };
    for (const { topic, headline, graphic, image } of cards) {
      await render(
        `<div class="brandline"><b>Nim Directory</b><span>${period}</span></div>
        <div class="feature ${topic ? 'topic' : ''}"><div>${topic ? '<em>State of Nim 2026 · ' + topic + '</em>' : ''}
        <h1>${topic ? esc(headline) : 'State of Nim<br><span>2026</span>'}</h1></div>
        ${graphic}</div>
        <div class="numbers"><span><b>${packages}</b> packages</span><span><b>${released}</b> releases</span><span><b>${nimony}</b> Nimony projects</span></div>`,
        `
        body.ix{height:630px;width:1200px;background:#1b1d20;border-top:10px solid #ffce42;padding:42px 62px 45px}
        .brandline,.numbers{display:flex;align-items:center;justify-content:space-between;font-size:23px;color:#c1c9d1}
        .brandline b{font-size:28px;color:white;letter-spacing:-.03em}
        .feature{flex:1;display:grid;grid-template-columns:1.55fr 1fr;gap:40px;align-items:center}
        .feature.topic{grid-template-columns:1fr 1.14fr}
        .feature h1{font-size:98px;margin:0;font-weight:745;letter-spacing:-.058em;line-height:1.02}
        .feature h1 span{color:#ffce42;font-weight:610}
        .feature em{display:block;color:#ffce42;font-size:24px;font-weight:580;font-style:normal;margin-bottom:19px}
        .topic h1{font-size:62px;line-height:1.08;letter-spacing:-.044em;text-wrap:balance}
        .numbers{padding-top:27px;border-top:1px solid #485059;font-size:24px}
        .numbers b{font-size:37px;letter-spacing:-.03em;color:#ffce42;margin-right:6px}
        .numbers span:nth-child(2) b{color:#76b9e9}
        .numbers span:nth-child(3) b{color:#61c2b5}
        .rv-chart{background:#24282c;border-color:#485059;padding:24px}
        .rv-chart figcaption{font-size:19px}
        .rv-note{display:none}
        .rv-key,.rv-bar{font-size:15px}
        .rv-months {font-size:13px}
        .rv-bar svg{height:17px}
        .feature:has(.rv-index){grid-template-columns:1fr 1.4fr}
        .feature .rv-index {gap:0 6px}
        .feature .rv-index figcaption{display:none}
        .feature .rv-column a{height:28px;font-size:11.5px}
        .feature .rv-column strong{font-size:13px}
      `,
        true,
      );
      write(image, await page.screenshot());
    }
    const sheets = [items.slice(0, 3), items.slice(3)].map(
      (
        rows,
        i,
      ) => `<div class="sheet"><div class="byline"><b>Nim Directory · State of Nim 2026</b>${period} · ${i + 1} / 2</div>
      ${i ? '' : hero}${rows.map((t) => t.html).join('')}${i ? '<h3>Data sources and methodology</h3>' + method : ''}
      <a href="/years/2026-review.html">nimble.eu.org/years/2026-review.html</a></div>`,
    );
    await render(
      sheets.join(''),
      `
      @page {size:1080px 1528px;margin:0}
      body.ix {display:block}
      .sheet{padding:42px 54px;break-after:page}
      .sheet:last-child{break-after:auto}
      .byline{display:flex;justify-content:space-between;border-bottom:5px solid #ffce42;padding-bottom:15px;margin-bottom:14px}
      .rv-story,.rv-projects{border-top:1px solid var(--line);break-inside:avoid;padding:22px 0}
      .rv-period{display:none}
      .rv-hero figure{width:282px}
      .rv-story p,.rv-note,.rv-key,.rv-bar{font-size:15px}
      .rv-hero h1{font-size:45px}
      .rv-story h2{margin-top:0}
      .rv-chart{padding:15px}
      .rv-projects > :not(.rv-index){display:none}
      .rv-projects{margin-bottom:20px}
      .rv-column a{height:26px}
    `,
    );
    // Keep the text links without creating thousands of tiny PDF annotations.
    await page.evaluate(() => {
      for (const tile of document.querySelectorAll('.rv-crown a')) tile.replaceWith(...tile.childNodes);
      for (const link of document.querySelectorAll<HTMLAnchorElement>('.rv-index a'))
        link.href = '/years/2026-review/nimony.html' + link.hash;
    });
    write('/years/2026-review.pdf', await page.pdf({ printBackground: true, preferCSSPageSize: true, tagged: true }));
  } finally {
    await browser.close();
  }
}
