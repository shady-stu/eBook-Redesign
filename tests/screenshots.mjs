/**
 * Captures full-page screenshots of every page in both languages at
 * mobile (390), tablet (768) and desktop (1440) widths → docs/screenshots/.
 * Requires the preview server (`npm run serve`) and Microsoft Edge or Chrome.
 * Usage: `npm run screenshots` or `node tests/screenshots.mjs [filter] [widths]`
 *   e.g. node tests/screenshots.mjs index 1440,390
 */
import { chromium } from 'playwright-core';
import fs from 'node:fs/promises';
import sharp from 'sharp';
import { browserOptions, BASE, allPages } from './helpers.mjs';

const filter = process.argv[2] && process.argv[2] !== 'all' ? process.argv[2] : '';
const widths = (process.argv[3] || '390,768,1440').split(',').map(Number);
const names = { 390: 'mobile', 768: 'tablet', 1440: 'desktop' };
const OUT = process.env.SHOT_DIR || 'docs/screenshots';
await fs.mkdir(OUT, { recursive: true });

const browser = await chromium.launch(browserOptions());
for (const w of widths) {
  const ctx = await browser.newContext({ viewport: { width: w, height: w < 768 ? 844 : 1000 }, deviceScaleFactor: 1, reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  for (const p of (await allPages()).filter((p) => p.includes(filter))) {
    await page.goto(`${BASE}/${p}`, { waitUntil: 'networkidle' });
    await page.evaluate(async () => {
      // trigger lazy images
      for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 40)); }
      window.scrollTo(0, 0);
      await Promise.all([...document.images].map((img) => (img.complete ? null : new Promise((r) => { img.onload = img.onerror = r; }))));
    });
    const file = `${OUT}/${p.replace('/', '_').replace('.html', '')}_${names[w] || w}.webp`;
    const buf = await page.screenshot({ fullPage: true, type: 'png' });
    // WebP keeps the repository light; very tall pages are scaled to WebP's 16383px limit.
    await sharp(buf).resize({ height: 16000, withoutEnlargement: true }).webp({ quality: 60, effort: 5 }).toFile(file);
    console.log('saved', file);
  }
  await ctx.close();
}
await browser.close();
