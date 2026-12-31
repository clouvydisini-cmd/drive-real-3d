// ---------- Car state ----------
let carX = roadPts[0].x + 4, carZ = roadPts[0].z, carY = heightAt(carX, carZ);
let heading = 0;
let speed = 0;
const maxSpeed = 50, maxRev = 12;
const accel = 7, brake = 12, friction = 2.5;
const steerMax = 0.45;
let steer = 0;
let spinAccum = 0;
let gear = 1;
let carPitch = 0, carRoll = 0;
let viewMode = 0; // 0 chase, 1 hood, 2 fp

const keys = {};
window.addEventListener('keydown', e => {
  keys[e.key.toLowerCase()] = true;
  if (e.key === ' ') e.preventDefault();
  if (e.key.toLowerCase() === 'v') { viewMode = (viewMode+1)%3; }
});
window.addEventListener('keyup', e => { keys[e.key.toLowerCase()] = false; });
document.addEventListener('touchmove', e => { e.preventDefault(); }, {passive:false});
document.addEventListener('gesturestart', e => { e.preventDefault(); });

function bindTouch(id, key) {
  const btn = document.getElementById(id);
  if (!btn) return;
  const down = (e) => { e.preventDefault(); keys[key] = true; btn.style.background = 'rgba(255,255,255,.45)'; };
  const up = (e) => { e.preventDefault(); keys[key] = false; btn.style.background = 'rgba(255,255,255,.18)'; };
  btn.addEventListener('touchstart', down, {passive:false});
  btn.addEventListener('touchend', up, {passive:false});
  btn.addEventListener('touchcancel', up, {passive:false});
  btn.addEventListener('mousedown', down);
  btn.addEventListener('mouseup', up);
  btn.addEventListener('mouseleave', up);
}
bindTouch('tLeft','a'); bindTouch('tRight','d'); bindTouch('tGas','w'); bindTouch('tBrake','s');
document.getElementById('viewBtn').addEventListener('click', () => { viewMode = (viewMode+1)%3; });

