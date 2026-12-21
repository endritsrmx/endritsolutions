/* Richtpreis-Rechner der Demo: einfache Beispielformel, nichts wird gesendet */
(() => {
  const $ = (s) => document.querySelector(s);
  const art = $('#c-art'), pal = $('#c-pal'), out = $('#c-preis'), info = $('#c-info'), form = $('#calc');
  if (!form) return;
  const basis = { 'Stückgut': [68, 86], 'Komplettladung': [620, 22], 'Express': [240, 58], 'Lager': [0, 14] };
  const text = {
    'Stückgut': 'Zustellung am nächsten Werktag',
    'Komplettladung': 'Direktfahrt, Abholung ab morgen',
    'Express': 'Ankunft innert 4 Stunden',
    'Lager': 'Pro Monat, inkl. Ein- und Auslagerung',
  };
  const fmt = new Intl.NumberFormat('de-CH');
  const calc = () => {
    const n = Math.min(33, Math.max(1, parseInt(pal.value, 10) || 1));
    const [fix, per] = basis[art.value] || basis['Stückgut'];
    out.textContent = 'CHF ' + fmt.format(fix + per * n);
    info.textContent = text[art.value] || '';
  };
  art.addEventListener('change', calc);
  pal.addEventListener('input', calc);
  document.querySelectorAll('[data-pick]').forEach((a) => a.addEventListener('click', () => setTimeout(calc)));
  form.addEventListener('reset', () => setTimeout(calc));
  calc();
})();
