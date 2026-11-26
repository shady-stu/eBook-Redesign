/**
 * Downloads the selected Unsplash photos (Unsplash License) and writes
 * optimized responsive WebP files to /assets/images/photos/.
 *
 * Run once with `npm run images`. Output files are committed, so this
 * step is NOT required for a normal build. The manifest below is the
 * single source of truth for photo provenance (also listed in README).
 */
import sharp from 'sharp';
import fs from 'node:fs/promises';
import path from 'node:path';
import { photos } from '../src/data/photos.mjs';

const OUT = path.resolve('assets/images/photos');
await fs.mkdir(OUT, { recursive: true });

for (const p of photos) {
  const src = `https://images.unsplash.com/photo-${p.id}?w=1800&q=85&fm=jpg`;
  const res = await fetch(src, { headers: { 'User-Agent': 'Mozilla/5.0 (EMicroLearn asset pipeline)' } });
  if (!res.ok) { console.error('FAILED', p.name, res.status); process.exitCode = 1; continue; }
  const buf = Buffer.from(await res.arrayBuffer());
  for (const w of p.widths) {
    const file = path.join(OUT, `${p.name}-${w}.webp`);
    const h = p.ratio ? Math.round(w / p.ratio) : undefined;
    await sharp(buf)
      .resize({ width: w, height: h, fit: 'cover', position: p.position || 'attention' })
      .webp({ quality: p.quality || 70, effort: 6 })
      .toFile(file);
  }
  console.log('ok', p.name);
}
