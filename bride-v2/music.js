(() => {
  'use strict';

  const buttons = [...document.querySelectorAll('[data-saibo-toggle]')];
  const statuses = [...document.querySelectorAll('[data-saibo-status]')];
  const shell = document.querySelector('#saibo-player-shell');
  const dialog = document.querySelector('#saibo-dialog');
  const playerButton = document.querySelector('#open-saibo-player');
  let widget;
  let loading;
  let requested = false;
  let playing = false;
  let backgroundPause = false;
  let unlocked = false;
  let waiting;

  const render = (message) => {
    const label = playing ? 'Pause Saibo' : requested ? 'Cancel music' : 'Play Saibo';
    buttons.forEach(button => {
      button.querySelector('span').textContent = label;
      button.setAttribute('aria-pressed', String(playing));
      button.setAttribute('aria-label', `${label} — piano instrumental through SoundCloud`);
      button.title = label;
    });
    if (message) statuses.forEach(status => { status.textContent = message; });
    document.body.dataset.saiboState = playing ? 'playing' : requested ? 'loading' : 'paused';
  };
  const unavailable = () => {
    window.clearTimeout(waiting);
    requested = false;
    playing = false;
    render('Saibo could not start. Try again, or use the SoundCloud player below.');
  };
  const load = () => {
    if (loading) return loading;
    loading = new Promise((resolve, reject) => {
      let settled = false;
      const timer = window.setTimeout(() => {
        if (settled) return;
        settled = true;
        reject(new Error('SoundCloud did not load'));
      }, 20000);
      const fail = () => {
        if (settled) return;
        settled = true;
        window.clearTimeout(timer);
        reject(new Error('SoundCloud is unavailable'));
      };
      const previous = document.querySelector('#saibo-player');
      if (previous) previous.remove();
      const frame = document.createElement('iframe');
      frame.id = 'saibo-player';
      frame.title = 'Saibo piano instrumental by Parth Bhavsar — SoundCloud player';
      frame.width = '100%';
      frame.height = '166';
      frame.allow = 'autoplay; encrypted-media';
      frame.referrerPolicy = 'strict-origin-when-cross-origin';
      frame.src = 'https://w.soundcloud.com/player/?url=https%3A%2F%2Fapi.soundcloud.com%2Ftracks%2F1126253347&auto_play=false&color=%23354f38&visual=false&show_artwork=true&show_user=true&single_active=true';
      shell.hidden = false;
      shell.append(frame);
      const connect = () => {
        if (settled) return;
        widget = window.SC.Widget(frame);
        widget.bind(window.SC.Widget.Events.READY, () => {
          if (settled) return;
          settled = true;
          window.clearTimeout(timer);
          widget.setVolume(35);
          resolve(widget);
        });
        widget.bind(window.SC.Widget.Events.PLAY, () => {
          widget.isPaused(paused => {
            if (!paused && !document.hidden) requested = true;
          });
        });
        widget.bind(window.SC.Widget.Events.PLAY_PROGRESS, event => {
          if (requested && !document.hidden && event.currentPosition > 0 && !playing) {
            playing = true;
            requested = true;
            unlocked = true;
            window.clearTimeout(waiting);
            render('Playing Saibo · piano instrumental by Parth Bhavsar.');
          }
        });
        widget.bind(window.SC.Widget.Events.PAUSE, () => {
          playing = false;
          const needsTap = !unlocked && requested && !backgroundPause;
          if (!backgroundPause) requested = false;
          render(needsTap ? 'Tap Listen in browser or Play in the SoundCloud player to start Saibo.' : backgroundPause ? 'Saibo paused while this page is in the background.' : 'Saibo paused. Tap Play Saibo to continue.');
        });
        widget.bind(window.SC.Widget.Events.FINISH, () => {
          requested = false;
          playing = false;
          widget.pause();
          widget.seekTo(0);
          render('Saibo has finished. Tap Play Saibo to listen again.');
        });
        widget.bind(window.SC.Widget.Events.ERROR, () => {
          if (!settled) fail();
          else unavailable();
        });
      };
      if (window.SC?.Widget) connect();
      else {
        const script = document.createElement('script');
        script.src = 'https://w.soundcloud.com/player/api.js';
        script.addEventListener('load', connect, { once: true });
        script.addEventListener('error', fail, { once: true });
        document.head.append(script);
      }
    }).catch(error => {
      loading = undefined;
      widget = undefined;
      throw error;
    });
    return loading;
  };
  const play = async () => {
    requested = true;
    backgroundPause = false;
    render('Loading Saibo from SoundCloud…');
    try {
      const player = await load();
      if (!requested || document.hidden) return;
      player.play();
      window.clearTimeout(waiting);
      waiting = window.setTimeout(() => {
        if (requested && !playing) render('Tap the play button in the SoundCloud player to allow music on this browser.');
      }, 12000);
    } catch { unavailable(); }
  };
  const showPlayer = () => {
    if (typeof dialog.showModal === 'function' && !dialog.open) dialog.showModal();
    else if (typeof dialog.showModal !== 'function') {
      dialog.setAttribute('open', '');
      dialog.scrollIntoView({ behavior: 'instant', block: 'center' });
    }
  };
  playerButton.hidden = false;
  playerButton.addEventListener('click', () => {
    showPlayer();
    load().catch(unavailable);
  });
  document.querySelector('#continue-invitation').addEventListener('click', () => {
    if (typeof dialog.close === 'function') dialog.close();
    else dialog.removeAttribute('open');
  });
  buttons.forEach(button => {
    button.hidden = false;
    button.addEventListener('click', () => {
      if (requested || playing) {
        requested = false;
        playing = false;
        backgroundPause = false;
        window.clearTimeout(waiting);
        if (widget) widget.pause();
        render('Saibo paused. Tap Play Saibo to continue.');
      } else {
        if (!unlocked) showPlayer();
        play();
      }
    });
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      backgroundPause = requested;
      if (widget) widget.pause();
    } else if (backgroundPause && requested) play();
  });
  window.addEventListener('pagehide', () => { if (widget) widget.pause(); });
  render();
})();
