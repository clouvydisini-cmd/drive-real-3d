// ---------- Grass (instanced) with wind shader ----------
const grassBladeGeo = new THREE.PlaneGeometry(0.14, 0.8);
const grassMat = new THREE.MeshStandardMaterial({ color: 0x3a7a2a, roughness: 0.9, side: THREE.DoubleSide });
const grassCount = 14000;
const grassInst = new THREE.InstancedMesh(grassBladeGeo, grassMat, grassCount);
grassInst.castShadow = false;
grassInst.receiveShadow = true;
const gDummy = new THREE.Object3D();
let gi = 0;
for (let attempt = 0; attempt < 80000 && gi < grassCount; attempt++) {
  const x = (Math.random()-0.5)*920;
  const z = (Math.random()-0.5)*920;
  const h = heightAt(x,z);
  if (h < WATER_LEVEL+0.3 || h > 18) continue;
  let nearRoad = false;
  for (let k = 0; k < roadPts.length; k += 8) {
    const rp = roadPts[k];
    if (Math.hypot(rp.x-x, rp.z-z) < 8) { nearRoad = true; break; }
  }
  if (nearRoad) continue;
  const s = 0.7 + Math.random()*0.6;
  gDummy.position.set(x, h + 0.4*s, z);
  gDummy.scale.set(s, s, s);
  gDummy.rotation.set((Math.random()-0.5)*0.25, Math.random()*Math.PI*2, (Math.random()-0.5)*0.25);
  gDummy.updateMatrix();
  grassInst.setMatrixAt(gi, gDummy.matrix);
  gi++;
}
grassInst.count = gi;
grassInst.instanceMatrix.needsUpdate = true;
scene.add(grassInst);

