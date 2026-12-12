(() => {
  // Konstruktionslinien aus den echten Metriken der Schrift, beschriftet wie Höhenkoten im Schnitt
  const type = document.querySelector('[data-guides]');
  const plumb = document.querySelector('.plumb');
  const drawGuides = () => {
    if (!type) return;
    type.querySelectorAll('.guide').forEach((g) => g.remove());
    const h1 = type.querySelector('h1');
    const cs = getComputedStyle(h1);
    const size = parseFloat(cs.fontSize);
    const ctx = document.createElement('canvas').getContext('2d');
    ctx.font = `${cs.fontWeight} ${size}px ${cs.fontFamily}`;
    const m = ctx.measureText('Hxp');
    const cap = ctx.measureText('H').actualBoundingBoxAscent;
    const xh = ctx.measureText('x').actualBoundingBoxAscent;
    const desc = ctx.measureText('p').actualBoundingBoxDescent;
    const asc = m.fontBoundingBoxAscent, fdesc = m.fontBoundingBoxDescent;
    const lh = parseFloat(cs.lineHeight) || size * 1.04;
    const lines = Math.max(1, Math.round(h1.getBoundingClientRect().height / lh));
    const baseline = h1.offsetTop + (lh - (asc + fdesc)) / 2 + asc;
    // Lot: vom oberen Rand bis auf die Versalhöhe, über dem Stamm des «L»
    if (plumb) {
      const text = h1.textContent;
      const lead = text.slice(0, text.indexOf('Lot'));
      const x = h1.offsetLeft + (lines > 1 ? ctx.measureText('G').width / 2 : ctx.measureText(lead).width + size * 0.1);
      const topPx = -parseFloat(getComputedStyle(plumb).top);
      plumb.style.setProperty('--plumb-x', `${x}px`);
      plumb.style.setProperty('--plumb-h', `${Math.max(0, topPx + baseline - cap - 20)}px`);
    }
    if (lines > 1) return; // Linien nur einzeilig
    const rows = [
      ['OK Dach', baseline - cap],
      ['OK Decke', baseline - xh],
      ['±0.00', baseline],
      ['UK Fundament', baseline + desc],
    ];
    rows.forEach(([name, y], i) => {
      const g = document.createElement('div');
      g.className = 'guide';
      g.setAttribute('aria-hidden', 'true');
      g.style.top = `${y}px`;
      g.style.setProperty('--i', i);
      g.innerHTML = `<span>${name}</span>`;
      type.appendChild(g);
    });
  };
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(drawGuides); else drawGuides();
  let t;
  addEventListener('resize', () => { clearTimeout(t); t = setTimeout(drawGuides, 150); });

  // Referenzen: Liste öffnet das Projekt
  const index = document.querySelector('[data-index]');
  if (index) {
    const tabs = [...index.querySelectorAll('[role="tab"]')];
    const select = (tab) => {
      tabs.forEach((t) => {
        const on = t === tab;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
      });
    };
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => select(t));
      t.addEventListener('keydown', (e) => {
        const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
        if (!d) return;
        e.preventDefault();
        const n = tabs[(i + d + tabs.length) % tabs.length];
        n.focus(); select(n);
      });
    });
    select(tabs.find((t) => t.getAttribute('aria-selected') === 'true') || tabs[0]);
  }

  // Leistungs-Links wählen das Vorhaben im Formular vor
  document.querySelectorAll('[data-art]').forEach((a) => a.addEventListener('click', () => {
    const r = document.querySelector(`input[name="art"][value="${a.dataset.art}"]`);
    if (r) r.checked = true;
  }));

  // Fake-Aktion: nichts wird gesendet
  document.querySelectorAll('form[data-demo]').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      form.querySelector('[role="status"]').textContent = `Das ist eine Demo. Hier würde ${form.dataset.demo} starten.`;
    });
  });
})();
