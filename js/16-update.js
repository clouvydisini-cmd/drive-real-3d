// ---------- Update ----------
function updateCar(dt) {
  const fwd = keys['w'] || keys['arrowup'];
  const bwd = keys['s'] || keys['arrowdown'];
  const left = keys['a'] || keys['arrowleft'];
  const right = keys['d'] || keys['arrowright'];
  const handbrake = keys[' '];

  if (fwd) speed += accel*dt;
  if (bwd) speed -= (speed>0 ? brake : accel*0.7)*dt;
  if (!fwd && !bwd) {
    speed -= Math.sign(speed)*friction*dt;
    if (Math.abs(speed) < 0.3) speed = 0;
  }
  if (handbrake) speed -= Math.sign(speed)*40*dt;
  speed = Math.max(-maxRev, Math.min(maxSpeed, speed));

  const steerInput = (left?1:0) - (right?1:0);
  const speedFactor = Math.min(Math.abs(speed)/12, 1);
  const targetSteer = steerInput * steerMax * (0.35 + 0.65*speedFactor);
  steer += (targetSteer - steer) * (1 - Math.exp(-14*dt));
  if (Math.abs(speed) > 0.5) {
    heading += steer * Math.sign(speed) * dt * 2.6;
  }

  // wheel positions for height sampling
  const wo = [[-0.95,1.3],[0.95,1.3],[-0.95,-1.4],[0.95,-1.4]];
  const wh = [];
  for (const [lx,lz] of wo) {
    const off = rotXZ(lx, lz, heading);
    wh.push(heightAt(carX + off.x, carZ + off.z));
  }
  const frontH = (wh[0]+wh[1])/2;
  const rearH = (wh[2]+wh[3])/2;
  const leftH = (wh[0]+wh[2])/2;
  const rightH = (wh[1]+wh[3])/2;
  const targetPitch = Math.atan2(frontH - rearH, 2.7);
  const targetRoll = Math.atan2(leftH - rightH, 1.9);
  carPitch += (targetPitch - carPitch) * (1 - Math.exp(-10*dt));
  carRoll += (targetRoll - carRoll) * (1 - Math.exp(-10*dt));

  const avgH = (wh[0]+wh[1]+wh[2]+wh[3])/4;
  carX += Math.sin(heading) * speed * dt;
  carZ += Math.cos(heading) * speed * dt;
  // recompute avgH after move? use center height for y update below
  if (carX > 480) { carX = 480; speed *= 0.3; }
  if (carX < -480) { carX = -480; speed *= 0.3; }
  if (carZ > 480) { carZ = 480; speed *= 0.3; }
  if (carZ < -480) { carZ = -480; speed *= 0.3; }
  // update wh after move for y
  const wo2 = [[-0.95,1.3],[0.95,1.3],[-0.95,-1.4],[0.95,-1.4]];
  const wh2 = [];
  for (const [lx,lz] of wo2) {
    const off = rotXZ(lx, lz, heading);
    wh2.push(heightAt(carX + off.x, carZ + off.z));
  }
  const avgH2 = (wh2[0]+wh2[1]+wh2[2]+wh2[3])/4;
  carY = avgH2 + 0.34 + 0.06;
  if (carY < WATER_LEVEL+0.4) { carY = WATER_LEVEL+0.4; speed *= 0.5; }

  // tire tracks on dirt
  if (!onRoad(carX, carZ) && Math.abs(speed) > 1.5) {
    const nowT = performance.now();
    if (nowT - lastTrackSpawn > 90) {
      lastTrackSpawn = nowT;
      for (const [lx,lz] of [[-0.95,-1.4],[0.95,-1.4]]) {
        const off = rotXZ(lx, lz, heading);
        spawnTrack(carX + off.x, carZ + off.z, heading);
      }
    }
  }
  // fade tracks
  const now = performance.now();
  for (let i = tracks.length-1; i >= 0; i--) {
    const tr = tracks[i];
    const age = (now - tr.created)/1000;
    const op = Math.max(0, 0.55 - age*0.035);
    tr.mesh.material.opacity = op;
    if (op <= 0) {
      scene.remove(tr.mesh);
      tr.mesh.geometry.dispose();
      tr.mesh.material.dispose();
      tracks.splice(i,1);
    }
  }

  car.position.set(carX, carY, carZ);
  car.rotation.y = heading;
  car.rotation.x = carPitch;
  car.rotation.z = carRoll;
  spinAccum += (speed/0.34)*dt;
  for (let i = 0; i < wheels.length; i++) {
    const w = wheels[i];
    const isFront = i < 2;
    w.rotation.set(spinAccum, isFront ? steer*0.6 : 0, Math.PI/2);
  }
  // steering wheel rotate
  // find steeringWheel (last added?) skip

  // camera
  if (viewMode === 0) {
    const off = new THREE.Vector3(0, 6.5, -13);
    off.applyAxisAngle(new THREE.Vector3(0,1,0), heading);
    const targetCam = new THREE.Vector3(carX + off.x, carY + off.y + 1, carZ + off.z);
    camera.position.lerp(targetCam, 1 - Math.exp(-8*dt));
    camera.lookAt(carX, carY + 0.9, carZ);
    const targetFov = 62 + Math.min(Math.abs(speed)/maxSpeed, 1)*8;
    camera.fov += (targetFov - camera.fov)*0.05;
    camera.updateProjectionMatrix();
  } else if (viewMode === 1) {
    const off = rotXZ(0, 0.6, heading);
    const cp = new THREE.Vector3(carX + off.x, carY + 1.5, carZ + off.z);
    camera.position.copy(cp);
    const fwdPt = new THREE.Vector3(carX + Math.sin(heading)*8, carY + 0.9 + carPitch*2, carZ + Math.cos(heading)*8);
    camera.lookAt(fwdPt);
  } else {
    // first person
    const off = rotXZ(-0.35, 0.25, heading);
    const cp = new THREE.Vector3(carX + off.x, carY + 1.05, carZ + off.z);
    camera.position.copy(cp);
    const fwdPt = new THREE.Vector3(carX + Math.sin(heading)*10, carY + 1.0 + carPitch*3, carZ + Math.cos(heading)*10);
    camera.lookAt(fwdPt);
  }

  if (keys['r']) {
    carX = roadPts[0].x + 4; carZ = roadPts[0].z; speed = 0; heading = 0; steer = 0; carPitch=0; carRoll=0;
    keys['r'] = false;
  }

  const sp = Math.abs(speed);
  gear = sp < 8 ? 1 : sp < 18 ? 2 : sp < 28 ? 3 : sp < 38 ? 4 : 5;
  document.getElementById('speed').textContent = Math.round(sp*3.6);
  document.getElementById('gear').textContent = 'km/h · gear ' + gear + (speed<0?' · R':'') + ' · ' + ['chase','hood','fp'][viewMode];

  if (fwd || bwd || left || right) initAudio();
  updateAudio();
}

