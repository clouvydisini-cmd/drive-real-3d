// ---------- Loop ----------
let last = performance.now();
function loop() {
  requestAnimationFrame(loop);
  const now = performance.now();
  const dt = Math.min((now-last)/1000, 0.05);
  last = now;
  for (let i = 0; i < clouds.length; i++) {
    clouds[i].position.x += 0.04*dt*60;
    if (clouds[i].position.x > 500) clouds[i].position.x = -500;
  }

  updateCar(dt);
  drawMinimap();
  composer.render();
}
loop();

document.getElementById('dismissRotate').addEventListener('click', () => {
  document.getElementById('rotateHint').style.display = 'none';
});
