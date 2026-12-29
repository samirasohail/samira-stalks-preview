const player = document.querySelector('#episode-audio');
const status = document.querySelector('#episode-audio-status');
const timestampGroups = ['#chapters', '#transcript'].map((section) => ({
  links: [...document.querySelectorAll(`${section} a[data-audio-time]`)].reverse(),
  current: null,
}));

function highlightPosition(seconds) {
  for (const group of timestampGroups) {
    const position = group.links.find((link) => Number(link.dataset.audioTime) <= seconds);
    if (position !== group.current) {
      group.current?.removeAttribute('aria-current');
      position?.setAttribute('aria-current', 'true');
      group.current = position;
    }
  }
}

player.addEventListener('timeupdate', () => highlightPosition(player.currentTime));

document.querySelector('.episode-with-player').addEventListener('click', (event) => {
  const timestamp = event.target.closest('a[data-audio-time]');
  if (!timestamp || event.button !== 0 || event.metaKey || event.ctrlKey
    || event.shiftKey || event.altKey || event.defaultPrevented) {
    return;
  }

  event.preventDefault();
  status.textContent = '';
  const seconds = Number(timestamp.dataset.audioTime);
  player.currentTime = seconds;
  highlightPosition(seconds);
  player.play().catch((error) => {
    if (error.name !== 'AbortError') {
      status.textContent = 'Playback couldn’t start. Try the play button or a listening link above.';
    }
  });
});

player.addEventListener('error', () => {
  status.textContent = 'The audio couldn’t load. Try a listening link above.';
});
