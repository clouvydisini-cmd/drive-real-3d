// ---------- Water ----------
const waterGeo = new THREE.PlaneGeometry(size, size, 64, 64);
waterGeo.rotateX(-Math.PI/2);
const waterMat = new THREE.MeshStandardMaterial({ color: 0x1a6fa0, roughness: 0.05, metalness: 0.4, transparent: true, opacity: 0.8 });
const water = new THREE.Mesh(waterGeo, waterMat);
water.position.y = WATER_LEVEL;
scene.add(water);

