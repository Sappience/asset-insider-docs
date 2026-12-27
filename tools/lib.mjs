// Shared helpers for the docs tools. No dependencies.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const CONFIG = JSON.parse(fs.readFileSync(path.join(ROOT, 'docs.json'), 'utf8'));
export const ID_RE = /^[a-z0-9][a-z0-9-]*$/;

/** All files under dir, as paths relative to dir with forward slashes. */
export function walk(dir, base = dir) {
  if (!fs.existsSync(dir)) return [];
  const out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...walk(p, base));
    else if (e.name !== '.gitkeep') out.push(path.relative(base, p).split(path.sep).join('/'));
  }
  return out.sort();
}

export const readText = (p) => fs.readFileSync(p, 'utf8').replace(/^﻿/, '').replace(/\r\n/g, '\n');

/** Splits front matter (`name: value`, lists as `[a, b]`) from the body. */
export function parse(text) {
  const m = /^---\n([\s\S]*?)\n---\n?/.exec(text);
  const meta = {};
  if (!m) return { meta, body: text, raw: '', hasFront: false };
  for (const line of m[1].split('\n')) {
    const kv = /^([A-Za-z][\w-]*):\s*(.*)$/.exec(line.trim());
    if (!kv) continue;
    let v = kv[2].trim();
    if (/^\[.*\]$/.test(v)) v = v.slice(1, -1).split(',').map((s) => s.trim().replace(/^["']|["']$/g, '')).filter(Boolean);
    else v = v.replace(/^["']|["']$/g, '');
    meta[kv[1]] = v;
  }
  return { meta, body: text.slice(m[0].length), raw: m[1], hasFront: true };
}

/** Writes front matter back in a fixed order (unknown keys at the end). */
export function stringify(meta, body) {
  const order = ['title', 'keys', 'area', 'order', 'status', 'fallback', 'source-hash'];
  const keys = [...order.filter((k) => k in meta), ...Object.keys(meta).filter((k) => !order.includes(k))];
  const lines = keys.map((k) => `${k}: ${Array.isArray(meta[k]) ? `[${meta[k].join(', ')}]` : meta[k]}`);
  return `---\n${lines.join('\n')}\n---\n\n${body.replace(/^\n+/, '')}`;
}

/** Hash of an English page as a translation sees it: front matter without source-hash / status, plus body. */
export function sourceHash(text) {
  const { meta, body } = parse(text);
  const m = { ...meta };
  delete m['source-hash'];
  delete m.status;
  const norm = JSON.stringify(m) + '\n' + body.trim();
  return crypto.createHash('sha256').update(norm, 'utf8').digest('hex').slice(0, 12);
}

/** Sections (## headings) of a body: [{ level, text, id, explicitId, line }]. */
export function sections(body) {
  const out = [];
  let inCode = false;
  body.split('\n').forEach((l, i) => {
    if (/^```/.test(l)) inCode = !inCode;
    if (inCode) return;
    const h = /^(#{2,6})\s+(.*?)\s*(?:\{#([^}]*)\})?\s*$/.exec(l);
    if (h) out.push({ level: h[1].length, text: h[2], id: h[3] || slug(h[2]), explicitId: h[3] || null, line: i + 1 });
  });
  return out;
}

/** Links in a body: [{ text, href, id, image, line }]. */
export function links(body) {
  const out = [];
  let inCode = false;
  body.split('\n').forEach((l, i) => {
    if (/^```/.test(l)) inCode = !inCode;
    if (inCode) return;
    const re = /(!?)\[([^\]]*)\]\(([^)\s]+)(?:\s+"[^"]*")?\)(?:\{#([^}]*)\})?/g;
    let m;
    while ((m = re.exec(l))) out.push({ image: !!m[1], text: m[2], href: m[3], id: m[4] || null, line: i + 1 });
  });
  return out;
}

export function slug(s) {
  return s.toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '').replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '') || 'section';
}

export const isExternal = (href) => /^[a-z][a-z0-9+.-]*:/i.test(href) || href.startsWith('//');

/** Kind of a content file path (relative to the language folder). */
export function kindOf(rel) {
  if (rel.startsWith('snippets/') && rel.endsWith('.md')) return 'snippet';
  if (rel.startsWith('topics/') && rel.endsWith('.md') && !rel.slice(7).includes('/')) return 'topic';
  if (rel.startsWith('guides/') && rel.endsWith('.md')) return 'guide';
  if (rel.endsWith('.md')) return 'page';
  return 'asset';
}

/** Content trees to process: the frozen releases plus the current one in content/. */
export function trees() {
  const rel = path.join(ROOT, 'releases');
  const frozen = fs.existsSync(rel)
    ? fs.readdirSync(rel, { withFileTypes: true }).filter((e) => e.isDirectory()).map((e) => e.name).sort(cmpVersion)
    : [];
  const list = frozen.map((v) => ({ version: v, dir: path.join(rel, v), frozen: true }));
  if (!frozen.includes(CONFIG.current)) list.push({ version: CONFIG.current, dir: path.join(ROOT, 'content'), frozen: false });
  return list;
}

export function cmpVersion(a, b) {
  const pa = a.split('.').map(Number), pb = b.split('.').map(Number);
  for (let i = 0; i < Math.max(pa.length, pb.length); i++) if ((pa[i] || 0) !== (pb[i] || 0)) return (pa[i] || 0) - (pb[i] || 0);
  return 0;
}

/** Redirects of moved or renamed pages (redirects.json: { "topics/old.md": "topics/new.md" }, paths inside a language folder). */
export function redirects() {
  const p = path.join(ROOT, 'redirects.json');
  return fs.existsSync(p) ? JSON.parse(readText(p)) : {};
}

export const INCLUDE_RE = /^<!--\s*include:\s*([a-z0-9-]+)\s*-->$/;

/**
 * Expands the `<!-- include: name -->` lines of a body with snippets/<name>.md of the language (English when missing).
 * Links in a snippet are written relative to snippets/ and are rewritten for the including page (rel).
 */
export function expandIncludes(body, { dir, lang, rel, stack = [] }) {
  let inCode = false;
  return body.split('\n').map((l) => {
    if (/^```/.test(l)) inCode = !inCode;
    const m = !inCode && INCLUDE_RE.exec(l.trim());
    if (!m) return l;
    const name = m[1];
    if (stack.includes(name)) throw new Error(`include loop: ${[...stack, name].join(' → ')}`);
    const p = [lang, CONFIG.master].map((x) => path.join(dir, x, 'snippets', name + '.md')).find((x) => fs.existsSync(x));
    if (!p) throw new Error(`snippet not found: snippets/${name}.md`);
    const from = path.posix.dirname(rel);
    const sb = parse(readText(p)).body.trim().replace(/(\]\()([^)\s]+)/g, (all, pre, href) => {
      if (isExternal(href) || href.startsWith('#') || href.startsWith('/')) return all;
      return pre + path.posix.relative(from, path.posix.normalize(path.posix.join('snippets', href)));
    });
    return expandIncludes(sb, { dir, lang, rel, stack: [...stack, name] });
  }).join('\n');
}

// ---------- change history (FORMAT.md § Change history): history/<solution version>/<lang>.md, outside the release folders, never frozen ----------
export const HISTORY_TYPES = ['new', 'improved', 'fixed', 'removed'];
export const HISTORY_DIR = path.join(ROOT, 'history');

/** The released versions of the change history, newest first. */
export const historyVersions = () => fs.existsSync(HISTORY_DIR)
  ? fs.readdirSync(HISTORY_DIR, { withFileTypes: true }).filter((e) => e.isDirectory() && /^\d+(\.\d+){3}$/.test(e.name)).map((e) => e.name).sort((a, b) => cmpVersion(b, a))
  : [];

/** One entry file → { version, release, hotfix, date, title, summary, changes: [{ type, area, text }] }; problems go to err(line, message). */
export function parseHistory(text, err = () => {}) {
  const { meta, body } = parse(text);
  const off = text.split('\n').length - body.split('\n').length;
  const e = { version: meta.version || '', release: meta.release || '', hotfix: meta.hotfix ? +meta.hotfix : 0, date: meta.date || '', title: meta.title || '', summary: '', changes: [] };
  const summary = [];
  let type = null;
  body.split('\n').forEach((l, i) => {
    const line = i + 1 + off;
    if (!l.trim()) return;
    const h = /^## .+? \{#([a-z-]+)\}\s*$/.exec(l);
    if (h) {
      if (!HISTORY_TYPES.includes(h[1])) err(line, `section {#${h[1]}} is not one of ${HISTORY_TYPES.join(', ')}`);
      else if (type && HISTORY_TYPES.indexOf(h[1]) <= HISTORY_TYPES.indexOf(type)) err(line, `sections come in the order ${HISTORY_TYPES.join(', ')}, once each`);
      type = h[1];
      return;
    }
    if (!type) { if (/^[#-]/.test(l)) err(line, 'only the summary stands before the first section'); summary.push(l.trim()); return; }
    const c = /^- \(([a-z0-9-]+)\) (.+?)\s*$/.exec(l);
    if (!c) { err(line, 'a change is one line: - (area) text'); return; }
    if (!(CONFIG.areas || []).includes(c[1])) err(line, `unknown area "${c[1]}" (docs.json areas)`);
    e.changes.push({ type, area: c[1], text: c[2] });
  });
  e.summary = summary.join(' ');
  return e;
}
