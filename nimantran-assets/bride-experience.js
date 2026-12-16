const weddingInstant = new Date('2027-01-18T19:00:00+05:30').getTime();
const assets = new URL('./art/', import.meta.url);
const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
function section(className, markup) {
  const element = document.createElement('section');
  element.className = `bride-feature ${className}`;
  element.innerHTML = markup;
  return element;
}
function mountExperience() {
  const celebrations = document.querySelector('.himadri .celebrations');
  const ridge = document.querySelector('.himadri .ridge');
  const closing = document.querySelector('.himadri .closing');
  if (!celebrations || !ridge || !closing || document.querySelector('.bride-save-date')) return;
  const date = section('bride-save-date', `
    <p class="feature-kicker">A date to remember</p>
    <h2 id="bride-date-title">Save the Date</h2>
    <div class="date-heirloom">
      <img class="date-frame-art" src="${new URL('events-watercolor/white-date-frame.webp', assets)}" alt="" loading="lazy">
      <div class="wedding-date-display"><span>Monday</span><strong>18</strong><span>January · 2027</span></div>
      <button class="date-reveal" type="button" aria-label="Reveal our wedding date" aria-expanded="false"><span class="reveal-heart" aria-hidden="true">♡</span><span>A little surprise</span><strong>Tap to reveal our date</strong><span aria-hidden="true">✧</span></button>
    </div>
    <p class="feature-script">Umang &amp; Aditya</p>
    <p class="feature-venue">The Swaram by SK · Faridabad</p>
    <a class="feature-button" href="#celebrations">Explore the celebrations <span aria-hidden="true">↓</span></a>
  `);
  date.id = 'wedding-date';
  date.setAttribute('aria-labelledby', 'bride-date-title');
  ridge.before(date);
  const revealButton = date.querySelector('.date-reveal');
  const dateFrame = date.querySelector('.date-heirloom');
  let revealTimer;
  function revealDate() {
    if (date.classList.contains('date-is-revealed')) return;
    clearTimeout(revealTimer);
    date.classList.add('date-is-revealed');
    revealButton.setAttribute('aria-expanded', 'true');
    revealButton.disabled = true;
    date.querySelector('.wedding-date-display').setAttribute('aria-live', 'polite');
    dateObserver.disconnect();
    if (!motionPreference.matches) for (let i=0;i<14;i++) {
      const petal = document.createElement('i');
      petal.className = 'date-celebration-petal';
      petal.style.setProperty('--i',i);
      dateFrame.append(petal);
      petal.addEventListener('animationend', () => petal.remove(), {once:true});
    }
  }
  const revealThreshold = Math.min(.95, Math.max(.4, (innerHeight - 48) / dateFrame.getBoundingClientRect().height));
  const dateObserver = new IntersectionObserver(([entry]) => {
    clearTimeout(revealTimer);
    if (entry.isIntersecting && entry.intersectionRatio >= revealThreshold - .01) revealTimer = setTimeout(revealDate, 600);
  }, { threshold: [0, revealThreshold] });
  dateObserver.observe(dateFrame);
  revealButton.addEventListener('click', revealDate);
  ridge.hidden = true;
  const sub = celebrations.querySelector('header .sub');
  if (sub) sub.hidden = true;
  const countdown = section('bride-countdown', `
    <p class="feature-kicker">Counting down to</p><h2 id="bride-forever-title">Our Forever</h2>
    <span class="feature-ornament" aria-hidden="true">✧</span>
    <div class="countdown-heirloom"><img class="countdown-frame-art" src="${new URL('events-watercolor/white-countdown-frame.webp', assets)}" alt="" loading="lazy">
    <div class="forever-clock" role="timer" aria-label="Time until the wedding" aria-live="off">
      ${['Days','Hours','Minutes','Seconds'].map(unit => `<div class="clock-window"><strong data-unit="${unit.toLowerCase()}">00</strong><span>${unit}</span></div>`).join('')}
    </div></div><p class="countdown-caption">Every heartbeat brings us closer</p>
  `);
  countdown.setAttribute('aria-labelledby', 'bride-forever-title');
  celebrations.after(countdown);
  const numbers = [...countdown.querySelectorAll('[data-unit]')];
  function tick() {
    let remaining = Math.max(0, Math.floor((weddingInstant - Date.now()) / 1000));
    const values = [Math.floor(remaining / 86400), Math.floor(remaining / 3600) % 24, Math.floor(remaining / 60) % 60, remaining % 60];
    numbers.forEach((node, i) => { const next = String(values[i]).padStart(2, '0'); if(node.textContent !== next) { node.textContent = next; if (i === 3 && !motionPreference.matches && countdown.classList.contains('feature-in-view')) node.animate([{opacity:.35,transform:'translateY(3px)'},{opacity:1,transform:'translateY(0)'}],{duration:400,easing:'ease-out'}); } });
    if (!remaining) countdown.querySelector('.countdown-caption').textContent = 'Our forever begins today';
  }
  tick();
  setInterval(() => { if (!document.hidden) tick(); }, 1000);
  let rsvp = null;
  if (!/\/bride-wedding-day\/?$/.test(location.pathname)) {
    rsvp = section('bride-rsvp', `
      <p class="feature-kicker">With love, we invite you</p><h2 id="bride-rsvp-title">Will You Join Us?</h2>
      <p class="feature-intro">Your presence would make our celebration complete.</p>
      <form class="bride-rsvp-form">
        <label>Your name<input name="guestName" autocomplete="name" maxlength="100" required placeholder="Full name"></label>
        <fieldset><legend>Will you be there?</legend><div class="attendance-options">
          <label><input type="radio" name="attendance" value="Joyfully accept" checked><span>Joyfully accept</span></label>
          <label><input type="radio" name="attendance" value="Regretfully decline"><span>Regretfully decline</span></label>
        </div></fieldset>
        <label class="guest-count">Number of guests<input name="guests" type="number" inputmode="numeric" min="1" max="50" value="1" required></label>
        <label>A message for us <small>(optional)</small><textarea name="message" rows="3" maxlength="1000" placeholder="Share your wishes…"></textarea></label>
        <button class="feature-button" type="submit">Share RSVP on WhatsApp <span aria-hidden="true">↗</span></button>
        <p class="rsvp-hint">Choose a family contact in WhatsApp to send your reply.</p>
        <p class="rsvp-status" role="status"></p>
      </form>
    `);
    rsvp.id = 'rsvp';
    rsvp.setAttribute('aria-labelledby', 'bride-rsvp-title');
    countdown.after(rsvp);
    const form = rsvp.querySelector('form');
    const guestInput = form.elements.guests;
    form.addEventListener('change', () => {
      const attending = form.elements.attendance.value === 'Joyfully accept';
      guestInput.disabled = !attending;
      form.querySelector('.guest-count').hidden = !attending;
    });
    form.addEventListener('submit', event => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const data = new FormData(form);
      const attending = data.get('attendance') === 'Joyfully accept';
      const message = [`RSVP for Umang & Aditya’s wedding — 18 January 2027`, `Name: ${data.get('guestName').trim()}`, `Reply: ${data.get('attendance')}`, ...(attending ? [`Guests: ${data.get('guests')}`] : []), ...(data.get('message').trim() ? [`Message: ${data.get('message').trim()}`] : [])].join('\n');
      window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
      form.querySelector('.rsvp-status').textContent = 'Your reply is ready. Choose a family contact and tap Send in WhatsApp to complete your RSVP.';
    });
  }
  const thanks = section('bride-garden-thanks', `
    <img class="thanks-garden-art" src="${new URL('events-watercolor/white-closing-garden.webp', assets)}" alt="" loading="lazy">
    <div class="garden-content"><p class="feature-kicker">With love &amp; gratitude</p><h2 id="bride-thanks-title">Thank You</h2>
    <span class="feature-ornament" aria-hidden="true">✧</span>
    <p>For your love, your blessings,<br>and for being part of our forever.</p>
    <p class="feature-script">Umang &amp; Aditya</p><p class="garden-families">The Goyal &amp; Arora families</p>
    <img class="garden-monogram" src="${new URL('bride-cameo/selected-monogram.png', assets)}" alt="Umang and Aditya monogram" loading="lazy">
    <button class="feature-button blessing-button" type="button">Send a little love <span aria-hidden="true">♡</span></button>
    <p class="blessing-note" role="status">A little wish, carried on butterfly wings.</p>
    <p class="garden-hashtag">#UmangWedsAditya</p></div><div class="garden-life" aria-hidden="true"></div>
  `);
  thanks.setAttribute('aria-labelledby', 'bride-thanks-title');
  closing.before(thanks);
  closing.hidden = true;
  const gardenLife = thanks.querySelector('.garden-life');
  for (let i=0;i<9;i++) {
    const petal = document.createElement('i');petal.className = 'garden-petal';petal.style.setProperty('--i',i);gardenLife.append(petal);
  }
  function gardenButterfly(index, extraClass = '') {
    const visitor = document.createElement('i');
    visitor.className = `garden-butterfly ${extraClass}`;
    visitor.style.setProperty('--i',index);
    visitor.setAttribute('aria-hidden', 'true');
    visitor.innerHTML = `<svg viewBox="0 0 64 50"><g class="garden-wing"><path d="M32 27C13-6 0 9 6 22c2 5 10 8 20 8C7 29 13 48 23 42c5-3 7-9 9-15Z" fill="#f0ddd0" stroke="#aa8d7d" stroke-width=".7"/><path d="M11 15 30 28 20 39" fill="none" stroke="#fff9e9" stroke-width="1"/></g><g class="garden-wing"><path d="M32 27C51-6 64 9 58 22c-2 5-10 8-20 8 19-1 13 18 3 12-5-3-7-9-9-15Z" fill="#f0ddd0" stroke="#aa8d7d" stroke-width=".7"/><path d="M53 15 34 28 44 39" fill="none" stroke="#fff9e9" stroke-width="1"/></g><path d="M32 19v17m0-16-5-6m5 6 5-6" fill="none" stroke="#80664d" stroke-width="1.4" stroke-linecap="round"/></svg>`;
    return visitor;
  }
  for (let i=0;i<4;i++) gardenLife.append(gardenButterfly(i, i % 2 ? 'reverse-flight' : ''));
  for (let i=0;i<4;i++) {
    const bird = document.createElement('i');
    bird.className = 'garden-bird';
    bird.style.setProperty('--i',i);
    bird.innerHTML = '<svg viewBox="0 0 64 32"><path class="bird-wing" d="M32 20Q16 0 3 10Q20 8 32 20Z"/><path class="bird-wing" d="M32 20Q48 0 61 10Q44 8 32 20Z"/><path d="m27 19 5-2 7 3-8 3Z"/></svg>';
    gardenLife.append(bird);
  }
  const wishes = ['May love bloom in every season.', 'A lifetime of laughter and togetherness.', 'Here’s to a beautiful forever.', 'Love and blessings, always.'];
  let wish = 0;
  thanks.querySelector('.blessing-button').addEventListener('click', () => {
    thanks.querySelector('.blessing-note').textContent = wishes[wish++ % wishes.length];
    if (motionPreference.matches) return;
    const flying = gardenButterfly(0, 'blessing-flight');gardenLife.append(flying);
    flying.addEventListener('animationend', () => flying.remove(), {once:true});
  });
  const observer = new IntersectionObserver(entries => entries.forEach(({target,isIntersecting}) => target.classList.toggle('feature-in-view', isIntersecting)), {threshold:.05});
  [date, countdown, rsvp, thanks].filter(Boolean).forEach(el => observer.observe(el));
  document.documentElement.classList.add('bride-experience-ready');
}
function mountScrollCue() {
  const stage = document.querySelector('.himadri .stage');
  if (!stage || stage.querySelector('.bride-scroll-cue')) return;
  const link = document.createElement('a');
  link.className = 'bride-scroll-cue';
  link.href = '#families-title';
  link.innerHTML = '<span>Scroll to celebrate</span><span class="scroll-chevron" aria-hidden="true">⌄</span>';
  stage.append(link);
}
let pending = false;
function scan() {
  if (pending) return;
  pending = true;
  queueMicrotask(() => { pending = false; mountScrollCue(); mountExperience(); });
}
new MutationObserver(scan).observe(document.body, {childList:true,subtree:true});
scan();
