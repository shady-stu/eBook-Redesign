/**
 * Copies third-party/brand assets into /assets:
 *  - original logo files (byte-for-byte, never modified) → /assets/images/brand/
 *  - self-hosted fonts (OFL) → /assets/fonts/
 *  - the Lucide icons (ISC) used by the site → /assets/icons/
 * Brand logos are read from /src/brand/ (copies of the supplied originals).
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { usedIcons } from '../components/icons.mjs';

const root = path.resolve('.');
const copy = async (from, to) => {
  await fs.mkdir(path.dirname(to), { recursive: true });
  await fs.copyFile(from, to);
};

// 1. Logos — originals supplied with the brief
for (const f of ['emicrolearn_logo.png', 'emicrolearn_logo_white.png']) {
  await copy(path.join(root, 'src/brand', f), path.join(root, 'assets/images/brand', f));
}

// 2. Fonts
const fonts = [
  ['node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2', 'inter-latin-wght-normal.woff2'],
  ['node_modules/@fontsource-variable/cairo/files/cairo-arabic-wght-normal.woff2', 'cairo-arabic-wght-normal.woff2'],
];
for (const [from, name] of fonts) await copy(path.join(root, from), path.join(root, 'assets/fonts', name));
await fs.writeFile(
  path.join(root, 'assets/fonts/LICENSE.md'),
  '# Fonts\n\n- **Inter** (variable, Latin subset) — © The Inter Project Authors — SIL Open Font License 1.1 — via @fontsource-variable/inter\n- **Cairo** (variable, Arabic subset) — © The Cairo Project Authors — SIL Open Font License 1.1 — via @fontsource-variable/cairo\n\nhttps://openfontlicense.org\n'
);

// 3. Icons
const iconDir = path.join(root, 'assets/icons');
await fs.mkdir(iconDir, { recursive: true });
for (const name of usedIcons) {
  await copy(path.join(root, 'node_modules/lucide-static/icons', `${name}.svg`), path.join(iconDir, `${name}.svg`));
}
await fs.writeFile(
  path.join(iconDir, 'LICENSE.md'),
  '# Icons\n\n- UI icons: **Lucide** (https://lucide.dev) — ISC License.\n- Facebook and X glyphs: **Simple Icons** (https://simpleicons.org) — CC0 1.0. Brand marks remain trademarks of their owners.\n- LinkedIn glyph: simple hand-drawn "in" mark (Simple Icons no longer ships it).\n\nIcons are inlined into the HTML at build time by /components/icons.mjs.\n'
);
console.log(`assets copied: 2 logos, ${fonts.length} fonts, ${usedIcons.length} icons`);
