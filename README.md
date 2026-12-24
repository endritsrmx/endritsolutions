# endrIT Solutions – Website

Den ganzen Ordner auf den Webspace hochladen. Fertig.
Kein Build-Schritt für die Website, alles liegt lokal: Schriften, GSAP, Lenis. Es wird nichts an Google oder andere Server übertragen.

| Datei | Inhalt |
|---|---|
| `index.html` | Startseite (One-Page) |
| `it-support-aarau.html`, `webdesign-aarau.html`, `social-media-aarau.html` | Leistungsseiten für die Region (nur Deutsch, Texte direkt in der Datei) |
| `projekte.html` | Portfolio mit Raster, Filter und Detailansicht |
| `datenschutz.html` | Datenschutz & Impressum |
| `CNAME` | Domain endr-it.ch für GitHub Pages (nicht löschen) |
| `js/projects.js` | **Deine Projekte** (hier neue eintragen) |
| `js/i18n.js` | Alle Texte auf Deutsch und Englisch |
| `css/style.css` | Design, Farben ganz oben unter „Tokens“ |
| `assets/logo.svg` | Dein Logo als Vektor (für Briefpapier, Social Media usw.) |
| `assets/logo-hell.svg` | Logo für dunkle Hintergründe |
| `demo/` | Klickbare Konzept-Demos (fiktive Marken) |
| `termin/` | Termin- & Anfrageformular (siehe unten) |
| `tests/` | Prüfskripte: `npm test` |

## Formular

Anfragen gehen wie bisher über FormSubmit an info@endr-it.ch. Beim Senden öffnet sich ein Fenster mit dem
Captcha von FormSubmit; danach erhält der Kunde automatisch eine Eingangsbestätigung.
`gesendet.html` meldet der Seite, dass die Anfrage angekommen ist (nicht löschen).

## Termin- & Anfrageformular (`/termin/`)

Eigene Seite ohne Navigation, sieben Schritte. **Zeiten, Ferien, Auswahltexte und Budgetstufen stehen in `lib/booking-config.js`.**

| Datei | Inhalt |
|---|---|
| `lib/booking-config.js` | Alles zum Anpassen: Uhrzeiten, Wochentage, gesperrte Tage, Optionen, Versandweg |
| `termin/` | Seite, Stil und Ablauf |
| `lib/anfrage.js` | Datum, Beträge, Betreff, Kalenderdatei (Browser und Server) |
| `api/termin-anfrage.js`, `lib/schema.js`, `lib/mail.js` | Mail-Route mit Resend, Prüfung mit Zod, Mail-Vorlagen (nur auf Vercel aktiv) |
| `middleware.js` | `termin.endr-it.ch` zeigt direkt das Formular (nur auf Vercel aktiv) |

Das Formular fragt Termine an, es prüft keinen Kalender: Zwei Personen können dieselbe Zeit wählen.
Hast du einen Termin zugesagt, trage ihn in `lib/booking-config.js` unter `vergeben` ein. Er erscheint dann rot als «Ausgebucht».

**Versand heute:** über FormSubmit, ohne Captcha. FormSubmit verschickt dabei keine Bestätigung an den Kunden.

**Umstellen auf Vercel und Resend:**

1. Bei Resend die Domain `endr-it.ch` hinzufügen und die angezeigten DNS-Einträge bei Infomaniak eintragen. Die bestehenden MX- und SPF-Einträge der Hauptdomain nicht ändern.
2. Bei Vercel dieses Repo importieren (Framework «Other») und unter Environment Variables setzen:
   `RESEND_API_KEY` und, sobald die Domain verifiziert ist, `MAIL_FROM` = `endrIT Solutions <termin@endr-it.ch>`.
3. Bei Vercel die Domain `termin.endr-it.ch` hinzufügen und den angezeigten CNAME bei Infomaniak eintragen. `endr-it.ch` bleibt bei GitHub Pages.
4. In `lib/booking-config.js` setzen: `VERSAND_URL = 'https://termin.endr-it.ch/api/termin-anfrage'`.
5. In `datenschutz.html` beim Termin- und Anfrageformular FormSubmit durch Vercel und Resend ersetzen.

Prüfen: `npm install`, dann `npm test`. Einen Build gibt es nicht.

## Konzeptprojekte

Bis auf endr-it.ch sind alle Projekte Konzepte mit fiktiven Marken: Quetsch, Salon Scheitel, Lotrecht Bau,
Kernhalt, Achsmass und Nordlicht. Sie tragen das Etikett „Konzept“ (`example: true` in `js/projects.js`).
Echte Kundenprojekte ohne dieses Feld eintragen.

Die sechs Website-Konzepte liegen als klickbare Demos in `demo/<name>/` (mit Hinweisband, `noindex`, nicht in der Sitemap).
`demo/_instagram/` enthält die Vorlagen der Social-Media-Bilder. Die fertigen Bilder liegen in `assets/projekte/`.

## Neues Projekt eintragen

In `js/projects.js` einen Block kopieren und anpassen:

```js
{
  id: 'baeckerei-muster',            // kurz, ohne Leerzeichen (wird auch für den Link verwendet)
  title: 'Website Bäckerei Muster',
  client: 'Bäckerei Muster',
  year: 2026,
  category: 'web',                   // 'web' | 'it' | 'social'
  featured: true,                    // gross im Raster + auf der Startseite
  cover: 'assets/projekte/baeckerei.webp',
  images: ['assets/projekte/baeckerei.webp', 'assets/projekte/baeckerei-2.webp'],
  summary: 'Ein Satz für die Karte.',
  text: 'Zwei, drei Sätze für die Detailansicht.\n\nNeuer Absatz mit Leerzeile.',
  tags: ['Webdesign', 'SEO'],
  link: 'https://www.baeckerei-muster.ch',
  en: { title: 'Website for Bakery Muster', summary: '…', text: '…' }   // optional
},
```

Danach `node tests/projekte-html.mjs` ausführen: Das Skript schreibt die Karten fest ins HTML, damit Google sie auch ohne JavaScript liest.

Bilder am besten 1600 × 1200 px als `.webp` oder `.jpg` nach `assets/projekte/`.
Das Raster ordnet sich automatisch an (gross/mittel, dann drei nebeneinander, dann gespiegelt).
Jedes Projekt hat einen eigenen Link: `projekte.html#id`.

## Tech-Band

Die Liste steht in `index.html` unter „TECH-BAND“. Einträge sind als Schrift gesetzt.
Wenn du echte Logos verwenden willst: SVG nach `assets/logos/` legen und den Text ersetzen,
z. B. `<li><img src="assets/logos/microsoft.svg" alt="Microsoft"></li>`.
Achtung: Viele Firmen erlauben ihr Logo nur mit Bewilligung oder als Partner. Vorher die Markenrichtlinien prüfen.

## Was wo animiert

- **Intro** (einmal pro Besuch, überspringbar mit Klick oder Esc): Die Pixel von „rit“ fliegen ein,
  „End“ wird Zeile für Zeile gedruckt, Cyan-Pixel blinken auf. Danach fliegt das Logo in den Header
  und der Bildschirm löst sich in Pixel auf.
- **Hero**: Pixelfeld, das der Maus folgt (auf dem Handy dem Finger).
- **Leistungen und Ablauf**: Pixel-Icons und Pixel-Ziffern setzen sich beim Scrollen zusammen.
- **Projekte**: Filter mit fliessender Neuanordnung, Detailansicht als Dialog.
- **Tech-Band**: läuft endlos von rechts nach links, hält bei Mausberührung an.
- Bei „Bewegung reduzieren“ im Betriebssystem fallen alle Bewegungen weg.
