// ---------- Minimap ----------
const mmCanvas = document.getElementById('minimap');
const mmCtx = mmCanvas.getContext('2d');
mmCanvas.width = 170; mmCanvas.height = 170;

function drawMinimap() {
  mmCtx.clearRect(0,0,170,170);
  mmCtx.fillStyle = 'rgba(0,0,0,0.5)';
  mmCtx.fillRect(0,0,170,170);
  mmCtx.strokeStyle = 'rgba(255,255,255,.35)';
  mmCtx.lineWidth = 1.5;
  mmCtx.beginPath();
  for (let i = 0; i < roadPts.length; i++) {
    const rp = roadPts[i];
    const mx = 85 + (rp.x/1000)*70;
    const my = 85 + (rp.z/1000)*70;
    if (i===0) mmCtx.moveTo(mx,my); else mmCtx.lineTo(mx,my);
  }
  mmCtx.stroke();
  const cx = 85 + (carX/1000)*70;
  const cy = 85 + (carZ/1000)*70;
  mmCtx.fillStyle = '#f33';
  mmCtx.beginPath(); mmCtx.arc(cx,cy,5,0,Math.PI*2); mmCtx.fill();
  mmCtx.strokeStyle = '#f33'; mmCtx.lineWidth = 2;
  mmCtx.beginPath();
  mmCtx.moveTo(cx,cy);
  mmCtx.lineTo(cx + Math.sin(heading)*12, cy + Math.cos(heading)*12);
  mmCtx.stroke();
}

