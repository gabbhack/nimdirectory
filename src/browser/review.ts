const crown = document.querySelector<SVGSVGElement>('.rv-crown')!;
const caption = document.querySelector('.rv-hero figcaption')!;
const original = caption.textContent;
const tiles = Array.from(crown.querySelectorAll<SVGAElement>('a'));
let current = 0;
if (tiles.length) tiles[0].setAttribute('tabindex', '0');
function highlight(event: Event) {
  const tile = event.target instanceof Element && event.target.closest('a');
  if (tile) caption.textContent = tile.getAttribute('aria-label')?.replaceAll('~', ' / ') ?? original;
}
crown.addEventListener('pointerover', highlight);
crown.addEventListener('focusin', (event) => {
  if (!(event.target instanceof SVGAElement)) return;
  tiles[current].setAttribute('tabindex', '-1');
  current = tiles.indexOf(event.target);
  tiles[current].setAttribute('tabindex', '0');
  highlight(event);
});
crown.addEventListener('pointerleave', () => (caption.textContent = original));
crown.addEventListener('focusout', () => (caption.textContent = original));
crown.addEventListener('keydown', (event) => {
  if (!['ArrowLeft', 'ArrowUp', 'ArrowRight', 'ArrowDown'].includes(event.key)) return;
  event.preventDefault();
  const step = event.key === 'ArrowLeft' || event.key === 'ArrowUp' ? -1 : 1;
  tiles[(current + step + tiles.length) % tiles.length].focus();
});

function openTopic() {
  const topic = location.hash.slice(1);
  const target = Array.from(document.querySelectorAll<HTMLAnchorElement>('[data-topic]')).find(
    (a) => a.dataset.topic === topic,
  );
  if (target && !document.getElementById(topic)) location.replace(target.href);
}
openTopic();
addEventListener('hashchange', openTopic);
