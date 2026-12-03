// A scroll-driven pixel fill that rises from the complete bottom edge.
(() => {
 window.bindHomeContact = root => {
  const section = root.querySelector('.home-contact');
  if (!section) return () => {};
  const panel = section.querySelector('.home-contact__panel');
  const grid = section.querySelector('.contact-wipe');
  const action = section.querySelector('.home-contact__link');
  const halo = section.querySelector('.contact-link__halo');
  const headline = section.querySelector('.home-contact__headline');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let frame = 0, columns = 0, rows = 0, haloSize = '', disposed = false;
  section.classList.add('home-contact--interactive');

  const update = () => {
   frame = 0;
   if (disposed || !section.isConnected) return;
   const header = document.querySelector('#header');
   const headerHeight = Math.round(header?.getBoundingClientRect().height || 0);
   section.style.setProperty('--contact-header-height', `${headerHeight}px`);
   section.classList.toggle('is-reduced-motion', reducedMotion.matches);
   const width = panel.clientWidth, height = panel.clientHeight;
   const cell = Math.max(44, Math.min(100, width / 12));
   const nextColumns = Math.max(1, Math.ceil(width / cell));
   const nextRows = Math.max(2, Math.ceil(height / cell));
   if (columns !== nextColumns || rows !== nextRows) {
    columns = nextColumns; rows = nextRows;
    grid.style.setProperty('--wipe-columns', columns);
    grid.style.setProperty('--wipe-rows', rows);
    const fragment = document.createDocumentFragment();
    for (let row = 0; row < rows; row++) {
     for (let col = 0; col < columns; col++) {
      const tile = document.createElement('span');
      const rise = (rows - 1 - row) / (rows - 1);
      const stagger = ((col * 7 + row * 3) % 11) / 11;
      tile.style.setProperty('--tile-start', (rise * .82 + stagger * .075).toFixed(4));
      fragment.append(tile);
     }
    }
    grid.replaceChildren(fragment);
   }
   const buttonWidth = action.offsetWidth, buttonHeight = action.offsetHeight;
   const nextHaloSize = `${buttonWidth}:${buttonHeight}`;
   if (halo && buttonWidth && buttonHeight && haloSize !== nextHaloSize) {
    haloSize = nextHaloSize;
    const layers = 3;
    const innerColumns = Math.max(3, Math.round(buttonWidth / Math.max(20, Math.min(58, width / 20))));
    const square = buttonWidth / innerColumns;
    const innerRows = Math.max(1, Math.ceil(buttonHeight / square));
    const haloColumns = innerColumns + layers * 2, haloRows = innerRows + layers * 2;
    // Fit the transparent centre to the exact button box, including grid gutters.
    const gap = 1, surround = layers * (square + gap);
    const centreColumn = (buttonWidth - (innerColumns - 1) * gap) / innerColumns;
    const centreRow = (buttonHeight - (innerRows - 1) * gap) / innerRows;
    halo.style.width = `${buttonWidth + surround * 2}px`;
    halo.style.height = `${buttonHeight + surround * 2}px`;
    halo.style.left = `${-surround}px`;
    halo.style.top = `${-surround}px`;
    halo.style.gridTemplateColumns = `repeat(${layers},${square}px) repeat(${innerColumns},${centreColumn}px) repeat(${layers},${square}px)`;
    halo.style.gridTemplateRows = `repeat(${layers},${square}px) repeat(${innerRows},${centreRow}px) repeat(${layers},${square}px)`;
    const fragment = document.createDocumentFragment();
    for (let row = 0; row < haloRows; row++) {
     for (let col = 0; col < haloColumns; col++) {
      const tile = document.createElement('span');
      const dx = col < layers ? layers - col : Math.max(0, col - layers - innerColumns + 1);
      const dy = row < layers ? layers - row : Math.max(0, row - layers - innerRows + 1);
      const ring = Math.max(dx, dy);
      tile.style.setProperty('--halo-peak', [0, .72, .42, .2][ring]);
      // All squares in each rectangular ring share a phase: the wave travels outwards.
      tile.style.setProperty('--halo-delay', `${Math.max(0, ring - 1) * .22}s`);
      fragment.append(tile);
     }
    }
    halo.replaceChildren(fragment);
   }
   const distance = Math.max(1, section.offsetHeight - panel.offsetHeight);
   const progress = reducedMotion.matches ? 1 : Math.max(0, Math.min(1,
    (headerHeight - section.getBoundingClientRect().top) / distance));
   section.style.setProperty('--wipe-progress', progress.toFixed(4));
   const revealed = progress >= .72;
   section.classList.toggle('is-action-visible', revealed);
   action.tabIndex = revealed ? 0 : -1;
   action.setAttribute('aria-hidden', String(!revealed));
   headline.setAttribute('aria-hidden', String(progress > .8 && !reducedMotion.matches));
  };
  const schedule = () => { if (!frame && !disposed) frame = requestAnimationFrame(update); };
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule, { passive: true });
  reducedMotion.addEventListener('change', schedule);
  const sizeObserver = new ResizeObserver(schedule);
  sizeObserver.observe(panel);
  sizeObserver.observe(action);
  const header = document.querySelector('#header');
  if (header) sizeObserver.observe(header);
  update();
  return () => {
   disposed = true; cancelAnimationFrame(frame); sizeObserver.disconnect();
   window.removeEventListener('scroll', schedule);
   window.removeEventListener('resize', schedule);
   reducedMotion.removeEventListener('change', schedule);
  };
 };
})();
