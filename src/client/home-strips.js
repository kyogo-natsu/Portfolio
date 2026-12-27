const pixelsPerSecond = 52;
const dragThreshold = 5;

function enableMouseDrag(strip, onDragChange) {
  const { viewport } = strip;
  let pointer;
  let suppressClick = false;

  viewport.addEventListener('pointerdown', (event) => {
    suppressClick = false;
    if (event.pointerType !== 'mouse' || event.button !== 0) return;
    pointer = {
      id: event.pointerId,
      x: event.clientX,
      left: viewport.scrollLeft,
      previousFocus: document.activeElement,
    };
  });

  viewport.addEventListener('pointermove', (event) => {
    if (pointer?.id !== event.pointerId) return;
    const distance = pointer.x - event.clientX;
    if (!suppressClick) {
      if (Math.abs(distance) < dragThreshold) return;
      suppressClick = true;
      viewport.setPointerCapture(event.pointerId);
      onDragChange(true);
      const focused = document.activeElement;
      if (focused !== pointer.previousFocus && viewport.contains(focused)) focused.blur();
    }

    const left = pointer.left + distance;
    viewport.scrollLeft = strip.copies.length
      ? ((left % strip.length) + strip.length) % strip.length
      : left;
  });

  function finishDrag(event) {
    if (pointer?.id !== event.pointerId) return;
    pointer = undefined;
    onDragChange(false);
  }

  window.addEventListener('pointerup', finishDrag);
  window.addEventListener('pointercancel', finishDrag);
  viewport.addEventListener('lostpointercapture', finishDrag);
  for (const type of ['dragstart', 'selectstart']) {
    viewport.addEventListener(type, (event) => {
      if (pointer) event.preventDefault();
    });
  }
  viewport.addEventListener('click', (event) => {
    if (!suppressClick || event.detail === 0) return;
    suppressClick = false;
    event.preventDefault();
    event.stopPropagation();
  }, { capture: true });
}

export function setupHomeStrips(section) {
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const strips = [...section.querySelectorAll('[data-scroll-direction]')].map((viewport) => ({
    viewport,
    group: viewport.querySelector('[data-scroll-group]'),
    direction: viewport.dataset.scrollDirection === 'left' ? 1 : -1,
    visible: false,
    touched: false,
    wasMoving: false,
    length: 0,
    position: 0,
    copies: [],
  }));

  let hovered = false;
  let dragging = false;
  let focused = false;
  let frame = null;
  let lastTime = null;

  function canMove(strip) {
    return !motion.matches && !hovered && !dragging && !focused && strip.visible && strip.length > 0 && !strip.touched;
  }

  function updateLoop() {
    if (frame === null && strips.some(canMove)) frame = requestAnimationFrame(advance);
  }

  function advance(time) {
    frame = null;
    const elapsed = lastTime === null ? 0 : Math.min(time - lastTime, 40);
    for (const strip of strips) {
      if (!canMove(strip)) {
        strip.wasMoving = false;
        continue;
      }
      if (!strip.wasMoving) strip.position = strip.viewport.scrollLeft % strip.length;
      strip.wasMoving = true;
      const next = strip.position + strip.direction * pixelsPerSecond * elapsed / 1000;
      strip.position = (next + strip.length) % strip.length;
      strip.viewport.scrollLeft = strip.position;
    }
    lastTime = strips.some(canMove) ? time : null;
    updateLoop();
  }

  function updateCopies(strip) {
    const length = strip.group.getBoundingClientRect().width;
    const count = !motion.matches && length > 0 ? Math.ceil(strip.viewport.clientWidth / length) : 0;
    while (strip.copies.length > count) strip.copies.pop().remove();
    while (strip.copies.length < count) {
      const copy = strip.group.cloneNode(true);
      copy.setAttribute('aria-hidden', 'true');
      for (const link of copy.querySelectorAll('a')) link.tabIndex = -1;
      strip.group.parentElement.append(copy);
      strip.copies.push(copy);
    }
    if (strip.length !== length || motion.matches) {
      strip.length = length;
      strip.wasMoving = false;
    }
  }

  const visibility = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      const strip = strips.find(({ viewport }) => viewport === entry.target);
      strip.visible = entry.isIntersecting;
    }
    updateLoop();
  });

  const sizes = new ResizeObserver(() => {
    for (const strip of strips) updateCopies(strip);
    updateLoop();
  });

  for (const strip of strips) {
    const { viewport, group } = strip;
    let touchRelease;
    visibility.observe(viewport);
    sizes.observe(viewport);
    sizes.observe(group);

    viewport.addEventListener('pointerdown', (event) => {
      if (event.pointerType === 'mouse') return;
      clearTimeout(touchRelease);
      strip.touched = true;
    }, { passive: true });
    for (const type of ['pointerup', 'pointercancel']) {
      window.addEventListener(type, () => {
        if (!strip.touched) return;
        clearTimeout(touchRelease);
        touchRelease = setTimeout(() => {
          strip.touched = false;
          updateLoop();
        }, 1800);
      }, { passive: true });
    }
  }

  const featured = strips.find(({ viewport }) => viewport.classList.contains('featured-viewport'));
  if (featured) {
    const { viewport } = featured;
    enableMouseDrag(featured, (active) => {
      dragging = active;
      viewport.toggleAttribute('data-dragging', active);
      updateLoop();
    });
    viewport.addEventListener('pointerenter', (event) => {
      if (event.pointerType === 'mouse') hovered = true;
    });
    viewport.addEventListener('pointerleave', () => {
      hovered = false;
      updateLoop();
    });
  }
  section.addEventListener('focusin', () => { focused = true; });
  section.addEventListener('focusout', (event) => {
    focused = section.contains(event.relatedTarget);
    updateLoop();
  });

  function updateMotion() {
    for (const strip of strips) {
      updateCopies(strip);
      if (motion.matches) strip.viewport.scrollLeft = 0;
    }
    updateLoop();
  }

  motion.addEventListener('change', updateMotion);
  updateMotion();
}
