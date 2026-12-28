// Checks the docs content (FORMAT.md). Usage: node tools/check-docs.mjs [--strict] [--all]
//   --strict  missing / outdated translations are errors (release freeze)
//   --all     also checks the frozen release folders (default: content/ only)
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, CONFIG, ID_RE, walk, readText, parse, sections, links, isExternal, kindOf, sourceHash, trees, redirects, expandIncludes, INCLUDE_RE, HISTORY_DIR, historyVersions, parseHistory } from './lib.mjs';

const strict = process.argv.includes('--strict');
const all = process.argv.includes('--all');
const keysFile = path.join(ROOT, 'tools/help-keys.json');
const helpKeys = fs.existsSync(keysFile) ? JSON.parse(fs.readFileSync(keysFile, 'utf8')) : null;
const validKey = (k) => !helpKeys || k in helpKeys.tables || helpKeys.pages.includes(k);

const errors = [], warnings = [];
const err = (f, l, m) => errors.push(`${f}${l ? ':' + l : ''}  ${m}`);
const warn = (f, l, m) => (strict ? errors : warnings).push(`${f}${l ? ':' + l : ''}  ${m}`);

if (!helpKeys) warnings.push('tools/help-keys.json missing – help keys not checked');
if (!CONFIG.languages.includes(CONFIG.master)) err('docs.json', 0, `master language ${CONFIG.master} not in languages`);

