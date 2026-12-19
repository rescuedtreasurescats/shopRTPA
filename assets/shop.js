(() => {
  document.querySelectorAll('[data-basket-name]').forEach(button => {
    button.addEventListener('click', () => {
      document.querySelector('[data-basket-selected]').textContent = button.dataset.basketName;
      document.querySelector('[data-basket-selected-note]').textContent = button.dataset.basketNote;
    });
  });
})();

(() => {
  let opener;
  document.querySelectorAll('[data-dialog]').forEach(button => {
    button.addEventListener('click', () => {
      const dialog = document.getElementById(button.dataset.dialog);
      if (!dialog) return;
      opener = button;
      dialog.showModal();
      document.body.classList.add('modal-open');
    });
  });
  document.querySelectorAll('dialog').forEach(dialog => {
    dialog.querySelector('[data-close]')?.addEventListener('click', () => dialog.close());
    dialog.addEventListener('close', () => {
      document.body.classList.remove('modal-open');
      opener?.focus();
    });
    dialog.addEventListener('click', event => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
    });
  });

  const form = document.querySelector('[data-catalog-filters]');
  if (!form) return;
  const search = form.querySelector('input[type="search"]');
  const style = form.querySelector('select');
  const cards = [...document.querySelectorAll('[data-product]')];
  const buttons = [...document.querySelectorAll('[data-collection-filter]')];
  const count = document.getElementById('result-count');
  const empty = document.getElementById('empty-results');
  const params = new URLSearchParams(location.search);
  let collection = buttons.some(button => button.dataset.collectionFilter === params.get('collection')) ? params.get('collection') : 'all';
  const normalize = value => value.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  const update = () => {
    const query = normalize(search.value).split(' ').filter(Boolean);
    let shown = 0;
    cards.forEach(card => {
      const text = normalize(card.dataset.search);
      const visible = (collection === 'all' || card.dataset.collection === collection)
        && (!style.value || card.dataset.style === style.value)
        && query.every(word => text.includes(word));
      card.hidden = !visible;
      if (visible) shown++;
    });
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.collectionFilter === collection)));
    count.textContent = `${shown} ${shown === 1 ? 'style' : 'styles'} shown`;
    empty.hidden = shown !== 0;
  };
  const clear = () => {
    search.value = '';
    style.value = '';
    collection = 'all';
    if (location.search) history.replaceState(null, '', location.pathname + location.hash);
    update();
  };
  search.addEventListener('input', update);
  style.addEventListener('change', update);
  form.addEventListener('submit', event => { event.preventDefault(); update(); });
  form.addEventListener('reset', event => { event.preventDefault(); clear(); });
  document.querySelector('[data-clear-filters]')?.addEventListener('click', clear);
  buttons.forEach(button => button.addEventListener('click', () => {
    collection = button.dataset.collectionFilter;
    const next = new URL(location.href);
    if (collection === 'all') next.searchParams.delete('collection');
    else next.searchParams.set('collection', collection);
    history.replaceState(null, '', next.pathname + next.search + next.hash);
    update();
  }));
  document.querySelector('[data-catalog-controls]').hidden = false;
  update();
})();
