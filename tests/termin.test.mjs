import test from 'node:test';
import assert from 'node:assert/strict';
import { TERMINE } from '../lib/booking-config.js';
import { betreff, chf, freieZeiten, heute, ics, kalender, plusTage, tagStatus, wochentag, zeitenAm, zeitpunkt } from '../lib/anfrage.js';
import { mailIntern, mailKunde } from '../lib/mail.js';

// Nächster buchbarer Tag ab jetzt, damit die Tests an jedem Datum laufen
const tag = kalender().filter((t) => t.frei).at(-1).tag;
const basis = {
  leistungen: ['website-neu', 'seo'], ziele: ['kunden'], budget: 2500, modus: 'termin', datum: tag, zeit: freieZeiten(tag)[0],
  name: 'Anna Muster', email: 'anna@example.com', telefon: '', website: '', beschreibung: '', firma_fax: '',
};

test('Beträge in Schweizer Schreibweise', () => {
  assert.equal(chf(500), 'CHF 500.–');
  assert.equal(chf(2500), "CHF 2'500.–");
  assert.equal(chf(10000), "CHF 10'000+");
  assert.equal(chf(null), 'Budget noch offen');
});

test('Zürcher Zeit in Winter und Sommer, auch am Tag der Umstellung', () => {
  assert.equal(zeitpunkt('2027-01-07', '17:30').toISOString(), '2027-01-07T16:30:00.000Z');
  assert.equal(zeitpunkt('2027-07-07', '17:30').toISOString(), '2027-07-07T15:30:00.000Z');
  assert.equal(zeitpunkt('2027-03-28', '08:00').toISOString(), '2027-03-28T06:00:00.000Z');
  assert.equal(heute(new Date('2027-01-06T23:30:00Z')), '2027-01-07');
});

test('Freie Zeiten: Vorlauf, Sonntag, Sperrtage, 3 Wochen', () => {
  const jetzt = new Date('2026-12-24T09:30:00Z'); // 10:30 in Zürich
  assert.deepEqual(freieZeiten('2026-12-24', jetzt), ['17:30', '19:30']);
  assert.deepEqual(freieZeiten('2026-12-23', jetzt), []);
  assert.deepEqual(freieZeiten('2026-12-25', jetzt), []);
  assert.deepEqual(freieZeiten('2026-12-27', jetzt), []);
  assert.deepEqual(freieZeiten('2026-12-28', jetzt), TERMINE.zeiten[1]);
  assert.deepEqual(freieZeiten('2027-01-14', jetzt), TERMINE.zeiten[4]);
  assert.deepEqual(freieZeiten('2027-01-15', jetzt), []);
});

test('Tagesstatus: «ausgebucht» nur bei eingetragenen Terminen', () => {
  const jetzt = new Date('2026-12-24T09:30:00Z'), tag = '2027-01-05';
  assert.equal(tagStatus('2026-12-30', jetzt), 'zu');       // Mittwoch
  assert.equal(tagStatus('2026-12-25', jetzt), 'zu');       // Feiertag
  assert.equal(tagStatus('2026-12-23', jetzt), 'vorbei');
  assert.equal(tagStatus(tag, jetzt), 'frei');
  const vorher = TERMINE.vergeben[tag];
  try {
    TERMINE.vergeben[tag] = ['12:00'];
    assert.deepEqual(freieZeiten(tag, jetzt), ['18:30']);
    assert.equal(zeitenAm(tag, jetzt)[0].status, 'vergeben');
    TERMINE.vergeben[tag] = ['12:00', '18:30'];
    assert.equal(tagStatus(tag, jetzt), 'ausgebucht');
  } finally { if (vorher) TERMINE.vergeben[tag] = vorher; else delete TERMINE.vergeben[tag]; }
});

test('Kalender besteht an jedem Wochentag aus ganzen Wochen mit freiem Tag in der ersten', () => {
  for (let i = 0; i < 14; i++) {
    const t = kalender(zeitpunkt(plusTage('2027-02-01', i), '21:00'));
    assert.equal(t.length % 7, 0);
    assert.equal(wochentag(t[0].tag), 1);
    assert.ok(t.slice(0, 7).some((x) => x.frei));
  }
});

