// ---------- Car (detailed) ----------
const car = new THREE.Group();
car.rotation.order = 'YXZ';
const bodyMat = new THREE.MeshStandardMaterial({ color: 0xd32f2f, roughness: 0.3, metalness: 0.55 });
const darkMat = new THREE.MeshStandardMaterial({ color: 0x1a1a2e, roughness: 0.25, metalness: 0.6 });
const chromeMat = new THREE.MeshStandardMaterial({ color: 0xcccccc, roughness: 0.15, metalness: 0.9 });
const glassMat = new THREE.MeshStandardMaterial({ color: 0x88ccff, roughness: 0.05, metalness: 0.3, transparent: true, opacity: 0.45 });
const tireMat = new THREE.MeshStandardMaterial({ color: 0x0a0a0a, roughness: 0.8 });

const body = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.55, 3.8), bodyMat);
body.position.y = 0.42; body.castShadow = true; car.add(body);
const hood = new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.12, 1.3), bodyMat);
hood.position.set(0, 0.72, 1.2); hood.castShadow = true; car.add(hood);
const trunkLid = new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.12, 1.1), bodyMat);
trunkLid.position.set(0, 0.72, -1.3); trunkLid.castShadow = true; car.add(trunkLid);
const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.5, 1.9), darkMat);
cabin.position.set(0, 0.9, -0.15); cabin.castShadow = true; car.add(cabin);
const windshield = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.42, 0.08), glassMat);
windshield.position.set(0, 0.92, 0.82); windshield.rotation.x = -0.3; car.add(windshield);
const rearGlass = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.38, 0.08), glassMat);
rearGlass.position.set(0, 0.92, -1.05); rearGlass.rotation.x = 0.3; car.add(rearGlass);
const sideWindowsL = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.34, 1.6), glassMat);
sideWindowsL.position.set(-0.78, 0.9, -0.15); car.add(sideWindowsL);
const sideWindowsR = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.34, 1.6), glassMat);
sideWindowsR.position.set(0.78, 0.9, -0.15); car.add(sideWindowsR);

for (const x of [-1.0, 1.0]) {
  const mir = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.12, 0.2), chromeMat);
  mir.position.set(x, 0.95, 0.5); car.add(mir);
}
const spoiler = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.08, 0.35), bodyMat);
spoiler.position.set(0, 1.15, -1.75); car.add(spoiler);
const spoilerLegs = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.25, 0.08), bodyMat);
spoilerLegs.position.set(0, 1.0, -1.75); car.add(spoilerLegs);

// grille
const grille = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.25, 0.06), darkMat);
grille.position.set(0, 0.42, 1.92); car.add(grille);

const wheelGeo = new THREE.CylinderGeometry(0.34, 0.34, 0.28, 16);
const rimMat = new THREE.MeshStandardMaterial({ color: 0xcccccc, roughness: 0.2, metalness: 0.8 });
const wheels = [];
for (const [x,z] of [[-0.95,1.3],[0.95,1.3],[-0.95,-1.4],[0.95,-1.4]]) {
  const w = new THREE.Mesh(wheelGeo, tireMat);
  w.position.set(x, 0.34, z);
  w.castShadow = true;
  const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.3, 12), rimMat);
  rim.rotation.z = Math.PI/2;
  w.add(rim);
  // tire sidewall detail: ring
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.02, 6, 16), tireMat);
  ring.rotation.x = Math.PI/2;
  w.add(ring);
  car.add(w);
  wheels.push(w);
}

// headlights + spot
for (const x of [-0.62, 0.62]) {
  const hl = new THREE.Mesh(new THREE.SphereGeometry(0.13, 10, 10), new THREE.MeshBasicMaterial({color:0xfff7d0}));
  hl.position.set(x, 0.42, 1.92); car.add(hl);
  const pl = new THREE.SpotLight(0xfff7d0, 2.2, 70, Math.PI/6, 0.4, 1);
  pl.position.set(x, 0.42, 1.92);
  pl.target.position.set(x, 0, 10);
  car.add(pl); car.add(pl.target);
}
// taillights
for (const x of [-0.62, 0.62]) {
  const tl = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.12, 0.06), new THREE.MeshBasicMaterial({color:0xff2222}));
  tl.position.set(x, 0.45, -1.9); car.add(tl);
}
// interior (for first person)
const seatMat = new THREE.MeshStandardMaterial({ color: 0x222222, roughness: 0.8 });
const seat = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.4, 0.5), seatMat);
seat.position.set(-0.35, 0.62, 0.1); car.add(seat);
const dash = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.12, 0.4), darkMat);
dash.position.set(0, 0.78, 0.9); car.add(dash);
const steeringWheel = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.03, 8, 16), darkMat);
steeringWheel.position.set(-0.35, 0.85, 0.75);
steeringWheel.rotation.x = Math.PI/2.2;
car.add(steeringWheel);
scene.add(car);

