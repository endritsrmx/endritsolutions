(() => {
  const form = document.querySelector('.picker');
  const days = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];
  const longDays = ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'];
  const times = ['09.00', '10.00', '11.00', '13.30', '14.30', '15.30', '16.30', '17.30'];

  // Die nächsten fünf Öffnungstage (Dienstag bis Samstag), ab morgen
  const open = [];
  const d = new Date();
  d.setHours(12, 0, 0, 0);
  d.setDate(d.getDate() + 1);
  while (open.length < 5) {
    if (d.getDay() >= 2) open.push(new Date(d));
    d.setDate(d.getDate() + 1);
  }
  const fmt = (x) => `${x.getDate()}.${x.getMonth() + 1}.`;

  // Beispielbelegung: fest aus dem Datum abgeleitet, damit sie beim Neuladen gleich bleibt
  const busy = (date, i) => ((date.getDate() * 7 + date.getMonth() * 3 + i * 5) % 8) < 3;

  if (form) {
    const dayInputs = [...form.querySelectorAll('[data-days] input')];
    dayInputs.forEach((inp, i) => {
      const date = open[i];
      inp.value = `${longDays[date.getDay()]} ${fmt(date)}`;
      form.querySelector(`label[for="${inp.id}"]`).textContent = `${days[date.getDay()]} ${fmt(date)}`;
    });

    const grid = form.querySelector('.slots__grid');
    const sum = form.querySelector('[data-sum]');
    const help = form.querySelector('[data-help]');
    let chosen = null;

    const describe = () => {
      const art = form.querySelector('input[name="art"]:checked').value;
      const tag = form.querySelector('input[name="tag"]:checked').value;
      sum.textContent = chosen ? `${art}, ${tag}, ${chosen} Uhr` : 'Noch keine Zeit gewählt.';
    };

    const render = () => {
      const idx = dayInputs.findIndex((x) => x.checked);
      const date = open[idx];
      chosen = null;
      grid.innerHTML = times.map((t, i) => busy(date, i)
        ? `<button type="button" class="slot" disabled>${t} <span class="tag tag--out">besetzt</span></button>`
        : `<button type="button" class="slot" aria-pressed="false" data-time="${t}">${t} <span class="tag tag--in">frei</span></button>`).join('');
      describe();
    };

    grid.addEventListener('click', (e) => {
      const btn = e.target.closest('.slot');
      if (!btn || btn.disabled) return;
      grid.querySelectorAll('.slot[aria-pressed]').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      chosen = btn.dataset.time || btn.firstChild.textContent.trim();
      help.textContent = '';
      describe();
    });

    form.addEventListener('change', (e) => {
      if (e.target.name === 'tag') render(); else describe();
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!chosen) {
        help.textContent = 'Bitte zuerst eine freie Zeit wählen.';
        const first = grid.querySelector('.slot:not([disabled])');
        if (first) first.focus();
        return;
      }
      help.textContent = `Das ist eine Demo. Hier würde ${form.dataset.demo} starten.`;
    });

    render();

    // Nächster freier Termin in der Leiste unten
    const next = document.querySelector('[data-next]');
    if (next) {
      outer: for (const date of open) {
        for (let i = 0; i < times.length; i++) {
          if (!busy(date, i)) { next.textContent = `Nächster freier Termin: ${days[date.getDay()]} ${fmt(date)}, ${times[i]} Uhr`; break outer; }
        }
      }
    }
  }

  // Buchungsleiste erst zeigen, wenn der Hero aus dem Bild ist
  const dock = document.querySelector('[data-dock]');
  const hero = document.querySelector('.hero');
  if (dock && hero && 'IntersectionObserver' in window) {
    new IntersectionObserver(([e]) => dock.classList.toggle('is-on', !e.isIntersecting)).observe(hero);
  } else if (dock) dock.classList.add('is-on');

  // Preisliste: Damen und Herren als Tabs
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

  // Öffnungszeiten: heutigen Tag markieren
  const today = String(new Date().getDay());
  document.querySelectorAll('.week tr[data-day]').forEach((tr) => {
    if (tr.dataset.day.split(' ').includes(today)) {
      tr.classList.add('is-today');
      tr.querySelector('th').insertAdjacentHTML('beforeend', ' <span class="tag tag--on">heute</span>');
    }
  });
})();
