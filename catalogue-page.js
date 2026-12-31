(() => {
  const grid = document.getElementById('catalogue-ranges-grid');
  const input = document.getElementById('searchInput');
  if (!grid || !input) return;
  const items = Array.from(grid.children);
  const status = document.getElementById('catalogue-results');
  const empty = document.getElementById('catalogue-empty');
  function search() {
    const term = input.value.trim().toLocaleLowerCase();
    let count = 0;
    items.forEach(item => {
      const matches = item.querySelector('.catalogue-title').textContent.toLocaleLowerCase().includes(term);
      item.hidden = !matches;
      if (matches) count++;
    });
    status.textContent = term ? `${count} ${count === 1 ? 'range' : 'ranges'} found` : `${items.length} fresh ranges to explore`;
    empty.hidden = count !== 0;
  }
  input.addEventListener('input', search);
  document.getElementById('catalogue-search').addEventListener('submit', event => { event.preventDefault(); search(); });
  document.getElementById('catalogue-clear').addEventListener('click', () => { input.value = ''; search(); input.focus(); });
  const carousel = document.getElementById('productCarousel');
  document.querySelectorAll('[data-carousel-direction]').forEach(button => {
    button.addEventListener('click', () => {
      const card = carousel.querySelector('.card');
      const step = card ? card.getBoundingClientRect().width + 20 : 300;
      carousel.scrollBy({ left: Number(button.dataset.carouselDirection) * step, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    });
  });
  search();
})();
