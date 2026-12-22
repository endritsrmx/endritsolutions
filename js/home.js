/* Startseite: Uhr, Pixel-Ziffern, Projekte-Auszug, Band, Formular, Bewegung */
(() => {
  'use strict';
  const { $, $$, reduced, fine, lenis, card } = window.SITE;
  const I = window.I18N;
  const hasGsap = !!window.gsap;
  const SQ = 13 / 17.75;               // Pixelgrösse im Logo (Anteil der Rasterzelle)
  const OFF = (1 - SQ) / 2;
  const rand = (a, b) => a + Math.random() * (b - a);

  /* ======================= Uhr ======================= */
  const clockEl = $('#clock');
  function tick() {
    const t = new Intl.DateTimeFormat('de-CH', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Zurich' }).format(new Date());
    if (clockEl) clockEl.textContent = I.t('clock').replace('{t}', t);
  }
  tick(); setInterval(tick, 15000); I.onChange(tick);

  /* ======================= Pixel-Grafiken ======================= */
  const DIGITS = {
    1: ['..#..', '.##..', '#.#..', '..#..', '..#..', '..#..', '####c'],
    2: ['.###.', '#...#', '....#', '...#.', '..#..', '.#...', '####c'],
    3: ['####.', '....#', '....#', '.###.', '....#', '....#', '####c']
  };
  function pixelSVG(map) {
    const w = map[0].length, h = map.length;
    let r = '';
    map.forEach((row, y) => [...row].forEach((ch, x) => {
      if (ch === '.') return;
      r += `<rect ${ch === 'c' ? 'class="c" ' : ''}x="${(x + OFF).toFixed(3)}" y="${(y + OFF).toFixed(3)}" width="${SQ.toFixed(3)}" height="${SQ.toFixed(3)}"/>`;
    }));
    return `<svg viewBox="0 0 ${w} ${h}" aria-hidden="true">${r}</svg>`;
  }
  $$('.step__num').forEach(s => { s.innerHTML = pixelSVG(DIGITS[s.dataset.digit]); });

  /* ======================= Projekte-Auszug ======================= */
  const teaser = $('#workTeaser');
  function renderTeaser() {
    if (!teaser || !window.PROJECTS) return;
    const list = [...PROJECTS].sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0)).slice(0, 3);
    teaser.innerHTML = '';
    list.forEach(p => teaser.appendChild(card(p)));
  }
  renderTeaser(); I.onChange(renderTeaser);

  /* ======================= Tech-Band (nahtlose Schleife) ======================= */
  const track = $('#bandTrack');
  if (track) {
    const list = $('.band__list', track);
    const inner = document.createElement('div');
    inner.className = 'band__inner';
    track.appendChild(inner);
    inner.appendChild(list);
    const clone = list.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    inner.appendChild(clone);
  }

  /* ======================= Formular (FormSubmit + Captcha-Fenster) ======================= */
  const form = $('#form');
  const modal = $('#fsModal'), frame = $('#fsFrame');
  if (form) {
    const status = $('#formStatus');
    const hid = n => form.querySelector(`input[type=hidden][name="${n}"]`);
    let armed = false;
    form.addEventListener('submit', e => {
      const name = form.elements.name.value.trim();
      const email = form.elements.email.value.trim();
      const msg = form.elements.message.value.trim();
      $$('.is-invalid', form).forEach(x => { x.classList.remove('is-invalid'); x.removeAttribute('aria-invalid'); });
      if (!name || !email || !msg) {
        e.preventDefault();
        [['name', name], ['email', email], ['message', msg]].forEach(([n, v]) => { if (!v) { form.elements[n].classList.add('is-invalid'); form.elements[n].setAttribute('aria-invalid', 'true'); } });
        status.textContent = I.t('errEmpty');
        (form.querySelector('.is-invalid') || form.elements.name).focus();
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
        e.preventDefault(); form.elements.email.classList.add('is-invalid'); form.elements.email.setAttribute('aria-invalid', 'true'); form.elements.email.focus();
        status.textContent = I.t('errMail'); return;
      }
      const checked = form.querySelector('input[name="topic"]:checked');
      hid('service').value = checked ? checked.nextElementSibling.textContent : '';
      hid('_replyto').value = email;
      const first = name.split(' ').filter(Boolean)[0];
      hid('_autoresponse').value = I.t('autoresponse').replace('{n}', first ? ' ' + first : '');
      hid('_next').value = new URL('gesendet.html', location.href).href;
      status.textContent = I.t('sending');
      // Formular schickt normal ins iframe im Fenster, dort erscheint das Captcha von FormSubmit
      armed = true;
      modal.classList.add('is-loading');
      if (!modal.open) modal.showModal();
      if (lenis) lenis.stop();
    });
    frame.addEventListener('load', () => { if (armed) modal.classList.remove('is-loading'); });
    function closeModal(sent) {
      armed = false;
      if (modal.open) modal.close();
      try { frame.src = 'about:blank'; } catch (x) {}
      if (lenis) lenis.start();
      if (sent) { form.reset(); status.textContent = I.t('okSent'); }
      else status.textContent = I.t('capCancel');
    }
    $('#fsClose').addEventListener('click', () => closeModal(false));
    modal.addEventListener('cancel', e => { e.preventDefault(); closeModal(false); });
    addEventListener('message', e => {
      if (e.origin !== location.origin || !e.data || e.data.type !== 'endrit-form-sent') return;
      closeModal(true);
    });
    // Rückkehr ohne Fenster (z. B. ohne JavaScript im iframe): ?gesendet=1
    const q = new URLSearchParams(location.search);
    if (q.get('gesendet') === '1') {
      status.textContent = I.t('okSent');
      history.replaceState(null, '', location.pathname + '#kontakt');
    }
  }
  // Thema, das auf einer Leistungsseite gewählt wurde
  try {
    const thema = sessionStorage.getItem('endrit-thema');
    sessionStorage.removeItem('endrit-thema');
    const r = form && ['it', 'web', 'social'].includes(thema) && form.querySelector(`input[value="${thema}"]`);
    if (r) r.checked = true;
  } catch (e) {}
  $$('[data-pick]').forEach(a => a.addEventListener('click', () => {
    const r = form && form.querySelector(`input[value="${a.dataset.pick}"]`);
    if (r) r.checked = true;
    // Tastatur: weiter im Formular statt in den Leistungen
    if (form) setTimeout(() => form.elements.name.focus({ preventScroll: true }), 50);
  }));


  /* ======================= Bewegung ======================= */
  // Ohne GSAP oder bei reduzierter Bewegung: alles steht sofort im Endzustand
  if (!hasGsap || reduced) return;
  gsap.registerPlugin(ScrollTrigger);

  /* Überschriften wortweise: Screenreader lesen den ganzen Text (sr-only),
     die animierten Wörter sind aria-hidden. Ein Sprachwechsel ersetzt beides durch Klartext. */
  function splitWords(el) {
    const text = el.textContent.replace(/\s+/g, ' ').trim();
    if (!text || el.children.length) return [];
    el.textContent = '';
    const sr = document.createElement('span');
    sr.className = 'sr-only'; sr.textContent = text;
    const vis = document.createElement('span');
    vis.setAttribute('aria-hidden', 'true');
    el.append(sr, vis);
    return text.split(' ').map((w, i, a) => {
      const s = document.createElement('span');
      s.className = 'split-word'; s.textContent = w;
      vis.appendChild(s);
      if (i < a.length - 1) vis.appendChild(document.createTextNode(' '));
      return s;
    });
  }

  /* ----- Hero-Auftritt: eine orchestrierte Sequenz ----- */
  const heroWords = $$('.hero__line').flatMap(l => splitWords(l));
  gsap.timeline({ delay: .1 })
    .from(heroWords, { yPercent: 110, opacity: 0, rotate: 4, duration: 1.1, ease: 'expo.out', stagger: .07 }, 0)
    .from('.hero__sub', { y: 16, opacity: 0, duration: .8, ease: 'power3.out' }, .35)
    .from('.hero__actions > *', { y: 12, opacity: 0, duration: .7, ease: 'power3.out', stagger: .08 }, .45)
    .from('.hero__meta', { opacity: 0, duration: .8, ease: 'power1.out' }, .6);

  /* ----- Abschnittsüberschriften ----- */
  $$('.h2, .contact__title').forEach(h => {
    const words = splitWords(h);
    if (!words.length) return;
    gsap.from(words, {
      yPercent: 100, opacity: 0, duration: .9, ease: 'expo.out', stagger: .05,
      scrollTrigger: { trigger: h, start: 'top 86%', once: true }
    });
  });

  /* ----- Leistungen: Bild deckt sich auf, Text folgt ----- */
  $$('.service').forEach(s => {
    const frame = $('.service__frame', s), img = $('img', s);
    const tl = gsap.timeline({ scrollTrigger: { trigger: s, start: 'top 78%', once: true } });
    tl.fromTo(frame, { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.2, ease: 'expo.inOut', clearProps: 'clipPath' }, 0)
      .from(img, { scale: 1.15, duration: 1.6, ease: 'expo.out', clearProps: 'transform' }, .1)
      .from($$('.service__title, .service__body > *', s), { y: 20, opacity: 0, duration: .8, ease: 'power3.out', stagger: .06 }, .15);
    // Leichte Parallaxe im Bild, nur auf grossen Bildschirmen
    if (fine && innerWidth > 900) gsap.fromTo(img, { yPercent: -4 }, {
      yPercent: 4, ease: 'none', immediateRender: false,
      scrollTrigger: { trigger: s, start: 'top bottom', end: 'bottom top', scrub: true }
    });
  });

  /* ----- Ablauf: Ziffern setzen sich aus Pixeln zusammen ----- */
  $$('.step__num svg').forEach(svg => {
    gsap.from($$('rect', svg), {
      x: () => rand(-2.5, 2.5), y: () => rand(-2.5, 2.5), opacity: 0, duration: .7, ease: 'expo.out',
      stagger: { each: .025, from: 'random' },
      scrollTrigger: { trigger: svg, start: 'top 86%', once: true }
    });
  });

  /* ----- Projekte: Bilder decken sich von unten auf ----- */
  function revealCards() {
    ScrollTrigger.batch('.work__grid .card__media img', {
      start: 'top 92%', once: true,
      onEnter: els => gsap.fromTo(els, { clipPath: 'inset(100% 0% 0% 0%)', scale: 1.08 }, {
        clipPath: 'inset(0% 0% 0% 0%)', scale: 1, duration: 1.1, ease: 'expo.out', stagger: .12, clearProps: 'clipPath,transform'
      })
    });
  }
  revealCards();

  /* ----- Über mich: Foto fährt leicht mit ----- */
  const photo = $('.about__photo img');
  if (photo && innerWidth > 860) gsap.fromTo(photo, { scale: 1.12, yPercent: -3 }, {
    scale: 1, yPercent: 3, ease: 'none',
    scrollTrigger: { trigger: '.about', start: 'top bottom', end: 'bottom top', scrub: true }
  });

  // Masse neu messen, sobald Schrift und Bilder da sind
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => ScrollTrigger.refresh());
  addEventListener('load', () => ScrollTrigger.refresh());
})();
