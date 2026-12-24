/* Termin- & Anfrageformular. Inhalte, Zeiten und Versandweg stehen in /lib/booking-config.js */
import { BUDGETS, BUDGET_START, KONTAKT, LEISTUNGEN, VERSAND_URL, ZIELE } from '../lib/booking-config.js';
import {
  auswahlZeilen, betreff, chf, datumKurz, datumLang, freieZeiten, ics, kalender, kontaktZeilen, monatJahr, monatKurz, vorname, zeitenAm,
} from '../lib/anfrage.js';

const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const form = $('#formular'), meldung = $('#meldung'), weiter = $('#weiter'), zurueck = $('#zurueck');
const zustand = { leistungen: [], ziele: [], budget: BUDGET_START, modus: null, datum: null, zeit: null };
let schritt = 0, fertig = false, sendet = false;

/* ---------- Ablauf ---------- */
// Ohne Termin fällt der Schritt «Tag & Uhrzeit» weg
const ablauf = () => ['leistungen', 'ziele', 'budget', 'modus', ...(zustand.modus === 'anfrage' ? [] : ['termin']), 'kontakt'];
const pruefung = {
  leistungen: () => zustand.leistungen.length ? '' : 'Wähle mindestens eine Option aus.',
  ziele: () => zustand.ziele.length ? '' : 'Wähle mindestens eine Option aus.',
  budget: () => '',
  modus: () => zustand.modus ? '' : 'Wähle aus, wie du weitermachen möchtest.',
  termin: () => {
    if (!zustand.datum) return 'Wähle zuerst einen Tag aus.';
    if (!zustand.zeit) return 'Wähle noch eine Uhrzeit aus.';
    return freieZeiten(zustand.datum).includes(zustand.zeit) ? '' : 'Diese Zeit ist inzwischen vorbei. Wähle bitte eine andere.';
  },
  kontakt: () => '',
};

function zeige(neu, { fokus = true } = {}) {
  const richtung = neu < schritt ? -1 : 1;
  schritt = neu;
  const namen = ablauf(), name = namen[schritt];
  if (name === 'termin') zeichneTage();
  if (name === 'kontakt') zeichneKontakt();
  $$('[data-schritt]').forEach((s) => {
    s.hidden = s.dataset.schritt !== name;
    s.style.setProperty('--von', `${richtung * 12}px`);
  });
  $('#balken').style.transform = `scaleX(${(schritt + 1) / namen.length})`;
  $('#stand').textContent = `Schritt ${schritt + 1} von ${namen.length}`;
  zurueck.hidden = schritt === 0;
  weiter.textContent = name !== 'kontakt' ? 'Weiter' : zustand.modus === 'termin' ? 'Termin verbindlich anfragen' : 'Anfrage absenden';
  meldung.textContent = '';
  if (fokus) {
    scrollTo(0, 0);
    $(`#h-${name}`).focus({ preventScroll: true });
  }
}
// Jeder Schritt ist ein Verlaufseintrag, damit auch die Zurück-Geste am Handy funktioniert
function vor() {
  const naechster = schritt + 1;
  history.pushState({ schritt: naechster }, '');
  zeige(naechster);
}
zurueck.addEventListener('click', () => history.back());
addEventListener('popstate', (e) => {
  if (fertig) return;
  // Nie weiter springen als bis zum ersten unvollständigen Schritt
  const ziel = Math.min(e.state?.schritt ?? 0, ablauf().length - 1);
  const offen = ablauf().findIndex((n, i) => i < ziel && pruefung[n]());
  zeige(offen === -1 ? ziel : offen);
});

form.addEventListener('submit', (e) => {
  e.preventDefault();
  if (sendet) return;
  const name = ablauf()[schritt];
  if (name === 'kontakt') { absenden(); return; }
  meldung.textContent = pruefung[name]();
  if (!meldung.textContent) vor();
});

/* ---------- Schritt 1 und 2: Mehrfachauswahl ---------- */
function mehrfach(ziel, liste, feld) {
  for (const { id, text } of liste) {
    const l = document.createElement('label');
    l.className = 't-option';
    l.innerHTML = '<input type="checkbox"><i aria-hidden="true"></i><span></span>';
    l.querySelector('span').textContent = text;
    const box = l.querySelector('input');
    box.name = feld; box.value = id;
    box.addEventListener('change', () => {
      zustand[feld] = $$(`input[name="${feld}"]:checked`).map((x) => x.value);
      meldung.textContent = '';
    });
    ziel.append(l);
  }
}
mehrfach($('#leistungen'), LEISTUNGEN, 'leistungen');
mehrfach($('#ziele'), ZIELE, 'ziele');

