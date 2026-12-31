const fsBtn = document.getElementById('fsBtn');
if (fsBtn) {
  fsBtn.addEventListener('click', () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  });
}
document.addEventListener('fullscreenchange', () => {
  if (fsBtn) fsBtn.textContent = document.fullscreenElement ? '⤢' : '⛶';
});
window.addEventListener('keydown', e => {
  if (e.key.toLowerCase() === 'f') {
    e.preventDefault();
    if (!document.fullscreenElement) document.documentElement.requestFullscreen().catch(() => {});
    else document.exitFullscreen().catch(() => {});
  }
});
