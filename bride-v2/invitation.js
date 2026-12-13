(() => {
  'use strict';

  const intro = document.querySelector('#intro');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const replayButton = document.querySelector('#replay-opening');
  let opening;
  let previousOverflow = '';
  const startsAtCover = () => !location.hash || location.hash === '#invitation';

  const closeIntro = (destination) => {
    if (opening) opening.stop();
    if (intro.open) intro.close();
    document.body.style.overflow = previousOverflow;
    const target = document.getElementById((destination || '#invitation').slice(1)) || document.querySelector('#invitation');
    target.focus({ preventScroll: true });
    if (!destination) target.scrollIntoView({ behavior: 'instant', block: 'start' });
  };

  const supportedOpening = typeof intro.showModal === 'function' && typeof window.UmangAdityaOpening?.create === 'function';
  const openIntro = () => {
    if (!supportedOpening || intro.open) return;
    if (reducedMotion.matches) {
      document.querySelector('#invitation').scrollIntoView({ behavior: 'instant', block: 'start' });
      return;
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
    previousOverflow = document.body.style.overflow;
    intro.showModal();
    intro.querySelector('#intro-title').focus({ preventScroll: true });
    document.body.style.overflow = 'hidden';
    if (!opening) opening = window.UmangAdityaOpening.create({ dialog: intro, onComplete: () => closeIntro(), onStart: () => window.UmangAdityaMusic?.startFromLotus() });
    opening.reset();
    opening.prepare();
  };

  intro.querySelector('.intro-skip').addEventListener('click', () => closeIntro());
  intro.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', () => closeIntro(link.hash));
  });
  intro.addEventListener('cancel', (event) => { event.preventDefault(); closeIntro(); });
  replayButton.hidden = !supportedOpening;
  replayButton.addEventListener('click', openIntro);
  if (startsAtCover()) openIntro();
  window.addEventListener('pageshow', (event) => {
    if (event.persisted && startsAtCover()) openIntro();
  });
  window.addEventListener('hashchange', () => { if (intro.open) closeIntro(location.hash); });
  window.addEventListener('pagehide', () => { if (intro.open) closeIntro(); });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden && intro.open) closeIntro();
  });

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