test('Betreff', () => {
  assert.equal(betreff({ ...basis, datum: '2027-01-07', zeit: '17:30' }), "[Termin] Anna Muster – CHF 2'500.– (07.01.2027, 17:30)");
  assert.equal(betreff({ ...basis, modus: 'anfrage' }), "[Anfrage] Anna Muster – CHF 2'500.–");
});

test('Kalenderdatei: UTC-Zeiten, CRLF, kurze Zeilen', () => {
  const d = ics({ ...basis, datum: '2027-01-07', zeit: '17:30' });
  assert.match(d, /DTSTART:20270107T163000Z\r\nDTEND:20270107T165000Z\r\n/);
  assert.match(d, /info@endr-it\.ch/);
  for (const z of d.split('\r\n')) assert.ok(Buffer.byteLength(z) <= 75, z);
});

test('E-Mails: HTML wird entschärft, Freitext geht nicht an den Kunden', () => {
  const a = { ...basis, name: '<b>x</b> Muster', beschreibung: '<script>alert(1)</script>' };
  assert.ok(!mailIntern(a).html.includes('<script>'));
  assert.ok(mailIntern(a).text.includes('<script>'));
  assert.ok(!mailKunde(a).text.includes('script'));
  assert.ok(mailKunde({ ...basis, name: 'boese.example/x Y' }).text.startsWith('Hallo,'));
});

/* ---------- Mail-Route: Der Versand an Resend wird abgefangen ---------- */
const { POST, OPTIONS } = await import('../api/termin-anfrage.js');
let gesendet = [], status = 200, ip = 0;
globalThis.fetch = async (url, opt) => {
  assert.match(String(url), /^https:\/\/api\.resend\.com\/emails/);
  gesendet.push(JSON.parse(opt.body));
  return Response.json(status === 200 ? { id: 'x' } : { name: 'validation_error', message: 'nein', statusCode: status }, { status });
};
const rufe = (daten, kopf = {}) => POST(new Request('https://termin.endr-it.ch/api/termin-anfrage', {
  method: 'POST', headers: { origin: 'https://endr-it.ch', 'x-real-ip': `10.0.0.${++ip}`, ...kopf },
  body: typeof daten === 'string' ? daten : JSON.stringify(daten),
}));
test.beforeEach(() => { gesendet = []; status = 200; process.env.RESEND_API_KEY = 're_test'; delete process.env.MAIL_FROM; });

test('Route: Mail geht an info@ mit Antwortadresse des Kunden', async () => {
  const r = await rufe(basis);
  assert.equal(r.status, 200);
  assert.equal(r.headers.get('access-control-allow-origin'), 'https://endr-it.ch');
  assert.equal(gesendet.length, 1);
  assert.equal([gesendet[0].to].flat()[0], 'info@endr-it.ch');
  assert.equal([gesendet[0].reply_to].flat()[0], 'anna@example.com');
  assert.ok(gesendet[0].html && gesendet[0].text);
});
test('Route: Bestätigung an den Kunden nur mit MAIL_FROM', async () => {
  process.env.MAIL_FROM = 'endrIT Solutions <termin@endr-it.ch>';
  await rufe({ ...basis, modus: 'anfrage', datum: null, zeit: null, budget: null });
  assert.equal(gesendet.length, 2);
  assert.equal([gesendet[1].to].flat()[0], 'anna@example.com');
});
test('Route: ungültige Angaben werden abgelehnt', async () => {
  for (const [daten, code] of [
    [{ ...basis, email: 'x' }, 422], [{ ...basis, leistungen: ['hack'] }, 422], [{ ...basis, budget: 1 }, 422],
    [{ ...basis, datum: '2020-01-06' }, 422], [{ ...basis, zeit: '03:00' }, 422], [{ ...basis, name: ' ' }, 422],
    ['kein json', 400], ['null', 422], ['x'.repeat(30000), 413],
  ]) assert.equal((await rufe(daten)).status, code);
  assert.equal((await rufe(basis, { origin: 'https://boese.example' })).status, 403);
  assert.equal(gesendet.length, 0);
});
test('Route: Zeilenumbruch im Namen landet nicht im Betreff', async () => {
  await rufe({ ...basis, name: 'Anna\r\nBcc: x@y.ch' });
  assert.ok(!/[\r\n]/.test(gesendet[0].subject));
});
test('Route: Honigtopf meldet Erfolg, verschickt aber nichts', async () => {
  assert.equal((await rufe({ ...basis, firma_fax: 'bot' })).status, 200);
  assert.equal(gesendet.length, 0);
});
test('Route: sechste Anfrage derselben IP wird gebremst', async () => {
  const codes = [];
  for (let i = 0; i < 6; i++) codes.push((await rufe(basis, { 'x-real-ip': '9.9.9.9' })).status);
  assert.deepEqual(codes, [200, 200, 200, 200, 200, 429]);
});
test('Route: Fehler von Resend und fehlender Schlüssel', async () => {
  status = 422;
  assert.equal((await rufe(basis)).status, 502);
  delete process.env.RESEND_API_KEY;
  assert.equal((await rufe(basis)).status, 500);
});
test('Route: Preflight', () => {
  const r = OPTIONS(new Request('https://termin.endr-it.ch/api/termin-anfrage', { method: 'OPTIONS', headers: { origin: 'https://endr-it.ch' } }));
  assert.equal(r.status, 204);
  assert.equal(r.headers.get('access-control-allow-headers'), 'Content-Type');
});

