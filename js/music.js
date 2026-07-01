/* ============================================================
   MUSIC.JS — Background music controls
   Premium Wedding Invitation Template
   ============================================================ */

(function () {
  'use strict';

  const audio      = document.getElementById('bg-music');
  const musicBtn   = document.getElementById('music-toggle');
  const musicBars  = document.getElementById('music-bars');
  const musicOff   = document.getElementById('music-off-icon');

  if (!audio || !musicBtn) return;

  let isPlaying = false;
  let hasInteracted = false;

  /* ── Volume fade ── */
  function fadeIn(target = 0.35, duration = 2000) {
    audio.volume = 0;
    const step = target / (duration / 50);
    const iv = setInterval(() => {
      audio.volume = Math.min(target, audio.volume + step);
      if (audio.volume >= target) clearInterval(iv);
    }, 50);
  }

  function fadeOut(duration = 1000) {
    const start = audio.volume;
    const step = start / (duration / 50);
    const iv = setInterval(() => {
      audio.volume = Math.max(0, audio.volume - step);
      if (audio.volume <= 0) {
        clearInterval(iv);
        audio.pause();
      }
    }, 50);
  }

  function startMusic() {
    audio.play().then(() => {
      fadeIn();
      isPlaying = true;
      musicBars.classList.remove('paused');
      if (musicOff) musicOff.style.display = 'none';
      musicBars.style.display = 'flex';
      musicBtn.title = 'Pause Music';
    }).catch(() => {
      // Autoplay blocked — silently ignore
    });
  }

  function stopMusic() {
    fadeOut();
    isPlaying = false;
    musicBars.classList.add('paused');
    if (musicOff) musicOff.style.display = 'block';
    musicBars.style.display = 'none';
    musicBtn.title = 'Play Music';
  }

  musicBtn.addEventListener('click', () => {
    hasInteracted = true;
    if (isPlaying) stopMusic();
    else startMusic();
  });

  /* Auto-start when Open Invitation button is clicked */
  document.addEventListener('invitationOpened', () => {
    hasInteracted = true;
    startMusic();
  });

  /* Handle audio errors gracefully */
  audio.addEventListener('error', () => {
    musicBtn.style.opacity = '0.4';
    musicBtn.title = 'Music unavailable';
    musicBtn.disabled = true;
  });

  /* Pause when tab hidden */
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && isPlaying) {
      audio.pause();
    } else if (!document.hidden && isPlaying) {
      audio.play().catch(() => {});
    }
  });

})();
