// Copies Source Sans Pro (the assetinsider.ai font, SIL OFL 1.1) from @fontsource/source-sans-pro into tools/site/fonts/
// with one fonts.css, so the site loads its font from itself (no Google Fonts call). Run again after a font package update:
//   npm install && node tools/site/make-fonts.mjs
import fs from 'node:fs';
import path from 'node:path';
import { ROOT } from '../lib.mjs';

const PKG = path.join(ROOT, 'node_modules/@fontsource/source-sans-pro');
const OUT = path.join(ROOT, 'tools/site/fonts');
const SUBSETS = ['latin', 'latin-ext', 'cyrillic', 'cyrillic-ext']; // en / es, bg
const FILES = ['400.css', '600.css', '700.css', '400-italic.css', '700-italic.css'];

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
let css = '/* Source Sans Pro – SIL Open Font License 1.1 (OFL.txt); from @fontsource/source-sans-pro, made by tools/site/make-fonts.mjs */\n';
for (const f of FILES) {
  for (const block of fs.readFileSync(path.join(PKG, f), 'utf8').split(/(?=\/\* source-sans-pro-)/)) {
    const name = /\/\* source-sans-pro-([a-z-]+)-(\d+)-(normal|italic) \*\//.exec(block);
    if (!name || !SUBSETS.includes(name[1])) continue;
    const file = `source-sans-pro-${name[1]}-${name[2]}-${name[3]}.woff2`;
    fs.copyFileSync(path.join(PKG, 'files', file), path.join(OUT, file));
    css += block.replace(/src: [^;]+;/, `src: url(${file}) format('woff2');`).trim() + '\n';
  }
}
fs.copyFileSync(path.join(PKG, 'LICENSE'), path.join(OUT, 'OFL.txt'));
fs.writeFileSync(path.join(OUT, 'fonts.css'), css, 'utf8');
console.log(`fonts: ${fs.readdirSync(OUT).filter((f) => f.endsWith('.woff2')).length} files → tools/site/fonts/`);
