/*
 * The shelf of projects: one is selected at a time and shown in the box underneath.
 * Without this script every project is simply listed, one after another.
 */
(function () {
  const strip = document.getElementById('shelf-icons');
  const items = Array.from(strip.querySelectorAll('a[data-project]'));
  const panels = items.map((item) => document.getElementById(item.dataset.project));
  const count = document.getElementById('feature-count');
  let current = -1;

  /** Shows one project. `quiet` skips the scrolling, for the first paint. */
  function select(index, quiet) {
    current = (index + items.length) % items.length;
    items.forEach((item, i) => {
      if (i === current) item.setAttribute('aria-current', 'true');
      else item.removeAttribute('aria-current');
      panels[i].classList.toggle('selected', i === current);
    });
    count.textContent = current + 1 + ' of ' + items.length;
    if (quiet) return;
    // Bring the chosen icon to the middle of the strip, where it fits.
    const item = items[current];
    strip.scrollTo({
      left: item.offsetLeft - strip.offsetLeft - (strip.clientWidth - item.offsetWidth) / 2,
      behavior: 'smooth',
    });
    history.replaceState(null, '', '#' + item.dataset.project);
  }

  function indexOfHash() {
    return items.findIndex((item) => '#' + item.dataset.project === location.hash);
  }

  items.forEach((item, index) => {
    item.addEventListener('click', (event) => {
      event.preventDefault();
      select(index);
    });
  });

  document.getElementById('shelf-prev').addEventListener('click', () => select(current - 1));
  document.getElementById('shelf-next').addEventListener('click', () => select(current + 1));

  // Arrow keys move along the shelf while it has the focus.
  document.querySelector('.shelf').addEventListener('keydown', (event) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    select(current + (event.key === 'ArrowRight' ? 1 : -1));
    items[current].focus({ preventScroll: true });
  });

  // A sideways swipe on the description turns to the next project.
  const feature = document.getElementById('feature');
  let touch = null;
  feature.addEventListener('touchstart', (event) => {
    touch = event.touches.length === 1 ? event.touches[0] : null;
  }, { passive: true });
  feature.addEventListener('touchend', (event) => {
    if (!touch) return;
    const end = event.changedTouches[0];
    const dx = end.clientX - touch.clientX;
    const dy = end.clientY - touch.clientY;
    touch = null;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 2) select(current + (dx < 0 ? 1 : -1));
  }, { passive: true });

  // A link to a project from elsewhere, such as the sidebar, selects it and scrolls to the shelf.
  window.addEventListener('hashchange', () => {
    const index = indexOfHash();
    if (index < 0) return;
    select(index);
    document.getElementById('built').scrollIntoView();
  });

  const linked = indexOfHash();
  select(linked < 0 ? 0 : linked, true);
  if (linked >= 0) document.getElementById('built').scrollIntoView();

  // The contents box folds away, as it always has.
  const toc = document.getElementById('toc');
  const button = document.getElementById('toc-button');
  button.addEventListener('click', () => {
    const collapsed = toc.classList.toggle('collapsed');
    button.textContent = collapsed ? 'show' : 'hide';
    button.setAttribute('aria-expanded', String(!collapsed));
  });
})();
