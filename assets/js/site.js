// Copy bio
const copy = document.querySelector('[data-copy]');
if (copy && navigator.clipboard) {
  copy.hidden = false;
  copy.addEventListener('click', async () => {
    const text = [...document.querySelectorAll(copy.dataset.copy + ' p')]
      .map(p => p.textContent.trim()).join('\n\n');
    let message = 'Bio copied';
    try { await navigator.clipboard.writeText(text); }
    catch { message = 'Copy failed'; }
    copy.textContent = message;
    document.getElementById('copy-status').textContent = message;
    setTimeout(() => { copy.textContent = 'Copy bio'; }, 2000);
  });
}

// Filter conferences
const filter = document.getElementById('filter');
if (filter) {
  const fold = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const years = [...document.querySelectorAll('.year')].map(el => ({
    el,
    link: document.querySelector(`.years a[href="#${el.id}"]`),
    rows: [...el.querySelectorAll('tbody tr')].map(row => ({ row, text: fold(row.textContent + ' ' + el.id) }))
  }));
  const status = document.getElementById('filter-status');
  const apply = () => {
    const words = fold(filter.value).split(/\s+/).filter(Boolean);
    let total = 0;
    for (const y of years) {
      let shown = 0;
      for (const r of y.rows) {
        const hit = words.every(w => r.text.includes(w));
        r.row.hidden = !hit;
        if (hit) shown++;
      }
      y.el.hidden = y.link.hidden = !shown;
      total += shown;
    }
    status.textContent = !words.length ? '' :
      total ? `${total} ${total === 1 ? 'conference' : 'conferences'} found` : 'No conferences match. Try a city or a year.';
  };
  filter.closest('.filter').hidden = false;
  filter.addEventListener('input', apply);
  apply();
}
