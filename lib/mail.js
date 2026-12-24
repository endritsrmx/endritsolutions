/* Aufbau der E-Mails (nur Server) */
import { KONTAKT } from './booking-config.js';
import { auswahlZeilen, datumLang, kontaktZeilen, vorname } from './anfrage.js';
import { THEMEN } from './schema.js';

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const rahmen = (inhalt) => `<!doctype html><html lang="de-CH"><body style="margin:0;background:#F2F4F4;color:#14102A;font-family:Helvetica,Arial,sans-serif;font-size:16px;line-height:1.5">
<div style="max-width:600px;margin:0 auto;padding:32px 20px"><p style="margin:0 0 28px;font-weight:bold;color:#3E02B0">endrIT Solutions</p>${inhalt}</div></body></html>`;
const tabelle = (zeilen) => `<table role="presentation" cellpadding="0" cellspacing="0" style="width:100%;border-collapse:collapse;margin:0 0 24px">${zeilen.map(([k, v]) =>
  `<tr><td style="padding:10px 16px 10px 0;border-top:1px solid #D5D7DC;color:#55526B;vertical-align:top;width:120px">${esc(k)}</td><td style="padding:10px 0;border-top:1px solid #D5D7DC;vertical-align:top">${esc(v).replace(/\r?\n/g, '<br>')}</td></tr>`).join('')}</table>`;
const alsText = (zeilen) => zeilen.map(([k, v]) => `${k}: ${v}`).join('\n');

/* An Endrit */
export function mailIntern(a) {
  const titel = a.modus === 'termin' ? `Terminanfrage: ${datumLang(a.datum)}, ${a.zeit} Uhr` : 'Neue Anfrage ohne Termin';
  const kontakt = kontaktZeilen(a), auswahl = auswahlZeilen(a);
  return {
    html: rahmen(`<h1 style="margin:0 0 20px;font-size:22px;line-height:1.25">${esc(titel)}</h1>${tabelle(kontakt)}${tabelle(auswahl)}<p style="margin:0;color:#55526B">Mit «Antworten» schreibst du direkt an ${esc(a.name)}.</p>`),
    text: `${titel}\n\n${alsText(kontakt)}\n\n${alsText(auswahl)}\n\nMit «Antworten» schreibst du direkt an ${a.name}.`,
  };
}

// Ein «Vorname» mit Punkt oder Schrägstrich könnte ein Link sein: dann ohne Namen grüssen
const gruss = (wort, name) => { const v = vorname(name); return /^[\p{L}\p{M}'’-]{2,30}$/u.test(v) ? `${wort} ${v}` : wort; };

/* An den Kunden. Freitext bleibt draussen, damit niemand über das Formular fremde Texte verschicken kann. */
export function mailKunde(a) {
  const hallo = gruss('Hallo', a.name);
  const satz = a.modus === 'termin'
    ? `danke für deine Terminanfrage für ${datumLang(a.datum)}, ${a.zeit} Uhr. Ich melde mich in Kürze und bestätige dir den Termin.`
    : 'danke für deine Anfrage. Ich habe sie erhalten und melde mich in Kürze bei dir.';
  const auswahl = auswahlZeilen(a);
  const schluss = `Eilt es? Schreib mir auf WhatsApp (${KONTAKT.whatsapp}) oder antworte auf diese E-Mail.`;
  return {
    subject: a.modus === 'termin' ? 'Deine Terminanfrage bei endrIT Solutions' : 'Deine Anfrage bei endrIT Solutions',
    html: rahmen(`<p style="margin:0 0 16px">${esc(hallo)},</p><p style="margin:0 0 24px">${esc(satz)}</p>${tabelle(auswahl)}<p style="margin:0 0 24px">Eilt es? Schreib mir auf <a href="${KONTAKT.whatsapp}" style="color:#3E02B0">WhatsApp</a> oder antworte auf diese E-Mail.</p><p style="margin:0">Freundliche Grüsse<br>Endrit</p>`),
    text: `${hallo},\n\n${satz}\n\n${alsText(auswahl)}\n\n${schluss}\n\nFreundliche Grüsse\nEndrit\nendrIT Solutions`,
  };
}

/* ---------- Kontaktformular der Startseite ---------- */
export function kontaktIntern(a) {
  const zeilen = [['Name', a.name], ['E-Mail', a.email], ['Thema', THEMEN[a.thema]], ['Nachricht', a.nachricht]];
  return {
    subject: `[Kontakt] ${a.name} – ${THEMEN[a.thema]}`,
    html: rahmen(`<h1 style="margin:0 0 20px;font-size:22px;line-height:1.25">Neue Nachricht über endr-it.ch</h1>${tabelle(zeilen)}<p style="margin:0;color:#55526B">Mit «Antworten» schreibst du direkt an ${esc(a.name)}.</p>`),
    text: `Neue Nachricht über endr-it.ch\n\n${alsText(zeilen)}\n\nMit «Antworten» schreibst du direkt an ${a.name}.`,
  };
}
const KONTAKT_TEXTE = {
  de: ['Deine Nachricht an endrIT Solutions', 'Hallo', 'danke für deine Nachricht. Ich habe sie erhalten und melde mich in Kürze bei dir.', 'Eilt es? Schreib mir auf WhatsApp', 'oder antworte auf diese E-Mail.', 'Freundliche Grüsse'],
  en: ['Your message to endrIT Solutions', 'Hi', 'thank you for your message. I have received it and will get back to you shortly.', 'Is it urgent? Message me on WhatsApp', 'or reply to this email.', 'Kind regards'],
};
export function kontaktKunde(a) {
  const [subject, wort, satz, eilt, oder, ende] = KONTAKT_TEXTE[a.sprache], hallo = gruss(wort, a.name);
  return {
    subject,
    html: rahmen(`<p style="margin:0 0 16px">${esc(hallo)},</p><p style="margin:0 0 24px">${satz}</p><p style="margin:0 0 24px">${eilt.replace('WhatsApp', `<a href="${KONTAKT.whatsapp}" style="color:#3E02B0">WhatsApp</a>`)} ${oder}</p><p style="margin:0">${ende}<br>Endrit</p>`).replace('lang="de-CH"', a.sprache === 'en' ? 'lang="en"' : 'lang="de-CH"'),
    text: `${hallo},\n\n${satz}\n\n${eilt} (${KONTAKT.whatsapp}) ${oder}\n\n${ende}\nEndrit\nendrIT Solutions`,
  };
}
