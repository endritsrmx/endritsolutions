#!/usr/bin/env node
// Prüfskript für endr-it.ch (ohne Abhängigkeiten): node tests/check-site.mjs [--only <check>]
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import { vergleich } from './projekte-html.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const abs = (p) => path.join(ROOT, p);
const read = (p) => fs.readFileSync(abs(p), 'utf8');
const exists = (p) => fs.existsSync(abs(p));
const BAND_TEXT = 'Konzept-Demo von endrIT Solutions · fiktive Marke';

function walk(dir, test) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...walk(full, test));
    else if (test(full)) out.push(full);
  }
  return out;
}
const rel = (f) => path.relative(ROOT, f);

function loadProjects() {
  const ctx = { window: {} };
  vm.createContext(ctx);
  vm.runInContext(read('js/projects.js'), ctx, { filename: 'js/projects.js' });
  return ctx.window.PROJECTS || [];
}

// Leistungsseiten für die Region (seit 2026-12-22)
const SEITEN = ['it-support-aarau.html', 'webdesign-aarau.html', 'social-media-aarau.html'];

const checks = {
  noBuchs() {
    const fails = [];
    const files = [];
    for (const e of fs.readdirSync(ROOT)) {
      if (/\.html$/.test(e) || e === 'llms.txt' || e === 'site.webmanifest') files.push(abs(e));
    }
    files.push(...walk(abs('demo'), (f) => f.endsWith('.html')));
    files.push(...fs.readdirSync(abs('js')).filter((e) => e.endsWith('.js')).map((e) => abs('js/' + e)));
    for (const f of files) {
      const r = rel(f);
      read(r).split('\n').forEach((line, i) => {
        if (!/\bBuchs\b/.test(line)) return;
        if (r === 'datenschutz.html' && line.includes('Trieschweg 39')) return;
        if (r === 'index.html' && line.includes('"addressLocality": "Buchs"')) return;
        // Seit 2026-12: Standort «Buchs AG» bewusst im sichtbaren Text der Startseite (lokale Sichtbarkeit)
        if ((r === 'index.html' || r === 'js/i18n.js' || SEITEN.includes(r)) && /\bBuchs AG\b/.test(line)) return;
        if (r === 'llms.txt' && line.startsWith('- Adresse:')) return;
        fails.push(`${r}:${i + 1}: ${line.trim().slice(0, 90)}`);
      });
    }
    return fails;
  },

  projectsValid() {
    const fails = [];
    const seen = new Set();
    for (const p of loadProjects()) {
      const id = p.id || '(ohne id)';
      if (seen.has(p.id)) fails.push(`doppelte id ${id}`);
      seen.add(p.id);
      for (const k of ['title', 'year', 'cover', 'summary', 'text']) if (!p[k]) fails.push(`${id}: ${k} fehlt`);
      if (!['web', 'it', 'social'].includes(p.category)) fails.push(`${id}: category ungültig (${p.category})`);
      if (!p.en || !p.en.summary) fails.push(`${id}: en.summary fehlt`);
      if (!p.en || !p.en.text) fails.push(`${id}: en.text fehlt`);
      if (p.example === true && !(typeof p.client === 'string' && p.client.includes('(fiktive Marke)')))
        fails.push(`${id}: example ohne client mit "(fiktive Marke)"`);
    }
    return fails;
  },

  imagesExist() {
    const fails = [];
    for (const p of loadProjects()) {
      for (const img of [p.cover, ...(p.images || [])].filter(Boolean))
        if (!exists(img)) fails.push(`${p.id}: Datei fehlt ${img}`);
    }
    return fails;
  },

  removedProjects() {
    const fails = [];
    const gone = ['mirabelle', 'salon-kante', 'fasertal', 'quetsch-web', 'salon-scheitel-web', 'lotrecht-bau-web', 'quetsch-social', 'salon-scheitel-social'];
    for (const p of loadProjects()) if (gone.includes(p.id)) fails.push(`Projekt ${p.id} noch vorhanden`);
    const dir = abs('assets/projekte');
    if (fs.existsSync(dir))
      for (const f of fs.readdirSync(dir))
        if (/^(mirabelle|kante|fasertal|quetsch|salon-scheitel|lotrecht-bau)-/.test(f)) fails.push(`Datei assets/projekte/${f} noch vorhanden`);
    for (const d of ['quetsch', 'salon-scheitel', 'lotrecht-bau'])
      if (fs.existsSync(abs(`demo/${d}`))) fails.push(`Ordner demo/${d} noch vorhanden`);
    return fails;
  },

  demos() {
    const fails = [];
    if (!fs.existsSync(abs('demo'))) return fails;
    for (const p of loadProjects()) {
      const m = typeof p.link === 'string' && p.link.match(/^https:\/\/endr-it\.ch\/demo\/([^/]+)/);
      if (!m) continue;
      const file = `demo/${m[1]}/index.html`;
      if (!exists(file)) { fails.push(`${p.id}: ${file} fehlt`); continue; }
      const h = read(file);
      if (!h.includes('name="robots" content="noindex"')) fails.push(`${file}: noindex-Meta fehlt`);
      if (!h.includes('class="demo-band"')) fails.push(`${file}: demo-band fehlt`);
      if (!h.includes(BAND_TEXT)) fails.push(`${file}: Band-Text fehlt`);
      if (!/Fotos?:/.test(h)) fails.push(`${file}: Bildnachweis "Fotos:" fehlt`);
    }
    return fails;
  },

  noExternal() {
    const fails = [];
    const files = walk(abs('demo'), (f) => /\.(html|css)$/.test(f));
    const patterns = [
      /\bsrc\s*=\s*["']?(https?:)?\/\/([^/"'\s>)]+)/gi,
      /<link\b[^>]*\bhref\s*=\s*["']?(https?:)?\/\/([^/"'\s>)]+)/gi,
      /url\(\s*["']?(https?:)?\/\/([^/"'\s>)]+)/gi,
      /@import\s+(?:url\(\s*)?["']?(https?:)?\/\/([^/"'\s>)]+)/gi,
    ];
    for (const f of files) {
      const txt = fs.readFileSync(f, 'utf8');
      for (const re of patterns)
        for (const m of txt.matchAll(re)) {
          if (m[2].replace(/^www\./, '') === 'endr-it.ch') continue;
          fails.push(`${rel(f)}: externer Host ${m[2]}`);
        }
    }
    return fails;
  },

  noFormAction() {
    const fails = [];
    for (const f of walk(abs('demo'), (f) => f.endsWith('.html')))
      for (const m of fs.readFileSync(f, 'utf8').matchAll(/<form\b[^>]*\baction\s*=\s*["']?https?:/gi))
        fails.push(`${rel(f)}: ${m[0].slice(0, 60)}`);
    return fails;
  },

  sitemap() {
    const fails = [];
    if (read('sitemap.xml').includes('/demo/')) fails.push('sitemap.xml enthält /demo/');
    if (/Disallow:\s*\/demo/i.test(read('robots.txt'))) fails.push('robots.txt enthält Disallow: /demo');
    return fails;
  },

  counts() {
    const fails = [];
    const P = loadProjects();
    const web = P.filter((p) => p.category === 'web' && p.example === true && /^https:\/\/endr-it\.ch\/demo\//.test(p.link || '')).length;
    const social = P.filter((p) => p.category === 'social' && p.example === true).length;
    const it = P.filter((p) => p.category === 'it' && p.example === true).length;
    if (web !== 9) fails.push(`web-Demos mit Demo-Link: ${web}, erwartet 9`);
    if (social !== 1) fails.push(`social-Beispiele: ${social}, erwartet 1`);
    if (it !== 2) fails.push(`it-Beispiele: ${it}, erwartet 2`);
    return fails;
  },
  leistungsseiten() {
    const fails = [];
    const seen = {};
    const sitemap = read('sitemap.xml');
    for (const f of SEITEN) {
      if (!exists(f)) { fails.push(`${f} fehlt`); continue; }
      const html = read(f);
      const url = `https://endr-it.ch/${f}`;
      if (!html.includes(`<link rel="canonical" href="${url}">`)) fails.push(`${f}: canonical falsch`);
      if (!sitemap.includes(`<loc>${url}</loc>`)) fails.push(`${f}: fehlt in sitemap.xml`);
      if ((html.match(/<h1\b/g) || []).length !== 1) fails.push(`${f}: nicht genau eine h1`);
      if (/ß/.test(html)) fails.push(`${f}: enthält ß`);
      for (const [k, re] of [['title', /<title>([^<]+)/], ['description', /name="description" content="([^"]+)/]]) {
        const v = (html.match(re) || [])[1];
        if (!v) fails.push(`${f}: ${k} fehlt`);
        else if (seen[k + v]) fails.push(`${f}: ${k} wie in ${seen[k + v]}`);
        seen[k + v] = f;
      }
      for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) JSON.parse(m[1]);
      for (const m of html.matchAll(/(?:href|src|srcset)="((?!https?:|tel:|mailto:|#)[^"]+)"/g)) {
        const p = m[1].split('#')[0];
        if (!exists(p)) fails.push(`${f}: Datei fehlt ${p}`);
      }
      for (const von of ['index.html', 'projekte.html']) if (!read(von).includes(`href="${f}"`)) fails.push(`${von}: kein Link auf ${f}`);
    }
    return fails;
  },
  projekteHtml() {
    return vergleich().filter((v) => v.ist !== v.soll).map((v) => `${v.file}: Projektkarten veraltet, node tests/projekte-html.mjs ausführen`);
  },
  // Redesign 2026-12-16
  fontsLocal() {
    const css = read('css/style.css');
    const fails = [];
    for (const m of css.matchAll(/url\(["']?([^"')]+)["']?\)/g)) {
      const u = m[1];
      if (/^(data:|https?:)/.test(u)) { if (/^https?:/.test(u)) fails.push(`externe URL in style.css: ${u}`); continue; }
      if (!exists(path.join('css', u))) fails.push(`fehlt: ${u}`);
    }
    return fails;
  },
  noIntro() {
    return /id="intro"/.test(read('index.html')) ? ['index.html enthält noch das Vollbild-Intro'] : [];
  },
  faqSync() {
    const html = read('index.html');
    const items = (html.match(/<details class="faq__item"/g) || []).length;
    const ld = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]));
    const faq = ld.flatMap((d) => d['@graph'] || [d]).find((d) => d['@type'] === 'FAQPage');
    const q = faq ? faq.mainEntity.length : 0;
    if (!items) return ['keine <details class="faq__item"> gefunden'];
    return items === q ? [] : [`FAQ: ${items} Einträge, JSON-LD: ${q}`];
  },
  waLinks() {
    const n = (read('index.html').match(/\sdata-wa[\s>]/g) || []).length;
    return n >= 2 ? [] : [`nur ${n} WhatsApp-Links (data-wa) auf der Startseite`];
  },
  heroFallback() {
    const html = read('index.html');
    const fails = [];
    if (!/class="hero__canvas"/.test(html)) fails.push('kein hero__canvas');
    if (!/class="hero__poster"/.test(html)) fails.push('kein hero__poster (Fallback ohne WebGL/JS)');
    if (!exists('js/hero-field.js')) fails.push('js/hero-field.js fehlt');
    return fails;
  },
};

const args = process.argv.slice(2);
const oi = args.indexOf('--only');
const only = oi >= 0 ? args[oi + 1] : null;
if (only && !checks[only]) {
  console.error(`Unbekannter Check: ${only}. Verfügbar: ${Object.keys(checks).join(', ')}`);
  process.exit(2);
}
let failed = false;
for (const [name, fn] of Object.entries(checks)) {
  if (only && only !== name) continue;
  let fails;
  try { fails = fn(); } catch (e) { fails = [`Fehler: ${e.message}`]; }
  if (fails.length) { failed = true; for (const d of fails) console.log(`FAIL ${name}: ${d}`); }
  else console.log(`PASS ${name}`);
}
process.exit(failed ? 1 : 0);
