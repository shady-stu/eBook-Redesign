/**
 * Development mode: builds once, then rebuilds pages + CSS when sources change,
 * and serves the site on http://localhost:8080.  Usage: `npm run dev`
 */
import { spawn, execSync } from 'node:child_process';
import fs from 'node:fs';
import { createServer } from './serve.mjs';

const run = (cmd) => { try { execSync(cmd, { stdio: 'inherit' }); } catch { console.error('build step failed:', cmd); } };
run('node scripts/build-assets.mjs');
run('node scripts/build-pages.mjs');

// Tailwind watcher (rebuilds CSS when generated HTML or JS changes)
spawn('npx', ['tailwindcss', '-i', './src/css/input.css', '-o', './assets/css/main.css', '--watch'], { stdio: 'inherit', shell: true });

// Re-generate pages when templates/components/data change. A fresh process avoids ESM import caching.
let t;
for (const dir of ['src', 'components']) {
  fs.watch(dir, { recursive: true }, (_e, f) => {
    if (!f || f.endsWith('.css')) return;
    clearTimeout(t);
    t = setTimeout(() => run('node scripts/build-pages.mjs'), 150);
  });
}

createServer().listen(8080, () => console.log('Dev server → http://localhost:8080/en/index.html'));
