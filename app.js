(() => {
  const $ = (selector) => document.querySelector(selector);
  const lamp = $('.lamp');
  const cord = $('.cord');
  const status = $('.status');
  const statusText = $('#statusText');
  const toggleButton = $('#toggle');
  const hint = $('#hint');
  const DETENT = 22;
  let startY = 0;
  let currentPull = 0;
  let pointerId = null;
  let isDragging = false;

  function setLamp(on) {
    lamp.classList.toggle('on', on);
    status.classList.toggle('on', on);
    statusText.textContent = on ? 'GLOWING' : 'SLEEPING';
    toggleButton.textContent = on ? 'Turn off' : 'Turn on';
    cord.setAttribute('aria-label', on
      ? 'Pull lamp cord to turn the light off'
      : 'Pull lamp cord to turn the light on');
    hint.innerHTML = on
      ? '<span class="hint-icon">✦</span> NICE AND COZY <span class="hint-line"></span>'
      : '<span class="hint-icon">↕</span> PULL THE CORD <span class="hint-line"></span>';
  }

  function pull(e) {
    return Math.max(0, e.clientY - startY);
  }

  // The video shows: cord.onpointerdown = drag
  cord.onpointerdown = drag;

  function drag(e) {
    if (pointerId !== null) return;
    e.preventDefault();
    pointerId = e.pointerId;
    startY = e.clientY;
    currentPull = 0;
    isDragging = true;
    cord.classList.add('dragging');
    cord.setPointerCapture(pointerId);

    const move = (event) => {
      if (event.pointerId !== pointerId) return;
      currentPull = Math.max(0, Math.min(48, pull(event)));
      cord.querySelector('.pull').style.transform = `translateY(${currentPull}px)`;
      cord.querySelector('.cord-line').style.transform = `scaleY(${1 + currentPull / 110})`;
    };

    const finish = (event) => {
      if (event.pointerId !== pointerId) return;
      const shouldToggle = currentPull > DETENT;
      cord.releasePointerCapture(pointerId);
      cord.removeEventListener('pointermove', move);
      cord.removeEventListener('pointerup', finish);
      cord.removeEventListener('pointercancel', finish);
      pointerId = null;
      isDragging = false;
      cord.classList.remove('dragging');
      cord.querySelector('.pull').style.transform = '';
      cord.querySelector('.cord-line').style.transform = '';
      if (shouldToggle) setLamp(!lamp.classList.contains('on'));
    };

    cord.addEventListener('pointermove', move);
    cord.addEventListener('pointerup', finish);
    cord.addEventListener('pointercancel', finish);
  }

  cord.addEventListener('click', () => {
    if (!isDragging) setLamp(!lamp.classList.contains('on'));
  });

  cord.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setLamp(!lamp.classList.contains('on'));
    }
  });

  toggleButton.addEventListener('click', () => {
    setLamp(!lamp.classList.contains('on'));
  });

  setLamp(false);
})();