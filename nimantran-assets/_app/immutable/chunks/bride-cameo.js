const assets = new URL('../../../art/bride-cameo/', import.meta.url);
const dayArtwork = {
  '2027-01-16': ['garden', 'mehndi-garden-wide.webp'],
  '2027-01-17': ['festive', 'haldi-cocktail-wide.webp'],
  '2027-01-18': ['wedding', 'wedding-glow-wide.webp'],
};

const commonDecor = `
<div class="scenery-decor" aria-hidden="true">
      <span class="scenery-flock" data-scene-motion>
        <svg class="scenery-bird scenery-bird-lead" viewBox="0 0 64 32" focusable="false"><g class="scenery-wing-left" data-scene-motion><path d="M32 19C23 8 12 3 2 6C16 7 22 16 32 21Z"/></g><g class="scenery-wing-right" data-scene-motion><path d="M32 19C41 8 52 3 62 6C48 7 42 16 32 21Z"/></g><path d="M29 18Q32 15 35 18L34 23L32 28L30 23Z"/></svg>
        <svg class="scenery-bird scenery-bird-follow" viewBox="0 0 64 32" focusable="false"><g class="scenery-wing-left" data-scene-motion><path d="M32 19C23 8 12 3 2 6C16 7 22 16 32 21Z"/></g><g class="scenery-wing-right" data-scene-motion><path d="M32 19C41 8 52 3 62 6C48 7 42 16 32 21Z"/></g><path d="M29 18Q32 15 35 18L34 23L32 28L30 23Z"/></svg>
      </span>
    </div>
    <button class="scenery-toggle" type="button" aria-label="Animate decorative scenery" aria-pressed="true" title="Pause gentle scenery animation" hidden>
      <svg class="scenery-pause-icon" viewBox="0 0 20 20" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="M5 4h3v12H5zm7 0h3v12h-3z"/></svg>
      <svg class="scenery-play-icon" viewBox="0 0 20 20" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="m6 3 10 7-10 7z"/></svg>
    </button>
`;

const sceneDecor = {
  garden: `<span class="scenery-spray scenery-spray-left" data-scene-motion><img src="${assets.href}snow-blossom-spray.webp" alt="" width="280" height="280" loading="lazy" decoding="async"></span>
    <span class="scenery-spray scenery-spray-right" data-scene-motion><img src="${assets.href}snow-blossom-spray.webp" alt="" width="280" height="280" loading="lazy" decoding="async"></span>`,
  festive: `<svg class="scenery-lights" viewBox="0 0 600 110" preserveAspectRatio="none" focusable="false"><path d="M300 5Q445 90 600 5" fill="none" stroke="#9a8153" stroke-opacity=".55" stroke-width="1"/><g class="scenery-bulbs" data-scene-motion fill="#ffe5a0"><circle cx="324" cy="18" r="3"/><circle cx="366" cy="34" r="3"/><circle cx="408" cy="44" r="3"/><circle cx="450" cy="47" r="3"/><circle cx="492" cy="44" r="3"/><circle cx="534" cy="34" r="3"/><circle cx="576" cy="18" r="3"/></g></svg>`,
  wedding: `<span class="scenery-diya scenery-diya-left"><img src="${assets.href}living-diya-bowl.webp" alt="" width="112" height="94" loading="lazy" decoding="async"><img class="scenery-flame" data-scene-motion src="${assets.href}living-diya-flame.webp" alt="" width="112" height="94" loading="lazy" decoding="async"></span>
    <span class="scenery-diya scenery-diya-right"><img src="${assets.href}living-diya-bowl.webp" alt="" width="112" height="94" loading="lazy" decoding="async"><img class="scenery-flame" data-scene-motion src="${assets.href}living-diya-flame.webp" alt="" width="112" height="94" loading="lazy" decoding="async"></span>`,
};

export function mountCameoMonogram(stage) {
  const monogram = new Image(80, 45);
  monogram.className = 'bride-cameo-mark';
  monogram.alt = 'Umang and Aditya monogram';
  monogram.decoding = 'async';
  monogram.src = new URL('monogram.svg', assets).href;
  stage.append(monogram);
}

export function mountCameoCelebration(day, timestamp) {
  const date = timestamp.slice(0, 10);
  const artwork = dayArtwork[date];
  if (!artwork) return;

  const [kind, filename] = artwork;
  const scene = document.createElement('div');
  scene.id = `bride-cameo-${date}`;
  scene.className = 'living-scenery bride-cameo-scene';
  scene.dataset.cameoDate = date;

  const picture = new Image(1200, 400);
  picture.className = 'scenery-paint';
  picture.alt = '';
  picture.loading = 'lazy';
  picture.decoding = 'async';
  picture.src = new URL(filename, assets).href;
  scene.append(picture);
  scene.insertAdjacentHTML('beforeend', commonDecor);
  scene.querySelector('.scenery-decor').insertAdjacentHTML('beforeend', sceneDecor[kind]);
  day.append(scene);

  const control = scene.querySelector('.scenery-toggle');
  control.setAttribute('aria-controls', scene.id);
  const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
  const lifetime = new AbortController();
  const { signal } = lifetime;
  let visible = typeof IntersectionObserver !== 'function';
  let paused = false;

  function updateMotion() {
    const ready = picture.complete && picture.naturalWidth > 0;
    const enabled = !paused && !preference.matches;
    scene.dataset.sceneActive = String(ready && enabled && visible && !document.hidden);
    control.hidden = !ready || preference.matches;
    control.setAttribute('aria-pressed', String(enabled));
    control.title = paused ? 'Resume gentle scenery animation' : 'Pause gentle scenery animation';
  }

  control.addEventListener('click', () => {
    paused = !paused;
    updateMotion();
  }, { signal });
  picture.addEventListener('load', updateMotion, { signal });
  picture.addEventListener('error', () => { scene.hidden = true; }, { signal });
  preference.addEventListener('change', updateMotion, { signal });
  document.addEventListener('visibilitychange', updateMotion, { signal });

  const observer = typeof IntersectionObserver === 'function' ? new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    updateMotion();
  }) : null;
  observer?.observe(scene);
  updateMotion();

  return () => {
    lifetime.abort();
    observer?.disconnect();
    scene.remove();
  };
}
