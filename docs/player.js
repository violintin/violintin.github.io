const menu = document.querySelector('.menu');
const nav = document.querySelector('nav');
menu.hidden = false;

function showMenu(open) {
  menu.setAttribute('aria-expanded', open);
  nav.classList.toggle('open', open);
}
menu.addEventListener('click', () => showMenu(!nav.classList.contains('open')));
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) showMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    showMenu(false);
    menu.focus();
  }
});

// The durations let the player render before it requests any audio.
const recordings = [
  { title: 'Autumn Leaves', file: 'autumn-leaves', seconds: 37.82 },
  { get title() { return translate('melody'); }, file: 'melody', seconds: 40.59 },
  { get title() { return translate('shchedryk'); }, file: 'shchedryk', seconds: 34 }
];
const audio = document.querySelector('audio');
const player = document.querySelector('.player');
const play = player.querySelector('.play');
const title = player.querySelector('.track-title');
const seek = player.querySelector('input');
const time = player.querySelector('.time');
let index = 0;

function clock(seconds) {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
}

function updatePosition() {
  const duration = recordings[index].seconds;
  const elapsed = Math.min(audio.currentTime, duration);
  seek.value = elapsed;
  time.textContent = `${clock(Math.floor(elapsed))} / ${clock(Math.round(duration))}`;
  seek.setAttribute('aria-valuetext', time.textContent);
  player.style.setProperty('--progress', `${100 * elapsed / duration}%`);
}

function updateButton() {
  play.classList.toggle('playing', !audio.paused);
  play.setAttribute('aria-label', `${translate(audio.paused ? 'play' : 'pause')} ${recordings[index].title}`);
}

function selectTrack(step) {
  index = (index + step + recordings.length) % recordings.length;
  const track = recordings[index];
  audio.src = `media/${track.file}.mp3`;
  title.textContent = track.title;
  seek.max = track.seconds;
  player.style.setProperty('--wave', `url(media/${track.file}.png)`);
  updatePosition();
  updateButton();
  if (step) playTrack();
}

function playTrack() {
  title.textContent = recordings[index].title;
  audio.play().catch(error => {
    if (error.name !== 'AbortError') title.textContent = translate('error');
  });
}

play.addEventListener('click', () => audio.paused ? playTrack() : audio.pause());
player.querySelector('.previous').addEventListener('click', () => selectTrack(-1));
player.querySelector('.next').addEventListener('click', () => selectTrack(1));
seek.addEventListener('input', () => {
  audio.currentTime = seek.valueAsNumber;
  updatePosition();
});
audio.addEventListener('timeupdate', updatePosition);
audio.addEventListener('play', updateButton);
audio.addEventListener('pause', updateButton);
audio.addEventListener('ended', () => { audio.currentTime = 0; });
document.addEventListener('localechange', () => {
  title.textContent = recordings[index].title;
  updateButton();
});
selectTrack(0);
audio.hidden = true;
player.hidden = false;

// Videos remain ordinary links if the browser lacks a modal player.
const dialog = document.querySelector('dialog');
const video = dialog.querySelector('video');
for (const film of document.querySelectorAll('.film')) {
  film.addEventListener('click', event => {
    if (!dialog.showModal || event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    audio.pause();
    dialog.setAttribute('aria-label', film.querySelector('h3').textContent);
    video.src = film.href;
    dialog.showModal();
    video.play().catch(() => { /* Native controls are available if playback is blocked. */ });
  });
}
dialog.addEventListener('click', event => {
  if (event.target !== video) dialog.close();
});
dialog.addEventListener('close', () => {
  video.removeAttribute('src');
  video.load();
});
