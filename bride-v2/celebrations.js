(() => {
  'use strict';

  const schedule = document.querySelector('#schedule');
  const tabList = schedule?.querySelector('[data-celebration-tabs]');
  if (!tabList) return;

  const tabs = [...tabList.querySelectorAll('[data-celebration-day]')];
  const panels = tabs.map(tab => schedule.querySelector(`[data-inside-programme="${tab.dataset.celebrationDay}"]`));
  if (!tabs.length || panels.some(panel => !panel)) return;

  const activate = (selectedIndex, moveFocus = false) => {
    tabs.forEach((tab, index) => {
      const selected = index === selectedIndex;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
      panels[index].hidden = !selected;
    });
    if (moveFocus) tabs[selectedIndex].focus();
    schedule.dispatchEvent(new CustomEvent('celebrationchange', { bubbles: true }));
  };

  const activateLinkedDay = (scrollToTarget = false) => {
    const target = document.getElementById(location.hash.slice(1));
    const panel = target?.closest('[data-inside-programme]');
    const selectedIndex = panels.indexOf(panel);
    if (selectedIndex < 0) return false;
    activate(selectedIndex);
    if (scrollToTarget) target.scrollIntoView({ block: 'start', behavior: 'instant' });
    return true;
  };

  tabList.setAttribute('role', 'tablist');
  tabs.forEach((tab, index) => {
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-controls', panels[index].id);
    panels[index].setAttribute('role', 'tabpanel');
    panels[index].setAttribute('aria-labelledby', tab.id);
    panels[index].tabIndex = 0;
    tab.addEventListener('click', () => activate(index));
    tab.addEventListener('keydown', event => {
      let nextIndex;
      if (event.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length;
      else if (event.key === 'ArrowLeft') nextIndex = (index + tabs.length - 1) % tabs.length;
      else if (event.key === 'Home') nextIndex = 0;
      else if (event.key === 'End') nextIndex = tabs.length - 1;
      else return;
      event.preventDefault();
      activate(nextIndex, true);
    });
  });
  if (!activateLinkedDay()) activate(0);
  tabList.hidden = false;
  schedule.dataset.celebrationsReady = 'true';
  window.addEventListener('hashchange', () => activateLinkedDay(true));
})();
