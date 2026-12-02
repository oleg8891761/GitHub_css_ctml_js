// Testimonials slider
(function () {
  const box = document.querySelector('.testimonials__box');
  if (!box) return;

  const track = box.querySelector('.testimonials__track');
  const slides = Array.from(track.children);
  const dots = Array.from(box.querySelectorAll('.testimonials__dot'));
  const prevBtn = box.querySelector('.testimonials__arrow--prev');
  const nextBtn = box.querySelector('.testimonials__arrow--next');

  const count = slides.length;
  const clonesCount = 2;
  let index = 0;
  let pos = clonesCount;

  // clones for infinite loop
  slides.slice(-clonesCount).reverse().forEach(function (slide) {
    track.prepend(makeClone(slide));
  });
  slides.slice(0, clonesCount).forEach(function (slide) {
    track.append(makeClone(slide));
  });

  function makeClone(slide) {
    const clone = slide.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    clone.inert = true;
    return clone;
  }

  function getOffset(p) {
    const cardWidth = slides[0].offsetWidth;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    const shift = window.innerWidth > 768 ? 7 : 0;
    return box.clientWidth / 2 - shift - (p * (cardWidth + gap) + cardWidth / 2);
  }

  function render(animate, dragX) {
    track.style.transition = animate ? '' : 'none';
    track.style.transform = 'translateX(' + (getOffset(pos) + (dragX || 0)) + 'px)';
  }

  function updateDots() {
    dots.forEach(function (dot, i) {
      const active = i === index;
      dot.classList.toggle('testimonials__dot--active', active);
      dot.setAttribute('aria-current', active ? 'true' : 'false');
    });
  }

  // jump from clone to real slide
  function normalize() {
    if (pos < clonesCount || pos >= count + clonesCount) {
      pos = index + clonesCount;
      render(false);
      track.getBoundingClientRect();
    }
  }

  function goTo(newPos) {
    pos = newPos;
    index = ((pos - clonesCount) % count + count) % count;
    render(true);
    updateDots();
  }

  function next() { normalize(); goTo(pos + 1); }
  function prev() { normalize(); goTo(pos - 1); }

  nextBtn.addEventListener('click', next);
  prevBtn.addEventListener('click', prev);

  dots.forEach(function (dot, i) {
    dot.addEventListener('click', function () {
      normalize();
      goTo(i + clonesCount);
    });
  });

  track.addEventListener('transitionend', function (e) {
    if (e.target === track) normalize();
  });

  box.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') next();
    if (e.key === 'ArrowLeft') prev();
  });

  // swipe / drag
  let startX = 0;
  let dragX = 0;
  let dragging = false;

  track.addEventListener('pointerdown', function (e) {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    normalize();
    dragging = true;
    startX = e.clientX;
    dragX = 0;
    track.setPointerCapture(e.pointerId);
    box.classList.add('is-dragging');
  });

  track.addEventListener('pointermove', function (e) {
    if (!dragging) return;
    dragX = e.clientX - startX;
    render(false, dragX);
  });

  function endDrag() {
    if (!dragging) return;
    dragging = false;
    box.classList.remove('is-dragging');
    if (dragX < -60) next();
    else if (dragX > 60) prev();
    else render(true);
  }

  track.addEventListener('pointerup', endDrag);
  track.addEventListener('pointercancel', endDrag);

  window.addEventListener('resize', function () { render(false); });

  box.classList.add('is-ready');
  render(false);
  updateDots();
})();