/* ---------- Schritt 3: Budget ---------- */
// Der Regler läuft stufenlos mit dem Finger, die Anzeige springt in sauberen Schritten, beim Loslassen rastet er ein
const regler = $('#budget'), offen = $('#budget-offen'), max = BUDGETS.length - 1;
regler.min = 0; regler.max = max; regler.step = 0.01;
regler.value = BUDGETS.indexOf(BUDGET_START);
const stufe = () => Math.round(regler.value);
function zeichneBudget() {
  const betrag = BUDGETS[stufe()];
  zustand.budget = offen.checked ? null : betrag;
  $('#budget-wert').textContent = chf(betrag);
  regler.setAttribute('aria-valuetext', betrag === BUDGETS[max] ? `${betrag} Franken oder mehr` : `${betrag} Franken`);
  regler.style.setProperty('--p', regler.value / max);
  regler.disabled = offen.checked;
  $('#budget-box').classList.toggle('ist-aus', offen.checked);
}
regler.addEventListener('input', zeichneBudget);
regler.addEventListener('change', () => { regler.value = stufe(); zeichneBudget(); });
regler.addEventListener('keydown', (e) => {
  const i = stufe();
  const neu = { ArrowRight: i + 1, ArrowUp: i + 1, ArrowLeft: i - 1, ArrowDown: i - 1, PageUp: i + 4, PageDown: i - 4, Home: 0, End: max }[e.key];
  if (neu === undefined) return;
  e.preventDefault();
  regler.value = Math.min(max, Math.max(0, neu));
  zeichneBudget();
});
offen.addEventListener('change', zeichneBudget);

/* ---------- Schritt 4: Termin oder Anfrage ---------- */
$$('input[name="modus"]').forEach((r) => r.addEventListener('change', () => {
  zustand.modus = r.value;
  meldung.textContent = '';
  const n = ablauf().length;
  $('#stand').textContent = `Schritt ${schritt + 1} von ${n}`;
  $('#balken').style.transform = `scaleX(${(schritt + 1) / n})`;
}));
$('#ohne-termin').addEventListener('click', () => {
  zustand.modus = 'anfrage';
  $('input[name="modus"][value="anfrage"]').checked = true;
  // «Kontakt» rückt an die Stelle des Termin-Schritts
  zeige(ablauf().indexOf('kontakt'));
});

/* ---------- Schritt 5: Tag und Uhrzeit ---------- */
function knopf(text, gewaehlt, klick) {
  const b = document.createElement('button');
  b.type = 'button'; b.textContent = text;
  b.setAttribute('aria-pressed', gewaehlt);
  b.addEventListener('click', klick);
  return b;
}
function zeichneTage() {
  const tage = kalender();
  if (zustand.datum && !freieZeiten(zustand.datum).length) zustand.datum = zustand.zeit = null;
  const monate = [...new Set(tage.map((t) => monatJahr(t.tag)))];
  $('#monat').textContent = monate.length > 1 ? `${monate[0]} bis ${monate.at(-1)}` : monate[0];
  $('#tage').replaceChildren(...tage.map(({ tag, frei, status, heute }, i) => {
    const b = knopf('', tag === zustand.datum, () => {
      if (zustand.datum !== tag) zustand.zeit = null;
      zustand.datum = tag;
      meldung.textContent = '';
      $$('#tage button').forEach((x) => x.setAttribute('aria-pressed', x === b));
      zeichneZeiten();
      $('#zeit-box').scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    });
    const nr = Number(tag.slice(8));
    b.append(String(nr));
    if (nr === 1 || i === 0) { const m = document.createElement('small'); m.textContent = monatKurz(tag); b.append(m); }
    b.disabled = !frei;
    if (heute) b.setAttribute('aria-current', 'date');
    b.dataset.status = status;
    const zusatz = { zu: ', nicht verfügbar', ausgebucht: ', ausgebucht' }[status] ?? '';
    b.setAttribute('aria-label', datumLang(tag) + zusatz);
    b.title = zusatz ? zusatz[2].toUpperCase() + zusatz.slice(3) : '';
    return b;
  }));
  $('#legende-zu').hidden = !tage.some((t) => t.status === 'zu');
  $('#legende-voll').hidden = !tage.some((t) => t.status === 'ausgebucht');
  zeichneZeiten();
}
function zeichneZeiten() {
  $('#zeit-box').hidden = !zustand.datum;
  if (!zustand.datum) return;
  const frei = freieZeiten(zustand.datum);
  if (!frei.includes(zustand.zeit)) zustand.zeit = null;
  $('#tag-text').textContent = datumLang(zustand.datum);
  $('#zeiten').replaceChildren(...zeitenAm(zustand.datum).map(({ zeit: z, status }) => {
    const b = knopf(z, z === zustand.zeit, () => {
      zustand.zeit = z;
      meldung.textContent = '';
      $$('#zeiten button').forEach((x) => x.setAttribute('aria-pressed', x === b));
    });
    b.disabled = status !== 'frei';
    b.dataset.status = status;
    if (status === 'vergeben') { const s = document.createElement('small'); s.textContent = 'Ausgebucht'; b.append(s); }
    return b;
  }));
}

