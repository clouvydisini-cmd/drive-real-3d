// ---------- Terrain ----------
const size = 1000, segs = 256;
const tGeo = new THREE.PlaneGeometry(size, size, segs, segs);
tGeo.rotateX(-Math.PI/2);
const tPos = tGeo.attributes.position;
const tCol = new Float32Array(tPos.count*3);
for (let i = 0; i < tPos.count; i++) {
  const x = tPos.getX(i), z = tPos.getZ(i);
  const h = heightAt(x,z);
  tPos.setY(i, h);
  let r,g,b;
  if (h < WATER_LEVEL+0.6) { r=0.76; g=0.7; b=0.5; }
  else if (h < 4) { r=0.24; g=0.46; b=0.20; }
  else if (h < 10) { r=0.30; g=0.48; b=0.24; }
  else if (h < 18) { r=0.38; g=0.44; b=0.28; }
  else if (h < 28) { r=0.50; g=0.46; b=0.40; }
  else { r=0.92; g=0.94; b=0.98; }
  const n = noise2d(x*0.06, z*0.06)*0.12;
  tCol[i*3]   = Math.min(1, Math.max(0, r+n));
  tCol[i*3+1] = Math.min(1, Math.max(0, g+n));
  tCol[i*3+2] = Math.min(1, Math.max(0, b+n*0.5));
}
tGeo.setAttribute('color', new THREE.BufferAttribute(tCol,3));
tGeo.computeVertexNormals();
const terrainMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.88, metalness: 0.02 });
const terrain = new THREE.Mesh(tGeo, terrainMat);
terrain.receiveShadow = true;
scene.add(terrain);

