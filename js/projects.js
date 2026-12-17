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
    id: 'quetsch-web',
    example: true,
    title: 'Quetsch – Website für ein Smashburger-Lokal',
    client: 'Quetsch (fiktive Marke)',
    year: 2026,
    category: 'web',
    featured: true,
    cover: 'assets/projekte/quetsch-1.webp',
    images: ['assets/projekte/quetsch-1.webp', 'assets/projekte/quetsch-2.webp'],
    alt: ['Startseite der Website-Demo Quetsch mit Smashburger, Preis und Bestellknopf auf dunklem Grund', 'Website-Demo Quetsch auf dem Handy mit Burger-Auswahl und Bestellrechner'],
    summary: 'Bestellen in drei Klicks: Burger wählen, abholen oder liefern lassen, Preis sofort sichtbar.',
    text: 'Konzept für ein Smashburger-Lokal in Zürich: Karte mit Preisen, Bestellrechner mit Abholung oder Lieferung, Lieferzone Kreise 3, 4 und 5 und Öffnungszeiten mit markiertem heutigem Tag. Die Demo ist klickbar, bestellt wird aber nichts.',
    tags: ['Webdesign', 'Bestellung', 'Gastronomie'],
    link: 'https://endr-it.ch/demo/quetsch/',
    en: {
      alt: ['Home page of the website demo Quetsch with a smash burger, price and order button on a dark background', 'Website demo Quetsch on a phone with burger choice and order calculator'],
      title: 'Quetsch – website for a smash burger place',
      summary: 'Order in three clicks: pick a burger, collect or get it delivered, price visible right away.',
      text: 'Concept for a smash burger place in Zurich: menu with prices, an order calculator with pickup or delivery, a delivery zone covering districts 3, 4 and 5, and opening hours with today highlighted. The demo is clickable, but nothing is ordered.'
    }
  },
  {
    id: 'salon-scheitel-web',
    example: true,
    title: 'Salon Scheitel – Website für einen Coiffeur',
    client: 'Salon Scheitel (fiktive Marke)',
    year: 2026,
    category: 'web',
    cover: 'assets/projekte/salon-scheitel-1.webp',
    images: ['assets/projekte/salon-scheitel-1.webp', 'assets/projekte/salon-scheitel-2.webp'],
    alt: ['Startseite der Website-Demo Salon Scheitel mit dem Titel «Gut geschnitten, mitten in Bern.» und einem Foto des Salons', 'Website-Demo Salon Scheitel auf dem Handy mit Terminbuchung und Coiffeurstühlen'],
    summary: 'Freie Termine direkt auf der Startseite, Preisliste und Team auf einen Blick.',
    text: 'Konzept für einen Coiffeur in Bern: Eine Terminwahl zeigt die nächsten freien Zeiten für Damen, Herren und Farbe. Dazu eine klare Preisliste, das Team und die Öffnungszeiten. Die Demo ist klickbar, gebucht wird nichts.',
    tags: ['Webdesign', 'Terminbuchung', 'Coiffeur'],
    link: 'https://endr-it.ch/demo/salon-scheitel/',
    en: {
      alt: ['Home page of the website demo Salon Scheitel with the headline “Well cut, right in Bern.” and a photo of the salon', 'Website demo Salon Scheitel on a phone with appointment booking and salon chairs'],
      title: 'Salon Scheitel – website for a hair salon',
      summary: 'Free appointments right on the home page, price list and team at a glance.',
      text: 'Concept for a hair salon in Bern: a slot picker shows the next free times for women, men and colour. Plus a clear price list, the team and opening hours. The demo is clickable, but nothing is booked.'
    }
  },
  {
    id: 'lotrecht-bau-web',
    example: true,
    title: 'Lotrecht Bau – Website für ein Bauunternehmen',
    client: 'Lotrecht Bau (fiktive Marke)',
    year: 2026,
    category: 'web',
    cover: 'assets/projekte/lotrecht-bau-1.webp',
    images: ['assets/projekte/lotrecht-bau-1.webp', 'assets/projekte/lotrecht-bau-2.webp'],
    alt: ['Startseite der Website-Demo Lotrecht Bau mit dem Titel «Gebaut im Lot.» und einem Holzbau im Rohbau', 'Website-Demo Lotrecht Bau auf dem Handy mit Knopf für die Offertanfrage'],
    summary: 'Leistungen, Referenzen aus der Region und eine Offertanfrage in einem Formular.',
    text: 'Konzept für ein Bauunternehmen in Luzern: Hochbau, Umbau und Renovation als klare Kacheln, Referenzprojekte zum Durchklicken und ein Offertformular, das die Projektart schon vorwählt. Die Demo ist klickbar, gesendet wird nichts.',
    tags: ['Webdesign', 'Offertanfrage', 'Bau'],
    link: 'https://endr-it.ch/demo/lotrecht-bau/',
    en: {
      alt: ['Home page of the website demo Lotrecht Bau with the headline “Built plumb.” and a timber frame under construction', 'Website demo Lotrecht Bau on a phone with a button to request a quote'],
      title: 'Lotrecht Bau – website for a construction company',
      summary: 'Services, local references and a quote request in a single form.',
      text: 'Concept for a construction company in Lucerne: new build, conversion and renovation as clear tiles, reference projects to click through, and a quote form that preselects the project type. The demo is clickable, but nothing is sent.'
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
    featured: true,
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
    id: 'quetsch-social',
    example: true,
    title: 'Quetsch – Instagram-Auftritt für ein Smashburger-Lokal',
    client: 'Quetsch (fiktive Marke)',
    year: 2026,
    category: 'social',
    cover: 'assets/projekte/quetsch-ig-1.webp',
    images: ['assets/projekte/quetsch-ig-1.webp', 'assets/projekte/quetsch-ig-2.webp'],
    alt: ['Instagram-Profil der Demo Quetsch mit Highlights und einem Feed aus Burger-Beiträgen auf rotem Grund', 'Instagram-Beitrag der Demo Quetsch mit einem Burger und dem Text «Scharf ist zurück.»'],
    summary: 'Dunkles Profil mit Highlights, gestaltetem Feed und einem Neuheiten-Beitrag.',
    text: 'Mockup für ein Smashburger-Lokal: Profil mit Bio, Highlights für Karte, Lieferung und Zeiten, ein Feed im Wechsel aus Fotos und Grafik-Beiträgen und ein Beitrag zur neuen scharfen Sorte.\n\n<small>Fotos: <a href="https://commons.wikimedia.org/wiki/File:Smashburger_close.jpg" target="_blank" rel="noopener">Kamil</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a>; <a href="https://commons.wikimedia.org/wiki/File:Smashburger_with_fries.jpg" target="_blank" rel="noopener">Kamil</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a>; <a href="https://commons.wikimedia.org/wiki/File:Smashburger_03.jpg" target="_blank" rel="noopener">Kamil</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a>; <a href="https://commons.wikimedia.org/wiki/File:Turned_smashburgers_(colour_balance_and_level_adjusted).jpg" target="_blank" rel="noopener">Kamil</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a>. Alle Wikimedia Commons, bearbeitet (zugeschnitten und verkleinert).</small>',
    tags: ['Instagram', 'Feed-Gestaltung', 'Gastronomie'],
    en: {
      alt: ['Instagram profile of the demo Quetsch with highlights and a feed of burger posts on red', 'Instagram post of the demo Quetsch with a burger and the text “Spicy is back.”'],
      title: 'Quetsch – Instagram presence for a smash burger place',
      summary: 'A dark profile with highlights, a designed feed and a new-item post.',
      text: 'Mockup for a smash burger place: profile with bio, highlights for menu, delivery and hours, a feed alternating photos and graphic posts, and a post for the new spicy burger.\n\n<small>Photos: <a href="https://commons.wikimedia.org/wiki/File:Smashburger_close.jpg" target="_blank" rel="noopener">Kamil</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a>; <a href="https://commons.wikimedia.org/wiki/File:Smashburger_with_fries.jpg" target="_blank" rel="noopener">Kamil</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a>; <a href="https://commons.wikimedia.org/wiki/File:Smashburger_03.jpg" target="_blank" rel="noopener">Kamil</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a>; <a href="https://commons.wikimedia.org/wiki/File:Turned_smashburgers_(colour_balance_and_level_adjusted).jpg" target="_blank" rel="noopener">Kamil</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a>. All Wikimedia Commons, edited (cropped and resized).</small>'
    }
  },
  {
    id: 'salon-scheitel-social',
    example: true,
    title: 'Salon Scheitel – Instagram-Auftritt für einen Coiffeur',
    client: 'Salon Scheitel (fiktive Marke)',
    year: 2026,
    category: 'social',
    featured: true,
    cover: 'assets/projekte/salon-scheitel-ig-1.webp',
    images: ['assets/projekte/salon-scheitel-ig-1.webp', 'assets/projekte/salon-scheitel-ig-2.webp'],
    alt: ['Instagram-Profil der Demo Salon Scheitel mit Highlights zu Terminen, Preisen und Team', 'Instagram-Story der Demo Salon Scheitel mit den freien Terminen von heute'],
    summary: 'Helles Profil mit Preisen, Team und einer Story für freie Termine.',
    text: 'Mockup für einen Coiffeur: Profil mit Highlights für Termine, Preise und Team, ein Feed aus Grafik-Beiträgen und Fotos sowie eine Story mit Terminlink für kurzfristig freie Zeiten.\n\n<small>Fotos: <a href="https://commons.wikimedia.org/wiki/File:Hair_salon_-_Arlington,_MA.jpg" target="_blank" rel="noopener">Daderot</a>, <a href="https://creativecommons.org/publicdomain/zero/1.0/" target="_blank" rel="noopener">CC0</a>; <a href="https://commons.wikimedia.org/wiki/File:Salon_de_Coiffure_Le_Temps_d%E2%80%99une_Coupe_Estrablin_08.jpg" target="_blank" rel="noopener">Jlgay38</a>, <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>; <a href="https://commons.wikimedia.org/wiki/File:Salon_de_Coiffure_Le_Temps_d%E2%80%99une_Coupe_Estrablin_07.jpg" target="_blank" rel="noopener">Jlgay38</a>, <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>; <a href="https://commons.wikimedia.org/wiki/File:Leather_belt_bag_with_various_tools_of_a_hairdresser_for_quick_access.jpg" target="_blank" rel="noopener">Lisa Risager</a>, <a href="https://creativecommons.org/licenses/by-sa/2.0/" target="_blank" rel="noopener">CC BY-SA 2.0</a>. Alle Wikimedia Commons, bearbeitet (zugeschnitten und verkleinert).</small>',
    tags: ['Instagram', 'Story', 'Coiffeur'],
    en: {
      alt: ['Instagram profile of the demo Salon Scheitel with highlights for appointments, prices and team', 'Instagram story of the demo Salon Scheitel with today’s open appointments'],
      title: 'Salon Scheitel – Instagram presence for a hair salon',
      summary: 'A light profile with prices, team and a story for free appointments.',
      text: 'Mockup for a hair salon: profile with highlights for appointments, prices and team, a feed of graphic posts and photos, and a story with a booking link for last-minute slots.\n\n<small>Photos: <a href="https://commons.wikimedia.org/wiki/File:Hair_salon_-_Arlington,_MA.jpg" target="_blank" rel="noopener">Daderot</a>, <a href="https://creativecommons.org/publicdomain/zero/1.0/" target="_blank" rel="noopener">CC0</a>; <a href="https://commons.wikimedia.org/wiki/File:Salon_de_Coiffure_Le_Temps_d%E2%80%99une_Coupe_Estrablin_08.jpg" target="_blank" rel="noopener">Jlgay38</a>, <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>; <a href="https://commons.wikimedia.org/wiki/File:Salon_de_Coiffure_Le_Temps_d%E2%80%99une_Coupe_Estrablin_07.jpg" target="_blank" rel="noopener">Jlgay38</a>, <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>; <a href="https://commons.wikimedia.org/wiki/File:Leather_belt_bag_with_various_tools_of_a_hairdresser_for_quick_access.jpg" target="_blank" rel="noopener">Lisa Risager</a>, <a href="https://creativecommons.org/licenses/by-sa/2.0/" target="_blank" rel="noopener">CC BY-SA 2.0</a>. All Wikimedia Commons, edited (cropped and resized).</small>'
    }
  },
  {
    id: 'kernhalt-social',
    example: true,
    title: 'Kernhalt – Instagram-Auftritt für eine Physiotherapie',
    client: 'Kernhalt Physiotherapie (fiktive Marke)',
    year: 2026,
    category: 'social',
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