/* ---------- Schritt 6: Kontakt ---------- */
function liste(dl, zeilen) {
  dl.replaceChildren(...zeilen.map(([k, v]) => {
    const div = document.createElement('div'), dt = document.createElement('dt'), dd = document.createElement('dd');
    dt.textContent = k; dd.textContent = v; div.append(dt, dd);
    return div;
  }));
}
function zeichneKontakt() {
  liste($('#uebersicht'), auswahlZeilen(zustand));
  $('#tel-hinweis').textContent = zustand.modus === 'termin' ? 'empfohlen' : 'optional';
}
function feldfehler(id, text) {
  const f = $(`#${id}`);
  $(`#f-${id}`).textContent = text;
  if (text) f.setAttribute('aria-invalid', 'true'); else f.removeAttribute('aria-invalid');
}
const MAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const feldpruefung = {
  name: (v) => v.length >= 2 ? '' : 'Gib deinen Namen ein.',
  email: (v) => MAIL.test(v) ? '' : v ? 'Diese E-Mail-Adresse ist unvollständig.' : 'Gib deine E-Mail-Adresse ein.',
};
for (const id of ['name', 'email']) $(`#${id}`).addEventListener('input', (e) => {
  if (e.target.hasAttribute('aria-invalid')) feldfehler(id, feldpruefung[id](e.target.value.trim()));
});

/* ---------- Versand ---------- */
async function senden(a) {
  let url = VERSAND_URL, daten = a;
  if (!url) {
    // FormSubmit: gleiche Angaben als Tabelle, ohne Captcha. Die Eingangsbestätigung an den Kunden gibt es erst über die eigene Route.
    url = `https://formsubmit.co/ajax/${KONTAKT.mail}`;
    daten = {
      ...Object.fromEntries([...auswahlZeilen(a), ...kontaktZeilen(a)].filter(([k]) => k !== 'E-Mail')),
      email: a.email, _replyto: a.email, _subject: betreff(a), _template: 'table', _captcha: 'false', _honey: a.firma_fax,
    };
  }
  const antwort = await fetch(url, {
    method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(daten),
    // FormSubmit braucht oft 30 bis 60 Sekunden für die Antwort. keepalive: läuft weiter, auch wenn die Seite geschlossen wird
    keepalive: true, signal: AbortSignal.timeout(VERSAND_URL ? 30000 : 90000),
  });
  const json = await antwort.json().catch(() => ({}));
  const ok = antwort.ok && String(json.success ?? json.ok) === 'true';
  if (!ok) throw Object.assign(new Error('Versand'), { status: antwort.status, code: json.fehler });
}
function fehlertext(err) {
  if (err.name === 'TimeoutError') return ['ich habe noch keine Bestätigung für deine Anfrage.', 'Der Mail-Dienst antwortet nicht. Vielleicht ist sie trotzdem angekommen. Schick sie mir zur Sicherheit per WhatsApp, der Text ist schon ausgefüllt.'];
  if (err.status === 429) return ['das waren gerade viele Anfragen.', 'Warte ein paar Minuten und sende dann nochmals, oder schick mir die Anfrage per WhatsApp.'];
  return ['deine Anfrage konnte nicht gesendet werden.', 'Versuch es nochmals oder schick sie mir per WhatsApp, der Text ist schon ausgefüllt.'];
}
async function absenden() {
  const wert = (id) => $(`#${id}`).value.trim();
  const fehler = ['name', 'email'].filter((id) => { const t = feldpruefung[id](wert(id)); feldfehler(id, t); return t; });
  meldung.textContent = '';
  if (fehler.length) { $(`#${fehler[0]}`).focus(); return; }
  if (zustand.modus === 'termin' && pruefung.termin()) { meldung.textContent = pruefung.termin(); return; }

  const a = {
    ...zustand,
    datum: zustand.modus === 'termin' ? zustand.datum : null,
    zeit: zustand.modus === 'termin' ? zustand.zeit : null,
    ...Object.fromEntries(['name', 'email', 'telefon', 'website', 'beschreibung', 'firma_fax'].map((id) => [id, wert(id)])),
  };
  uebermitteln(a);
}

