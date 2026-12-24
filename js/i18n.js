/* Texte DE / EN – hier anpassen */
window.I18N = (() => {
  const T = {
    de: {
      skipLink: 'Zum Inhalt', skip: 'Überspringen', menu: 'Menü',
      nav1: 'Leistungen', nav2: 'Projekte', nav3: 'Über mich', nav4: 'Kontakt',
      h1: 'IT-Support, Webdesign & Social Media in Buchs AG und der Region Aarau', h1a: 'Technik, die', h1b: 'einfach läuft.',
      heroSub: 'Für Private und KMU. In der Region Aarau komme ich nach Absprache vorbei, per Fernwartung helfe ich in der ganzen Schweiz.',
      cta: 'Anfrage senden', ctaTermin: 'Kostenloses Erstgespräch', ctaProjects: 'Projekte ansehen',
      replyV: 'Antwort innerhalb Minuten', clock: 'Schweiz, {t} Uhr',
      servicesTitle: 'Drei Bereiche. Eine Ansprechperson.',
      s1t: 'IT-Support', s2t: 'Webdesign', s3t: 'Social Media',
      s1p: 'Der Computer streikt, das WLAN spinnt, der Drucker will nicht. Ich schalte mich per Fernwartung dazu oder komme in der Region Aarau nach Absprache vorbei.',
      s1a: 'Fehlersuche und Support', s1b: 'Netzwerk und WLAN', s1c: 'Geräte und Software einrichten', s1d: 'Wartung und Updates', s1e: 'Virenentfernung', s1f: 'Datenrettung und Backups', s1g: 'Kleine Computerreparaturen',
      s2p: 'Neue Website oder die alte auf Vordermann gebracht. Schnell, sauber auf jedem Bildschirm und so gebaut, dass Google sie findet.',
      s2a: 'Responsive für Handy, Tablet, Desktop', s2b: 'Redesign bestehender Seiten', s2c: 'SEO-Grundlagen', s2d: 'Ein Jahr Wartung inklusive',
      s3p: 'Für Betriebe, die gute Arbeit machen, aber keine Zeit für Instagram und TikTok haben.',
      s3a: 'Profile aufsetzen und verbessern', s3b: 'Posts planen und veröffentlichen', s3c: 'Laufende Betreuung',
      ask: 'Dazu anfragen', more1: 'Mehr zum IT-Support in Aarau', more2: 'Mehr zum Webdesign in Aarau', more3: 'Mehr zu Social Media in Aarau',
      f1: 'IT-Support Aarau', f2: 'Webdesign Aarau', f3: 'Social Media Aarau',
      workTitle: 'Ausgewählte Projekte', workAll: 'Alle Projekte',
      stepsTitle: 'So läuft’s ab.',
      st1: 'Melde dich', st1p: 'Per Formular, Mail, Telefon oder WhatsApp. Beschreib kurz, was nicht läuft oder was du vorhast.',
      st2: 'Wir klären es', st2p: 'Ich schaue mir die Lage an und sage dir ehrlich, was es braucht und was nicht.',
      st3: 'Es läuft', st3p: 'Ich löse es per Fernwartung, vor Ort nach Absprache, und erkläre dir, was ich gemacht habe.',
      role: 'Informatiker aus Buchs AG',
      about1: 'Am liebsten arbeite ich dort, wo Technik und Gestaltung sich treffen. Du hast bei mir eine feste Ansprechperson, vom ersten Anruf bis zum letzten Update.',
      about2: 'Aus Buchs AG im Kanton Aargau: Hausbesuche in der Region Aarau nach Absprache, Fernwartung in der ganzen Schweiz. Beratung auf Deutsch, Englisch oder Albanisch.',
      cTitle: 'Was kann ich für dich tun?', mail: 'E-Mail', ctaWa: 'Per WhatsApp schreiben', replyD: 'Innerhalb Minuten', cDirect: 'Lieber direkt?', mediaNote: 'Konzept aus dem Portfolio', altIt: 'IT-Übersicht mit Geräten, Backup und Netzwerk eines Treuhandbüros', altWeb: 'Startseite der Website-Demo Uferlicht, ein Immobilienmakler am Zugersee', altSocial: 'Instagram-Profil der Demo Kernhalt mit Highlights und Beiträgen', phone: 'Telefon', waV: 'Direkt im Chat schreiben', waAria: 'Auf WhatsApp schreiben', waText: 'Hallo EndrIT Solutions, ich würde gerne eine Anfrage stellen.', where: 'Einsatzgebiet', whereV: 'Buchs AG, Region Aarau und ganze Schweiz', reply: 'Antwort',
      fTopic: 'Worum geht’s?', tIt: 'IT-Support', tWeb: 'Website', tSocial: 'Social Media', tOther: 'Etwas anderes',
      fName: 'Name', fMail: 'E-Mail', fMsg: 'Nachricht', subject: 'Anfrage',
      errEmpty: 'Bitte Name, E-Mail und Nachricht ausfüllen.', errMail: 'Diese E-Mail-Adresse sieht unvollständig aus.',
      okMailto: 'Dein Mailprogramm öffnet sich mit der fertigen Anfrage. Nur noch senden.',
      okSent: 'Danke! Deine Anfrage ist angekommen. Antwort innerhalb Minuten.',
      errSend: 'Senden hat nicht geklappt. Schreib mir bitte direkt an info@endr-it.ch.',
      sending: 'Wird gesendet …',
      capTitle: 'Kurz bestätigen, dass du kein Roboter bist', capSub: 'Ein Klick noch, dann ist deine Anfrage unterwegs.', capLoading: 'Wird geladen …',
      capCancel: 'Nicht gesendet. Du kannst es jederzeit nochmals versuchen.',
      autoresponse: 'Hallo{n}, vielen Dank für deine Anfrage! Ich habe deine Nachricht erhalten und melde mich so schnell wie möglich. Antwort innerhalb Minuten. Freundliche Grüsse, Endrit Sermaxhaj, endrIT Solutions',
      hours: 'Erreichbar', hoursV: 'Rund um die Uhr, ab 17 Uhr nur Notfälle',
      faqTitle: 'Häufige Fragen',
      q1: 'Wo bist du unterwegs?', a1: 'Websites und Social Media betreue ich schweizweit. IT-Support mache ich per Fernwartung in der ganzen Schweiz: Ich schalte mich auf deinen Computer dazu, ohne dass ich vorbeikommen muss. Hausbesuche mache ich nach Absprache in Buchs AG, Aarau, Suhr, Rohr, Rupperswil, Küttigen, Erlinsbach, Gränichen, Hunzenschwil, Ober- und Unterentfelden, Schönenwerd und Lenzburg.',
      q2: 'Für wen arbeitest du?', a2: 'Für Private und für KMU. Du hast bei mir eine feste Ansprechperson, vom ersten Anruf bis zum letzten Update.',
      q3: 'Wobei hilfst du bei IT-Problemen?', a3: 'Bei Fehlersuche und Support, Netzwerk und WLAN, beim Einrichten von Geräten und Software sowie bei Wartung und Updates. Auch Viren entfernen, Daten retten, Backups einrichten und kleine Reparaturen gehören dazu. Zum Beispiel, wenn der Computer streikt, das WLAN spinnt oder der Drucker nicht will.',
      q4: 'Was ist bei einer neuen Website dabei?', a4: 'Eine Website, die auf Handy, Tablet und Desktop sauber läuft, mit SEO-Grundlagen, damit Google sie findet. Ein Jahr Wartung ist inklusive. Bestehende Seiten gestalte ich auch neu.',
      q5: 'Übernimmst du auch Instagram und TikTok?', a5: 'Ja. Ich setze Profile auf oder verbessere sie, plane und veröffentliche Posts und betreue deine Kanäle laufend. Gedacht ist das für Betriebe, die gute Arbeit machen, aber keine Zeit für Social Media haben.',
      q6: 'Wie schnell bekomme ich eine Antwort?', a6: 'Antwort innerhalb Minuten. Du erreichst mich über das Formular, per E-Mail an info@endr-it.ch, telefonisch oder per WhatsApp unter +41 79 799 36 24.',
      q7: 'In welchen Sprachen berätst du?', a7: 'Auf Deutsch, Englisch oder Albanisch.',
      bandTitle: 'Plattformen und Werkzeuge, mit denen ich arbeite',
      legal: 'Datenschutz & Impressum', review: 'Bewertung schreiben',
      pfTitle: 'Projekte', pfLead: 'Eine Auswahl an Websites, IT-Einrichtungen und Social-Media-Auftritten.',
      fAll: 'Alle', pfEmpty: 'In dieser Kategorie ist noch nichts online. Schau bald wieder vorbei.',
      pfCta: 'Dein Projekt als nächstes?', close: 'Schliessen', visit: 'Projekt ansehen', visitDemo: 'Demo ansehen',
      example: 'Konzept', client: 'Marke', year: 'Jahr', service: 'Leistung', open: 'Details',
      cat: { web: 'Website', it: 'IT-Support', social: 'Social Media' }
    },
    en: {
      skipLink: 'Skip to content', skip: 'Skip', menu: 'Menu',
      nav1: 'Services', nav2: 'Projects', nav3: 'About', nav4: 'Contact',
      h1: 'IT support, web design & social media in Buchs AG and the Aarau region', h1a: 'Tech that', h1b: 'just works.',
      heroSub: 'For private clients and small businesses. I visit you in the Aarau region by arrangement and help remotely anywhere in Switzerland.',
      cta: 'Send a request', ctaTermin: 'Book a free call', ctaProjects: 'See projects',
      replyV: 'Replies within minutes', clock: 'Switzerland, {t}',
      servicesTitle: 'Three areas. One person to call.',
      s1t: 'IT support', s2t: 'Web design', s3t: 'Social media',
      s1p: 'The computer quits, the Wi-Fi acts up, the printer refuses. I connect remotely or visit you in the Aarau region by arrangement.',
      s1a: 'Troubleshooting and support', s1b: 'Network and Wi-Fi', s1c: 'Device and software setup', s1d: 'Maintenance and updates', s1e: 'Virus removal', s1f: 'Data recovery and backups', s1g: 'Small computer repairs',
      s2p: 'A new website, or your old one brought up to date. Fast, clean on every screen and built so Google finds it.',
      s2a: 'Responsive on phone, tablet, desktop', s2b: 'Redesign of existing sites', s2c: 'SEO basics', s2d: 'One year of maintenance included',
      s3p: 'For businesses that do great work but have no time for Instagram and TikTok.',
      s3a: 'Set up and improve profiles', s3b: 'Plan and publish posts', s3c: 'Ongoing management',
      ask: 'Ask about this', more1: 'More on IT support in Aarau (in German)', more2: 'More on web design in Aarau (in German)', more3: 'More on social media in Aarau (in German)',
      f1: 'IT support Aarau', f2: 'Web design Aarau', f3: 'Social media Aarau',
      workTitle: 'Selected projects', workAll: 'All projects',
      stepsTitle: 'How it works.',
      st1: 'Get in touch', st1p: 'By form, email, phone or WhatsApp. Briefly describe what isn’t working or what you have in mind.',
      st2: 'We sort it out', st2p: 'I look at the situation and tell you honestly what it needs and what it doesn’t.',
      st3: 'It works', st3p: 'I fix it remotely, on site by arrangement, and explain what I did.',
      role: 'IT specialist from Buchs AG, Switzerland',
      about1: 'I work best where technology and design meet. You get one fixed contact, from the first call to the last update.',
      about2: 'Based in Buchs AG in the canton of Aargau: home visits in the Aarau region by arrangement, remote support anywhere in Switzerland. Advice in German, English or Albanian.',
      cTitle: 'What can I do for you?', mail: 'Email', ctaWa: 'Message on WhatsApp', replyD: 'Within minutes', cDirect: 'Prefer to talk directly?', mediaNote: 'Concept from the portfolio', altIt: 'IT overview with devices, backup and network of an accounting office', altWeb: 'Home page of the website demo Uferlicht, a real estate agency on Lake Zug', altSocial: 'Instagram profile of the demo Kernhalt with highlights and posts', phone: 'Phone', waV: 'Message me directly', waAria: 'Message on WhatsApp', waText: 'Hello EndrIT Solutions, I would like to make an inquiry.', where: 'Service area', whereV: 'Buchs AG, Aarau region and all of Switzerland', reply: 'Reply',
      fTopic: 'What’s it about?', tIt: 'IT support', tWeb: 'Website', tSocial: 'Social media', tOther: 'Something else',
      fName: 'Name', fMail: 'Email', fMsg: 'Message', subject: 'Request',
      errEmpty: 'Please fill in name, email and message.', errMail: 'That email address looks incomplete.',
      okMailto: 'Your mail app opens with the request ready. Just hit send.',
      okSent: 'Thanks! Your request arrived. I reply within minutes.',
      errSend: 'Sending failed. Please write to info@endr-it.ch directly.',
      sending: 'Sending …',
      capTitle: 'Quickly confirm you\u2019re not a robot', capSub: 'One more click and your request is on its way.', capLoading: 'Loading …',
      capCancel: 'Not sent. You can try again any time.',
      autoresponse: 'Hi{n}, thank you for your enquiry! I have received your message and will get back to you as soon as possible, within minutes. Kind regards, Endrit Sermaxhaj, endrIT Solutions',
      hours: 'Available', hoursV: 'Around the clock, emergencies only after 5 pm',
      faqTitle: 'Frequently asked questions',
      q1: 'Where do you work?', a1: 'I look after websites and social media across Switzerland. IT support is remote anywhere in Switzerland: I connect to your computer without having to come by. I do home visits by arrangement in Buchs AG, Aarau, Suhr, Rohr, Rupperswil, Küttigen, Erlinsbach, Gränichen, Hunzenschwil, Ober- and Unterentfelden, Schönenwerd and Lenzburg.',
      q2: 'Who do you work for?', a2: 'For private clients and small businesses. You have one fixed contact person, from the first call to the last update.',
      q3: 'What IT problems do you help with?', a3: 'Troubleshooting and support, network and Wi-Fi, setting up devices and software, and maintenance and updates. I also remove viruses, recover data, set up backups and do small repairs. For example when the computer acts up, the Wi-Fi drops or the printer refuses to work.',
      q4: 'What comes with a new website?', a4: 'A website that runs cleanly on phone, tablet and desktop, with SEO basics so Google can find it. One year of maintenance is included. I also redesign existing sites.',
      q5: 'Do you also handle Instagram and TikTok?', a5: 'Yes. I set up or improve profiles, plan and publish posts and look after your channels on an ongoing basis. It is meant for businesses that do great work but have no time for social media.',
      q6: 'How quickly will I get a reply?', a6: 'Within minutes. You can reach me via the form, by email at info@endr-it.ch, by phone or on WhatsApp at +41 79 799 36 24.',
      q7: 'Which languages do you advise in?', a7: 'German, English or Albanian.',
      bandTitle: 'Platforms and tools I work with',
      legal: 'Privacy & legal notice', review: 'Write a review',
      pfTitle: 'Projects', pfLead: 'A selection of websites, IT setups and social media work.',
      fAll: 'All', pfEmpty: 'Nothing online in this category yet. Check back soon.',
      pfCta: 'Your project next?', close: 'Close', visit: 'View project', visitDemo: 'View demo',
      example: 'Concept', client: 'Brand', year: 'Year', service: 'Service', open: 'Details',
      cat: { web: 'Website', it: 'IT support', social: 'Social media' }
    }
  };

  const subs = [];
  let lang = 'de';
  try { lang = localStorage.getItem('endrit-lang') || 'de'; } catch (e) {}
  // Leistungsseiten gibt es nur auf Deutsch: dort die gespeicherte Sprache nicht anwenden
  if (!T[lang] || document.documentElement.hasAttribute('data-nur-de')) lang = 'de';

  function apply(l) {
    lang = l;
    document.documentElement.lang = l;
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const v = T[l][el.dataset.i18n];
      if (typeof v === 'string') el.textContent = v;
    });
    document.querySelectorAll('[data-i18n-alt]').forEach(el => {
      const v = T[l][el.dataset.i18nAlt];
      if (typeof v === 'string') el.alt = v;
    });
    document.querySelectorAll('.lang button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === l)));
    subs.forEach(fn => fn(l));
  }
  function set(l) { try { localStorage.setItem('endrit-lang', l); } catch (e) {} apply(l); }

  return {
    t: k => T[lang][k],
    get lang() { return lang; },
    apply, set,
    onChange: fn => subs.push(fn)
  };
})();
