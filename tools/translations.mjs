// Translation export / import / stamp (FORMAT.md § Translations).
//   node tools/translations.mjs status                 per language: up to date / outdated / missing / no hash
//   node tools/translations.mjs export <lang> <dir>    English pages missing or outdated in <lang> → <dir> (with source-hash set)
//   node tools/translations.mjs import <lang> <dir>    translated pages from <dir> → content/<lang> (keeps their source-hash)
//   node tools/translations.mjs stamp <lang> [file…]   sets source-hash to the current English (after translating in place)
//   node tools/translations.mjs stamp-history          sets source-hash in every translated change history entry (history/)
// Only content/ (the current release); frozen release folders are never changed.
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, CONFIG, walk, readText, parse, stringify, sourceHash, kindOf, HISTORY_DIR, historyVersions } from './lib.mjs';

const [cmd, lang, dir, ...rest] = process.argv.slice(2);
const content = path.join(ROOT, 'content');
const en = CONFIG.master;
const pages = (l) => walk(path.join(content, l)).filter((r) => kindOf(r) !== 'asset');
const die = (m) => { console.error(m); process.exit(1); };

function state(l, rel) {
  const p = path.join(content, l, rel);
  if (!fs.existsSync(p)) return 'missing';
  const h = parse(readText(p)).meta['source-hash'];
  if (!h) return 'no hash';
  return h === sourceHash(readText(path.join(content, en, rel))) ? 'up to date' : 'outdated';
}

const targets = CONFIG.languages.filter((l) => l !== en);
if (cmd !== 'status' && cmd !== 'stamp-history' && !targets.includes(lang)) die(`usage: see the header of this file; language one of ${targets.join(', ')}`);

if (cmd === 'status') {
  for (const l of targets) {
    const c = {};
    for (const r of pages(en)) c[state(l, r)] = (c[state(l, r)] || 0) + 1;
    console.log(`${l}: ${Object.entries(c).map(([k, v]) => `${k} ${v}`).join(' · ')}`);
  }
} else if (cmd === 'export') {
  if (!dir) die('export needs an output folder');
  let n = 0;
  for (const rel of pages(en)) {
    const s = state(lang, rel);
    if (s === 'up to date') continue;
    const text = readText(path.join(content, en, rel));
    const { meta, body } = parse(text);
    meta['source-hash'] = sourceHash(text);
    const out = path.join(dir, rel);
    fs.mkdirSync(path.dirname(out), { recursive: true });
    fs.writeFileSync(out, stringify(meta, body), 'utf8');
    console.log(`${s.padEnd(10)} ${rel}`);
    n++;
  }
  console.log(`exported ${n} page(s) to ${dir} – translate the text only (not front matter names, ids {#…}, link targets, image paths)`);
} else if (cmd === 'import') {
  if (!dir) die('import needs the folder with the translated pages');
  let n = 0;
  for (const rel of walk(dir).filter((r) => r.endsWith('.md'))) {
    if (!fs.existsSync(path.join(content, en, rel))) { console.log(`skipped    ${rel} (no English page)`); continue; }
    const { meta } = parse(readText(path.join(dir, rel)));
    if (!meta['source-hash']) { console.log(`skipped    ${rel} (no source-hash – exported with this tool?)`); continue; }
    const out = path.join(content, lang, rel);
    fs.mkdirSync(path.dirname(out), { recursive: true });
    fs.copyFileSync(path.join(dir, rel), out);
    console.log(`imported   ${rel}`);
    n++;
  }
  console.log(`imported ${n} page(s) into content/${lang} – run node tools/check-docs.mjs`);
} else if (cmd === 'stamp') {
  const list = [dir, ...rest].filter(Boolean);
  const files = list.length ? list : pages(lang).filter((r) => state(lang, r) !== 'up to date');
  for (const rel of files) {
    const p = path.join(content, lang, rel), e = path.join(content, en, rel);
    if (!fs.existsSync(p) || !fs.existsSync(e)) { console.log(`skipped    ${rel}`); continue; }
    const { meta, body } = parse(readText(p));
    meta['source-hash'] = sourceHash(readText(e));
    fs.writeFileSync(p, stringify(meta, body), 'utf8');
    console.log(`stamped    ${rel}`);
  }
} else if (cmd === 'stamp-history') {
  for (const v of historyVersions()) for (const l of targets) {
    const p = path.join(HISTORY_DIR, v, l + '.md'), e = path.join(HISTORY_DIR, v, en + '.md');
    if (!fs.existsSync(p) || !fs.existsSync(e)) { console.log('missing    history/' + v + '/' + l + '.md'); continue; }
    const { meta, body } = parse(readText(p));
    const h = sourceHash(readText(e));
    if (meta['source-hash'] === h) continue;
    meta['source-hash'] = h;
    fs.writeFileSync(p, stringify(meta, body), 'utf8');
    console.log('stamped    history/' + v + '/' + l + '.md');
  }
} else die('commands: status | export | import | stamp | stamp-history');
