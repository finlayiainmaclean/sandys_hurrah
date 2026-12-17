(() => {
  'use strict';

  const carousel = document.getElementById('carousel');
  const track = document.getElementById('track');
  const slides = Array.from(document.querySelectorAll('.slide'));
  const dots = Array.from(document.querySelectorAll('.dot'));
  const detailsRsvpBtn = document.getElementById('detailsRsvpBtn');
  const live = document.getElementById('srStatus');

  const slideNames = ['Invitation', 'Details', 'RSVP', 'Photos'];

  let index = 0;

  /* ---------- Carousel ---------- */
  function syncHeight() {
    const active = slides[index];
    if (active) carousel.style.height = active.offsetHeight + 'px';
  }

  function goTo(next) {
    if (next < 0 || next >= slides.length || next === index) return;

    index = next;
    track.style.transform = `translate3d(-${index * 100}%, 0, 0)`;

    slides.forEach((slide, i) => {
      const active = i === index;
      slide.setAttribute('aria-hidden', active ? 'false' : 'true');
      if ('inert' in slide) slide.inert = !active;
    });

    dots.forEach((dot, i) => {
      const active = i === index;
      dot.classList.toggle('is-active', active);
      dot.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    live.textContent = `Slide ${index + 1} of ${slides.length}: ${slideNames[index]}`;

    syncHeight();
  }

  dots.forEach((dot) => {
    dot.addEventListener('click', () => goTo(Number(dot.dataset.goto)));
  });
  detailsRsvpBtn.addEventListener('click', () => goTo(2));

  document.addEventListener('keydown', (event) => {
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    const target = event.target;
    if (target && target.closest && target.closest('input, textarea, select, [contenteditable="true"]')) return;

    if (event.key === 'ArrowRight') {
      event.preventDefault();
      goTo(index + 1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      goTo(index - 1);
    }
  });

  // Gentle horizontal swipe (events inside the iframes stay with the iframe)
  let touchStartX = null;
  let touchStartY = null;
  carousel.addEventListener('touchstart', (event) => {
    if (event.touches.length !== 1) return;
    touchStartX = event.touches[0].clientX;
    touchStartY = event.touches[0].clientY;
  }, { passive: true });
  carousel.addEventListener('touchend', (event) => {
    if (touchStartX === null) return;
    const dx = event.changedTouches[0].clientX - touchStartX;
    const dy = event.changedTouches[0].clientY - touchStartY;
    touchStartX = null;
    touchStartY = null;
    if (Math.abs(dx) < 70 || Math.abs(dx) < Math.abs(dy) * 1.6) return;
    if (dx < 0) goTo(index + 1);
    else goTo(index - 1);
  }, { passive: true });

  /* ---------- Initial state ---------- */
  slides.forEach((slide, i) => {
    const active = i === 0;
    slide.setAttribute('aria-hidden', active ? 'false' : 'true');
    if ('inert' in slide) slide.inert = !active;
  });

  syncHeight();
  window.addEventListener('resize', syncHeight);
  window.addEventListener('load', syncHeight);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(syncHeight).catch(() => {});
  }
  // Re-measure after late layout shifts (e.g. slow font swap)
  window.setTimeout(syncHeight, 600);
  window.setTimeout(syncHeight, 1800);
})();
