/* Konzept-Demo von endrIT Solutions: Tabs, Formular-Demo und Bewegung */
(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* Tabs: jede [role=tablist] steuert ihre Panels, Pfeiltasten wechseln */
  $$('[role="tablist"]').forEach((list) => {
    const tabs = $$('[role="tab"]', list);
    const select = (tab, focus) => {
      tabs.forEach((t) => {
        const on = t === tab;
        t.setAttribute('aria-selected', on);
        t.tabIndex = on ? 0 : -1;
        const id = t.getAttribute('aria-controls');
        if (id) {
          const p = document.getElementById(id);
          p.hidden = !on;
          p.classList.toggle('is-in', on && !reduced);
        }
      });
      if (tab.dataset.filter !== undefined) {
        const f = tab.dataset.filter;
        $$(list.dataset.items).forEach((it) => { it.hidden = !!f && !it.dataset.tags.split(' ').includes(f); });
      }
      if (focus) tab.focus();
      list.dispatchEvent(new CustomEvent('tabchange', { detail: tab }));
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
  });

  /* Buttons mit data-pick füllen ein Formularfeld vor */
  $$('[data-pick]').forEach((a) => a.addEventListener('click', () => {
    const [sel, val] = a.dataset.pick.split('=');
    const f = $(sel);
    if (f) f.value = val;
  }));

  /* Formulare: Demo, senden nichts */
  $$('form[data-demo]').forEach((form) => {
    const help = $('.form__help', form);
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let first = null;
      $$('[required]', form).forEach((f) => {
        const bad = !f.value.trim() || (f.type === 'email' && !/^\S+@\S+\.\S+$/.test(f.value));
        f.setAttribute('aria-invalid', bad);
        if (bad && !first) first = f;
      });
      if (help) help.classList.remove('is-ok');
      if (first) {
        if (help) help.textContent = 'Bitte füllen Sie die markierten Felder aus.';
        first.focus();
        return;
      }
      if (help) { help.textContent = form.dataset.demo; help.classList.add('is-ok'); }
      form.reset();
    });
    form.addEventListener('input', (e) => { if (e.target.getAttribute('aria-invalid') === 'true') e.target.setAttribute('aria-invalid', 'false'); });
  });

  /* Überschriften Wort für Wort, unzerteilter Name für Screenreader */
  const split = (el) => {
    const text = el.textContent.trim().replace(/\s+/g, ' ');
    el.textContent = '';
    const sr = document.createElement('span');
    sr.className = 'sr-only';
    sr.textContent = text;
    const vis = document.createElement('span');
    vis.setAttribute('aria-hidden', 'true');
    text.split(' ').forEach((w, i) => {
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
  }), { rootMargin: '0px 0px -8% 0px' });

  const start = () => {
    const g = window.gsap;
    if (reduced || !g) { $$('.reveal').forEach((r) => r.classList.add('is-in')); return; }
    if (window.ScrollTrigger) g.registerPlugin(ScrollTrigger);

    /* Ein Smooth-Scroll: Lenis, an ScrollTrigger gekoppelt */
    if (window.Lenis) {
      const lenis = new Lenis({ lerp: 0.12 });
      lenis.on('scroll', () => window.ScrollTrigger && ScrollTrigger.update());
      g.ticker.add((t) => lenis.raf(t * 1000));
      g.ticker.lagSmoothing(0);
      const off = -(parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 80);
      $$('a[href^="#"]').forEach((a) => a.addEventListener('click', (e) => {
        const id = a.getAttribute('href');
        const t = id.length > 1 && document.querySelector(id);
        if (!t) return;
        e.preventDefault();
        lenis.scrollTo(t, { offset: off });
        history.replaceState(null, '', id);
      }));
    }

    /* Hero: Bild, Überschrift Wort für Wort, dann der Rest */
    const h1 = $('[data-hero] h1');
    const tl = g.timeline({ defaults: { ease: 'power3.out' } });
    const media = $('[data-hero-media]');
    if (media) tl.from(media, { scale: 1.06, opacity: 0, duration: 1.4, ease: 'power2.out' }, 0);
    if (h1) tl.from(split(h1), { yPercent: 60, opacity: 0, duration: .75, stagger: .05 }, .25);
    tl.from($$('[data-hero-rest]'), { y: 18, opacity: 0, duration: .7, stagger: .08 }, .6);

    $$('[data-split]').forEach((h) => {
      if (h === h1) return;
      g.from(split(h), {
        yPercent: 50, opacity: 0, duration: .65, stagger: .04, ease: 'power3.out',
        scrollTrigger: { trigger: h, start: 'top 86%', once: true },
      });
    });
    $$('.reveal').forEach((r) => io.observe(r));

    addEventListener('load', () => window.ScrollTrigger && ScrollTrigger.refresh());
    if (document.fonts) document.fonts.ready.then(() => window.ScrollTrigger && ScrollTrigger.refresh());
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
