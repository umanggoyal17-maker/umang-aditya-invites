(() => {
  'use strict';

  const create = ({ dialog, onComplete, onStart }) => {
    const stage = dialog.querySelector('.opening-stage');
    const scene = stage.querySelector('.opening-scene');
    const startButton = stage.querySelector('.opening-start');
    const lotus = stage.querySelector('.opening-lotus');
    const lotusArtwork = lotus.querySelector('img');
    const pendant = stage.querySelector('.opening-pendant');
    const cold = stage.querySelector('.opening-cold');
    const warm = stage.querySelector('.opening-warm');
    const mist = stage.querySelector('.opening-mist');
    const blessing = stage.querySelector('.opening-blessing');
    const aura = stage.querySelector('.opening-aura');
    const ganesha = stage.querySelector('.opening-ganesha');
    const invocation = stage.querySelector('.opening-invocation');
    const portal = stage.querySelector('.opening-portal');
    const leftDoor = stage.querySelector('.opening-door-left');
    const rightDoor = stage.querySelector('.opening-door-right');
    const gateLight = stage.querySelector('.opening-door-light');
    const monogram = stage.querySelector('.opening-door-monogram');
    const finalScene = stage.querySelector('.opening-final');
    const status = dialog.querySelector('#opening-status');
    const drawing = stage.querySelector('.opening-drawing');
    const particles = stage.querySelector('.opening-motes');
    const drawingContext = drawing.getContext('2d');
    const particleContext = particles.getContext('2d');
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const duration = 9200;
    let paths = [];
    let frame;
    let watchdog;
    let preparation;
    let ready = false;
    let running = false;
    let completed = false;
    let startedAt = 0;
    let width = 390;
    let height = 585;
    let sealY = height * .67;
    let drawingWidth = 218;
    let drawingHeight = 304;
    let pixelRatio = 1;
    let phase = 'cover';

    const clamp = (value) => Math.max(0, Math.min(1, value));
    const ease = (value) => 1 - Math.pow(1 - clamp(value), 3);
    const range = (time, from, to) => clamp((time - from) / (to - from));
    const opacity = (element, value) => { element.style.opacity = String(clamp(value)); };

    const setPhase = (nextPhase) => {
      if (phase === nextPhase) return;
      phase = nextPhase;
      stage.dataset.openingState = phase;
      status.textContent = {
        cover: 'Tap anywhere to open the invitation.',
        opening: 'A beautiful beginning awaits.',
        blessing: 'With Shri Ganesha’s blessings, a beautiful beginning.',
        reveal: 'Your Mountain Cameo invitation.',
        complete: 'Welcome to our celebration.'
      }[phase];
    };

    const drawGanesha = (progress, statueOpacity) => {
      if (!drawingContext) return;
      drawingContext.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      drawingContext.clearRect(0, 0, drawingWidth, drawingHeight);
      if (progress <= 0 || statueOpacity >= 1 || !paths.length) return;
      const scale = Math.min(drawingWidth / 600, drawingHeight / 900);
      drawingContext.translate((drawingWidth - 600 * scale) / 2, (drawingHeight - 900 * scale) / 2);
      drawingContext.scale(scale, scale);
      drawingContext.lineCap = 'round';
      drawingContext.lineJoin = 'round';
      drawingContext.strokeStyle = '#c18b2d';
      drawingContext.shadowColor = '#f1d984';
      drawingContext.shadowBlur = 9;
      drawingContext.lineWidth = 3;
      drawingContext.globalAlpha = 1 - statueOpacity;
      for (const item of paths) {
        const reveal = clamp((progress * 1.55 - item.delay) * 1.9);
        if (!reveal) continue;
        drawingContext.setLineDash([item.len, item.len]);
        drawingContext.lineDashOffset = item.len * (1 - reveal);
        drawingContext.stroke(item.path);
      }
      drawingContext.globalAlpha = 1;
      drawingContext.setLineDash([]);
    };

    const drawMotes = (timestamp, time) => {
      if (!particleContext) return;
      particleContext.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      particleContext.clearRect(0, 0, width, height);
      if (completed || motion.matches) return;
      const clock = timestamp / 1000;
      for (let index = 0; index < 8; index += 1) {
        const seed = index * 2.399963;
        const horizontal = width * (.12 + index % 4 * .08) + Math.sin(clock * .18 + seed) * 3;
        const vertical = ((index * 69.43 + clock * (7 + index % 6)) % (height + 30)) - 15;
        const radius = .65 + index % 3 * .28;
        for (const position of [horizontal, width - horizontal]) {
          particleContext.beginPath();
          particleContext.fillStyle = 'rgba(191,157,86,.25)';
          particleContext.ellipse(position, vertical, radius, radius, 0, 0, Math.PI * 2);
          particleContext.fill();
        }
      }
      if (running && time < 1.7) {
        const burst = time / 1.7;
        for (let index = 0; index < 8; index += 1) {
          const angle = index / 8 * Math.PI * 2;
          const distance = burst * 50;
          particleContext.beginPath();
          particleContext.fillStyle = `rgba(229,186,83,${(1 - burst) * .9})`;
          particleContext.arc(width / 2 + Math.cos(angle) * distance, sealY + Math.sin(angle) * distance - burst * 22, (1 - burst) * 2.2 + .3, 0, Math.PI * 2);
          particleContext.fill();
        }
      }
    };

    const render = (elapsed, timestamp = 0) => {
      const time = elapsed / 1000;
      const lift = ease(range(time, .08, 1.4));
      const petals = ease(range(time, 0, .8));
      const gateOut = ease(range(time, 1.4, 1.95));
      const gatewayCleared = gateOut === 1;
      const blessingIn = gatewayCleared ? ease(range(time, 2.1, 2.45)) : 0;
      const blessingOut = ease(range(time, 5.6, 6.2));
      const statue = paths.length ? ease(range(time, 3.85, 4.45)) : ease(range(time, 2.3, 3));
      const glow = ease(range(time, 2.1, 4));
      const open = ease(range(time, .2, 1.4));
      const journey = ease(range(time, 6.55, 8.8));
      const finalIn = ease(range(time, 6.45, 8.15));

      lotusArtwork.style.transform = `scale(${1 - petals * .28}) rotate(${petals * 24}deg)`;
      opacity(lotus, 1 - petals);
      pendant.style.transform = `translateY(${-lift * 18}px)`;
      opacity(pendant, 1 - ease(range(time, .1, 1.3)));
      cold.style.transform = `translateY(${-lift * 9}px) scale(${1.035 + lift * .015})`;
      warm.style.transform = cold.style.transform;
      opacity(warm, glow * .6);
      mist.style.transform = `translateY(${-lift * 2}%)`;
      opacity(mist, 1 - journey);
      opacity(blessing, blessingIn * (1 - blessingOut));
      blessing.style.visibility = gatewayCleared && blessingOut < 1 ? 'visible' : 'hidden';
      opacity(aura, glow * .85);
      aura.style.transform = `scale(${.94 + glow * .08})`;
      opacity(ganesha, statue);
      ganesha.style.transform = `scale(${.99 + statue * .01})`;
      opacity(invocation, ease(range(time, 3.85, 4.45)));
      drawGanesha(gatewayCleared ? range(time, 2.15, 4) : 0, statue);
      opacity(portal, 1 - gateOut);
      portal.style.visibility = gatewayCleared ? 'hidden' : 'visible';
      portal.style.transform = `scale(${1 + gateOut * .025})`;
      leftDoor.style.transform = `rotateY(${-open * 102}deg)`;
      rightDoor.style.transform = `rotateY(${open * 102}deg)`;
      leftDoor.style.visibility = open === 1 ? 'hidden' : 'visible';
      rightDoor.style.visibility = open === 1 ? 'hidden' : 'visible';
      opacity(monogram, 1 - ease(range(time, 0, .55)));
      opacity(gateLight, (1 - open) * .8);
      opacity(finalScene, finalIn);
      finalScene.style.visibility = finalIn > 0 ? 'visible' : 'hidden';
      finalScene.style.transform = `translateY(${(1 - journey) * 4}px) scale(${.99 + journey * .01})`;
      drawMotes(timestamp, time);
      if (running) {
        if (!gatewayCleared) setPhase('opening');
        else if (time < 6.2) setPhase('blessing');
        else setPhase('reveal');
      }
    };

    const measure = () => {
      if (!stage.clientWidth) return;
      width = stage.clientWidth;
      height = stage.clientHeight;
      pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      particles.width = Math.round(width * pixelRatio);
      particles.height = Math.round(height * pixelRatio);
      drawingWidth = drawing.clientWidth;
      drawingHeight = drawing.clientHeight;
      drawing.width = Math.round(drawingWidth * pixelRatio);
      drawing.height = Math.round(drawingHeight * pixelRatio);
      sealY = (height - scene.clientHeight) / 2 + scene.clientHeight * .67;
      scene.style.setProperty('--opening-seal-y', `${scene.clientHeight * .67}px`);
      scene.style.setProperty('--opening-pendant-top', `${scene.clientHeight * .67 + 24}px`);
      const card = document.querySelector('.hero-cameo')?.getBoundingClientRect();
      if (card) {
        stage.style.setProperty('--opening-card-top', `${card.top}px`);
        stage.style.setProperty('--opening-card-left', `${card.left}px`);
        stage.style.setProperty('--opening-card-width', `${card.width}px`);
      }
      if (!running && !completed) render(0);
    };

    const stop = () => {
      running = false;
      window.cancelAnimationFrame(frame);
      window.clearTimeout(watchdog);
    };

    const finish = () => {
      if (completed) return;
      stop();
      completed = true;
      startButton.disabled = true;
      setPhase('complete');
      if (particleContext) particleContext.clearRect(0, 0, particles.width, particles.height);
      onComplete();
    };

    const tick = (timestamp) => {
      if (!running || !dialog.open) return;
      const elapsed = timestamp - startedAt;
      render(elapsed, timestamp);
      if (elapsed >= duration) finish();
      else frame = window.requestAnimationFrame(tick);
    };

    const play = () => {
      if (!ready || running || !dialog.open) return;
      completed = false;
      startButton.disabled = true;
      if (motion.matches) {
        finish();
        return;
      }
      running = true;
      startedAt = performance.now();
      onStart();
      frame = window.requestAnimationFrame(tick);
      watchdog = window.setTimeout(finish, duration + 1500);
    };

    const reset = () => {
      stop();
      completed = false;
      phase = 'cover';
      stage.dataset.openingState = 'cover';
      status.textContent = ready ? 'Tap anywhere to open the invitation.' : 'Preparing the opening…';
      startButton.disabled = !ready;
      measure();
    };

    const prepare = () => {
      if (preparation) return preparation;
      stage.style.setProperty('--opening-jade-texture', `url("${new URL('./assets/opening/jade-texture.webp', document.baseURI).href}")`);
      const images = Array.from(stage.querySelectorAll('[data-opening-src]'));
      stage.querySelectorAll('[data-opening-srcset]').forEach((source) => { source.srcset = source.dataset.openingSrcset; });
      images.forEach((image) => { image.src = image.dataset.openingSrc; });
      fetch('./assets/opening/ganesha-lines.json').then((response) => response.ok ? response.json() : null).then((data) => {
        if (data && typeof Path2D === 'function') paths = data.paths.map((item) => ({ ...item, path: new Path2D(item.d) }));
      }).catch(() => {});
      const markReady = () => {
        ready = true;
        startButton.disabled = false;
        if (!running && !completed) {
          status.textContent = 'Tap anywhere to open the invitation.';
          measure();
        }
      };
      const loadingTimeout = window.setTimeout(markReady, 8000);
      preparation = Promise.all(images.map((image) => image.decode().catch(() => {}))).then(() => {
        window.clearTimeout(loadingTimeout);
        markReady();
      });
      return preparation;
    };

    startButton.addEventListener('click', play);
    if (typeof ResizeObserver === 'function') new ResizeObserver(measure).observe(stage);
    else window.addEventListener('resize', measure);
    const respectMotion = () => { if (motion.matches && running) finish(); };
    if (typeof motion.addEventListener === 'function') motion.addEventListener('change', respectMotion);
    return { prepare, reset, stop };
  };

  window.UmangAdityaOpening = { create };
})();
