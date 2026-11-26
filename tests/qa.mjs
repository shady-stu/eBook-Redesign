/**
 * Automated QA for the EMicroLearn site. Requires `npm run serve` running.
 * Usage: `npm test`  → prints a summary and writes docs/qa-results.json
 *
 * Checks (every page, both languages):
 *  - layout at 360/390/768/1024/1440 px: no horizontal overflow, no console errors, no failed requests
 *  - exactly one <h1>, lang/dir attributes, unique <title> and meta description, canonical + hreflang
 *  - internal links/assets resolve; language switch points to the equivalent page
 *  - images have alt attributes (empty allowed only when decorative)
 *  - axe-core WCAG 2.0/2.1 A+AA rules (incl. colour contrast) at 1440 px and 390 px
 * Interaction tests: mobile menu, dropdown keyboard, library search/filter/empty state,
 * blog search/filter/pagination, gallery filter + lightbox keyboard, FAQ accordion,
 * contact-form validation, newsletter notice, share/copy link.
 */
import { chromium } from 'playwright-core';
import fs from 'node:fs';
import fsp from 'node:fs/promises';
import path from 'node:path';
import { browserOptions, BASE, allPages } from './helpers.mjs';

const WIDTHS = [360, 390, 768, 1024, 1440];
const AXE = fs.readFileSync(path.resolve('node_modules/axe-core/axe.min.js'), 'utf8');
const results = { startedAt: new Date().toISOString(), pages: {}, interactions: [], failures: [] };
const fail = (where, msg) => { results.failures.push(`${where}: ${msg}`); };
const pages = await allPages();
const browser = await chromium.launch(browserOptions());

// ---------- Static checks (link targets, meta uniqueness) ----------
const titles = new Map(), descs = new Map();
for (const p of pages) {
  const html = await fsp.readFile(p, 'utf8');
  const title = html.match(/<title>([^<]*)<\/title>/)?.[1];
  const desc = html.match(/<meta name="description" content="([^"]*)"/)?.[1];
  if (!title) fail(p, 'missing <title>'); else if (titles.has(title)) fail(p, `duplicate title with ${titles.get(title)}`); else titles.set(title, p);
  if (!desc) fail(p, 'missing meta description'); else if (descs.has(desc)) fail(p, `duplicate description with ${descs.get(desc)}`); else descs.set(desc, p);
  if (!/<link rel="canonical" href="https:\/\/emicrolearn\.com\//.test(html)) fail(p, 'missing canonical');
  for (const l of ['en', 'ar', 'x-default']) if (!html.includes(`hreflang="${l}"`)) fail(p, `missing hreflang ${l}`);
  // every local href/src must exist on disk
  const dir = path.dirname(p);
  for (const m of html.matchAll(/(?:href|src)="([^"#]+?)(?:[?#][^"]*)?"/g)) {
    const u = m[1];
    if (/^(https?:|mailto:|tel:|data:|javascript:)/.test(u) || u === '') continue;
    const target = path.normalize(path.join(dir, u));
    if (!fs.existsSync(target)) fail(p, `broken local reference: ${u}`);
  }
  for (const m of html.matchAll(/srcset="([^"]+)"/g)) {
    for (const part of m[1].split(',')) {
      const u = part.trim().split(' ')[0];
      if (!fs.existsSync(path.normalize(path.join(dir, u)))) fail(p, `broken srcset entry: ${u}`);
    }
  }
  // in-page anchors
  for (const m of html.matchAll(/href="#([^"]+)"/g)) if (!html.includes(`id="${m[1]}"`)) fail(p, `missing anchor target #${m[1]}`);
  // language switch → equivalent page
  const sw = html.match(/data-lang-switch/) && html.match(/<a href="\.\.\/(en|ar)\/([^"]+)" hreflang/);
  if (!sw) fail(p, 'language switch not found'); else if (`${sw[1]}/${sw[2]}` !== `${p.startsWith('en') ? 'ar' : 'en'}/${path.basename(p)}`) fail(p, `language switch points to ${sw[1]}/${sw[2]}`);
}

