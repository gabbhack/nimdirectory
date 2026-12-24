// A real raster image for link unfurlers. Draw only local artwork and text;
// no remote README badges, HTML, external fonts or browser runtime required.
import { createCanvas, GlobalFonts, loadImage } from '@napi-rs/canvas';
import { dirname } from 'node:path';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { previews } from './site.ts';
import type { Package } from './packages.ts';

export async function renderPreviews(packages: Package[]) {
  const dir = 'dist/previews';
  const domain = readFileSync('dist/CNAME', 'utf8').trim();
  mkdirSync(`${dir}/pkg`, { recursive: true });
  const canvas = createCanvas(1200, 630);
  const ctx = canvas.getContext('2d');
  const logo = await loadImage(Buffer.from(readFileSync('dist/img/crown.svg', 'utf8')
    .replace('<svg ', '<svg width="88" height="88" ')));
  for (const subset of ['latin', 'latin-ext', 'cyrillic', 'greek']) {
    GlobalFonts.registerFromPath(`node_modules/@fontsource-variable/inter/files/inter-${subset}-wght-normal.woff2`, 'Inter');
  }
  function font(size: number, weight = 400) { ctx.font = `${weight} ${size}px Inter, sans-serif`; }
  function shorten(text: string, width: number) {
    if (ctx.measureText(text).width <= width) return text;
    const chars = [...text];
    let lo = 0, hi = chars.length;
    while (lo < hi) {
      const mid = Math.ceil((lo + hi) / 2);
      if (ctx.measureText(chars.slice(0, mid).join('') + '…').width <= width) lo = mid;
      else hi = mid - 1;
    }
    return chars.slice(0, lo).join('').trimEnd() + '…';
  }
  function draw(pkg: { name: string, description: string, owner?: string, version?: string, license?: string, nimony?: boolean }, file: string) {
    ctx.fillStyle = '#f9fafb';
    ctx.fillRect(0, 0, 1200, 630);
    ctx.fillStyle = '#232629';
    ctx.fillRect(0, 0, 1200, 116);
    ctx.drawImage(logo, 60, 22, 72, 72);
    ctx.fillStyle = '#ffffff';
    font(36, 650);
    ctx.fillText('Nim Directory', 150, 71);
    font(30, 550);
    ctx.fillStyle = '#ffce42';
    ctx.textAlign = 'right';
    ctx.fillText(pkg.nimony ? 'Nimony · Nim 3' : 'Nim', 1130, 70);
    ctx.textAlign = 'left';
    let size = 94;
    font(size, 700);
    while (size > 48 && ctx.measureText(pkg.name).width > 1050) font(size -= 2, 700);
    ctx.fillStyle = '#135c98';
    ctx.fillText(shorten(pkg.name, 1050), 68, 265);
    ctx.fillStyle = '#262b30';
    font(39);
    let line = '', y = 342;
    for (const word of (pkg.description || '').trim().split(/\s+/)) {
      if (line && ctx.measureText(`${line} ${word}`).width > 1050 && y < 446) {
        ctx.fillText(shorten(line, 1050), 70, y);
        line = '';
        y += 52;
      }
      line = line ? `${line} ${word}` : word;
    }
    ctx.fillText(shorten(line, 1050), 70, y);
    ctx.fillStyle = '#dce0e3';
    ctx.fillRect(70, 503, 1060, 2);
    ctx.fillStyle = '#515d68';
    font(31, 500);
    const info = [pkg.owner, pkg.version, pkg.license].filter(Boolean).join('   ·   ');
    ctx.fillText(shorten(info || 'Nim Package Directory', 750), 70, 575);
    ctx.textAlign = 'right';
    ctx.fillText(domain, 1130, 575);
    ctx.textAlign = 'left';
    writeFileSync(`${dir}/${file}.jpg`, canvas.toBuffer('image/jpeg', 85));
  }

  draw({ name: 'Nim packages', description: 'Search libraries, tools and documentation for Nim and Nimony.' }, 'directory');
  for (const pkg of packages) draw(pkg, `pkg/${pkg.id}`);
  for (const [image, info] of previews) {
    if (!/^\/previews\/(?:[\w~-]+\/)*[\w~-][\w~.-]*\.jpg$/.test(image)) throw Error('Invalid preview path ' + image);
    mkdirSync(dirname('dist' + image), { recursive: true });
    draw(info, image.slice('/previews/'.length, -4));
  }
}
