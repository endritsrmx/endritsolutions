/* Schreibt die Projekte aus js/projects.js als fertige Karten in projekte.html und index.html,
   damit Suchmaschinen sie auch ohne JavaScript lesen. Nach jeder Änderung an js/projects.js ausführen:
     node tests/projekte-html.mjs            schreiben
     node tests/projekte-html.mjs --pruefen  nur vergleichen
   Aufbau wie card() in js/site.js und layout() in js/portfolio.js. */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CAT = { web: 'Website', it: 'IT-Support', social: 'Social Media' };
const esc = (v) => String(v).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

function inner(p, pad) {
  return [
    `<figure class="card__media"><img src="${p.cover}" alt="${esc((p.alt && p.alt[0]) || p.title)}" width="1600" height="1200" loading="lazy" decoding="async">${p.example ? '<span class="card__tag">Konzept</span>' : ''}</figure>`,
    `<div class="card__cap"><h3 class="card__title">${esc(p.title)}</h3><p class="card__meta">${CAT[p.category]}, ${p.year}</p></div>`,
    `<p class="card__sum">${esc(p.summary)}</p>`,
  ].map((l) => pad + l).join('\n');
}
function layout(list) {
  const ROWS = [['is-wide', 'is-mid'], ['', '', ''], ['is-mid', 'is-wide'], ['', '', '']];
  const out = []; let r = 0, i = 0;
  while (i < list.length) {
    let row = ROWS[r % ROWS.length];
    const left = list.length - i;
    if (left < row.length) row = left === 1 ? ['is-full'] : ['is-wide', 'is-mid'];
    else if (row.length === 3 && left === 4) row = ['is-mid', 'is-wide'];
    row.forEach((c) => { if (i < list.length) out.push([list[i++], c]); });
    r++;
  }
  return out;
}

/* Liefert [{ file, soll, ist }] */
export function vergleich() {
  const ctx = { window: {} };
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'js/projects.js'), 'utf8'), ctx);
  const P = ctx.window.PROJECTS;
  const grid = layout(P).map(([p, c]) =>
    `      <li${c ? ` class="${c}"` : ''}><div class="card"><button class="card__btn" type="button" data-id="${p.id}" aria-haspopup="dialog">\n${inner(p, '        ')}\n      </button></div></li>`).join('\n');
  const teaser = [...P].sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0)).slice(0, 3).map((p) =>
    `          <a class="card" href="projekte.html#${p.id}">\n${inner(p, '            ')}\n          </a>`).join('\n');
  return [['projekte.html', 'ul', 'grid', grid, '    '], ['index.html', 'div', 'workTeaser', teaser, '        ']].map(([file, tag, id, html, pad]) => {
    const ist = fs.readFileSync(path.join(ROOT, file), 'utf8');
    // Ende des Blocks: schliessendes Tag auf der Einrückung des Containers (oder leerer Container)
    const start = ist.match(new RegExp(`<${tag} class="[^"]*" id="${id}"[^>]*>`));
    if (!start) throw new Error(`${file}: #${id} nicht gefunden`);
    const a = start.index + start[0].length;
    const leer = ist.startsWith(`</${tag}>`, a);
    const b = leer ? a : ist.indexOf(`\n${pad}</${tag}>`, a);
    if (b < 0) throw new Error(`${file}: Ende von #${id} nicht gefunden`);
    const rest = leer ? `\n${pad}` + ist.slice(b) : ist.slice(b);
    return { file, ist, soll: ist.slice(0, a) + '\n' + html + rest };
  });
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  for (const { file, ist, soll } of vergleich()) {
    if (ist === soll) console.log(`${file}: aktuell`);
    else if (process.argv.includes('--pruefen')) { console.log(`${file}: veraltet`); process.exitCode = 1; }
    else { fs.writeFileSync(path.join(ROOT, file), soll); console.log(`${file}: geschrieben`); }
  }
}
