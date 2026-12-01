const list = document.querySelector<HTMLElement>('[data-works-list][data-client-filter]');
if (list) {
  const cards = [...list.querySelectorAll<HTMLElement>('[data-project-disciplines]')];
  const links = [...list.querySelectorAll<HTMLAnchorElement>('[data-discipline-filter]')];
  const count = list.querySelector('[data-works-count]');
  const empty = list.querySelector<HTMLElement>('[data-works-empty]');
  function applyFilter() {
    const filter = new URL(window.location.href).searchParams.get('d') ?? '';
    let visible = 0;
    cards.forEach(card => {
      const matches = !filter || (card.dataset.projectDisciplines ?? '').split(' ').includes(filter);
      card.hidden = !matches;
      if (matches) visible++;
    });
    links.forEach(link => {
      const active = link.dataset.disciplineFilter === filter;
      link.classList.toggle('tag--active', active);
      if (active) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
    if (count) count.textContent = `${visible} iş`;
    if (empty) empty.hidden = visible > 0;
  }
  links.forEach(link => link.addEventListener('click', event => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const url = new URL(window.location.href);
    url.hash = '';
    const value = link.dataset.disciplineFilter ?? '';
    if (value) url.searchParams.set('d', value);
    else url.searchParams.delete('d');
    window.history.pushState(null, '', url);
    applyFilter();
  }));
  window.addEventListener('popstate', applyFilter);
  applyFilter();
}
