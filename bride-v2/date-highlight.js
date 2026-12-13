(() => {
  'use strict';

  const root = document.querySelector('#cameo-date-highlight');
  const target = Date.parse('2027-01-18T19:00:00+05:30');
  const dayEnd = Date.parse('2027-01-19T00:00:00+05:30');
  const heading = root.querySelector('.date-countdown-heading');
  const timer = root.querySelector('[role="timer"]');
  const note = root.querySelector('.date-target');
  const fields = Object.fromEntries([...root.querySelectorAll('[data-date-unit]')].map((field) => [field.dataset.dateUnit, field]));
  let interval;

  const render = () => {
    const now = Date.now();
    const total = Math.max(0, Math.floor((target - now) / 1000));
    const remaining = {
      days: Math.floor(total / 86400),
      hours: Math.floor(total % 86400 / 3600),
      minutes: Math.floor(total % 3600 / 60),
      seconds: total % 60
    };
    for (const [unit, value] of Object.entries(remaining)) fields[unit].textContent = String(value).padStart(2, '0');
    timer.hidden = now >= dayEnd;
    heading.textContent = now >= dayEnd ? 'Our forever began' : now >= target ? 'The celebration has begun' : 'Our forever begins in';
    note.textContent = now >= dayEnd ? '18 January 2027 · With love, always' : 'Wedding evening · 7:00 PM IST';
  };
  const stop = () => {
    window.clearInterval(interval);
    interval = undefined;
  };
  const start = () => {
    stop();
    render();
    if (!document.hidden) interval = window.setInterval(render, 1000);
  };

  start();
  window.addEventListener('pagehide', stop);
  window.addEventListener('pageshow', start);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stop();
    else start();
  });
})();
