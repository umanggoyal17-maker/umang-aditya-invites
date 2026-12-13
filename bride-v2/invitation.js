(() => {
  'use strict';

  const intro = document.querySelector('#intro');
  const introKey = 'umang-aditya:bride-v2:mountain-cameo-intro-seen';
  const musicKey = 'umang-aditya:bride-v2:music';
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const soundToggles = Array.from(document.querySelectorAll('[data-sound-toggle]'));
  const replayButton = document.querySelector('#replay-opening');
  let opening;
  let previousOverflow = '';
  let replaying = false;
  let music;
  let shankh;
  let musicRequested = false;

  const readPreference = (key) => {
    try { return localStorage.getItem(key); } catch { return null; }
  };
  const savePreference = (key, value) => {
    try { localStorage.setItem(key, value); } catch { return; }
  };

  const renderMusic = () => {
    const playing = Boolean(music && !music.paused);
    soundToggles.forEach((button) => {
      button.setAttribute('aria-pressed', String(playing));
      button.setAttribute('aria-label', playing ? 'Pause background music' : 'Play background music');
      button.querySelector('span').textContent = playing ? 'Music on' : 'Music off';
    });
  };

  const playMusic = async () => {
    if (!music) {
      music = new Audio('./assets/wedding-music.m4a');
      music.loop = true;
      music.preload = 'none';
      music.volume = .22;
      music.addEventListener('play', renderMusic);
      music.addEventListener('pause', renderMusic);
      music.addEventListener('error', () => {
        musicRequested = false;
        soundToggles.forEach((button) => {
          button.setAttribute('aria-pressed', 'false');
          button.setAttribute('aria-label', 'Music unavailable. Try again');
          button.querySelector('span').textContent = 'Retry music';
        });
      });
    }
    try { await music.play(); } catch { musicRequested = false; renderMusic(); }
  };

  const playOpeningSound = () => {
    if (!musicRequested) return;
    playMusic();
    if (!shankh) {
      shankh = new Audio('./assets/opening/shankh.m4a');
      shankh.preload = 'none';
      shankh.volume = .13;
    }
    shankh.currentTime = 0;
    shankh.play().catch(() => {});
  };

  const closeIntro = (destination) => {
    if (opening) opening.stop();
    if (shankh) shankh.pause();
    savePreference(introKey, 'yes');
    if (intro.open) intro.close();
    document.body.style.overflow = previousOverflow;
    const target = document.getElementById((destination || '#invitation').slice(1)) || document.querySelector('#invitation');
    target.focus({ preventScroll: true });
    if (replaying && !destination) target.scrollIntoView({ behavior: 'instant', block: 'start' });
    replaying = false;
  };

  const supportedOpening = typeof intro.showModal === 'function' && typeof window.UmangAdityaOpening?.create === 'function';
  const openIntro = (isReplay = false) => {
    if (!supportedOpening || intro.open) return;
    if (reducedMotion.matches) {
      document.querySelector('#invitation').scrollIntoView({ behavior: 'instant', block: 'start' });
      return;
    }
    replaying = isReplay;
    previousOverflow = document.body.style.overflow;
    intro.showModal();
    document.body.style.overflow = 'hidden';
    if (!opening) opening = window.UmangAdityaOpening.create({ dialog: intro, onComplete: () => closeIntro(), onStart: playOpeningSound });
    opening.reset();
    opening.prepare();
  };

  intro.querySelector('.intro-skip').addEventListener('click', () => closeIntro());
  intro.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', () => closeIntro(link.hash));
  });
  intro.addEventListener('cancel', (event) => { event.preventDefault(); closeIntro(); });
  replayButton.hidden = !supportedOpening;
  replayButton.addEventListener('click', () => openIntro(true));
  if (!location.hash && !readPreference(introKey)) openIntro();
  window.addEventListener('hashchange', () => { if (intro.open) closeIntro(location.hash); });
  window.addEventListener('pagehide', () => { if (intro.open) closeIntro(); });

  soundToggles.forEach((button) => {
    button.hidden = false;
    button.addEventListener('click', () => {
      musicRequested = !musicRequested;
      savePreference(musicKey, musicRequested ? 'on' : 'off');
      if (musicRequested) playMusic();
      else {
        if (music) music.pause();
        if (shankh) shankh.pause();
        renderMusic();
      }
    });
  });
  renderMusic();
  if (readPreference(musicKey) === 'on') {
    document.addEventListener('click', (event) => {
      if (!soundToggles.some((button) => button.contains(event.target)) && !document.hidden) {
        musicRequested = true;
        playMusic();
      }
    }, { once: true, capture: true });
  }
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      if (music) music.pause();
      if (shankh) shankh.pause();
      if (intro.open) closeIntro();
    } else if (musicRequested) playMusic();
  });

  const countdown = document.querySelector('#countdown');
  const weddingStart = Date.parse('2027-01-18T19:00:00+05:30');
  const weddingDayStart = Date.parse('2027-01-18T00:00:00+05:30');
  const weddingDayEnd = Date.parse('2027-01-19T00:00:00+05:30');
  const renderCountdown = () => {
    const now = Date.now();
    if (now >= weddingDayEnd) countdown.textContent = 'Forever began on 18 January 2027';
    else if (now >= weddingDayStart) countdown.textContent = 'Today, our forever begins';
    else {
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
      if (navigator.share) await navigator.share({ title: 'Umang & Aditya · You’re Invited', text: 'Join our wedding celebrations, 16–18 January 2027 in Faridabad.', url: shareUrl });
      else if (navigator.clipboard && window.isSecureContext) {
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
      if (error.name !== 'AbortError') shareStatus.textContent = 'You can share the invitation by copying its address from your browser.';
    }
  });
})();
