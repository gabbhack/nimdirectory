import { esc } from './site.ts';
import { number } from './insights-pages.ts';
import { older, packages, recent, review2026, type reviewLinks } from './review-model.ts';

export type Months = readonly (readonly [number, number])[];

export const months = 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ');
export const key = (color: string, label: string) => `<span><i class="rv-${color}"></i>${label}</span>`;
export const total = (rows: Months, column: 0 | 1) => rows.reduce((n, row) => n + row[column], 0);

export function columns(rows: Months, color: string) {
  const max = Math.max(1, ...rows.flat());
  const bars = rows.map(([a, b], i) => {
    const label = `${months[i]} 2025 · ${number(a)}, ${months[i]} 2026 · ${number(b)}`;
    const bar = (n: number, x: number, fill: string) =>
      `<rect class="rv-${fill}" x="${x}%" y="${100 - (80 * n) / max}%" width="39%" height="${(80 * n) / max}%" rx="2"/>`;
    return `<div title="${label}" role="img" aria-label="${label}">
      <svg aria-hidden="true">${bar(a, 8, 'past')}${bar(b, 53, color)}<text x="72%" y="${97 - (80 * b) / max}%" text-anchor="middle">${b}</text></svg>${months[i]}</div>`;
  });
  return `<div class="rv-key">${key('past', '2025 · ' + number(total(rows, 0)))}${key(color, '2026 · ' + number(total(rows, 1)))}</div><div class="rv-months">${bars.join('')}</div>`;
}

export function bar(label: string, value: string, percent: number, color: string, tip: string, extra = 0) {
  return `<div class="rv-bar" title="${esc(tip)}"><span>${label}</span><svg role="img" aria-label="${esc(tip)}">
    <rect class="rv-${color}" width="${percent}%" height="100%"/>
    <rect class="rv-gold" x="${percent}%" width="${extra}%" height="100%"/></svg><b>${value}</b></div>`;
}

export function network() {
  const projects = review2026.nimony.map((p) => p.id);
  const edges = review2026.nimony.flatMap(({ id, dependencies }) => dependencies.map((to) => [id, to] as const));
  const groups = Array.from(Map.groupBy(projects, (id) => id.split('~')[1])).sort((a, b) => b[1].length - a[1].length);
  const charts = groups.map(([name, ids], i) => {
    const x = (j: number) => 122 + (j - (ids.length - 1) / 2) * Math.min(72, 232 / Math.max(1, ids.length - 1));
    const arcs = edges.flatMap(([a, b]) => {
      if (!ids.includes(a) || !ids.includes(b)) return [];
      const [left, right] = [x(ids.indexOf(a)), x(ids.indexOf(b))].sort((a, b) => a - b);
      return [
        `<path d="M${left} 47A${(right - left) / 2} ${40 * ((right - left) / 232) ** 0.65} 0 0 1 ${right} 47" fill="none" stroke="currentColor" stroke-width="1.5"><title>${esc(a.split('~')[2])} → ${esc(b.split('~')[2])}</title></path>`,
      ];
    });
    const dots = ids.map(
      (id, j) => `<circle cx="${x(j)}" cy="47" r="4"><title>${esc(id.split('~')[2])}</title></circle>`,
    );
    return `<div><svg class="rv-${['gold', 'green', 'blue', 'ink'][i % 4]}" viewBox="0 0 244 55" role="img" aria-label="${esc(name)} · ${ids.length} projects, ${arcs.length} dependencies">${arcs.join('')}${dots.join('')}</svg>
      <strong>${esc(name)} <span>${ids.length}</span></strong></div>`;
  });
  return { owners: groups.length, edges, html: `<div class="rv-network">${charts.join('')}</div>` };
}

// Order points by distance from the jewel, then by the curve of the crown's lower band.
export function crown(links: ReturnType<typeof reviewLinks>) {
  const outside = review2026.nimony.map((p) => p.id);
  const points = [];
  const w = Math.max(3, Math.ceil(Math.sqrt(packages) * 0.82)),
    h = Math.round(1.47 * w);
  for (let y = 0; y <= h; y++)
    for (let x = 0; x <= 2 * w; x++) {
      const a = Math.abs(x - w) / w,
        b = y / h;
      if (b >= Math.min(a * 0.86, 0.948 - 0.795 * a) && a <= 1.05 - 0.29 * b) {
        points.push({ x, y, arc: b - 0.151 * a * a, distance: Math.abs(x - w) + Math.abs(y - Math.round(h * 0.515)) });
      }
    }
  points.sort((a, b) => a.distance - b.distance);
  const jewels = points.splice(0, outside.length);
  const rest = points
    .slice(Math.min(points.length - packages + outside.length, Math.round(w * 1.3)))
    .sort((a, b) => a.arc - b.arc);
  const band = rest.splice(0, older);
  rest.splice(0, Math.min(w * 2, rest.length - recent));
  const coords = [...band, ...rest.slice(0, recent), ...jewels];
  let i = 0;
  function tiles(count: number, ids: readonly string[], color: string) {
    return (
      `<g class="rv-${color}">` +
      Array.from({ length: count }, (_, index) => {
        const id = ids[index];
        const { x, y } = coords[i++];
        const rect = `<rect x="${x * 10 + 1}" y="${y * 10 + 1}" width="8" height="8" rx="1"/>`;
        return id && links.live.has(id)
          ? `<a href="/pkg/${esc(id)}.html" tabindex="-1" aria-label="${esc(id)}">${rect}</a>`
          : rect;
      }).join('') +
      '</g>'
    );
  }
  return `<svg class="rv-crown" viewBox="0 0 ${(w * 2 + 1) * 10} ${(h + 1) * 10}" aria-label="One square per package. Use arrow keys to explore and Enter to open a package.">${tiles(older, links.older, 'gold')}${tiles(recent, links.recent, 'blue')}${tiles(outside.length, outside, 'green')}</svg>`;
}
