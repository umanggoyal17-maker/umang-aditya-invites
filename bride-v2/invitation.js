(() => {
  'use strict';

  const intro = document.querySelector('#intro');
  const introKey = 'umang-aditya:bride-v2:intro-seen';
  const musicKey = 'umang-aditya:bride-v2:music';
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const soundToggle = document.querySelector('.sound-toggle');
  let introTimer;
  let previousOverflow = '';
  let music;
  let musicRequested = false;

  const readPreference = (key) => {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  };

  const savePreference = (key, value) => {
    try {
      localStorage.setItem(key, value);
    } catch {
      return;
    }
  };

  const closeIntro = (destination) => {
    window.clearTimeout(introTimer);
    savePreference(introKey, 'yes');
    if (intro.open) {
      intro.close();
    }
    document.body.style.overflow = previousOverflow;
    const target = document.getElementById((destination || '#invitation').slice(1));
    if (target) {
      target.focus({ preventScroll: true });
    }
  };

  intro.querySelector('.intro-skip').addEventListener('click', () => closeIntro());
  intro.querySelector('.intro-open').addEventListener('click', () => closeIntro());
  intro.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', () => closeIntro(link.hash));
  });
  intro.addEventListener('cancel', (event) => {
    event.preventDefault();
    closeIntro();
  });

  if (!location.hash && !readPreference(introKey) && !reducedMotion.matches && typeof intro.showModal === 'function') {
    previousOverflow = document.body.style.overflow;
    introTimer = window.setTimeout(() => closeIntro(), 5200);
    intro.showModal();
    document.body.style.overflow = 'hidden';
  }

  window.addEventListener('hashchange', () => {
    if (intro.open) {
      closeIntro(location.hash);
    }
  });
  window.addEventListener('pagehide', () => {
    if (intro.open) {
      closeIntro();
    }
  });

  const renderMusic = () => {
    const playing = Boolean(music && !music.paused);
    soundToggle.setAttribute('aria-pressed', String(playing));
    soundToggle.setAttribute('aria-label', playing ? 'Pause background music' : 'Play background music');
    soundToggle.querySelector('span').textContent = playing ? 'Music on' : 'Music off';
  };

  const playMusic = async () => {
    if (!music) {
      music = new Audio('./assets/wedding-music.m4a');
      music.loop = true;
      music.preload = 'none';
      music.volume = 0.3;
      music.addEventListener('play', renderMusic);
      music.addEventListener('pause', renderMusic);
      music.addEventListener('error', () => {
        musicRequested = false;
        soundToggle.setAttribute('aria-pressed', 'false');
        soundToggle.setAttribute('aria-label', 'Music unavailable. Try again');
        soundToggle.querySelector('span').textContent = 'Retry music';
      });
    }
    try {
      await music.play();
    } catch {
      musicRequested = false;
      renderMusic();
    }
  };

  soundToggle.hidden = false;
  renderMusic();
  soundToggle.addEventListener('click', () => {
    musicRequested = !musicRequested;
    savePreference(musicKey, musicRequested ? 'on' : 'off');
    if (musicRequested) {
      playMusic();
    } else if (music) {
      music.pause();
      renderMusic();
    }
  });
  if (readPreference(musicKey) === 'on') {
    document.addEventListener('click', (event) => {
      if (!soundToggle.contains(event.target) && !document.hidden) {
        musicRequested = true;
        playMusic();
      }
    }, { once: true });
  }
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && music) {
      music.pause();
    } else if (musicRequested) {
      playMusic();
    }
  });

  const countdown = document.querySelector('#countdown');
  const weddingStart = Date.parse('2027-01-18T19:00:00+05:30');
  const weddingDayStart = Date.parse('2027-01-18T00:00:00+05:30');
  const weddingDayEnd = Date.parse('2027-01-19T00:00:00+05:30');
  const renderCountdown = () => {
    const now = Date.now();
    if (now >= weddingDayEnd) {
      countdown.textContent = 'Forever began on 18 January 2027';
    } else if (now >= weddingDayStart) {
      countdown.textContent = 'Today, our forever begins';
    } else {
      const remaining = Math.max(0, weddingStart - now);
      const days = Math.floor(remaining / 86400000);
      const hours = Math.floor((remaining % 86400000) / 3600000);
      countdown.textContent = `${days} ${days === 1 ? 'day' : 'days'} · ${hours} ${hours === 1 ? 'hour' : 'hours'} to go`;
    }
  };
  renderCountdown();
  window.setInterval(renderCountdown, 60000);

  const shareButton = document.querySelector('#share-invitation');
  const shareStatus = document.querySelector('#share-status');
  const shareUrl = document.querySelector('link[rel="canonical"]').href;
  shareButton.hidden = false;
  shareButton.addEventListener('click', async () => {
    try {
      if (navigator.share) {
        await navigator.share({ title: 'Umang & Aditya · You’re Invited', text: 'Join our wedding celebrations, 16–18 January 2027 in Faridabad.', url: shareUrl });
      } else if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(shareUrl);
        shareStatus.textContent = 'Invitation link copied. Share it with your loved ones.';
      } else {
        shareStatus.replaceChildren();
        const link = document.createElement('a');
        link.href = shareUrl;
        link.textContent = shareUrl;
        shareStatus.append('Copy this invitation link: ', link);
      }
    } catch (error) {
      if (error.name !== 'AbortError') {
        shareStatus.textContent = 'You can share the invitation by copying its address from your browser.';
      }
    }
  });
})();
