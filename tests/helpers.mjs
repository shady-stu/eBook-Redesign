import fs from 'node:fs';
import fsp from 'node:fs/promises';

export const BASE = process.env.BASE_URL || 'http://localhost:8080';

/** Uses an installed Edge/Chrome (no browser download needed). Override with BROWSER_PATH. */
export function browserOptions() {
  const candidates = [
    process.env.BROWSER_PATH,
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    '/usr/bin/google-chrome', '/usr/bin/chromium', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  ].filter(Boolean);
  const executablePath = candidates.find((p) => fs.existsSync(p));
  if (!executablePath) throw new Error('No Chromium-based browser found. Set BROWSER_PATH.');
  return { executablePath, headless: true };
}

export async function allPages() {
  const out = [];
  for (const lang of ['en', 'ar']) {
    for (const f of (await fsp.readdir(lang)).filter((f) => f.endsWith('.html')).sort()) out.push(`${lang}/${f}`);
  }
  return out;
}