/* ---------- Kontaktformular der Startseite ---------- */
const { POST: kontaktPOST } = await import('../api/kontakt.js');
const kontakt = { thema: 'web', name: 'Anna Muster', email: 'anna@example.com', nachricht: 'Guten Tag\nIch brauche <b>Hilfe</b>.', sprache: 'de', firma_fax: '' };
const rufeKontakt = (daten, kopf = {}) => kontaktPOST(new Request('https://endrit-termin.vercel.app/api/kontakt', {
  method: 'POST', headers: { origin: 'https://endr-it.ch', 'x-real-ip': `10.0.1.${++ip}`, ...kopf }, body: JSON.stringify(daten),
}));
test('Kontakt: Mail an info@ und Bestätigung ohne fremden Text', async () => {
  process.env.MAIL_FROM = 'endrIT Solutions <termin@endr-it.ch>';
  assert.equal((await rufeKontakt(kontakt)).status, 200);
  assert.equal(gesendet.length, 2);
  const [intern, kunde] = gesendet;
  assert.equal([intern.to].flat()[0], 'info@endr-it.ch');
  assert.equal([intern.reply_to].flat()[0], 'anna@example.com');
  assert.match(intern.subject, /Website/);
  assert.ok(intern.text.includes('Ich brauche') && !intern.html.includes('<b>Hilfe</b>'));
  assert.equal([kunde.to].flat()[0], 'anna@example.com');
  assert.ok(!kunde.text.includes('Ich brauche') && !kunde.html.includes('Ich brauche'));
});
test('Kontakt: Bestätigung auf Englisch', async () => {
  process.env.MAIL_FROM = 'endrIT Solutions <termin@endr-it.ch>';
  await rufeKontakt({ ...kontakt, sprache: 'en' });
  assert.match(gesendet[1].text, /^Hi Anna/);
});
test('Kontakt: ungültige Angaben, fremde Herkunft und Honigtopf', async () => {
  for (const daten of [{ ...kontakt, email: 'x' }, { ...kontakt, thema: 'hack' }, { ...kontakt, name: ' ' }, { ...kontakt, nachricht: ' ' }, { ...kontakt, nachricht: 'x'.repeat(5001) }])
    assert.equal((await rufeKontakt(daten)).status, 422);
  assert.equal((await rufeKontakt(kontakt, { origin: 'https://boese.example' })).status, 403);
  assert.equal((await rufeKontakt({ ...kontakt, firma_fax: 'bot' })).status, 200);
  assert.equal(gesendet.length, 0);
});

test('Subdomain: Startseite wird umgeschrieben, andere Seiten gehen zur Hauptdomain', async () => {
  const { default: mw } = await import('../middleware.js');
  const r = mw(new Request('https://termin.endr-it.ch/'));
  assert.equal(r.headers.get('x-middleware-rewrite'), 'https://termin.endr-it.ch/termin/index.html');
  assert.equal(mw(new Request('https://termin.endr-it.ch/projekte.html')).headers.get('location'), 'https://endr-it.ch/projekte.html');
});