// ---------- Rendered checks per page & width ----------
for (const w of WIDTHS) {
  const ctx = await browser.newContext({ viewport: { width: w, height: 900 }, reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  let errors = [];
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('requestfailed', (r) => errors.push(`request failed: ${r.url()}`));
  page.on('response', (r) => { if (r.status() >= 400 && r.url().startsWith(BASE)) errors.push(`HTTP ${r.status()}: ${r.url()}`); });

  for (const p of pages) {
    errors = [];
    await page.goto(`${BASE}/${p}`, { waitUntil: 'networkidle' });
    const info = await page.evaluate(() => {
      const de = document.documentElement;
      const overflow = de.scrollWidth - de.clientWidth;
      const offenders = overflow > 0 ? [...document.querySelectorAll('body *')].filter((el) => {
        const r = el.getBoundingClientRect();
        return r.width > 0 && (r.right > de.clientWidth + 1 || r.left < -1) && getComputedStyle(el).position !== 'fixed' && !el.closest('.pixels, [aria-hidden="true"]');
      }).slice(0, 5).map((el) => `${el.tagName.toLowerCase()}.${String(el.className).slice(0, 60)}`) : [];
      return {
        lang: de.lang, dir: de.dir, overflow, offenders,
        h1: document.querySelectorAll('h1').length,
        imgNoAlt: [...document.images].filter((i) => !i.hasAttribute('alt')).map((i) => i.src),
        main: !!document.querySelector('main#main'),
        lazyHero: [...document.querySelectorAll('main > section:first-child img, main > article:first-child > header img')].filter((i) => i.loading === 'lazy').length,
      };
    });
    const key = `${p}@${w}`;
    results.pages[key] = { overflow: info.overflow, errors: [...errors] };
    if (info.overflow > 0) fail(key, `horizontal overflow ${info.overflow}px (${info.offenders.join(', ')})`);
    if (errors.length) fail(key, `console/network errors: ${errors.join(' | ')}`);
    if (w === 1440) {
      const expectLang = p.startsWith('ar') ? ['ar', 'rtl'] : ['en', 'ltr'];
      if (info.lang !== expectLang[0] || info.dir !== expectLang[1]) fail(p, `lang/dir = ${info.lang}/${info.dir}`);
      if (info.h1 !== 1) fail(p, `${info.h1} h1 elements`);
      if (info.imgNoAlt.length) fail(p, `images without alt: ${info.imgNoAlt.join(', ')}`);
      if (!info.main) fail(p, 'no <main id="main">');
      if (info.lazyHero) fail(p, 'hero image is lazy-loaded');
    }
    if (w === 1440 || w === 390) {
      await page.addScriptTag({ content: AXE });
      const axe = await page.evaluate(async () => {
        const r = await window.axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] } });
        return r.violations.map((v) => ({ id: v.id, impact: v.impact, nodes: v.nodes.length, sample: v.nodes.slice(0, 3).map((n) => n.target.join(' ')) }));
      });
      results.pages[key].axe = axe;
      for (const v of axe) fail(key, `axe ${v.id} (${v.impact}) ×${v.nodes}: ${v.sample.join(' ; ')}`);
    }
  }
  await ctx.close();
}

// ---------- Interaction tests ----------
async function test(name, fn) {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, reducedMotion: 'reduce', permissions: ['clipboard-read', 'clipboard-write'] });
  const page = await ctx.newPage();
  const errs = [];
  page.on('pageerror', (e) => errs.push(e.message));
  try {
    await fn(page, ctx);
    if (errs.length) throw new Error(`page errors: ${errs.join(' | ')}`);
    results.interactions.push({ name, ok: true });
  } catch (e) {
    results.interactions.push({ name, ok: false, error: e.message });
    fail(`interaction "${name}"`, e.message);
  }
  await ctx.close();
}
const assert = (cond, msg) => { if (!cond) throw new Error(msg); };

