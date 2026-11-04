const bgMusic = document.getElementById('bg-music');
const musicBtn = document.getElementById('music-btn');
const musicLabel = document.getElementById('music-label');
let userManuallyMuted = false;

if (bgMusic) {
  bgMusic.volume = 0.5;
}

function syncMusicUI() {
  if (!bgMusic || !musicBtn) return;
  const isPlaying = !bgMusic.paused && !bgMusic.muted;
  if (isPlaying) {
    musicBtn.classList.add('playing');
    musicBtn.classList.remove('muted');
    if (musicLabel) musicLabel.innerText = 'Musiqa: Yoqilgan';
  } else {
    musicBtn.classList.remove('playing');
    musicBtn.classList.add('muted');
    if (musicLabel) musicLabel.innerText = 'Musiqani yoqish';
  }
}

async function tryAutoPlayMusic() {
  if (!bgMusic || userManuallyMuted) return;
  try {
    bgMusic.muted = false;
    await bgMusic.play();
    removeInteractionListeners();
  } catch (e) {
    // Brauzer ruxsat berganda birinchi teginishda ishga tushadi
  }
  syncMusicUI();
}

function onFirstUserInteraction() {
  tryAutoPlayMusic();
}

function removeInteractionListeners() {
  ['pointerdown', 'touchstart', 'click', 'keydown'].forEach(evt => {
    document.removeEventListener(evt, onFirstUserInteraction);
  });
}

['pointerdown', 'touchstart', 'click', 'keydown'].forEach(evt => {
  document.addEventListener(evt, onFirstUserInteraction, { passive: true });
});

window.addEventListener('DOMContentLoaded', tryAutoPlayMusic);
window.addEventListener('load', tryAutoPlayMusic);

function toggleMusic(event) {
  if (event) event.stopPropagation();
  if (!bgMusic) return;

  if (!bgMusic.paused) {
    bgMusic.pause();
    userManuallyMuted = true;
  } else {
    userManuallyMuted = false;
    bgMusic.muted = false;
    bgMusic.play().catch(() => {});
  }
  syncMusicUI();
}