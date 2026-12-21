/* ==========================================================================
   PROJEKTE
   Neues Projekt = neuen Block { ... } oben in die Liste kopieren.
   Bilder nach assets/projekte/ legen (am besten 1600 × 1200 px, .webp oder .jpg).

   category:  "web" | "it" | "social"
   featured:  true  = wird im Raster gross dargestellt und auf der Startseite gezeigt
   en:        optional, englische Texte (sonst wird Deutsch angezeigt)
   example:   true  = Konzeptprojekt mit fiktiver Marke (zeigt das Etikett „Konzept“)
   ========================================================================== */
window.PROJECTS = [
  {
    id: 'endr-it',
    title: 'endr-it.ch',
    client: 'endrIT Solutions',
    year: 2026,
    category: 'web',
    cover: 'assets/projekte/endr-it.webp',
    images: ['assets/projekte/endr-it.webp', 'assets/projekte/endr-it-projekte.webp'],
    alt: ['Startseite von endr-it.ch mit dem Titel «Technik, die einfach läuft.» und einem Pixelfeld in Violett und Cyan', 'Projektseite von endr-it.ch mit Filtern und einem Raster aus Projektkarten'],
    summary: 'Die eigene Website: One-Page mit Pixel-Intro, gebaut auf dem Raster des Logos.',
    text: 'Logo als Vektor nachgebaut, das Pixelraster als Gestaltungssystem für Icons, Übergänge und Animationen. Schnell geladen, ohne externe Schriften oder Tracking, zweisprachig.',
    tags: ['Webdesign', 'Animation', 'Branding'],
    link: 'https://www.endr-it.ch',
    en: {
      alt: ['Home page of endr-it.ch with the headline “Tech that just works.” and a field of violet and cyan pixels', 'Projects page of endr-it.ch with filters and a grid of project cards'],
      summary: 'My own website: a one-pager with a pixel intro, built on the grid of the logo.',
      text: 'Logo rebuilt as vectors, the pixel grid used as a design system for icons, transitions and motion. Fast, no external fonts or tracking, bilingual.'
    }
  },
  {
    id: 'firstwerk-bau-web',
    example: true,
    title: 'Firstwerk Bau – Website für ein Bauunternehmen',
    client: 'Firstwerk Bau AG (fiktive Marke)',
    year: 2026,
    category: 'web',
    featured: true,
    cover: 'assets/projekte/firstwerk-bau-1.webp',
    images: ['assets/projekte/firstwerk-bau-1.webp', 'assets/projekte/firstwerk-bau-2.webp'],
    alt: ['Startseite der Website-Demo Firstwerk Bau mit zwei Bauarbeitern mit Helm und dem Titel «Gebaut bis zum First.»', 'Website-Demo Firstwerk Bau auf dem Handy mit Foto der Baustelle und Offerte-Knopf'],
    summary: 'Leistungen zum Durchklicken, klarer Ablauf und eine Offerte in einer Minute.',
    text: 'Konzept für ein Bauunternehmen in Zug: Neubau, Umbau, Dachausbau und Generalunternehmung in einem Register zum Durchklicken, Kennzahlen, Ablauf in vier Schritten und ein Offertformular, das die gewählte Leistung schon ausfüllt. Die Demo ist klickbar, gesendet wird nichts.',
    tags: ['Webdesign', 'Offertanfrage', 'Bau'],
    link: 'https://endr-it.ch/demo/firstwerk-bau/',
    en: {
      alt: ['Home page of the website demo Firstwerk Bau with two builders in helmets and the headline “Built up to the ridge.”', 'Website demo Firstwerk Bau on a phone with a building site photo and a quote button'],
      title: 'Firstwerk Bau – website for a construction company',
      summary: 'Services to click through, a clear process and a quote request in one minute.',
      text: 'Concept for a construction company in Zug: new builds, conversions, loft extensions and general contracting in clickable tabs, key figures, a four-step process and a quote form that fills in the chosen service. The demo is clickable, but nothing is sent.'
    }
  },
  {
    id: 'uferlicht-web',
    example: true,
    title: 'Uferlicht – Website für einen Immobilienmakler',
    client: 'Uferlicht Immobilien (fiktive Marke)',
    year: 2026,
    category: 'web',
    featured: true,
    cover: 'assets/projekte/uferlicht-1.webp',
    images: ['assets/projekte/uferlicht-1.webp', 'assets/projekte/uferlicht-2.webp'],
    alt: ['Startseite der Website-Demo Uferlicht mit einem beleuchteten Haus am See und dem Titel «Ein Zuhause, in dem das Licht vom See kommt.»', 'Website-Demo Uferlicht auf dem Handy mit Nachtaufnahme und Knopf zu den Objekten'],
    summary: 'Ausgewählte Objekte mit Filter, Verkauf in vier Schritten und kostenlose Bewertung.',
    text: 'Konzept für einen Immobilienmakler am Zugersee: dunkle, ruhige Gestaltung mit Serifenschrift, Objekte nach Häusern, Wohnungen und Seesicht filterbar, der Verkaufsablauf in vier Schritten und ein Formular für die kostenlose Bewertung. Die Demo ist klickbar, gesendet wird nichts.',
    tags: ['Webdesign', 'Objektfilter', 'Immobilien'],
    link: 'https://endr-it.ch/demo/uferlicht/',
    en: {
      alt: ['Home page of the website demo Uferlicht with a lit house by a lake and the headline “A home where the light comes from the lake.”', 'Website demo Uferlicht on a phone with a night photo and a button to the listings'],
      title: 'Uferlicht – website for a real estate agency',
      summary: 'Selected listings with a filter, selling in four steps and a free valuation.',
      text: 'Concept for a real estate agency on Lake Zug: a dark, calm design with a serif typeface, listings filterable by houses, flats and lake view, the selling process in four steps and a form for a free valuation. The demo is clickable, but nothing is sent.'
    }
  },
  {
    id: 'silberlinde-web',
    example: true,
    title: 'Silberlinde – Website für ein gehobenes Restaurant',
    client: 'Silberlinde (fiktive Marke)',
    year: 2026,
    category: 'web',
    cover: 'assets/projekte/silberlinde-1.webp',
    images: ['assets/projekte/silberlinde-1.webp', 'assets/projekte/silberlinde-2.webp'],
    alt: ['Startseite der Website-Demo Silberlinde mit einem angerichteten Teller auf dunkelgrünem Grund und dem Titel «Was die Saison bringt, kunstvoll auf den Teller.»', 'Website-Demo Silberlinde auf dem Handy mit Titel, Reservationsknopf und Teller'],
    summary: 'Wochenkarte mit Preisen, Tischreservation und ein Privatsalon für Anlässe.',
    text: 'Konzept für ein gehobenes Restaurant in Zürich: Waldgrün und Creme mit einer feinen Serifenschrift, die Gerichte der Woche mit Preisen, eine Tischreservation mit Datum, Uhrzeit und Personen sowie ein Bereich für Anlässe im Privatsalon. Die Demo ist klickbar, reserviert wird nichts.',
    tags: ['Webdesign', 'Reservation', 'Gastronomie'],
    link: 'https://endr-it.ch/demo/silberlinde/',
    en: {
      alt: ['Home page of the website demo Silberlinde with a plated dish on dark green and the headline “What the season brings, artfully on the plate.”', 'Website demo Silberlinde on a phone with headline, reservation button and plate'],
      title: 'Silberlinde – website for a fine dining restaurant',
      summary: 'Weekly menu with prices, table booking and a private room for events.',
      text: 'Concept for a fine dining restaurant in Zurich: forest green and cream with a refined serif, this week’s dishes with prices, table booking by date, time and party size, and a section for events in the private room. The demo is clickable, but nothing is booked.'
    }
  },
  {
    id: 'stafetta-web',
    example: true,
    title: 'Stafetta – Website für ein Logistikunternehmen',
    client: 'Stafetta Logistik AG (fiktive Marke)',
    year: 2026,
    category: 'web',
    cover: 'assets/projekte/stafetta-1.webp',
    images: ['assets/projekte/stafetta-1.webp', 'assets/projekte/stafetta-2.webp'],
    alt: ['Startseite der Website-Demo Stafetta mit Lastwagen auf einer Passstrasse und dem Titel «Ihre Ware, pünktlich durch die ganze Schweiz.»', 'Website-Demo Stafetta auf dem Handy mit Bergstrasse und Knopf zum Richtpreis'],
    summary: 'Richtpreis in 30 Sekunden: Strecke, Art und Paletten wählen, Preis sofort sehen.',
    text: 'Konzept für ein Transport- und Lagerunternehmen in Olten: Kennzahlen direkt im Hero, Leistungen von Stückgut bis Verzollung, ein Rechner für den Richtpreis und ein Ablauf in vier Schritten. Die Demo ist klickbar, gesendet wird nichts.',
    tags: ['Webdesign', 'Preisrechner', 'Logistik'],
    link: 'https://endr-it.ch/demo/stafetta/',
    en: {
      alt: ['Home page of the website demo Stafetta with trucks on a mountain road and the headline “Your goods, on time across Switzerland.”', 'Website demo Stafetta on a phone with a mountain road and a button for an estimate'],
      title: 'Stafetta – website for a logistics company',
      summary: 'An estimate in 30 seconds: choose route, type and pallets, see the price right away.',
      text: 'Concept for a transport and warehousing company in Olten: key figures in the hero, services from part loads to customs, an estimate calculator and a four-step process. The demo is clickable, but nothing is sent.'
    }
  },
  {
    id: 'feinwahl-web',
    example: true,
    title: 'Feinwahl – Website für eine Personalberatung',
    client: 'Feinwahl Personalberatung (fiktive Marke)',
    year: 2026,
    category: 'web',
    cover: 'assets/projekte/feinwahl-1.webp',
    images: ['assets/projekte/feinwahl-1.webp', 'assets/projekte/feinwahl-2.webp'],
    alt: ['Startseite der Website-Demo Feinwahl mit rundem Porträt einer Beraterin und dem Titel «Wir finden Menschen, die bleiben.»', 'Website-Demo Feinwahl auf dem Handy mit Titel und zwei Knöpfen für Firmen und Stellensuchende'],
    summary: 'Ein Auftritt für beide Seiten: Firmen finden Personal, Fachleute finden Stellen.',
    text: 'Konzept für eine Personalberatung in Bern: grosse Typografie und ein rundes Porträt, ein Register für Unternehmen und Kandidaten, offene Stellen mit Filter nach Bereich und ein Kontaktformular, das das Anliegen schon vorwählt. Die Demo ist klickbar, gesendet wird nichts.',
    tags: ['Webdesign', 'Stellenliste', 'Personalberatung'],
    link: 'https://endr-it.ch/demo/feinwahl/',
    en: {
      alt: ['Home page of the website demo Feinwahl with a round portrait of a consultant and the headline “We find people who stay.”', 'Website demo Feinwahl on a phone with headline and two buttons for companies and job seekers'],
      title: 'Feinwahl – website for a recruitment consultancy',
      summary: 'One site for both sides: companies find staff, professionals find jobs.',
      text: 'Concept for a recruitment consultancy in Bern: large type and a round portrait, tabs for companies and candidates, open positions filterable by field and a contact form that preselects the request. The demo is clickable, but nothing is sent.'
    }
  },
  {
    id: 'nachtblau-web',
    example: true,
    title: 'Nachtblau – Website für einen Chauffeur-Service',
    client: 'Nachtblau Chauffeur Service (fiktive Marke)',
    year: 2026,
    category: 'web',
    cover: 'assets/projekte/nachtblau-1.webp',
    images: ['assets/projekte/nachtblau-1.webp', 'assets/projekte/nachtblau-2.webp'],
    alt: ['Startseite der Website-Demo Nachtblau mit schwarzer Limousine in der Nacht und einer Buchungsleiste', 'Website-Demo Nachtblau auf dem Handy mit Titel und Buchungsformular'],
    summary: 'Buchungsleiste direkt im Hero, Flotte zum Vergleichen und Fixpreise zum Flughafen.',
    text: 'Konzept für einen Chauffeur-Service in Zürich: dunkles Design mit elektrischem Blau, eine Buchungsleiste mit Abholung, Ziel, Datum und Klasse, die Flotte in zwei Klassen und eine Liste mit Fixpreisen zum Flughafen Zürich. Die Demo ist klickbar, gebucht wird nichts.',
    tags: ['Webdesign', 'Buchung', 'Mobilität'],
    link: 'https://endr-it.ch/demo/nachtblau/',
    en: {
      alt: ['Home page of the website demo Nachtblau with a black limousine at night and a booking bar', 'Website demo Nachtblau on a phone with headline and booking form'],
      title: 'Nachtblau – website for a chauffeur service',
      summary: 'Booking bar right in the hero, a fleet to compare and fixed airport prices.',
      text: 'Concept for a chauffeur service in Zurich: a dark design with electric blue, a booking bar with pickup, destination, date and class, the fleet in two classes and a list of fixed prices to Zurich Airport. The demo is clickable, but nothing is booked.'
    }
  },
  {
    id: 'kernhalt-web',
    example: true,
    title: 'Kernhalt – Website für eine Physiotherapie',
    client: 'Kernhalt Physiotherapie (fiktive Marke)',
    year: 2026,
    category: 'web',
    cover: 'assets/projekte/kernhalt-1.webp',
    images: ['assets/projekte/kernhalt-1.webp', 'assets/projekte/kernhalt-2.webp'],
    alt: ['Startseite der Website-Demo Kernhalt mit dem Titel «Physio in Winterthur, auch abends» und einer Liste der Behandlungen', 'Website-Demo Kernhalt auf dem Handy mit Terminanfrage und Behandlungen'],
    summary: 'Behandlungen, Antworten zur Krankenkasse und Terminanfrage bis 20 Uhr.',
    text: 'Konzept für eine Physiotherapie in Winterthur: Behandlungen mit Dauer, die häufigsten Fragen zu Verordnung und Krankenkasse, das Team und eine Terminanfrage mit vorgewählter Behandlung. Die Demo ist klickbar, angefragt wird nichts.',
    tags: ['Webdesign', 'Terminanfrage', 'Gesundheit'],
    link: 'https://endr-it.ch/demo/kernhalt/',
    en: {
      alt: ['Home page of the website demo Kernhalt with the headline “Physio in Winterthur, evenings too” and a list of treatments', 'Website demo Kernhalt on a phone with appointment request and treatments'],
      title: 'Kernhalt – website for a physiotherapy practice',
      summary: 'Treatments, answers on health insurance and appointment requests until 8 pm.',
      text: 'Concept for a physiotherapy practice in Winterthur: treatments with duration, the most common questions about prescriptions and health insurance, the team and an appointment request with the treatment preselected. The demo is clickable, but nothing is requested.'
    }
  },
  {
    id: 'achsmass-web',
    example: true,
    title: 'Achsmass – Website für ein Architekturbüro',
    client: 'Architekturbüro Achsmass (fiktive Marke)',
    year: 2026,
    category: 'web',
    cover: 'assets/projekte/achsmass-1.webp',
    images: ['assets/projekte/achsmass-1.webp', 'assets/projekte/achsmass-2.webp'],
    alt: ['Startseite der Website-Demo Achsmass mit einem modernen Wohnhaus und dem Titel «Ruhige Häuser, genau gebaut.»', 'Website-Demo Achsmass auf dem Handy mit Projektfoto auf dunkelgrünem Grund'],
    summary: 'Ruhige Projektwebsite mit Referenzen, Arbeitsphasen und Kontaktformular.',
    text: 'Konzept für ein Architekturbüro in Basel: grosse Fotos, eine Projektübersicht zum Durchklicken, der Ablauf nach SIA-Phasen und ein Kontaktformular. Zur selben fiktiven Marke gibt es auch ein IT-Konzept (Netzwerk und WLAN), siehe IT-Support. Die Demo ist klickbar, gesendet wird nichts.',
    tags: ['Webdesign', 'Architektur', 'Referenzen'],
    link: 'https://endr-it.ch/demo/achsmass/',
    en: {
      alt: ['Home page of the website demo Achsmass with a modern apartment building and the headline “Calm houses, built precisely.”', 'Website demo Achsmass on a phone with a project photo on dark green'],
      title: 'Achsmass – website for an architecture office',
      summary: 'A calm project website with references, work phases and a contact form.',
      text: 'Concept for an architecture office in Basel: large photos, a project index to click through, the workflow by SIA phases and a contact form. The same fictional brand also has an IT concept (network and Wi-Fi), see IT support. The demo is clickable, but nothing is sent.'
    }
  },
  {
    id: 'nordlicht-web',
    example: true,
    title: 'Nordlicht – Website für eine Treuhand',
    client: 'Treuhand Nordlicht (fiktive Marke)',
    year: 2026,
    category: 'web',
    cover: 'assets/projekte/nordlicht-1.webp',
    images: ['assets/projekte/nordlicht-1.webp', 'assets/projekte/nordlicht-2.webp'],
    alt: ['Startseite der Website-Demo Nordlicht mit dem Titel «Ihre Zahlen, klar geführt.» und freien Terminen für ein Erstgespräch', 'Website-Demo Nordlicht auf dem Handy mit Buchung eines Erstgesprächs'],
    summary: 'Leistungen verständlich erklärt, Erstgespräch direkt buchbar.',
    text: 'Konzept für eine Treuhand in St. Gallen: Buchhaltung, Steuern und Lohn in einfacher Sprache, drei Zusagen statt Fachchinesisch und ein Erstgespräch mit den nächsten freien Zeiten. Zur selben fiktiven Marke gibt es auch ein IT-Konzept (Arbeitsplätze und Backup), siehe IT-Support. Die Demo ist klickbar, gebucht wird nichts.',
    tags: ['Webdesign', 'Terminbuchung', 'Treuhand'],
    link: 'https://endr-it.ch/demo/nordlicht/',
    en: {
      alt: ['Home page of the website demo Nordlicht with the headline “Your numbers, clearly kept.” and open slots for a first meeting', 'Website demo Nordlicht on a phone with booking of a first meeting'],
      title: 'Nordlicht – website for an accounting firm',
      summary: 'Services explained plainly, first meeting bookable right away.',
      text: 'Concept for an accounting firm in St. Gallen: bookkeeping, tax and payroll in plain language, three promises instead of jargon, and a first meeting with the next free times. The same fictional brand also has an IT concept (workstations and backup), see IT support. The demo is clickable, but nothing is booked.'
    }
  },
  {
    id: 'kernhalt-social',
    example: true,
    title: 'Kernhalt – Instagram-Auftritt für eine Physiotherapie',
    client: 'Kernhalt Physiotherapie (fiktive Marke)',
    year: 2026,
    category: 'social',
    featured: true,
    cover: 'assets/projekte/kernhalt-ig-1.webp',
    images: ['assets/projekte/kernhalt-ig-1.webp', 'assets/projekte/kernhalt-ig-2.webp'],
    alt: ['Instagram-Profil der Demo Kernhalt mit Highlights und einem Feed zu Übungen und Krankenkasse', 'Instagram-Beitrag der Demo Kernhalt mit einer Anleitung zur Übung «Katze-Kuh»'],
    summary: 'Sachliches Profil mit Übungsserie, Kassen-Infos und Team.',
    text: 'Mockup für eine Physiotherapie: Profil mit Highlights zu Behandlung, Krankenkasse und Übungen, ein Feed mit Tipps und Teamvorstellung und ein Karussell mit einer Rückenübung in drei Schritten.\n\n<small>Fotos: <a href="https://commons.wikimedia.org/wiki/File:Erweiterungsbau_Albertus-Magnus-Gymnasium_K%C3%B6ln-5476.jpg" target="_blank" rel="noopener">Raimond Spekking</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a>; <a href="https://commons.wikimedia.org/wiki/File:The_opposition_changing_room_at_Anfield.jpg" target="_blank" rel="noopener">Ben Sutherland</a>, <a href="https://creativecommons.org/licenses/by/2.0/" target="_blank" rel="noopener">CC BY 2.0</a>; <a href="https://commons.wikimedia.org/wiki/File:Dumbbells_on_rack_20180112.jpg" target="_blank" rel="noopener">Santeri Viinamäki</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a>; <a href="https://commons.wikimedia.org/wiki/File:Strength_band.png" target="_blank" rel="noopener">Tiia Monto</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a>. Alle Wikimedia Commons, bearbeitet (zugeschnitten, verkleinert, teils in Graustufen).</small>',
    tags: ['Instagram', 'Karussell', 'Gesundheit'],
    en: {
      alt: ['Instagram profile of the demo Kernhalt with highlights and a feed about exercises and health insurance', 'Instagram post of the demo Kernhalt with instructions for the cat-cow exercise'],
      title: 'Kernhalt – Instagram presence for a physiotherapy practice',
      summary: 'A matter-of-fact profile with an exercise series, insurance info and team.',
      text: 'Mockup for a physiotherapy practice: profile with highlights on treatment, health insurance and exercises, a feed with tips and a team introduction, and a carousel with a back exercise in three steps.\n\n<small>Photos: <a href="https://commons.wikimedia.org/wiki/File:Erweiterungsbau_Albertus-Magnus-Gymnasium_K%C3%B6ln-5476.jpg" target="_blank" rel="noopener">Raimond Spekking</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a>; <a href="https://commons.wikimedia.org/wiki/File:The_opposition_changing_room_at_Anfield.jpg" target="_blank" rel="noopener">Ben Sutherland</a>, <a href="https://creativecommons.org/licenses/by/2.0/" target="_blank" rel="noopener">CC BY 2.0</a>; <a href="https://commons.wikimedia.org/wiki/File:Dumbbells_on_rack_20180112.jpg" target="_blank" rel="noopener">Santeri Viinamäki</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a>; <a href="https://commons.wikimedia.org/wiki/File:Strength_band.png" target="_blank" rel="noopener">Tiia Monto</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a>. All Wikimedia Commons, edited (cropped, resized, partly converted to greyscale).</small>'
    }
  },
  {
    id: 'achsmass-it',
    example: true,
    title: 'Netzwerk und WLAN für ein Architekturbüro',
    client: 'Architekturbüro Achsmass (fiktive Marke)',
    year: 2025,
    category: 'it',
    cover: 'assets/projekte/achsmass-it-1.webp',
    images: ['assets/projekte/achsmass-it-1.webp'],
    alt: ['Netzwerk-Übersicht für ein Architekturbüro mit WLAN-Abdeckung im Grundriss und drei Access Points'],
    summary: 'Drei Access Points, volle Abdeckung, Gästenetz und Drucker sauber getrennt.',
    text: 'IT-Konzept für ein Büro mit WLAN-Löchern im Atelier und einem Gästenetz im gleichen Netz wie der Server. Vorgesehen sind drei Access Points, getrennten Netzen für Büro, Gäste und Geräte und einer Übersicht, die jederzeit zeigt, ob alles läuft. Zur selben fiktiven Marke gibt es auch eine Website als Konzept-Demo, siehe Website.',
    tags: ['Netzwerk', 'WLAN', 'Sicherheit'],
    en: {
      alt: ['Network overview for an architecture office with Wi-Fi coverage on the floor plan and three access points'],
      title: 'Network and Wi-Fi for an architecture office',
      summary: 'Three access points, full coverage, guest network and printers properly separated.',
      text: 'IT concept for an office with Wi-Fi dead spots in the studio and a guest network sharing the server network. The plan: three access points, separate networks for office, guests and devices, and an overview that shows at any time whether everything is running. The same fictional brand also has a website as a concept demo, see Website.'
    }
  },
  {
    id: 'nordlicht-it',
    example: true,
    title: 'Arbeitsplätze und Backup für ein Treuhandbüro',
    client: 'Treuhand Nordlicht (fiktive Marke)',
    year: 2025,
    category: 'it',
    cover: 'assets/projekte/nordlicht-it-1.webp',
    images: ['assets/projekte/nordlicht-it-1.webp'],
    alt: ['Übersicht über vier Arbeitsplätze eines Treuhandbüros mit Backup-Status und gesicherten Daten der letzten 14 Tage'],
    summary: 'Vier Arbeitsplätze, einheitlich eingerichtet, verschlüsselt und jede Nacht automatisch gesichert.',
    text: 'IT-Konzept: neue Arbeitsplätze, alle auf dem gleichen Stand, mit automatischen Updates und nächtlichem Backup aufs NAS und zusätzlich in eine Schweizer Cloud. Eine regelmässige Test-Wiederherstellung prüft, ob die Sicherung im Ernstfall auch funktioniert. Zur selben fiktiven Marke gibt es auch eine Website als Konzept-Demo, siehe Website.',
    tags: ['Einrichtung', 'Backup', 'Updates'],
    en: {
      alt: ['Overview of four workstations in an accounting office with backup status and data saved over the last 14 days'],
      title: 'Workstations and backup for an accounting firm',
      summary: 'Four workstations, set up the same way, encrypted and backed up automatically every night.',
      text: 'IT concept: new workstations, all on the same level, with automatic updates and nightly backups to a NAS plus a Swiss cloud. A regular test restore checks that the backup actually works when it counts. The same fictional brand also has a website as a concept demo, see Website.'
    }
  }
];