for (const lang of ['en', 'ar']) {
  await test(`${lang}: mobile menu opens, Escape closes and restores focus`, async (page) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`${BASE}/${lang}/index.html`);
    const t = page.locator('[data-menu-toggle]');
    await t.click();
    assert(await page.locator('#mobile-menu').isVisible(), 'menu not visible');
    assert((await t.getAttribute('aria-expanded')) === 'true', 'aria-expanded not true');
    await page.locator('[data-submenu-trigger]').click();
    assert(await page.locator('#mobile-menu a[href="digital-library.html"]').isVisible(), 'services submenu not expanded');
    await page.locator('#mobile-menu a').first().focus();
    await page.keyboard.press('Escape');
    assert(await page.locator('#mobile-menu').isHidden(), 'menu not closed');
    assert(await t.evaluate((el) => el === document.activeElement), 'focus not returned to toggle');
  });

  await test(`${lang}: services dropdown keyboard navigation`, async (page) => {
    await page.goto(`${BASE}/${lang}/about.html`);
    const trig = page.locator('[data-dropdown-trigger]');
    await trig.focus();
    await page.keyboard.press('ArrowDown');
    assert((await trig.getAttribute('aria-expanded')) === 'true', 'dropdown not open');
    assert(await page.evaluate(() => document.activeElement.matches('.dropdown-panel a')), 'focus not in panel');
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('Escape');
    assert((await trig.getAttribute('aria-expanded')) === 'false', 'dropdown not closed');
    assert(await trig.evaluate((el) => el === document.activeElement), 'focus not back on trigger');
  });

  await test(`${lang}: language switch opens equivalent page (keeps query)`, async (page) => {
    await page.goto(`${BASE}/${lang}/contact.html?subject=demo`);
    await page.locator('header [data-lang-switch]').click();
    await page.waitForLoadState();
    const other = lang === 'en' ? 'ar' : 'en';
    assert(page.url().endsWith(`/${other}/contact.html?subject=demo`), `went to ${page.url()}`);
    assert((await page.locator('#cf-subject').inputValue()) === 'demo', 'subject not preset from URL');
  });

  await test(`${lang}: digital library search, category filter and empty state`, async (page) => {
    await page.goto(`${BASE}/${lang}/digital-library.html`);
    const visible = () => page.locator('[data-filter-item]:visible').count();
    assert((await visible()) === 12, 'expected 12 items initially');
    await page.locator('[data-filter-cat="science"]').click();
    assert((await visible()) === 3, `science filter shows ${await visible()}`);
    await page.locator('[data-filter-cat="all"]').click();
    await page.fill('#lib-search', lang === 'ar' ? 'الحروف' : 'fractions');
    await page.waitForTimeout(350);
    assert((await visible()) === 1, `search shows ${await visible()}`);
    await page.fill('#lib-search', 'zzzz-no-match');
    await page.waitForTimeout(350);
    assert(await page.locator('[data-filter-empty]').isVisible(), 'empty state not shown');
    assert(/0/.test(await page.locator('[data-filter-count]').textContent()), 'count not updated');
    await page.locator('[data-filter-empty] [data-filter-reset]').click();
    assert((await visible()) === 12, 'reset did not restore items');
  });

  await test(`${lang}: blog search, filter, empty state and pagination`, async (page) => {
    await page.goto(`${BASE}/${lang}/blog.html`);
    const visible = () => page.locator('[data-filter-item]:visible').count();
    assert((await visible()) === 3, 'expected 3 articles');
    assert(await page.locator('[data-filter-pagination]').isHidden(), 'pagination should be hidden with one page');
    await page.locator('[data-filter-cat="design"]').click();
    assert((await visible()) === 1, 'category filter failed');
    await page.locator('[data-filter-cat="all"]').click();
    await page.fill('#blog-search', 'qqqq');
    await page.waitForTimeout(350);
    assert(await page.locator('[data-filter-empty]').isVisible(), 'empty state missing');
    await page.locator('[data-filter-reset]').click();
    // force pagination with 1 item per page to exercise result navigation
    await page.evaluate(() => { const b = document.querySelector('[data-filter]'); b.dataset.pageSize = '1'; b._filterRender(); });
    assert(await page.locator('[data-filter-pagination]').isVisible(), 'pagination not shown');
    assert((await visible()) === 1, 'page size not applied');
    const first = await page.locator('[data-filter-item]:visible h2').textContent();
    await page.locator('[data-filter-pagination] [data-page="2"]').first().click();
    const second = await page.locator('[data-filter-item]:visible h2').textContent();
    assert(first !== second, 'page 2 shows same article');
    assert((await page.locator('[data-filter-pagination] [aria-current="page"]').textContent()).trim() === '2', 'aria-current not on page 2');
  });

  await test(`${lang}: gallery filter + lightbox keyboard (arrows, Escape, focus return)`, async (page) => {
    await page.goto(`${BASE}/${lang}/gallery.html`);
    await page.locator('[data-filter-cat="reading"]').click();
    assert((await page.locator('[data-filter-item]:visible').count()) === 3, 'gallery filter failed');
    await page.locator('[data-filter-cat="all"]').click();
    const thumb = page.locator('[data-lightbox-item]').first();
    await thumb.focus();
    await page.keyboard.press('Enter');
    const lb = page.locator('[data-lightbox]');
    assert(await lb.isVisible(), 'lightbox not open');
    assert(await page.evaluate(() => document.activeElement.matches('[data-lightbox-close]')), 'focus not moved to close');
    const counter = () => page.locator('[data-lightbox-counter]').textContent();
    const c1 = await counter();
    await page.keyboard.press(lang === 'ar' ? 'ArrowLeft' : 'ArrowRight');
    assert((await counter()) !== c1 && /2/.test(await counter()), `next did not advance (${await counter()})`);
    assert((await page.locator('[data-lightbox-img]').getAttribute('alt')).length > 5, 'lightbox image alt empty');
    await page.keyboard.press('Tab'); await page.keyboard.press('Tab'); await page.keyboard.press('Tab');
    assert(await page.evaluate(() => !!document.activeElement.closest('[data-lightbox]')), 'focus escaped lightbox');
    await page.keyboard.press('Escape');
    assert(await lb.isHidden(), 'lightbox not closed');
    assert(await thumb.evaluate((el) => el === document.activeElement), 'focus not returned to thumbnail');
  });

  await test(`${lang}: FAQ accordion toggles`, async (page) => {
    await page.goto(`${BASE}/${lang}/contact.html`);
    const b = page.locator('[data-accordion-trigger]').nth(1);
    assert(await page.locator('#faq-panel-1').isHidden(), 'panel should start closed');
    await b.click();
    assert(await page.locator('#faq-panel-1').isVisible(), 'panel did not open');
    assert((await b.getAttribute('aria-expanded')) === 'true', 'aria-expanded not updated');
    await b.press('Enter');
    assert(await page.locator('#faq-panel-1').isHidden(), 'panel did not close with keyboard');
  });

  await test(`${lang}: contact form validation & honest "not sent" state`, async (page) => {
    await page.goto(`${BASE}/${lang}/contact.html`);
    await page.locator('[data-contact-form] button[type="submit"]').click();
    assert(await page.locator('[data-form-summary]').isVisible(), 'error summary not shown');
    assert(await page.evaluate(() => document.activeElement.matches('[data-form-summary]')), 'focus not on summary');
    for (const f of ['name', 'email', 'subject', 'message', 'consent']) {
      assert((await page.locator(`#cf-${f}`).getAttribute('aria-invalid')) === 'true', `${f} not marked invalid`);
      assert(await page.locator(`#cf-${f}-error`).isVisible(), `${f} error not visible`);
    }
    assert((await page.locator('#cf-phone').getAttribute('aria-invalid')) === 'false', 'optional phone flagged');
    await page.fill('#cf-email', 'not-an-email');
    assert((await page.locator('#cf-email-error').textContent()).includes('@'), 'invalid-email message not shown while typing');
    await page.fill('#cf-name', 'Test User');
    await page.fill('#cf-email', 'test@example.com');
    await page.fill('#cf-phone', 'abc');
    await page.selectOption('#cf-subject', 'demo');
    await page.fill('#cf-message', 'Short');
    await page.locator('[data-contact-form] button[type="submit"]').click();
    assert((await page.locator('#cf-phone').getAttribute('aria-invalid')) === 'true', 'bad phone accepted');
    assert((await page.locator('#cf-message').getAttribute('aria-invalid')) === 'true', 'short message accepted');
    await page.fill('#cf-phone', '+44 1234 567890');
    await page.fill('#cf-message', 'I would like to request a demo of interactive books.');
    await page.check('#cf-consent');
    await page.locator('[data-contact-form] button[type="submit"]').click();
    assert(await page.locator('[data-form-summary]').isHidden(), 'summary still visible');
    assert(await page.locator('[data-form-result]').isVisible(), 'result notice missing');
    const href = await page.locator('[data-mailto]').getAttribute('href');
    assert(href.startsWith('mailto:info@emicrolearn.com?subject=') && href.includes('body='), 'mailto not prepared');
    const txt = await page.locator('[data-form-result]').textContent();
    assert(lang === 'en' ? /not been sent/i.test(txt) : /لم تُرسل/.test(txt), 'result does not state the message was not sent');
  });

  await test(`${lang}: newsletter validates and states it is not connected`, async (page) => {
    await page.goto(`${BASE}/${lang}/index.html`);
    await page.locator('[data-newsletter] button').click();
    assert((await page.locator('#nl-email').getAttribute('aria-invalid')) === 'true', 'empty email accepted');
    await page.fill('#nl-email', 'a@b.co');
    await page.locator('[data-newsletter] button').click();
    const s = await page.locator('#nl-status').textContent();
    assert(lang === 'en' ? /not connected|not submitted/i.test(s) : /غير مفعّل/.test(s), `unexpected newsletter text: ${s}`);
  });

  await test(`${lang}: article copy-link writes the page URL to the clipboard`, async (page) => {
    await page.goto(`${BASE}/${lang}/article-learning-analytics.html`);
    await page.locator('[data-share-copy]').click();
    await page.waitForTimeout(200);
    const clip = await page.evaluate(() => navigator.clipboard.readText());
    assert(clip.endsWith(`/${lang}/article-learning-analytics.html`), `clipboard = ${clip}`);
    assert((await page.locator('[data-share-status]').textContent()).length > 3, 'no confirmation message');
  });
}

await browser.close();
results.finishedAt = new Date().toISOString();
const okInteractions = results.interactions.filter((i) => i.ok).length;
const pageRuns = Object.keys(results.pages).length;
results.summary = {
  pages: pages.length, pageRuns, widths: WIDTHS,
  interactionsPassed: `${okInteractions}/${results.interactions.length}`,
  failures: results.failures.length,
};
await fsp.mkdir('docs', { recursive: true });
await fsp.writeFile('docs/qa-results.json', JSON.stringify(results, null, 2));
console.log(JSON.stringify(results.summary, null, 2));
if (results.failures.length) {
  console.log('\nFAILURES:');
  const uniq = [...new Set(results.failures)];
  for (const f of uniq.slice(0, 80)) console.log(' -', f);
  if (uniq.length > 80) console.log(` … ${uniq.length - 80} more (see docs/qa-results.json)`);
  process.exitCode = 1;
}
