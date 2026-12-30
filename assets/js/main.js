// Certificate filter
const filters = document.querySelector('.filters');
const certs = document.querySelectorAll('.cert');
filters.hidden = false;
filters.addEventListener('click', (event) => {
  const button = event.target.closest('button');
  if (!button) return;
  for (const b of filters.children) b.setAttribute('aria-pressed', b === button);
  const type = button.dataset.filter;
  for (const c of certs) c.hidden = type !== 'all' && c.dataset.type !== type;
});

// Open screenshots and certificates on the page. Without JavaScript the links open the image itself.
const viewer = document.querySelector('#viewer');
const picture = viewer.querySelector('img');
document.querySelectorAll('.cert, .shot').forEach((link) => {
  link.addEventListener('click', (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    const title = link.dataset.title || link.querySelector('strong').textContent;
    viewer.querySelector('p').textContent = title;
    picture.alt = title;
    picture.src = link.href;
    viewer.showModal();
  });
});
viewer.addEventListener('click', (event) => { if (event.target === viewer) viewer.close(); });
viewer.addEventListener('close', () => picture.removeAttribute('src'));
