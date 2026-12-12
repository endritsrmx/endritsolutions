(() => {
  const toast = document.querySelector('[data-toast]');
  let toastTimer;
  const demoNote = (what) => `Das ist eine Demo. Hier würde ${what} starten.`;
  const showToast = (msg) => {
    toast.textContent = msg;
    toast.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-on'), 4200);
  };

  // Bestellbox: Summe rechnen, beim Absenden nur den Demo-Hinweis zeigen
  const form = document.querySelector('.counter');
  if (form) {
    const out = form.querySelector('[data-total]');
    const help = form.querySelector('[data-help]');
    const sum = () => {
      const b = parseFloat(form.querySelector('input[name="burger"]:checked').value);
      const w = parseFloat(form.querySelector('input[name="weg"]:checked').value);
      out.textContent = (b + w).toFixed(2);
    };
    form.addEventListener('change', sum);
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      help.textContent = demoNote(form.dataset.demo);
    });
    sum();
  }

  document.querySelectorAll('button[data-demo]').forEach((btn) => {
    btn.addEventListener('click', () => showToast(demoNote(btn.dataset.demo)));
  });

  // Karte: Tabs mit Pfeiltasten
  const tabs = [...document.querySelectorAll('[role="tab"]')];
  const select = (tab, focus) => {
    tabs.forEach((t) => {
      const on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
    });
    if (focus) tab.focus();
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => select(t));
    t.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        select(tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length], true);
      }
    });
  });
  if (tabs.length) select(tabs[0]);

  // Öffnungszeiten: heutigen Tag markieren, Zeile im Banner anpassen
  const day = new Date().getDay();
  const row = document.querySelector(`.week tr[data-day="${day}"]`);
  if (row) {
    row.classList.add('is-today');
    row.querySelector('th').insertAdjacentHTML('beforeend', ' <span class="today">heute</span>');
    const hours = row.querySelector('td').textContent;
    const line = document.querySelector('[data-today-line]');
    if (line) {
      const end = hours.match(/bis (\d+) Uhr$/);
      line.textContent = end ? `Heute offen bis ${end[1]} Uhr.` : 'Heute Ruhetag.';
    }
  }

  // So wird gequetscht: Bild wechselt mit dem Schritt
  const imgs = [...document.querySelectorAll('.press__visual img[data-step]')];
  const panels = document.querySelectorAll('[data-step-panel]');
  if (imgs.length && 'IntersectionObserver' in window && matchMedia('(min-width: 60rem)').matches) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const n = Number(e.target.dataset.stepPanel);
        const pick = n >= 3 ? '3' : '1';
        imgs.forEach((im) => im.classList.toggle('is-off', im.dataset.step !== pick));
        panels.forEach((p) => p.classList.toggle('is-now', p === e.target));
      });
    }, { rootMargin: '-45% 0px -45% 0px' });
    panels.forEach((p) => io.observe(p));
  }
})();
