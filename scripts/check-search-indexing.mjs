import assert from 'node:assert/strict';
import { globSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { load } from 'cheerio';
import { searchFragment, migrateSearchUrl } from '../src/utils/search-url.ts';

const dist = process.argv[2] ?? fileURLToPath(new URL('../dist/', import.meta.url));
const origin = 'https://blogdungaucher.com';
const searchPath = /^\/(?:[^/]+\/)?recherche(?:\/|$)/;
const basePath = /^\/(?:[^/]+\/)?recherche\/$/;
const errors = new Set();

function searchTarget(value, base) {
  if (!URL.canParse(value, base)) return;
  const url = new URL(value, base);
  if (url.origin === origin && searchPath.test(url.pathname)) return url;
}

// Exercise the same encoder used by article tags, forms, filters and the overlay.
const state = { q: 'échecs & finales + #1?', format: 'article', category: 'science' };
const sample = new URL('/fr/recherche/' + searchFragment(state), origin);
assert.equal(sample.pathname + sample.search, '/fr/recherche/');
assert.deepEqual(Object.fromEntries(new URLSearchParams(sample.hash.slice(1))), state);
assert.equal(searchFragment({}), '');
const bookmark = new URL('/fr/recherche/?' + new URLSearchParams(state), origin);
migrateSearchUrl(bookmark);
assert.equal(bookmark.href, sample.href);

const pages = globSync('**/*.html', { cwd: dist });
assert.ok(pages.length, 'Site construit introuvable');
for (const file of pages) {
  const page = new URL(file.replaceAll('\\', '/').replace(/index\.html$/, ''), origin);
  const $ = load(readFileSync(join(dist, file), 'utf8'));
  const fail = message => errors.add(file + ' — ' + message);
  if (searchPath.test(page.pathname)) {
    if (!basePath.test(page.pathname)) fail('page de résultats distincte');
    // Avant le lancement d’une langue, Astro émet une redirection vers le français.
    if (!$('meta[http-equiv="refresh" i]').length) {
      const robots = $('meta[name="robots" i]').attr('content') ?? '';
      if (!/\bnoindex\b/i.test(robots)) fail('directive noindex absente');
      if ($('link[rel~="canonical"]').attr('href') !== page.href) fail('canonique incorrecte');
    }
  }
  function checkTarget(value) {
    const target = searchTarget(value, page);
    if (target && (!basePath.test(target.pathname) || target.search)) fail('cible de recherche à corriger ' + target.href);
    return target;
  }
  $('[href], form, [formaction]').each((_, el) => {
    const node = $(el);
    const isForm = el.tagName === 'form';
    const target = checkTarget(node.attr('formaction') ?? node.attr(isForm ? 'action' : 'href') ?? '');
    const searchForm = isForm && (node.is('[role="search"]') || node.find('input[type="search" i]').length ||
      (node.attr('action') && target));
    if (searchForm && (node.attr('method') ?? 'get').toLowerCase() === 'get' &&
        node.find('input[name], select[name], textarea[name], button[name]').length) {
      fail('formulaire GET qui crée une URL de résultats');
    }
  });
  if ($('form.archive-search').length) {
    const lang = page.pathname.split('/')[1];
    const links = $('#category-chips a[data-archive-category]');
    if (!links.length) fail('filtres des archives sans lien de recherche');
    links.each((_, el) => {
      const link = $(el);
      const category = link.attr('data-archive-category');
      const expected = '/' + lang + '/recherche/' + searchFragment({ format: 'article', category });
      if (link.attr('href') !== expected) fail('lien de filtre des archives incorrect ' + category);
    });
  }
  $('script[type="application/ld+json"]').each((_, el) => {
    const data = $(el).text();
    if (!data.includes('SearchAction')) return;
    JSON.parse(data, (key, value) => {
      if (typeof value === 'string' && ['target', 'urlTemplate', 'url'].includes(key)) checkTarget(value);
      return value;
    });
  });
}

const sitemaps = globSync('**/sitemap*.xml', { cwd: dist });
assert.ok(sitemaps.length, 'Sitemap introuvable');
for (const file of sitemaps) {
  const $ = load(readFileSync(join(dist, file), 'utf8'), { xmlMode: true });
  $('loc, [href]').each((_, el) => {
    const value = $(el).attr('href') ?? $(el).text().trim();
    if (searchTarget(value, origin)) errors.add(file + ' — recherche présente dans le sitemap ' + value);
  });
}
if (errors.size) {
  console.error([...errors].join('\n'));
  process.exitCode = 1;
} else {
  console.log(`Recherche interne vérifiée sur ${pages.length} pages et ${sitemaps.length} sitemap(s).`);
}
