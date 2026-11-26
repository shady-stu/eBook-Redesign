/**
 * Lighthouse audit (performance, accessibility, best practices, SEO).
 * Requires `npm run serve`. Uses the installed Edge/Chrome via CHROME_PATH (auto-detected).
 * Usage: `npm run test:lighthouse` → docs/lighthouse-results.json (+ console table)
 * Conditions: Lighthouse default mobile profile (simulated slow 4G, 4× CPU slowdown)
 * and the desktop preset, local Node static server with gzip, cold cache.
 */
import lighthouse from 'lighthouse';
import desktopConfig from 'lighthouse/core/config/desktop-config.js';
import * as chromeLauncher from 'chrome-launcher';
import fs from 'node:fs/promises';
import { browserOptions, BASE } from './helpers.mjs';

const PAGES = (process.env.LH_PAGES || 'en/index.html,ar/index.html,en/about.html,ar/services.html,en/interactive-books.html,ar/contact.html,en/digital-library.html,ar/gallery.html,en/blog.html,ar/article-learning-analytics.html').split(',');
const chrome = await chromeLauncher.launch({ chromePath: browserOptions().executablePath, chromeFlags: ['--headless=new', '--no-first-run'] });
const rows = [];
for (const form of ['mobile', 'desktop']) {
  for (const p of PAGES) {
    const runnerResult = await lighthouse(`${BASE}/${p}`, { port: chrome.port, output: 'json', logLevel: 'error', onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'] }, form === 'desktop' ? desktopConfig : undefined);
    const lhr = runnerResult.lhr;
    const s = (k) => Math.round(lhr.categories[k].score * 100);
    const a = lhr.audits;
    rows.push({
      page: p, form, performance: s('performance'), accessibility: s('accessibility'), bestPractices: s('best-practices'), seo: s('seo'),
      LCP: a['largest-contentful-paint'].displayValue, CLS: a['cumulative-layout-shift'].displayValue, TBT: a['total-blocking-time'].displayValue,
      failedSeo: Object.values(lhr.categories.seo.auditRefs).map((r) => a[r.id]).filter((x) => x.score !== null && x.score < 1).map((x) => x.id),
    });
    console.log(form.padEnd(8), p.padEnd(42), JSON.stringify(rows.at(-1)).slice(0, 220));
  }
}
await chrome.kill();
await fs.mkdir('docs', { recursive: true });
await fs.writeFile('docs/lighthouse-results.json', JSON.stringify({ date: new Date().toISOString(), base: BASE, rows }, null, 2));
console.table(rows.map(({ failedSeo, ...r }) => r));