/* ---------- Schritt 7: Übersicht erscheint sofort, das Senden läuft im Hintergrund ---------- */
let anfrage = null;
function status(titel, text, { laeuft = false, fehler = false } = {}) {
  $('#h-danke').textContent = titel;
  $('#danke-text').textContent = text;
  $('#laeuft').hidden = !laeuft;
  $('#rettung').hidden = !fehler;
}
async function uebermitteln(a) {
  if (sendet) return;
  anfrage = a; sendet = true; fertig = true;
  const name = vorname(a.name), termin = a.modus === 'termin';
  status(`Danke ${name}, deine Anfrage ist unterwegs.`, VERSAND_URL
    ? 'Die Übermittlung läuft, das dauert nur einen Moment.'
    : 'Die Übermittlung läuft und kann bis zu einer Minute dauern. Lass die Seite so lange offen.', { laeuft: true });
  zeigeUebersicht(a);
  try {
    await senden(a);
    status(`Danke ${name}, ich habe deine Anfrage erhalten und melde mich in Kürze bei dir.`, termin
      ? `Dein Wunschtermin: ${datumLang(a.datum)}, ${a.zeit}\u00a0Uhr. Er gilt, sobald ich ihn dir bestätigt habe.`
      : 'Meistens dauert das nur ein paar Minuten.');
  } catch (err) {
    if (err.code === 'termin') { zurueckZumTermin(); return; }
    const [titel, text] = fehlertext(err);
    const zeilen = [...auswahlZeilen(a), ...kontaktZeilen(a)].map(([k, v]) => `${k}: ${v}`).join('\n');
    $('#per-whatsapp').href = `${KONTAKT.whatsapp}?text=${encodeURIComponent(`Hallo Endrit, hier ist meine Anfrage:\n\n${zeilen}`)}`;
    status(`${name}, ${titel}`, text, { fehler: true });
  } finally { sendet = false; }
}
function zeigeUebersicht(a) {
  form.hidden = true;
  $('.t-steps').hidden = true;
  $('#balken').style.transform = 'scaleX(1)';
  liste($('#danke-liste'), [...auswahlZeilen(a), ...kontaktZeilen(a)]);
  $('#ics').hidden = a.modus !== 'termin';
  $('#danke').hidden = false;
  scrollTo(0, 0);
  $('#h-danke').focus({ preventScroll: true });
}
function zurueckZumTermin() {
  fertig = false;
  $('#danke').hidden = true; form.hidden = false; $('.t-steps').hidden = false;
  zustand.zeit = null;
  zeige(ablauf().indexOf('termin'));
  history.replaceState({ schritt }, '');
  meldung.textContent = 'Diese Zeit ist nicht mehr frei. Wähle bitte eine andere.';
}
$('#nochmals').addEventListener('click', () => uebermitteln(anfrage));
$('#ics').addEventListener('click', () => {
  const url = URL.createObjectURL(new Blob([ics(anfrage)], { type: 'text/calendar;charset=utf-8' }));
  Object.assign(document.createElement('a'), { href: url, download: `endrit-termin-${datumKurz(anfrage.datum)}.ics` }).click();
  setTimeout(() => URL.revokeObjectURL(url), 10000);
});

/* ---------- Start ---------- */
form.reset();   // Browser stellen beim Neuladen sonst alte Haken wieder her
regler.value = BUDGETS.indexOf(BUDGET_START);
zeichneBudget();
history.replaceState({ schritt: 0 }, '');
form.hidden = false;
zeige(0, { fokus: false });
