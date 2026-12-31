// ---------- Sky dome ----------
const sunDir = new THREE.Vector3(0.4, 0.55, 0.3).normalize();
const skyGeo = new THREE.SphereGeometry(1200, 48, 24);
const skyMat = new THREE.ShaderMaterial({
  side: THREE.BackSide,
  depthWrite: false,
  uniforms: { sunDir: { value: sunDir }, time: { value: 0 } },
  vertexShader: `
    varying vec3 vW;
    void main(){ vW = (modelMatrix*vec4(position,1.0)).xyz; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }
  `,
  fragmentShader: `
    varying vec3 vW;
    uniform vec3 sunDir;
    void main(){
      vec3 d = normalize(vW);
      float h = d.y;
      vec3 zenith = vec3(0.16,0.40,0.80);
      vec3 horizon = vec3(0.78,0.86,0.95);
      vec3 ground = vec3(0.55,0.62,0.72);
      vec3 col = h>0.0 ? mix(horizon, zenith, pow(h,0.6)) : mix(ground, horizon, pow(h+1.0,0.8));
      float sun = pow(max(dot(d,sunDir),0.0), 512.0);
      col += vec3(1.0,0.95,0.8)*sun*4.0;
      float glow = pow(max(dot(d,sunDir),0.0), 6.0)*0.6;
      col += vec3(1.0,0.85,0.6)*glow;
      col = mix(col, vec3(0.85,0.9,0.98), smoothstep(0.0, -0.15, h)*0.4);
      gl_FragColor = vec4(col,1.0);
    }
  `
});
const sky = new THREE.Mesh(skyGeo, skyMat);
scene.add(sky);

// clouds
const cloudMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.75, depthWrite: false });
const clouds = [];
for (let i = 0; i < 50; i++) {
  const g = new THREE.PlaneGeometry(50 + Math.random()*80, 16 + Math.random()*24);
  const m = new THREE.Mesh(g, cloudMat);
  const ang = Math.random()*Math.PI*2;
  const r = 150 + Math.random()*400;
  m.position.set(Math.cos(ang)*r, 90 + Math.random()*50, Math.sin(ang)*r);
  m.rotation.y = Math.random()*Math.PI;
  scene.add(m);
  clouds.push(m);
}

