// Each sheet contains a whole shot. The canvas dimensions are one frame.
const scenes = Array.from(document.querySelectorAll('[data-sequence]'), canvas => ({
  canvas, context: canvas.getContext('2d'), frame: -1
}));
const ribbon = document.querySelector('.resonance');
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
let pending = false;

function schedule() {
  if (pending) return;
  pending = true;
  requestAnimationFrame(draw);
}

function draw() {
  pending = false;
  const still = reduceMotion.matches || navigator.connection?.saveData;
  const distance = Math.min(1, Math.max(0, scrollY / innerHeight));
  ribbon.style.transform = still ? '' : `translateY(${distance * 15}%) skewY(${distance * -9}deg)`;

  for (const scene of scenes) {
    const { canvas, context } = scene;
    const { width, height } = canvas;
    if (still) {
      // Reveal the static poster beneath the transparent canvas.
      if (scene.frame !== -1) context.clearRect(0, 0, width, height);
      scene.frame = -1;
      continue;
    }

    const bounds = canvas.getBoundingClientRect();
    if (bounds.top > innerHeight + 240 || bounds.bottom < -240) continue;
    if (!scene.sheet) {
      scene.sheet = new Image();
      scene.sheet.decoding = 'async';
      scene.sheet.onload = schedule;
      scene.sheet.src = `media/${canvas.dataset.sequence}-frames.webp`;
    }

    const sheet = scene.sheet;
    if (!sheet.complete || !sheet.naturalWidth || !context) continue;
    const cols = sheet.naturalWidth / width;
    const count = cols * sheet.naturalHeight / height;
    const progress = (innerHeight - bounds.top) / (innerHeight + bounds.height);
    const frame = Math.round(Math.max(0, Math.min(1, progress)) * (count - 1));
    if (scene.frame === frame) continue;
    scene.frame = frame;
    context.drawImage(sheet, (frame % cols) * width, Math.floor(frame / cols) * height,
      width, height, 0, 0, width, height);
  }
}

window.addEventListener('scroll', schedule, { passive: true });
window.addEventListener('resize', schedule);
document.addEventListener('localechange', schedule);
reduceMotion.addEventListener('change', schedule);
document.fonts.ready.then(schedule);
schedule();
