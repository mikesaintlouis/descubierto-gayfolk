(function () {
  const search = document.getElementById('track-search');
  const pills = Array.from(document.querySelectorAll('.pill'));
  const rows = Array.from(document.querySelectorAll('.track-row'));
  const counter = document.getElementById('track-count');
  let activeFilter = 'all';

  function norm(s) {
    return (s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  }

  function apply() {
    const q = norm(search ? search.value.trim() : '');
    let shown = 0;
    for (const row of rows) {
      const title = norm(row.dataset.title);
      const temas = norm(row.dataset.temas);
      const hasNote = row.dataset.note === 'true';
      let ok = true;
      if (activeFilter === 'notes') ok = hasNote;
      else if (activeFilter === 'humor') ok = temas.includes('humor');
      else if (activeFilter === 'narci') ok = temas.includes('narcisismo') || temas.includes('desamor');
      else if (activeFilter === 'pop') ok = temas.includes('cultura pop');
      if (ok && q) ok = title.includes(q) || temas.includes(q);
      row.hidden = !ok;
      if (ok) shown++;
    }
    if (counter) counter.textContent = `Mostrando ${shown} de ${rows.length} pistas`;
  }

  if (search) search.addEventListener('input', apply);
  for (const pill of pills) {
    pill.addEventListener('click', () => {
      activeFilter = pill.dataset.filter || 'all';
      for (const p of pills) {
        p.classList.toggle('is-active', p === pill);
        p.setAttribute('aria-pressed', String(p === pill));
      }
      apply();
    });
  }
  for (const pill of pills) pill.setAttribute('aria-pressed', String(pill.dataset.filter === activeFilter));
  for (const route of document.querySelectorAll('[data-route-filter]')) {
    route.addEventListener('click', () => {
      if (search) search.value = '';
      pills.find(pill => pill.dataset.filter === route.dataset.routeFilter)?.click();
    });
  }
})();
