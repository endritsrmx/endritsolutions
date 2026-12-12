(() => {
  // Die nächsten drei Arbeitstage für das Erstgespräch
  const days = ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'];
  const months = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
  const next = [];
  const d = new Date();
  while (next.length < 3) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() !== 0 && d.getDay() !== 6) next.push(new Date(d));
  }
  const label = (x) => `${days[x.getDay()]}, ${x.getDate()}. ${months[x.getMonth()]}`;
  const rows = [...document.querySelectorAll('[data-slots] li')];
  rows.forEach((li, i) => { li.querySelector('.slots__day').textContent = label(next[i]); });

  // Wunschtermin im Formular aus denselben Zeiten
  const select = document.querySelector('[data-slot-select]');
  if (select) {
    select.innerHTML = '';
    rows.forEach((li) => {
      const day = li.querySelector('.slots__day').textContent;
      li.querySelectorAll('.slot').forEach((b) => select.add(new Option(`${day}, ${b.textContent} Uhr`)));
    });
  }

  // Zeit wählen: nichts wird gebucht
  const note = document.querySelector('.sheet__note');
  const slots = [...document.querySelectorAll('.slot')];
  slots.forEach((b) => b.addEventListener('click', () => {
    slots.forEach((o) => o.setAttribute('aria-pressed', String(o === b)));
    const day = b.closest('li').querySelector('.slots__day').textContent;
    if (select) select.value = `${day}, ${b.textContent} Uhr`;
    note.textContent = 'Das ist eine Demo. Hier würde die Terminbuchung starten.';
  }));

  // Leistungen: Umschalter
  document.querySelectorAll('[role="tablist"]').forEach((list) => {
    const tabs = [...list.querySelectorAll('[role="tab"]')];
    const show = (tab) => tabs.forEach((t) => {
      const on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
    });
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => show(t));
      t.addEventListener('keydown', (e) => {
        const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
        if (!step) return;
        e.preventDefault();
        const n = tabs[(i + step + tabs.length) % tabs.length];
        n.focus({ preventScroll: true }); show(n);
      });
    });
    show(tabs.find((t) => t.getAttribute('aria-selected') === 'true') || tabs[0]);
  });

  // Fake-Aktion: nichts wird gesendet
  document.querySelectorAll('form[data-demo]').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      form.querySelector('[role="status"]').textContent = `Das ist eine Demo. Hier würde ${form.dataset.demo} starten.`;
    });
  });
})();
