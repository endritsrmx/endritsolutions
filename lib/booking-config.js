/* ==========================================================================
   Termin- & Anfrageformular: alles, was du selbst anpassen kannst.
   Diese Datei nutzen die Seite /termin (Browser) und die Mail-Route (Server) gemeinsam.
   ========================================================================== */

export const KONTAKT = {
  mail: 'info@endr-it.ch',
  whatsapp: 'https://wa.me/41797993624',
  website: 'https://endr-it.ch/',
};

/* Versand
   leer  = über FormSubmit (wie das Kontaktformular auf der Startseite)
   URL   = über die eigene Mail-Route mit Resend, sobald Vercel eingerichtet ist:
           'https://termin.endr-it.ch/api/termin-anfrage'                          */
export const VERSAND_URL = '';

/* Termine */
export const TERMINE = {
  zeitzone: 'Europe/Zurich',
  tageVoraus: 21,                       // die nächsten 3 Wochen
  wochentage: [1, 2, 3, 4, 5, 6],       // 1 = Montag … 6 = Samstag, 7 = Sonntag
  zeiten: ['08:00', '09:00', '12:00', '17:30', '18:30', '19:30'],
  vorlaufStunden: 2,                    // so kurzfristig darf man noch buchen
  dauerMinuten: 20,
  // Ferien und Feiertage, Format JJJJ-MM-TT
  gesperrt: ['2026-12-25', '2026-12-26', '2027-01-01', '2027-01-02'],
};

/* Schritt 1 */
export const LEISTUNGEN = [
  { id: 'website-neu', text: 'Neue Website erstellen' },
  { id: 'website-redesign', text: 'Bestehende Website redesignen' },
  { id: 'it-support', text: 'IT-Support & Fernwartung' },
  { id: 'social-media', text: 'Social Media Betreuung (Instagram & TikTok)' },
  { id: 'seo', text: 'SEO & Google-Sichtbarkeit' },
  { id: 'anderes', text: 'Etwas anderes' },
];

/* Schritt 2 */
export const ZIELE = [
  { id: 'kunden', text: 'Mehr Kunden und Anfragen gewinnen' },
  { id: 'google', text: 'Bei Google besser gefunden werden' },
  { id: 'auftritt', text: 'Professioneller und moderner auftreten' },
  { id: 'it-problem', text: 'Ein IT-Problem schnell und zuverlässig lösen' },
  { id: 'zeit', text: 'Social Media abgeben und Zeit sparen' },
  { id: 'start', text: 'Neues Business oder Projekt starten' },
  { id: 'offen', text: 'Etwas anderes / weiss noch nicht' },
];

/* Schritt 3: 250er-Schritte bis 2'000, danach 500er-Schritte bis 10'000 */
export const BUDGETS = [
  500, 750, 1000, 1250, 1500, 1750, 2000,
  2500, 3000, 3500, 4000, 4500, 5000, 5500, 6000, 6500, 7000, 7500, 8000, 8500, 9000, 9500, 10000,
];
export const BUDGET_START = 2500;
