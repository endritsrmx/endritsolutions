(() => {
  // Heute in der Wochenübersicht markieren
  const today = new Date().getDay();
  const row = document.querySelector(`[data-week] tr[data-day="${today}"]`);
  if (row) {
    row.classList.add('is-today');
    row.querySelector('th').insertAdjacentHTML('beforeend', '<span class="visually-hidden"> (heute)</span>');
  }

  // «Anfragen» in der Behandlungsliste wählt die Behandlung im Formular vor
  const select = document.getElementById('beh');
  document.querySelectorAll('[data-pick]').forEach((a) => a.addEventListener('click', () => {
    if (select) select.value = a.dataset.pick;
  }));

  // Fake-Aktion: nichts wird gesendet
  document.querySelectorAll('form[data-demo]').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      form.querySelector('[role="status"]').textContent = `Das ist eine Demo. Hier würde ${form.dataset.demo} starten.`;
    });
  });
})();
