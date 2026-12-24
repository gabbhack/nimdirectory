import { page, write } from './site.ts';
import { updateFields } from '../src/browser/follow-data.ts';

export function followIndex(packages: { id: string }[]) {
  return Object.fromEntries(
    packages.map((p) => [
      p.id,
      Object.fromEntries(
        Object.entries(p).filter(([key, value]) => typeof value === 'string' && value && updateFields.includes(key)),
      ),
    ]),
  );
}

export function buildFollowing({ packages }: { packages: { id: string }[] }) {
  write('/js/follow.json', followIndex(packages));
  page(
    '/following/index.html',
    'Following',
    'Track package updates, organise collections and revisit recent packages.',
    `
<section id="following">
  <div class="follow-line">
    <h1>Following</h1>
    <div class="follow-actions" id="follow-files" hidden>
      <button id="follow-export">Export JSON</button>
      <button id="follow-open">Import JSON</button>
      <input id="follow-import" type="file" accept=".json,application/json" hidden>
    </div>
  </div>
  <p>Saved in this browser only. Export your packages and collections to take them with you. Import merges them with your list.</p>
  <noscript>Enable JavaScript and local storage to follow packages.</noscript>
  <div id="follow-status" role="status"></div>
  <div class="follow-grid" hidden>
    <section>
      <div class="follow-line">
        <h2 id="follow-title">All packages</h2>
        <button id="follow-mark-all" hidden>Mark all as seen</button>
      </div>
      <form id="collection-add" hidden>
        <select id="collection-package" aria-label="Followed package" required></select>
        <button>Add</button>
        <button type="button" id="collection-delete">Delete collection</button>
      </form>
      <ul id="follow-list"></ul>
      <p id="follow-empty" hidden><a href="/">Browse packages</a> and choose ☆ Follow on a package page to see updates here.</p>
    </section>
    <div>
      <section>
        <h2>My collections</h2>
        <div id="collection-list"></div>
        <form id="collection-create">
          <input id="collection-name" aria-label="Collection name" placeholder="New collection" required maxlength="64">
          <button>Create</button>
        </form>
      </section>
      <section>
        <div class="follow-line">
          <h2>Recently viewed</h2>
          <button id="follow-clear">Clear history</button>
        </div>
        <ul id="follow-recent"></ul>
      </section>
    </div>
  </div>
</section>`,
  );
}
