(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* Leistungen: Tabs mit Pfeiltasten */
  const tabs = $$('.svc__tabs [role="tab"]');
  const select = (tab, focus) => {
    tabs.forEach((t) => {
      const on = t === tab;
      t.setAttribute('aria-selected', on);
      t.tabIndex = on ? 0 : -1;
      const p = document.getElementById(t.getAttribute('aria-controls'));
      p.hidden = !on;
      p.classList.toggle('is-in', on && !reduced);
    });
    if (focus) tab.focus();
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => select(t));
    t.addEventListener('keydown', (e) => {
      const k = e.key;
      let n = null;
      if (k === 'ArrowDown' || k === 'ArrowRight') n = tabs[(i + 1) % tabs.length];
      if (k === 'ArrowUp' || k === 'ArrowLeft') n = tabs[(i - 1 + tabs.length) % tabs.length];
      if (k === 'Home') n = tabs[0];
      if (k === 'End') n = tabs[tabs.length - 1];
      if (n) { e.preventDefault(); select(n, true); }
    });
  });

  /* Leistungs-Buttons wählen die Projektart im Formular vor */
  const art = $('#f-art');
  $$('[data-pick]').forEach((a) => a.addEventListener('click', () => {
    art.value = a.dataset.pick;
    setTimeout(() => $('#f-ort').focus({ preventScroll: true }), 600);
  }));

  /* Formular: Demo, sendet nichts */
  const form = $('.form');
  const help = $('.form__help');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let first = null;
    $$('[required]', form).forEach((f) => {
      const bad = !f.value.trim() || (f.type === 'email' && !/^\S+@\S+\.\S+$/.test(f.value));
      f.setAttribute('aria-invalid', bad);
      if (bad && !first) first = f;
    });
    help.classList.remove('is-ok');
    if (first) {
      help.textContent = 'Bitte füllen Sie die markierten Felder aus.';
      first.focus();
      return;
    }
    help.textContent = 'Danke! Das ist eine Demo, deshalb wurde nichts gesendet. Hier würde die Anfrage bei Firstwerk eingehen.';
    help.classList.add('is-ok');
    form.reset();
  });
  form.addEventListener('input', (e) => { if (e.target.getAttribute('aria-invalid') === 'true') e.target.setAttribute('aria-invalid', 'false'); });

  /* Überschriften Wort für Wort, mit unzerteiltem Namen für Screenreader */
  const split = (el) => {
    const text = el.textContent.trim();
    el.textContent = '';
    const sr = document.createElement('span');
    sr.className = 'sr-only';
    sr.textContent = text;
    const vis = document.createElement('span');
    vis.setAttribute('aria-hidden', 'true');
    text.split(/\s+/).forEach((w, i) => {
      if (i) vis.append(' ');
      const s = document.createElement('span');
      s.className = 'split-word';
      s.textContent = w;
      vis.append(s);
    });
    el.append(sr, vis);
    return $$('.split-word', vis);
  };

  const io = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
  }), { rootMargin: '0px 0px -10% 0px' });

  const start = () => {
    const g = window.gsap;
    if (reduced || !g) {
      $$('.reveal').forEach((r) => r.classList.add('is-in'));
      return;
    }
    if (window.ScrollTrigger) g.registerPlugin(ScrollTrigger);

    /* Ein einziger Smooth-Scroll: Lenis, an ScrollTrigger gekoppelt */
    if (window.Lenis) {
      const lenis = new Lenis({ lerp: 0.12 });
      lenis.on('scroll', () => window.ScrollTrigger && ScrollTrigger.update());
      g.ticker.add((t) => lenis.raf(t * 1000));
      g.ticker.lagSmoothing(0);
      $$('a[href^="#"]').forEach((a) => a.addEventListener('click', (e) => {
        const id = a.getAttribute('href');
        const t = id.length > 1 && document.querySelector(id);
        if (!t) return;
        e.preventDefault();
        lenis.scrollTo(t, { offset: -90 });
        history.replaceState(null, '', id);
      }));
    }

    /* Hero: Bild, dann Karte, dann Wörter */
    const heroWords = split($('#hero-title'));
    const tl = g.timeline({ defaults: { ease: 'power3.out' } });
    tl.from('.hero__img', { scale: 1.08, duration: 1.6, ease: 'power2.out' }, 0)
      .from('.hero__card', { y: 40, opacity: 0, duration: .9 }, .2)
      .from(heroWords, { yPercent: 60, opacity: 0, duration: .7, stagger: .05 }, .45)
      .from('.hero__side > *', { y: 16, opacity: 0, duration: .6, stagger: .08 }, .7);

    $$('[data-split]').forEach((h) => {
      if (h.id === 'hero-title') return;
      const words = split(h);
      g.from(words, {
        yPercent: 50, opacity: 0, duration: .65, stagger: .04, ease: 'power3.out',
        scrollTrigger: { trigger: h, start: 'top 85%', once: true },
      });
    });

    $$('.reveal').forEach((r) => io.observe(r));

    g.from('.fact', { y: 24, opacity: 0, duration: .7, stagger: .08, ease: 'power3.out', scrollTrigger: { trigger: '.facts', start: 'top 90%', once: true } });

    addEventListener('load', () => window.ScrollTrigger && ScrollTrigger.refresh());
    document.fonts && document.fonts.ready.then(() => window.ScrollTrigger && ScrollTrigger.refresh());
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
