// Decorative motion is scoped to the bride invitation's event illustrations.
const butterfly = `<svg viewBox="0 0 64 50" aria-hidden="true"><defs><linearGradient id="wing" x2="1" y2="1"><stop stop-color="#f8e4d8"/><stop offset="1" stop-color="#bc8191"/></linearGradient></defs><g class="event-wing event-wing-left"><path d="M32 27C13-6 0 9 6 22c2 5 10 8 20 8C7 29 13 48 23 42c5-3 7-9 9-15Z" fill="url(#wing)" stroke="#ac7d69" stroke-width=".7"/><path d="M10 15 30 28 20 39M17 12l13 16" fill="none" stroke="#fff3dd" stroke-width=".8"/></g><g class="event-wing event-wing-right"><path d="M32 27C51-6 64 9 58 22c-2 5-10 8-20 8 19-1 13 18 3 12-5-3-7-9-9-15Z" fill="url(#wing)" stroke="#ac7d69" stroke-width=".7"/><path d="M54 15 34 28 44 39M47 12 34 28" fill="none" stroke="#fff3dd" stroke-width=".8"/></g><path d="M32 19v17m0-16-5-6m5 6 5-6" fill="none" stroke="#80664d" stroke-width="1.5" stroke-linecap="round"/></svg>`;
let number = 0;
const visibility = new IntersectionObserver(entries => {
  for (const {target, isIntersecting} of entries) {
    target.classList.toggle('event-in-view', isIntersecting);
    if (isIntersecting) target.classList.add('event-arrived');
  }
}, {threshold: .12});
function enhance(image) {
  const card = image.closest('article');
  if (!card || card.dataset.eventMotion) return;
  const kind = image.src.split('/').pop().split('.')[0];
  card.dataset.eventMotion = kind;
  card.style.setProperty('--event-accent', kind === 'haldi' ? '#d5ae46' : '#c58f9d');
  card.style.setProperty('--event-side', number++ % 2 ? '-1' : '1');
  const scene = image.parentElement;
  const atmosphere = document.createElement('span');
  atmosphere.className = 'event-atmosphere';
  atmosphere.setAttribute('aria-hidden', 'true');
  for(let i=0;i<5;i++) {
    const petal = document.createElement('i');
    petal.className = 'event-petal';
    petal.style.setProperty('--petal-i', i);
    atmosphere.append(petal);
  }
  if(kind === 'sangeet') {
    for(let i=0;i<7;i++) {
      const light = document.createElement('i');
      light.className = 'event-fairy-light';
      light.style.setProperty('--light-i', i);
      atmosphere.append(light);
    }
  }
  if(kind === 'vows') {
    const flame = document.createElement('span');
    flame.className = 'event-firelight';
    atmosphere.append(flame);
  }
  scene.append(atmosphere);
  const visitor = document.createElement('span');
  visitor.className = 'event-butterfly';
  visitor.setAttribute('aria-hidden', 'true');
  // Keep SVG paint server identifiers unique across the six cards.
  visitor.innerHTML = butterfly.replaceAll('id="wing"', `id="wing-${kind}"`).replaceAll('url(#wing)', `url(#wing-${kind})`);
  card.append(visitor);
  visibility.observe(card);
}
function scan(root) {
  if (root.nodeType !== Node.ELEMENT_NODE) return;
  if (root.matches('.event-watercolor')) enhance(root);
  root.querySelectorAll('.event-watercolor').forEach(enhance);
}
scan(document.documentElement);
new MutationObserver(records => {
  for(const record of records) for(const node of record.addedNodes) scan(node);
}).observe(document.body, {childList:true, subtree:true});
