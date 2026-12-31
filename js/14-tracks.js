// ---------- Tire tracks ----------
const trackMat = new THREE.MeshBasicMaterial({ color: 0x1a1a14, transparent: true, opacity: 0.55, depthWrite: false });
const tracks = []; // {mesh, created}
let lastTrackSpawn = 0;
function spawnTrack(x, z, heading) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 0.75), trackMat.clone());
  m.position.set(x, heightAt(x,z)+0.02, z);
  m.rotation.x = -Math.PI/2;
  m.rotation.z = -heading;
  scene.add(m);
  tracks.push({ mesh: m, created: performance.now() });
  if (tracks.length > 400) {
    const old = tracks.shift();
    scene.remove(old.mesh);
    old.mesh.geometry.dispose();
    old.mesh.material.dispose();
  }
}

function onRoad(x, z) {
  let minD = Infinity;
  for (let i = 0; i < roadPts.length; i++) {
    const rp = roadPts[i];
    const d = Math.hypot(rp.x - x, rp.z - z);
    if (d < minD) minD = d;
  }
  return minD < roadW/2 + 0.6;
}

