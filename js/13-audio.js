// ---------- Audio ----------
let audioCtx = null, engineOsc = null, engineGain = null, engineFilter = null;
let soundOn = true;
const muteBtn = document.getElementById('muteBtn');
function initAudio() {
  if (audioCtx) return;
  try {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    engineOsc = audioCtx.createOscillator();
    engineOsc.type = 'sawtooth';
    engineFilter = audioCtx.createBiquadFilter();
    engineFilter.type = 'lowpass';
    engineFilter.frequency.value = 400;
    engineGain = audioCtx.createGain();
    engineGain.gain.value = 0.0;
    engineOsc.connect(engineFilter);
    engineFilter.connect(engineGain);
    engineGain.connect(audioCtx.destination);
    engineOsc.start();
  } catch(e) { soundOn = false; }
}
function updateAudio() {
  if (!audioCtx || !soundOn) { if (engineGain) engineGain.gain.value = 0; return; }
  const spd = Math.abs(speed);
  const freq = 50 + spd*1.6;
  engineOsc.frequency.setTargetAtTime(freq, audioCtx.currentTime, 0.1);
  engineFilter.frequency.setTargetAtTime(320 + spd*14, audioCtx.currentTime, 0.1);
  engineGain.gain.setTargetAtTime(0.04 + spd*0.0015, audioCtx.currentTime, 0.1);
}
muteBtn.addEventListener('click', () => {
  soundOn = !soundOn;
  muteBtn.textContent = soundOn ? '🔊' : '🔇';
  if (soundOn) initAudio();
  if (!soundOn && engineGain) engineGain.gain.value = 0;
});