for (const t of trees().filter((t) => all || !t.frozen)) {
  const label = path.relative(ROOT, t.dir).split(path.sep).join('/');
  for (const d of fs.existsSync(t.dir) ? fs.readdirSync(t.dir, { withFileTypes: true }) : []) {
    if (d.isDirectory() && d.name !== 'media' && !CONFIG.languages.includes(d.name)) err(`${label}/${d.name}`, 0, 'unknown language folder');
  }
  const files = Object.fromEntries(CONFIG.languages.map((l) => [l, walk(path.join(t.dir, l))]));
  const media = new Set(walk(path.join(t.dir, 'media')));
  const exists = (lang, rel) => files[lang].includes(rel) || files[CONFIG.master].includes(rel);
  const enIds = {};

  for (const lang of [CONFIG.master, ...CONFIG.languages.filter((l) => l !== CONFIG.master)]) {
    const linkIds = new Map(), topicKeys = new Map();
    for (const rel of files[lang]) {
      const f = `${label}/${lang}/${rel}`;
      const kind = kindOf(rel);
      if (/[A-Z\s]/.test(rel)) warn(f, 0, 'file name with upper case or spaces');
      if (kind === 'asset') continue;
      const text = readText(path.join(t.dir, lang, rel));
      const { meta, hasFront, raw } = parse(text);
      let body = parse(text).body;
      const off = hasFront ? raw.split("\n").length + 2 : 0; // body line → file line
      if (!hasFront) { err(f, 1, 'no front matter'); continue; }
      if (!meta.title) err(f, 1, 'front matter: title missing');
      if (meta.order && !/^\d+$/.test(meta.order)) err(f, 1, 'front matter: order is not a number');
      if (meta.area && !(CONFIG.areas || []).includes(meta.area)) err(f, 1, `front matter: area "${meta.area}" is not in docs.json areas`);
      if (!meta.area && lang === CONFIG.master && (kind === 'topic' || (kind === 'guide' && rel.endsWith('/index.md')))) warn(f, 1, 'front matter: no area – the Help Center lists it under "More help"');

      if (kind === 'topic') {
        const keys = Array.isArray(meta.keys) ? meta.keys : meta.keys ? [meta.keys] : [];
        if (!keys.length) err(f, 1, 'front matter: keys missing (topics need their help keys)');
        else if (keys[0] + '.md' !== rel.slice(7)) err(f, 1, `file name must be the first key (${keys[0]}.md)`);
        for (const k of keys) {
          if (!validKey(k)) err(f, 1, `help key "${k}" is not a table or gen page of Asset Insider (tools/help-keys.json)`);
          if (topicKeys.has(k)) err(f, 1, `help key "${k}" also in ${topicKeys.get(k)}`);
          topicKeys.set(k, rel);
        }
      } else if (meta.keys) err(f, 1, 'keys only in topics/');

      // snippets: no link ids (a snippet is in several pages); pages: checked with their snippets expanded
      if (kind === 'snippet') {
        for (const l of links(body)) if (l.id) err(f, l.line + off, `link id "${l.id}" in a snippet – a snippet sits in several pages`);
        if (body.split('\n').some((l) => INCLUDE_RE.test(l.trim()))) err(f, 0, 'a snippet includes another snippet');
      } else if (body.split('\n').some((l) => INCLUDE_RE.test(l.trim()))) {
        try { body = expandIncludes(body, { dir: t.dir, lang, rel }); } catch (e) { err(f, 0, e.message); }
      }

      // sections
      const secs = sections(body);
      const seen = new Set();
      for (const s of secs) {
        if (s.explicitId && !ID_RE.test(s.explicitId)) err(f, s.line + off, `section id "${s.explicitId}": use a-z 0-9 -`);
        if (seen.has(s.id)) err(f, s.line + off, `section id "${s.id}" twice`);
        seen.add(s.id);
        if (s.level === 2 && !s.explicitId && kind === 'topic') warn(f, s.line + off, `section "${s.text}" has no fixed id {#…}`);
      }
      // topics: the fixed structure (FORMAT.md § Topic structure), English is the master; translations follow by their ids
      if (kind === 'topic' && lang === CONFIG.master && meta.status !== 'sample') {
        const want = meta.shape === 'setup' ? ['What it is for', 'What it affects', 'In detail', 'Guides'] : ['What it is for', 'When to use it', 'How it works', 'What it changes', 'Who does what', 'In detail', 'Guides'];
        const have = secs.filter((s) => s.level === 2).map((s) => (/^In detail(:|$)/.test(s.text) ? 'In detail' : s.text)).filter((x, i, a) => x !== a[i - 1]);
        if (have.join('|') !== want.join('|')) err(f, 0, `topic structure: expected ${want.join(' · ')} – found ${have.join(' · ')}`);
        if (/^\d+\. /m.test(body)) err(f, 0, 'numbered steps in a topic – they belong in the guide (link to its chapter)');
      }
      if (/^# /m.test(body)) warn(f, 0, 'a level-1 heading in the body – the title comes from front matter');

      // links and images
      const ls = links(body);
      for (const l of ls) {
        if (l.id) {
          if (!ID_RE.test(l.id)) err(f, l.line + off, `link id "${l.id}": use a-z 0-9 -`);
          else if (linkIds.has(l.id)) err(f, l.line + off, `link id "${l.id}" also in ${linkIds.get(l.id)}`);
          linkIds.set(l.id, rel);
        }
        if (l.image && !l.text.trim()) err(f, l.line + off, `image without alt text: ${l.href}`);
        if (isExternal(l.href)) {
          if (/^http:/i.test(l.href)) warn(f, l.line + off, `http link – use https: ${l.href}`);
          continue;
        }
        if (l.href.startsWith('#')) {
          if (!seen.has(l.href.slice(1))) err(f, l.line + off, `anchor not found: ${l.href}`);
          continue;
        }
        if (l.href.startsWith('/')) { err(f, l.line + off, `absolute path – use a relative link: ${l.href}`); continue; }
        const [p] = l.href.split('#');
        const target = path.posix.normalize(path.posix.join(path.posix.dirname(rel), decodeURI(p)));
        if (target.startsWith('../media/')) {
          if (!media.has(target.slice(9))) err(f, l.line + off, `media file not found: ${l.href}`);
        } else if (target.startsWith('..')) err(f, l.line + off, `link leaves the language folder: ${l.href}`);
        else if (!exists(lang, target)) err(f, l.line + off, `${l.image ? 'image' : 'link'} target not found: ${l.href}`);
      }

      // translations
      const ids = [...secs.map((s) => '#' + s.id), ...ls.filter((l) => l.id).map((l) => '{#' + l.id + '}')].sort().join(' ');
      if (lang === CONFIG.master) {
        enIds[rel] = ids;
        if (meta['source-hash']) warn(f, 1, 'source-hash belongs in translations only');
      } else {
        const enPath = path.join(t.dir, CONFIG.master, rel);
        if (!fs.existsSync(enPath)) { err(f, 0, `no English page ${CONFIG.master}/${rel} (English is the master)`); continue; }
        const h = sourceHash(readText(enPath));
        if (!meta['source-hash']) warn(f, 1, 'translation without source-hash (run tools/translations.mjs stamp after translating)');
        else if (meta['source-hash'] !== h) warn(f, 1, `outdated translation: English changed since (source-hash ${meta['source-hash']} ≠ ${h})`);
        if (enIds[rel] !== undefined && enIds[rel] !== ids) warn(f, 0, `section / link ids differ from English (${ids} ≠ ${enIds[rel]})`);
      }
    }
    if (lang !== CONFIG.master) {
      const missing = files[CONFIG.master].filter((r) => kindOf(r) !== 'asset' && !files[lang].includes(r));
      if (missing.length) warn(`${label}/${lang}`, 0, `${missing.length} page(s) not translated (English shown): ${missing.join(', ')}`);
    }
  }
}

// redirects.json: from a page that no longer exists to one that does, no chains
for (const [from, to] of Object.entries(redirects())) {
  const content = path.join(ROOT, 'content', CONFIG.master);
  const f = `redirects.json "${from}"`;
  if (!from.endsWith('.md') || !to.endsWith('.md')) err(f, 0, 'both paths end in .md (inside a language folder)');
  else if (fs.existsSync(path.join(content, from))) err(f, 0, 'the page still exists – remove the redirect or the page');
  else if (!fs.existsSync(path.join(content, to))) err(f, 0, `target not found: ${to}`);
  if (to in redirects()) err(f, 0, `chain: ${to} is redirected too – point to the final page`);
}

// change history: one entry per released version, the same changes in every language
for (const name of fs.existsSync(HISTORY_DIR) ? fs.readdirSync(HISTORY_DIR) : []) if (name !== 'media' && !historyVersions().includes(name)) err('history/' + name, 0, 'not a solution version (e.g. 20272.0.0.1)');
for (const v of historyVersions()) {
  if (!fs.existsSync(path.join(HISTORY_DIR, v, CONFIG.master + '.md'))) { err('history/' + v, 0, 'no English entry'); continue; }
  let master;
  for (const lang of [CONFIG.master, ...CONFIG.languages.filter((l) => l !== CONFIG.master)]) {
    const f = 'history/' + v + '/' + lang + '.md', p = path.join(ROOT, f);
    if (!fs.existsSync(p)) { warn(f, 0, 'not translated (English shown)'); continue; }
    const text = readText(p), { meta } = parse(text);
    const e = parseHistory(text, (l, m) => err(f, l, m));
    if (!e.title || !e.summary || !e.changes.length) err(f, 0, 'an entry needs a title, a summary and at least one change');
    if (e.version !== v) err(f, 1, 'the version in the front matter is not the folder name');
    const short = e.release + (+v.split('.')[2] ? '.' + +v.split('.')[2] : '');
    if (e.title !== 'Asset Insider ' + short) err(f, 1, 'the title is "Asset Insider ' + short + '"');
    if (!/^\d+\.\d+$/.test(e.release)) err(f, 1, 'release (e.g. 27.2) is required');
    if (!/^\d{4}-\d{2}-\d{2}$/.test(e.date)) err(f, 1, 'date (YYYY-MM-DD) is required');
    if (/<!--|TODO|\bAIWO-|#\d{2,}/.test(text)) err(f, 0, 'comments, TODOs, record or issue numbers do not belong in a public entry');
    for (const l of links(text)) {
      if (isExternal(l.href)) continue;
      const media = '../../history/media/';
      if (l.href.startsWith(media)) { if (!fs.existsSync(path.join(HISTORY_DIR, 'media', l.href.slice(media.length)))) err(f, l.line, 'media file not found: ' + l.href); }
      else if (!fs.existsSync(path.join(ROOT, 'content', CONFIG.master, l.href.split('#')[0]))) err(f, l.line, 'link target not found: ' + l.href);
    }
    const shape = [e.version, e.release, e.hotfix, e.date, ...e.changes.map((c) => c.type + ':' + c.area)].join(' ');
    if (lang === CONFIG.master) { master = { shape, hash: sourceHash(text) }; if (meta['source-hash']) warn(f, 1, 'source-hash belongs in translations only'); continue; }
    if (shape !== master.shape) err(f, 0, 'version, date, or the types and areas of the changes differ from English');
    if (meta['source-hash'] !== master.hash) warn(f, 1, 'outdated translation (translate, then node tools/translations.mjs stamp-history)');
  }
}

for (const w of warnings) console.log('warning  ' + w);
for (const e of errors) console.log('error    ' + e);
console.log(`check-docs: ${errors.length} error(s), ${warnings.length} warning(s)${strict ? ' (strict)' : ''}`);
process.exit(errors.length ? 1 : 0);
