const player = document.querySelector('#episode-audio');
const status = document.querySelector('#episode-audio-status');

document.querySelector('.episode-with-player').addEventListener('click', (event) => {
  const timestamp = event.target.closest('a[data-audio-time]');
  if (!timestamp || event.button !== 0 || event.metaKey || event.ctrlKey
    || event.shiftKey || event.altKey || event.defaultPrevented) {
    return;
  }

  event.preventDefault();
  status.textContent = '';
  player.currentTime = Number(timestamp.dataset.audioTime);
  player.play().catch((error) => {
    if (error.name !== 'AbortError') {
      status.textContent = 'Playback couldn’t start. Try the player’s play button or the Listen in your browser link.';
    }
  });
});

player.addEventListener('error', () => {
  status.textContent = 'The audio couldn’t load. Try the Listen in your browser link.';
});
