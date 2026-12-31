// ---------- Lighting ----------
const ambient = new THREE.AmbientLight(0xffffff, 0.32);
scene.add(ambient);
const hemi = new THREE.HemisphereLight(0xcfe8ff, 0x3d5c3d, 0.55);
scene.add(hemi);
const dirLight = new THREE.DirectionalLight(0xfff2d8, 1.8);
dirLight.position.copy(sunDir).multiplyScalar(250);
dirLight.castShadow = true;
dirLight.shadow.mapSize.set(4096,4096);
dirLight.shadow.camera.near = 1;
dirLight.shadow.camera.far = 600;
dirLight.shadow.camera.left = -320;
dirLight.shadow.camera.right = 320;
dirLight.shadow.camera.top = 320;
dirLight.shadow.camera.bottom = -320;
dirLight.shadow.bias = -0.0004;
dirLight.shadow.normalBias = 0.025;
scene.add(dirLight);
const fill = new THREE.DirectionalLight(0x8ab4ff, 0.22);
fill.position.set(-120, 70, -120);
scene.add(fill);

