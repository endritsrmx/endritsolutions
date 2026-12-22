/* Gemeinsam für alle Seiten: Sprache, Smooth Scroll, Header, Menü, Projekt-Karten */
window.SITE = (() => {
  'use strict';
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const I = window.I18N;

  /* ---------- Sprache ---------- */
  $$('.lang button').forEach(b => b.addEventListener('click', () => I.set(b.dataset.lang)));

  /* ---------- Thema von einer Leistungsseite ins Formular mitnehmen ---------- */
  $$('[data-thema]').forEach(a => a.addEventListener('click', () => {
    try { sessionStorage.setItem('endrit-thema', a.dataset.thema); } catch (e) {}
  }));

  /* ---------- Smooth Scroll ---------- */
  let lenis = null;
  if (!reduced && window.Lenis) {
    lenis = new Lenis({ lerp: .1, wheelMultiplier: 1, touchMultiplier: 1.4 });
    if (window.gsap) {
      if (window.ScrollTrigger) lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(t => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
    } else {
      const raf = t => { lenis.raf(t); requestAnimationFrame(raf); };
      requestAnimationFrame(raf);
    }
  }

  /* Anker auf derselben Seite weich anspringen (auch "index.html#x" auf der Startseite) */
  const onHome = document.body.classList.contains('page-home');
  $$('a[href*="#"]').forEach(a => {
    const href = a.getAttribute('href');
    const hash = href.slice(href.indexOf('#'));
    const samePage = href.startsWith('#') || (onHome && href.startsWith('index.html#'));
    if (!samePage || hash.length < 2) return;
    a.addEventListener('click', e => {
      const target = $(hash);
      if (!target) return;
      e.preventDefault();
      closeMenu();
      if (lenis) lenis.scrollTo(target, { offset: hash === '#start' ? 0 : -8, duration: 1.2 });
      else target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
      history.replaceState(null, '', hash);
    });
  });

  /* ---------- Header: Hintergrund ab Scroll, beim Runterscrollen ausblenden ---------- */
  const top = $('#top');
  let lastY = 0;
  function onScroll(y) {
    if (!top) return;
    top.classList.toggle('is-scrolled', y > 12);
    const down = y > lastY + 4, up = y < lastY - 4;
    if (down && y > 480 && !top.classList.contains('menu-open')) top.classList.add('is-hidden');
    else if (up || y < 480) top.classList.remove('is-hidden');
    lastY = y;
  }
  if (lenis) lenis.on('scroll', e => onScroll(e.scroll));
  else addEventListener('scroll', () => onScroll(scrollY), { passive: true });
  onScroll(scrollY);

  /* ---------- Mobiles Menü ---------- */
  const menuBtn = $('.top__menu'), menu = $('#menu');
  function closeMenu() {
    if (!menuBtn || menuBtn.getAttribute('aria-expanded') !== 'true') return;
    menuBtn.setAttribute('aria-expanded', 'false'); menu.classList.remove('is-open'); top.classList.remove('menu-open');
    if (lenis) lenis.start();
  }
  if (menuBtn) {
    menuBtn.addEventListener('click', () => {
      const open = menuBtn.getAttribute('aria-expanded') !== 'true';
      if (!open) return closeMenu();
      menuBtn.setAttribute('aria-expanded', 'true'); menu.classList.add('is-open'); top.classList.add('menu-open');
      if (lenis) lenis.stop();
    });
    addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
    $$('a', menu).forEach(a => a.addEventListener('click', closeMenu));
  }
  if (document.body.classList.contains('page-projects')) {
    const cur = $('[data-nav="projekte"]'); if (cur) cur.setAttribute('aria-current', 'page');
  }

  $$('.year').forEach(y => (y.textContent = new Date().getFullYear()));

  /* ---------- Projekt-Karte ---------- */
  function txt(p, key) {
    return (I.lang === 'en' && p.en && p.en[key]) || p[key] || '';
  }
  /* Alt-Text des i-ten Projektbilds in der aktuellen Sprache */
  function alt(p, i = 0) {
    const v = (I.lang === 'en' && p.en && p.en.alt && p.en.alt[i]) || (p.alt && p.alt[i]) || txt(p, 'title');
    return String(v).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  }
  function card(p, { asButton = false, eager = false } = {}) {
    const el = document.createElement(asButton ? 'div' : 'a');
    el.className = 'card';
    if (!asButton) el.href = 'projekte.html#' + p.id;
    const cat = I.t('cat')[p.category] || '';
    const inner = `
      <figure class="card__media">
        <img src="${p.cover}" alt="${alt(p, 0)}" width="1600" height="1200" ${eager ? '' : 'loading="lazy"'} decoding="async">
        ${p.example ? `<span class="card__tag">${I.t('example')}</span>` : ''}
      </figure>
      <div class="card__cap">
        <h3 class="card__title">${txt(p, 'title')}</h3>
        <p class="card__meta">${cat}, ${p.year}</p>
      </div>
      <p class="card__sum">${txt(p, 'summary')}</p>`;
    if (asButton) {
      el.innerHTML = `<button class="card__btn" type="button" data-id="${p.id}" aria-haspopup="dialog">${inner}</button>`;
    } else el.innerHTML = inner;
    return el;
  }

  /* ---------- WhatsApp: Chat-Link mit Text in der aktiven Sprache ---------- */
  const waLinks = $$('[data-wa]');
  const waFloat = $('.wa');
  const WA_NR = '41797993624';
  const waMsg = () => encodeURIComponent(I.t('waText'));
  I.onChange(() => waLinks.forEach(a => {
    a.href = 'https://wa.me/' + WA_NR + '?text=' + waMsg();   // Fallback ohne JS
    if (a === waFloat) a.setAttribute('aria-label', I.t('waAria'));
  }));
  // Klick öffnet direkt den Chat, ohne die Zwischenseite von wa.me:
  // Handy → WhatsApp-App (Fallback wa.me, falls die App fehlt), Desktop → WhatsApp Web
  const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent)
    || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  waLinks.forEach(a => a.addEventListener('click', e => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    if (isMobile) {
      const fallback = setTimeout(() => { if (!document.hidden) location.href = a.href; }, 1600);
      document.addEventListener('visibilitychange', () => clearTimeout(fallback), { once: true });
      location.href = 'whatsapp://send?phone=' + WA_NR + '&text=' + waMsg();
    } else {
      window.open('https://web.whatsapp.com/send?phone=' + WA_NR + '&text=' + waMsg(), '_blank', 'noopener');
    }
  }));
  // Im Kontaktbereich steht WhatsApp schon in der Liste: schwebenden Button dort ausblenden
  const contact = $('#kontakt');
  if (waFloat && contact && 'IntersectionObserver' in window) {
    // Ausblenden, solange Hero oder Kontakt mit eigenem WhatsApp-Knopf sichtbar sind
    const seen = new Set();
    const io = new IntersectionObserver(es => {
      es.forEach(e => e.isIntersecting ? seen.add(e.target) : seen.delete(e.target));
      waFloat.classList.toggle('is-hidden', seen.size > 0);
    }, { rootMargin: '0px 0px -30% 0px' });
    io.observe(contact);
    const heroEl = $('.hero');
    if (heroEl) io.observe(heroEl);
  }

  I.apply(I.lang);

  return { $, $$, reduced, fine, lenis, card, txt, alt };
})();
