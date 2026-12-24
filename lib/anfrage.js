/* Reine Funktionen für Termine, Texte und Kalenderdatei. Läuft im Browser und auf dem Server. */
import { BUDGETS, KONTAKT, LEISTUNGEN, TERMINE, ZIELE } from './booking-config.js';

/* ---------- Text ---------- */
export function chf(betrag) {
  if (betrag == null) return 'Budget noch offen';
  const zahl = String(betrag).replace(/\B(?=(\d{3})+$)/g, "'");
  return betrag >= BUDGETS[BUDGETS.length - 1] ? `CHF ${zahl}+` : `CHF ${zahl}.–`;
}
export const vorname = (name) => name.trim().split(/\s+/)[0] || '';
const texte = (liste, ids) => liste.filter((x) => ids.includes(x.id)).map((x) => x.text);
export const leistungsTexte = (ids) => texte(LEISTUNGEN, ids);
export const zielTexte = (ids) => texte(ZIELE, ids);

/* ---------- Datum: Tage sind Text im Format JJJJ-MM-TT ---------- */
const alsUtc = (tag) => new Date(`${tag}T00:00:00Z`);
export const plusTage = (tag, n) => new Date(alsUtc(tag).getTime() + n * 864e5).toISOString().slice(0, 10);
export const wochentag = (tag) => alsUtc(tag).getUTCDay() || 7;
const format = (tag, opt) => new Intl.DateTimeFormat('de-CH', { timeZone: 'UTC', ...opt }).format(alsUtc(tag));
export const datumLang = (tag) => format(tag, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
export const monatJahr = (tag) => format(tag, { month: 'long', year: 'numeric' });
export const monatKurz = (tag) => format(tag, { month: 'short' }).replace('.', '');
export const datumKurz = (tag) => tag.split('-').reverse().join('.');

function zuerichTeile(zeitpunkt) {
  const t = {};
  for (const { type, value } of new Intl.DateTimeFormat('en-GB', {
    timeZone: TERMINE.zeitzone, year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23',
  }).formatToParts(zeitpunkt)) t[type] = value;
  return t;
}
export function heute(jetzt = new Date()) {
  const t = zuerichTeile(jetzt);
  return `${t.year}-${t.month}-${t.day}`;
}
/* Ortszeit Zürich in einen echten Zeitpunkt umrechnen (Sommer- und Winterzeit) */
export function zeitpunkt(tag, zeit) {
  const roh = Date.parse(`${tag}T${zeit}:00Z`);
  const t = zuerichTeile(new Date(roh));
  const versatz = Date.parse(`${t.year}-${t.month}-${t.day}T${t.hour}:${t.minute}:${t.second}Z`) - roh;
  return new Date(roh - versatz);
}

/* ---------- Freie Tage und Zeiten ---------- */
/* Alle Gesprächszeiten eines Tages mit Status: frei, vergeben oder vorbei */
export function zeitenAm(tag, jetzt = new Date()) {
  const start = heute(jetzt);
  if (tag < start || tag > plusTage(start, TERMINE.tageVoraus) || TERMINE.gesperrt.includes(tag)) return [];
  const frueh = jetzt.getTime() + TERMINE.vorlaufStunden * 36e5;
  return (TERMINE.zeiten[wochentag(tag)] ?? []).map((zeit) => ({
    zeit,
    status: zeitpunkt(tag, zeit).getTime() < frueh ? 'vorbei' : TERMINE.vergeben[tag]?.includes(zeit) ? 'vergeben' : 'frei',
  }));
}
export const freieZeiten = (tag, jetzt) => zeitenAm(tag, jetzt).filter((z) => z.status === 'frei').map((z) => z.zeit);
/* frei, ausgebucht (nur bei echten Terminen), zu (keine Gespräche) oder vorbei */
export function tagStatus(tag, jetzt = new Date()) {
  const start = heute(jetzt), zeiten = zeitenAm(tag, jetzt);
  if (tag < start || tag > plusTage(start, TERMINE.tageVoraus)) return 'vorbei';
  if (zeiten.some((z) => z.status === 'frei')) return 'frei';
  if (zeiten.some((z) => z.status === 'vergeben')) return 'ausgebucht';
  return zeiten.length ? 'vorbei' : 'zu';
}
/* Ganze Wochen von Montag bis Sonntag, damit das Raster immer aufgeht */
export function kalender(jetzt = new Date()) {
  const start = heute(jetzt), ende = plusTage(start, TERMINE.tageVoraus);
  const tage = [];
  for (let tag = plusTage(start, 1 - wochentag(start)); tag <= ende || wochentag(tag) !== 1; tag = plusTage(tag, 1))
    tage.push({ tag, frei: tagStatus(tag, jetzt) === 'frei', status: tagStatus(tag, jetzt), heute: tag === start });
  // Vergangene Woche am Anfang weglassen (z. B. am Samstagabend oder Sonntag)
  return tage.slice(0, 7).some((t) => t.frei) ? tage : tage.slice(7);
}

/* ---------- Betreff und Übersicht ---------- */
export function betreff(a) {
  const name = a.name.replace(/\s+/g, ' ').trim();
  return a.modus === 'termin'
    ? `[Termin] ${name} – ${chf(a.budget)} (${datumKurz(a.datum)}, ${a.zeit})`
    : `[Anfrage] ${name} – ${chf(a.budget)}`;
}
export function auswahlZeilen(a) {
  const z = [['Leistungen', leistungsTexte(a.leistungen).join(', ')], ['Ziele', zielTexte(a.ziele).join(', ')], ['Budget', chf(a.budget)]];
  z.push(a.modus === 'termin' ? ['Termin', `${datumLang(a.datum)}, ${a.zeit}\u00a0Uhr`] : ['Weiter mit', 'Anfrage ohne Termin']);
  return z;
}
export function kontaktZeilen(a) {
  return [['Name', a.name], ['E-Mail', a.email], ['Telefon', a.telefon], ['Website', a.website], ['Beschreibung', a.beschreibung]]
    .filter(([, wert]) => wert);
}

/* ---------- Kalenderdatei ---------- */
const icsText = (s) => s.replace(/\\/g, '\\\\').replace(/\r?\n/g, '\\n').replace(/([,;])/g, '\\$1');
const icsZeit = (d) => d.toISOString().replace(/[-:]|\.\d{3}/g, '');
/* Zeilen dürfen höchstens 75 Bytes lang sein (RFC 5545) */
function falten(zeile) {
  const enc = new TextEncoder();
  let aus = '', laenge = 0;
  for (const c of zeile) {
    const b = enc.encode(c).length;
    if (laenge + b > 74) { aus += '\r\n '; laenge = 1; }
    aus += c; laenge += b;
  }
  return aus;
}
export function ics(a, jetzt = new Date()) {
  const von = zeitpunkt(a.datum, a.zeit), bis = new Date(von.getTime() + TERMINE.dauerMinuten * 6e4);
  return [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//endrIT Solutions//Termin//DE', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${icsZeit(von)}-${icsZeit(jetzt)}@endr-it.ch`,
    `DTSTAMP:${icsZeit(jetzt)}`, `DTSTART:${icsZeit(von)}`, `DTEND:${icsZeit(bis)}`,
    'STATUS:TENTATIVE',
    `SUMMARY:${icsText('Erstgespräch mit endrIT Solutions')}`,
    `DESCRIPTION:${icsText(`Kostenloses Erstgespräch per Telefon oder Video-Call.\nThemen: ${leistungsTexte(a.leistungen).join(', ')}\nKontakt: ${KONTAKT.mail}, WhatsApp +41 79 799 36 24`)}`,
    `LOCATION:${icsText('Telefon oder Video-Call')}`,
    `ORGANIZER;CN=endrIT Solutions:mailto:${KONTAKT.mail}`,
    'END:VEVENT', 'END:VCALENDAR', '',
  ].map(falten).join('\r\n');
}
