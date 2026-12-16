const button = document.querySelector('#sunehra-button');
const panel = document.querySelector('#sunehra-panel');
const player = document.querySelector('#sunehra-player');

function closePlayer() {
	panel.hidden = true;
	player.replaceChildren();
	button.setAttribute('aria-expanded', 'false');
	button.textContent = '♫ Play Sunehra';
}

button.addEventListener('click', () => {
	if (!panel.hidden) {
		closePlayer();
		return;
	}

	const iframe = document.createElement('iframe');
	iframe.title = 'Sunehra by Lost Stories and Jai Dhir';
	iframe.allow = 'autoplay; encrypted-media; fullscreen';
	iframe.referrerPolicy = 'strict-origin-when-cross-origin';
	iframe.src = 'https://www.youtube-nocookie.com/embed/ldxLcAqLlxg?autoplay=1&playsinline=1';
	panel.hidden = false;
	player.append(iframe);
	button.setAttribute('aria-expanded', 'true');
	button.textContent = 'Close music player';
});

document.addEventListener('visibilitychange', () => {
	if (document.hidden && !panel.hidden) closePlayer();
});

document.addEventListener('keydown', event => {
	if (event.key === 'Escape' && !panel.hidden) {
		closePlayer();
		button.focus();
	}
});
