(() => {
  'use strict';

  const audio = document.querySelector('#invitation-music');
  const buttons = [...document.querySelectorAll('[data-music-toggle]')];
  const statuses = [...document.querySelectorAll('[data-music-status]')];
  const preferenceKey = 'umang-aditya:bride-v2:instrumental-music';
  let requested = false;
  let playing = false;
  let failed = false;
  let resumeWhenVisible = false;
  let generation = 0;
  let optedOut = false;

  try { optedOut = localStorage.getItem(preferenceKey) === 'off'; } catch {}
  audio.volume = .65;

  const remember = value => {
    try { localStorage.setItem(preferenceKey, value); } catch {}
  };
  const render = () => {
    const audible = playing && !audio.paused && !audio.muted && audio.volume > 0;
    const pending = requested && !audible;
    const label = failed ? 'Music unavailable — tap to retry' : pending ? 'Music loading — tap to turn off' : audible ? 'Turn music off' : 'Turn music on';
    buttons.forEach(button => {
      button.setAttribute('aria-pressed', String(audible));
      button.setAttribute('aria-busy', String(pending));
      button.setAttribute('aria-label', label);
      button.title = label;
      button.querySelector('span').textContent = audible ? 'Music on' : 'Music off';
      button.querySelector('[data-music-slash]').toggleAttribute('hidden', audible);
    });
    const message = failed ? 'Music is unavailable. The invitation still works; use the music button to retry.' : pending ? 'Loading background music.' : audible ? 'Background music is playing.' : 'Background music is off.';
    statuses.forEach(status => { status.textContent = message; });
    document.body.dataset.musicState = failed ? 'error' : audible ? 'playing' : pending ? 'loading' : 'paused';
  };
  const stop = () => {
    generation += 1;
    requested = false;
    playing = false;
    audio.pause();
    render();
  };
  const unavailable = () => {
    failed = true;
    stop();
  };
  const play = () => {
    if (playing && !audio.paused) return;
    const request = ++generation;
    requested = true;
    failed = false;
    render();
    try {
      if (audio.error) audio.load();
      audio.muted = false;
      const attempt = audio.play();
      if (attempt) attempt.catch(() => {
        if (request === generation) unavailable();
      });
    } catch { if (request === generation) unavailable(); }
  };

  audio.addEventListener('playing', () => {
    if (!requested || document.hidden) { audio.pause(); return; }
    playing = true;
    failed = false;
    render();
  });
  audio.addEventListener('pause', () => {
    if (!audio.paused) return;
    playing = false;
    requested = false;
    render();
  });
  audio.addEventListener('waiting', () => { playing = false; render(); });
  audio.addEventListener('error', unavailable);
  audio.addEventListener('volumechange', render);

  buttons.forEach(button => {
    button.hidden = false;
    button.addEventListener('click', () => {
      resumeWhenVisible = false;
      if (requested || playing) {
        optedOut = true;
        failed = false;
        remember('off');
        stop();
      } else {
        optedOut = false;
        remember('on');
        play();
      }
    });
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      resumeWhenVisible = requested;
      stop();
    } else if (resumeWhenVisible && !optedOut) {
      resumeWhenVisible = false;
      play();
    }
  });
  window.addEventListener('pagehide', () => {
    resumeWhenVisible = false;
    stop();
  });
  window.UmangAdityaMusic = {
    startFromLotus: () => {
      if (!optedOut && !requested && !playing) play();
    }
  };
  render();
})();
