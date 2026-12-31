// ---------- Trees ----------
function makeTreeInst(trunkColor, foliageColor, trunkR, foliageR, count, hMin, hMax, scaleRange, type) {
  const trunkGeo = new THREE.CylinderGeometry(trunkR*0.7, trunkR, 2.4, 6);
  const foliageGeo = type === 'pine' ? new THREE.ConeGeometry(foliageR, 4.0, 8) : new THREE.SphereGeometry(foliageR, 8, 6);
  const trunkMat = new THREE.MeshStandardMaterial({ color: trunkColor, roughness: 0.9 });
  const foliageMat = new THREE.MeshStandardMaterial({ color: foliageColor, roughness: 0.85 });
  const trunkInst = new THREE.InstancedMesh(trunkGeo, trunkMat, count);
  const foliageInst = new THREE.InstancedMesh(foliageGeo, foliageMat, count);
  trunkInst.castShadow = true; foliageInst.castShadow = true;
  scene.add(trunkInst); scene.add(foliageInst);
  const dummy = new THREE.Object3D();
  let ti = 0;
  for (let attempt = 0; attempt < count*8 && ti < count; attempt++) {
    const x = (Math.random()-0.5)*900;
    const z = (Math.random()-0.5)*900;
    let nearRoad = false;
    for (let k = 0; k < roadPts.length; k += 6) {
      const rp = roadPts[k];
      if (Math.hypot(rp.x-x, rp.z-z) < 10) { nearRoad = true; break; }
    }
    if (nearRoad) continue;
    const h = heightAt(x,z);
    if (h < hMin || h > hMax) continue;
    if (h < WATER_LEVEL+1) continue;
    const slope = Math.abs(heightAt(x+2,z)-heightAt(x-2,z)) + Math.abs(heightAt(x,z+2)-heightAt(x,z-2));
    if (slope > 6) continue;
    const s = scaleRange[0] + Math.random()*(scaleRange[1]-scaleRange[0]);
    dummy.position.set(x, h + 1.2*s, z);
    dummy.scale.set(s,s,s);
    dummy.rotation.y = Math.random()*Math.PI*2;
    dummy.updateMatrix();
    trunkInst.setMatrixAt(ti, dummy.matrix);
    if (type === 'pine') {
      dummy.position.set(x, h + 1.2*s + 1.8*s, z);
    } else {
      dummy.position.set(x, h + 1.2*s + 1.6*s, z);
    }
    dummy.updateMatrix();
    foliageInst.setMatrixAt(ti, dummy.matrix);
    ti++;
  }
  trunkInst.count = ti; foliageInst.count = ti;
  trunkInst.instanceMatrix.needsUpdate = true;
  foliageInst.instanceMatrix.needsUpdate = true;
  return ti;
}
makeTreeInst(0x5a3a20, 0x1f5a1f, 0.28, 1.6, 260, 1, 16, [0.7, 1.3], 'pine');
makeTreeInst(0x6b4423, 0x3d7a2d, 0.35, 2.0, 180, 1, 14, [0.9, 1.5], 'round');
makeTreeInst(0x4a3018, 0x2d6a25, 0.18, 0.9, 200, WATER_LEVEL+1, 18, [0.5, 1.0], 'round');

// bushes
const bushGeo = new THREE.SphereGeometry(1, 8, 6);
const bushMat = new THREE.MeshStandardMaterial({ color: 0x2d6a25, roughness: 0.9 });
const bushInst = new THREE.InstancedMesh(bushGeo, bushMat, 500);
const bDummy = new THREE.Object3D();
let bi = 0;
for (let attempt = 0; attempt < 4000 && bi < 500; attempt++) {
  const x = (Math.random()-0.5)*900;
  const z = (Math.random()-0.5)*900;
  const h = heightAt(x,z);
  if (h < WATER_LEVEL+0.5 || h > 16) continue;
  let nearRoad = false;
  for (let k = 0; k < roadPts.length; k += 8) {
    const rp = roadPts[k];
    if (Math.hypot(rp.x-x, rp.z-z) < 7) { nearRoad = true; break; }
  }
  if (nearRoad) continue;
  const s = 0.4 + Math.random()*0.7;
  bDummy.position.set(x, h + 0.4*s, z);
  bDummy.scale.set(s, s*0.7, s);
  bDummy.updateMatrix();
  bushInst.setMatrixAt(bi, bDummy.matrix);
  bi++;
}
bushInst.count = bi;
bushInst.instanceMatrix.needsUpdate = true;
scene.add(bushInst);

// rocks
const rockMat = new THREE.MeshStandardMaterial({ color: 0x7a7a72, roughness: 0.95 });
for (let i = 0; i < 220; i++) {
  const x = (Math.random()-0.5)*900, z = (Math.random()-0.5)*900;
  let nearRoad = false;
  for (let k = 0; k < roadPts.length; k += 6) {
    const rp = roadPts[k];
    if (Math.hypot(rp.x-x, rp.z-z) < 7) { nearRoad = true; break; }
  }
  if (nearRoad) continue;
  const h = heightAt(x,z);
  if (h < WATER_LEVEL+0.5 || h > 30) continue;
  const s = 0.3 + Math.random()*2.0;
  const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(s, 0), rockMat);
  rock.position.set(x, h + s*0.4, z);
  rock.rotation.set(Math.random()*Math.PI, Math.random()*Math.PI, Math.random()*Math.PI);
  rock.castShadow = true; rock.receiveShadow = true;
  scene.add(rock);
}

// flowers
const flowerColors = [0xff6b9d, 0xffd93d, 0xffffff, 0xff8c42, 0xc084fc];
for (let ci = 0; ci < flowerColors.length; ci++) {
  const fMat = new THREE.MeshStandardMaterial({ color: flowerColors[ci], roughness: 0.6 });
  const fInst = new THREE.InstancedMesh(new THREE.SphereGeometry(0.18, 6, 4), fMat, 80);
  const fDummy = new THREE.Object3D();
  let fi = 0;
  for (let attempt = 0; attempt < 300 && fi < 80; attempt++) {
    const x = (Math.random()-0.5)*900;
    const z = (Math.random()-0.5)*900;
    const h = heightAt(x,z);
    if (h < WATER_LEVEL+0.3 || h > 12) continue;
    let nearRoad = false;
    for (let k = 0; k < roadPts.length; k += 10) {
      const rp = roadPts[k];
      if (Math.hypot(rp.x-x, rp.z-z) < 6) { nearRoad = true; break; }
    }
    if (nearRoad) continue;
    fDummy.position.set(x, h + 0.15, z);
    fDummy.updateMatrix();
    fInst.setMatrixAt(fi, fDummy.matrix);
    fi++;
  }
  fInst.count = fi;
  fInst.instanceMatrix.needsUpdate = true;
  scene.add(fInst);
}

