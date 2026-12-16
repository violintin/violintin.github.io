const compact = matchMedia('(max-width: 760px), (pointer: coarse)').matches || navigator.connection?.saveData;
const scenes = Array.from(document.querySelectorAll('[data-sequence]'), canvas => {
  // The compact sheets use the same aspect ratios but fit within 2048 × 2048.
  if (compact) [canvas.width, canvas.height] = canvas.dataset.small.split('x').map(Number);
  return { canvas, context: canvas.getContext('2d'), frame: -1 };
});
const ribbon = document.querySelector('.resonance');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const choice = document.querySelector('.motion-choice');
const optIn = choice.querySelector('input');
let ready = false;
let pending = false;

function schedule() {
  if (pending) return;
  pending = true;
  requestAnimationFrame(draw);
}

function loadSheet(scene) {
  const image = new Image();
  scene.sheet = image;
  image.decoding = 'async';
  image.fetchPriority = 'low';
  image.onload = schedule;
  image.onerror = () => {
    if (scene.retried) return;
    scene.retried = true;
    setTimeout(() => {
      scene.sheet = null;
      schedule();
    }, 1500);
  };
  image.src = `media/${scene.canvas.dataset.sequence}-frames${compact ? '-small' : ''}.webp`;
}

function draw(now) {
  pending = false;
  const still = reduced.matches && !optIn.checked;
  const distance = Math.min(1, Math.max(0, scrollY / innerHeight));
  ribbon.style.transform = still ? '' : `translateY(${distance * 15}%) skewY(${distance * -9}deg)`;

  for (const scene of scenes) {
    const { canvas, context } = scene;
    if (!context) continue;
    const { width, height } = canvas;
    if (still) {
      if (scene.frame !== -1) context.clearRect(0, 0, width, height);
      scene.frame = -1;
      continue;
    }

    const bounds = canvas.getBoundingClientRect();
    if (!ready || bounds.top > innerHeight + 480 || bounds.bottom < -480) continue;
    if (!scene.sheet) loadSheet(scene);
    const sheet = scene.sheet;
    if (!sheet.complete || !sheet.naturalWidth || bounds.top >= innerHeight || bounds.bottom <= 0) continue;

    const cols = sheet.naturalWidth / width;
    const count = cols * sheet.naturalHeight / height;
    const progress = (innerHeight - bounds.top) / (innerHeight + bounds.height);
    const target = Math.round(progress * (count - 1));

    // If the visitor already scrolled into the shot, catch up from a few frames back.
    if (scene.frame === -1) scene.catchUpUntil = now + Math.min(target, 8) * 40;
    const behind = Math.max(0, Math.ceil((scene.catchUpUntil - now) / 40));
    const frame = Math.max(0, target - behind);
    if (behind) schedule();
    if (scene.frame === frame) continue;
    context.drawImage(sheet, (frame % cols) * width, Math.floor(frame / cols) * height,
      width, height, 0, 0, width, height);
    scene.frame = frame;
  }
}

function updatePreference() {
  choice.hidden = !reduced.matches;
  optIn.checked = false;
  schedule();
}

function start() {
  if (ready) return;
  ready = true;
  schedule();
}

// Give the portrait and controls priority. Don't depend on an idle callback on Safari.
window.addEventListener('load', () => {
  if (window.requestIdleCallback) requestIdleCallback(start, { timeout: 800 });
  else setTimeout(start, 150);
});
setTimeout(start, 2500);
window.addEventListener('scroll', schedule, { passive: true });
window.addEventListener('resize', schedule);
window.addEventListener('pageshow', schedule);
document.addEventListener('localechange', schedule);
reduced.addEventListener('change', updatePreference);
optIn.addEventListener('change', schedule);
updatePreference();
