(() => {
  'use strict';

  const template = document.querySelector('#scenery-common-decor');
  const scenes = [...document.querySelectorAll('[data-living-scene]')];
  if (!template || !scenes.length || typeof IntersectionObserver !== 'function') return;

  const preferenceKey = 'umang-aditya:bride-v2:scenery-paused';
  const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
  const intro = document.querySelector('#intro');
  const controls = [];
  let paused = false;
  let activeScene;
  let pendingFrame;
  try { paused = localStorage.getItem(preferenceKey) === 'true'; } catch {}

  const syncMotion = () => {
    const running = !paused && !motionPreference.matches && !document.hidden && !intro?.open && Boolean(activeScene);
    document.documentElement.dataset.sceneryRunning = String(running);
    controls.forEach(control => {
      const picture = control.parentElement.querySelector('.scenery-paint');
      control.hidden = motionPreference.matches || !picture.complete || !picture.naturalWidth;
      control.setAttribute('aria-pressed', String(!paused));
      control.title = paused ? 'Resume gentle scenery animation' : 'Pause gentle scenery animation';
    });
  };

  const selectScene = () => {
    pendingFrame = undefined;
    let nextScene;
    let bestScore = 0;
    scenes.forEach(scene => {
      const bounds = scene.getBoundingClientRect();
      const picture = scene.querySelector('.scenery-paint');
      if (!bounds.width || !bounds.height || !picture.complete || !picture.naturalWidth) return;
      const visibleHeight = Math.max(0, Math.min(innerHeight - 16, bounds.bottom) - Math.max(90, bounds.top));
      if (!visibleHeight) return;
      const proximity = 1 / (1 + Math.abs((bounds.top + bounds.bottom) / 2 - innerHeight / 2));
      const score = visibleHeight / bounds.height + proximity * .01;
      if (score > bestScore) { bestScore = score; nextScene = scene; }
    });
    if (activeScene !== nextScene) {
      if (activeScene) activeScene.dataset.sceneActive = 'false';
      activeScene = nextScene;
      if (activeScene) activeScene.dataset.sceneActive = 'true';
    }
    syncMotion();
  };

  const scheduleSelection = () => {
    if (pendingFrame === undefined) pendingFrame = requestAnimationFrame(selectScene);
  };

  const controlledScenes = scenes.map(scene => scene.id).join(' ');
  scenes.forEach(scene => {
    scene.dataset.sceneActive = 'false';
    scene.append(template.content.cloneNode(true));
    const decoration = document.getElementById(`scenery-${scene.dataset.livingScene}-decor`);
    if (decoration) scene.querySelector('.scenery-decor').append(decoration.content.cloneNode(true));
    const control = scene.querySelector('.scenery-toggle');
    control.setAttribute('aria-controls', controlledScenes);
    control.addEventListener('click', () => {
      paused = !paused;
      try { localStorage.setItem(preferenceKey, String(paused)); } catch {}
      syncMotion();
    });
    controls.push(control);
    scene.querySelector('.scenery-paint').addEventListener('load', scheduleSelection);
    scene.querySelector('.scenery-paint').addEventListener('error', scheduleSelection);
  });

  const observer = new IntersectionObserver(scheduleSelection, { rootMargin: '-90px 0px -16px', threshold: [0, .15, .35, .6, .85, 1] });
  scenes.forEach(scene => observer.observe(scene));
  if (intro) new MutationObserver(scheduleSelection).observe(intro, { attributes: true, attributeFilter: ['open'] });
  document.addEventListener('celebrationchange', scheduleSelection);
  document.addEventListener('visibilitychange', syncMotion);
  window.addEventListener('resize', scheduleSelection, { passive: true });
  window.addEventListener('pageshow', scheduleSelection);
  window.addEventListener('pagehide', () => { document.documentElement.dataset.sceneryRunning = 'false'; });
  motionPreference.addEventListener('change', scheduleSelection);
  syncMotion();
  scheduleSelection();
})();
