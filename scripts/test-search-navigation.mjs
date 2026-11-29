import assert from 'node:assert/strict';
import { preview } from 'astro';
import puppeteer from 'puppeteer';

// Run against the built site. External ads and analytics are unnecessary for this test.
const server = await preview({ server: { host: '127.0.0.1', port: 0 }, logLevel: 'silent' });
const origin = 'http://127.0.0.1:' + server.port;
let browser;
try {
  browser = await puppeteer.launch();
  const page = await browser.newPage();
  const queryRequests = [];
  await page.setRequestInterception(true);
  page.on('request', request => {
    const url = new URL(request.url());
    if (url.pathname.endsWith('/recherche/') && url.search) queryRequests.push(url.href);
    if (url.origin === origin || ['blob:', 'data:'].includes(url.protocol)) void request.continue();
    else void request.abort();
  });
  async function expectTerm(term) {
    await page.waitForFunction(q =>
      !location.search && new URLSearchParams(location.hash.slice(1)).get('q') === q &&
      document.querySelector('#search-input')?.value === q, {}, term);
  }
  for (const lang of ['fr', 'en', 'pt-br', 'nl']) {
    await page.goto(origin + '/' + lang + '/blog/', { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('form.archive-search[data-ready="1"]');
    const term = 'Élo + mémoire & #1?';
    const categoryLink = '[data-archive-category="science"]';
    assert.equal(await page.$eval(categoryLink, a => a.hash), '#format=article&category=science');
    await page.type('#blog-search', term);
    await page.click(categoryLink);
    await expectTerm(term);
    assert.deepEqual(Object.fromEntries(new URLSearchParams(new URL(page.url()).hash.slice(1))),
      { q: term, format: 'article', category: 'science' });
    await page.goto(origin + '/' + lang + '/blog/', { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('form.archive-search[data-ready="1"]');
    await page.type('#blog-search', term);
    await page.keyboard.press('Enter');
    await expectTerm(term);
    await page.click('[data-format="article"]');
    await page.click('[data-cat="science"]');
    const url = new URL(page.url());
    assert.equal(url.pathname + url.search, '/' + lang + '/recherche/');
    assert.deepEqual(Object.fromEntries(new URLSearchParams(url.hash.slice(1))),
      { q: term, format: 'article', category: 'science' });
    await page.reload({ waitUntil: 'domcontentloaded' });
    await expectTerm(term);
    assert.equal(await page.$eval('[data-cat="science"]', el => el.getAttribute('aria-pressed')), 'true');
    await page.click('[data-search-reset]');
    await page.click('#search-clear');
    await page.waitForFunction(() => !location.hash && !location.search);
    const suggestion = await page.$eval('[data-query]', button => button.dataset.query);
    await page.click('[data-query]');
    await expectTerm(suggestion);
  }

  await page.goto(origin + '/fr/blog/minimax-aux-echecs/', { waitUntil: 'domcontentloaded' });
  const tag = await page.$eval('.article-tag', el => el.textContent.trim());
  await page.click('.article-tag');
  await expectTerm(tag);
  await page.waitForSelector('#search-results li');

  // On the search page the overlay changes only the fragment (same-document navigation).
  await page.evaluate(() => {
    window.addEventListener('keydown', event => {
      if (event.ctrlKey && event.key.toLowerCase() === 'k') {
        window.searchFocusAtOpen = document.activeElement?.id;
      }
    });
  });
  await page.keyboard.down('Control');
  await page.keyboard.press('k');
  await page.keyboard.up('Control');
  assert.equal(await page.evaluate(() => window.searchFocusAtOpen), 'searchOverlayInput');
  await page.keyboard.type('Elo');
  await page.keyboard.press('Enter');
  await expectTerm('Elo');
  await page.evaluate(() => history.back());
  await expectTerm(tag);
  assert.deepEqual(queryRequests, []);

  await page.setJavaScriptEnabled(false);
  await page.goto(origin + '/fr/blog/', { waitUntil: 'domcontentloaded' });
  await page.type('#blog-search', 'jamais transmis');
  await Promise.all([
    page.waitForNavigation({ waitUntil: 'domcontentloaded' }),
    page.click('form.archive-search button[type="submit"]'),
  ]);
  assert.equal(new URL(page.url()).pathname, '/fr/recherche/');
  assert.equal(new URL(page.url()).search, '');
  assert.deepEqual(queryRequests, []);
  await page.goto(origin + '/fr/grand-oral/generateur/', { waitUntil: 'domcontentloaded' });
  assert.equal(await page.$eval('[data-builder-form]', form =>
    form.hidden && ![...new FormData(form).keys()].length), true);
  await page.setJavaScriptEnabled(true);

  await page.goto(origin + '/fr/recherche/?category=esprit&q=Elo%2B', { waitUntil: 'domcontentloaded' });
  await expectTerm('Elo+');
  assert.equal(await page.$eval('[data-cat="esprit"]', el => el.getAttribute('aria-pressed')), 'true');
  console.log('Recherche vérifiée dans les quatre langues, y compris les anciens favoris.');
} finally {
  try { await browser?.close(); } finally { await server.stop(); }
}
