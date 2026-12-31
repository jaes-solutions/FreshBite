(() => {
  const page = document.querySelector('.range-page');
  if (!page) return;
  const cards = Array.from(page.querySelectorAll('.range-product'));
  page.querySelectorAll('.range-details-toggle').forEach(button => {
    button.addEventListener('click', () => {
      const open = button.getAttribute('aria-expanded') !== 'true';
      const panel = document.getElementById(button.getAttribute('aria-controls'));
      button.setAttribute('aria-expanded', String(open));
      button.innerHTML = `${open ? 'Hide' : 'View'} product details <span aria-hidden="true">${open ? '−' : '+'}</span>`;
      panel.hidden = !open;
    });
  });
  const input = page.querySelector('input[type="search"]');
  const status = page.querySelector('.range-results');
  const empty = page.querySelector('.range-empty');
  function search() {
    const term = input.value.trim().toLocaleLowerCase();
    let count = 0;
    cards.forEach(card => {
      const text = `${card.querySelector('h3').textContent} ${card.dataset.productCode}`.toLocaleLowerCase();
      card.hidden = !text.includes(term);
      if (!card.hidden) count++;
    });
    status.textContent = `${count} ${count === 1 ? 'product' : 'products'} ${term ? 'found' : 'to explore'}`;
    empty.hidden = count !== 0;
  }
  input.addEventListener('input', search);
  page.querySelector('.range-search').addEventListener('submit', event => { event.preventDefault(); search(); });
  page.querySelector('.range-clear').addEventListener('click', () => { input.value = ''; search(); input.focus(); });
})();
