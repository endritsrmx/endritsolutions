/* POST /api/termin-anfrage – prüft die Angaben und verschickt sie mit Resend.
   Umgebungsvariablen (Vercel → Settings → Environment Variables):
     RESEND_API_KEY   Pflicht
     MAIL_FROM        z. B. «endrIT Solutions <termin@endr-it.ch>». Erst setzen, wenn endr-it.ch bei Resend
                      verifiziert ist. Ohne diese Variable bekommt der Kunde keine Bestätigungsmail. */
import { Resend } from 'resend';
import { KONTAKT } from '../lib/booking-config.js';
import { betreff } from '../lib/anfrage.js';
import { mailIntern, mailKunde } from '../lib/mail.js';
import { anfrageSchema } from '../lib/schema.js';

const HERKUNFT = ['https://endr-it.ch', 'https://www.endr-it.ch', 'https://termin.endr-it.ch'];
const MAX_BYTES = 20_000;

/* Höchstens 5 Anfragen in 10 Minuten pro IP. Zählt pro Server-Instanz: bremst Bots, ist aber keine harte Grenze. */
const LIMIT = 5, FENSTER = 10 * 60_000;
const treffer = new Map();
function zuViele(ip, jetzt = Date.now()) {
  for (const [k, v] of treffer) if (jetzt - v.at(-1) > FENSTER) treffer.delete(k);
  const liste = (treffer.get(ip) ?? []).filter((t) => jetzt - t < FENSTER);
  if (liste.length >= LIMIT) return true;
  treffer.set(ip, [...liste, jetzt]);
  return false;
}

function erlaubt(request) {
  const origin = request.headers.get('origin');
  // Eigene Herkunft (auch Vercel-Vorschau) oder eine der bekannten Adressen
  return origin && (HERKUNFT.includes(origin) || origin === new URL(request.url).origin) ? origin : null;
}
const kopf = (origin) => ({
  Vary: 'Origin', 'Cache-Control': 'no-store',
  ...(origin && { 'Access-Control-Allow-Origin': origin, 'Access-Control-Allow-Methods': 'POST', 'Access-Control-Allow-Headers': 'Content-Type' }),
});

export function OPTIONS(request) {
  return new Response(null, { status: 204, headers: kopf(erlaubt(request)) });
}

export async function POST(request) {
  const origin = erlaubt(request);
  const antwort = (status, daten) => Response.json(daten, { status, headers: kopf(origin) });
  if (!origin) return antwort(403, { ok: false, fehler: 'herkunft' });

  const ip = request.headers.get('x-real-ip') ?? request.headers.get('x-forwarded-for')?.split(',')[0].trim() ?? 'unbekannt';
  if (zuViele(ip)) return antwort(429, { ok: false, fehler: 'limit' });

  const roh = await request.text();
  if (roh.length > MAX_BYTES) return antwort(413, { ok: false, fehler: 'gross' });
  let daten;
  try { daten = JSON.parse(roh); } catch { return antwort(400, { ok: false, fehler: 'format' }); }
  // Honigtopf: Bots sehen einen Erfolg, verschickt wird nichts
  if (daten?.firma_fax) return antwort(200, { ok: true });

  const geprueft = anfrageSchema.safeParse(daten);
  if (!geprueft.success) {
    const feld = String(geprueft.error.issues[0].path[0] ?? 'format');
    return antwort(422, { ok: false, fehler: feld });
  }
  const a = geprueft.data;

  if (!process.env.RESEND_API_KEY) {
    console.error('RESEND_API_KEY fehlt');
    return antwort(500, { ok: false, fehler: 'einrichtung' });
  }
  const resend = new Resend(process.env.RESEND_API_KEY);
  const from = process.env.MAIL_FROM;
  try {
    const { error } = await resend.emails.send({
      from: from || 'endrIT Solutions <onboarding@resend.dev>',
      to: KONTAKT.mail, replyTo: a.email, subject: betreff(a), ...mailIntern(a),
    });
    if (error) throw new Error(`${error.name}: ${error.message}`);
  } catch (err) {
    console.error('Versand fehlgeschlagen:', err.message);
    return antwort(502, { ok: false, fehler: 'versand' });
  }
  // Die Anfrage ist angekommen: Klappt nur die Bestätigung nicht, bleibt es für den Kunden ein Erfolg
  if (from) {
    try {
      const { error } = await resend.emails.send({ from, to: a.email, replyTo: KONTAKT.mail, ...mailKunde(a) });
      if (error) console.error('Bestätigung nicht verschickt:', error.name);
    } catch (err) { console.error('Bestätigung nicht verschickt:', err.message); }
  }
  return antwort(200, { ok: true });
}
