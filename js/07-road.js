// ---------- Road (spline) ----------
const roadControl = [
  new THREE.Vector3(0,0,0),
  new THREE.Vector3(90,0,70),
  new THREE.Vector3(200,0,140),
  new THREE.Vector3(300,0,60),
  new THREE.Vector3(320,0,-60),
  new THREE.Vector3(260,0,-200),
  new THREE.Vector3(120,0,-300),
  new THREE.Vector3(-60,0,-240),
  new THREE.Vector3(-220,0,-100),
  new THREE.Vector3(-280,0,40),
  new THREE.Vector3(-230,0,180),
  new THREE.Vector3(-90,0,280),
  new THREE.Vector3(60,0,220),
  new THREE.Vector3(20,0,90),
];
// set y from height
for (const p of roadControl) { p.y = heightAt(p.x, p.z); }
const roadCurve = new THREE.CatmullRomCurve3(roadControl, true, 'centripetal', 0.5);
const roadSamples = 420;
const roadPts = [];
for (let i = 0; i < roadSamples; i++) {
  const t = i / roadSamples;
  const pt = roadCurve.getPoint(t);
  let h = heightAt(pt.x, pt.z) + 0.12;
  if (h < WATER_LEVEL+0.6) h = WATER_LEVEL+0.6;
  roadPts.push(new THREE.Vector3(pt.x, h, pt.z));
}
roadPts.push(roadPts[0].clone());

const roadW = 12;
const rVerts = [], rUvs = [], rIdx = [];
const RM = roadPts.length;
for (let i = 0; i < RM; i++) {
  const p = roadPts[i];
  const next = roadPts[Math.min(i+1, RM-1)];
  const dir = new THREE.Vector3().subVectors(next,p);
  if (dir.length() < 1e-6) dir.set(1,0,0);
  dir.normalize();
  const right = new THREE.Vector3().crossVectors(dir, new THREE.Vector3(0,1,0));
  if (right.length() < 1e-6) right.set(1,0,0);
  right.normalize();
  const l = p.clone().addScaledVector(right, -roadW/2);
  const rr = p.clone().addScaledVector(right, roadW/2);
  rVerts.push(l.x,l.y,l.z, rr.x,rr.y,rr.z);
  rUvs.push(0, i*0.25, 1, i*0.25);
}
for (let i = 0; i < RM-1; i++) {
  const a=i*2, b=i*2+1, c=(i+1)*2, d=(i+1)*2+1;
  rIdx.push(a,c,b, b,c,d);
}
const roadGeo = new THREE.BufferGeometry();
roadGeo.setAttribute('position', new THREE.Float32BufferAttribute(rVerts,3));
roadGeo.setAttribute('uv', new THREE.Float32BufferAttribute(rUvs,2));
roadGeo.setIndex(rIdx);
roadGeo.computeVertexNormals();
const roadMat = new THREE.MeshStandardMaterial({ color: 0x2b2b2b, roughness: 0.72, metalness: 0.05 });
const road = new THREE.Mesh(roadGeo, roadMat);
road.receiveShadow = true;
scene.add(road);

// shoulders (gravel strips)
const shVerts = [];
for (let i = 0; i < RM; i++) {
  const p = roadPts[i];
  const next = roadPts[Math.min(i+1, RM-1)];
  const dir = new THREE.Vector3().subVectors(next,p); if(dir.length()<1e-6) dir.set(1,0,0); dir.normalize();
  const right = new THREE.Vector3().crossVectors(dir, new THREE.Vector3(0,1,0)); if(right.length()<1e-6) right.set(1,0,0); right.normalize();
  const oL = p.clone().addScaledVector(right, -roadW/2 - 2.0);
  const iL = p.clone().addScaledVector(right, -roadW/2);
  const iR = p.clone().addScaledVector(right, roadW/2);
  const oR = p.clone().addScaledVector(right, roadW/2 + 2.0);
  // left shoulder
  shVerts.push(oL.x,oL.y,oL.z, iL.x,iL.y,iL.z);
  // right shoulder
  shVerts.push(iR.x,iR.y,iR.z, oR.x,oR.y,oR.z);
}
// build shoulder mesh as thin triangles
const shPos = [];
for (let i = 0; i < RM-1; i++) {
  // left
  const a = (i*4); // index into shVerts groups? easier: recompute
}
// simpler: create shoulder quads directly
const shAll = [];
for (let i = 0; i < RM-1; i++) {
  for (const side of [-1, 1]) {
    const p0 = roadPts[i], p1 = roadPts[i+1];
    const dir = new THREE.Vector3().subVectors(p1,p0); if(dir.length()<1e-6) dir.set(1,0,0); dir.normalize();
    const right = new THREE.Vector3().crossVectors(dir, new THREE.Vector3(0,1,0)); if(right.length()<1e-6) right.set(1,0,0); right.normalize();
    const sgn = side;
    const i0 = p0.clone().addScaledVector(right, sgn*roadW/2);
    const o0 = p0.clone().addScaledVector(right, sgn*(roadW/2+2.2));
    const i1 = p1.clone().addScaledVector(right, sgn*roadW/2);
    const o1 = p1.clone().addScaledVector(right, sgn*(roadW/2+2.2));
    i0.y += 0.02; o0.y += 0.02; i1.y += 0.02; o1.y += 0.02;
    shAll.push(i0,o0,i1, o0,o1,i1);
  }
}
const shGeo = new THREE.BufferGeometry();
const shPosArr = [];
for (const v of shAll) { shPosArr.push(v.x,v.y,v.z); }
shGeo.setAttribute('position', new THREE.Float32BufferAttribute(shPosArr,3));
shGeo.computeVertexNormals();
const shoulderMat = new THREE.MeshStandardMaterial({ color: 0x6b6350, roughness: 0.95 });
const shoulder = new THREE.Mesh(shGeo, shoulderMat);
shoulder.receiveShadow = true;
scene.add(shoulder);

// road markings: edge lines (solid white) and center dashed
const edgeMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
for (let side of [-1, 1]) {
  const pts = [];
  for (let i = 0; i < RM; i++) {
    const p = roadPts[i];
    const next = roadPts[Math.min(i+1,RM-1)];
    const dir = new THREE.Vector3().subVectors(next,p); if(dir.length()<1e-6) dir.set(1,0,0); dir.normalize();
    const right = new THREE.Vector3().crossVectors(dir, new THREE.Vector3(0,1,0)); if(right.length()<1e-6) right.set(1,0,0); right.normalize();
    const e = p.clone().addScaledVector(right, side*(roadW/2 - 0.15));
    e.y += 0.03;
    pts.push(e);
  }
  // build as thin quads
  for (let i = 0; i < RM-1; i++) {
    const a = pts[i], b = pts[i+1];
    const dir = new THREE.Vector3().subVectors(b,a); const len = dir.length(); if (len < 1e-4) continue; dir.normalize();
    const right = new THREE.Vector3().crossVectors(dir, new THREE.Vector3(0,1,0)); right.normalize();
    const w = 0.18;
    const g = new THREE.PlaneGeometry(w, len);
    const m = new THREE.Mesh(g, edgeMat);
    m.position.copy(a).addScaledVector(dir, len/2);
    m.position.y += 0;
    m.rotation.x = -Math.PI/2;
    m.rotation.z = -Math.atan2(dir.x, dir.z);
    scene.add(m);
  }
}

// center dashed
const dashMat = new THREE.MeshBasicMaterial({ color: 0xffe082 });
for (let i = 0; i < RM-1; i++) {
  if (i % 6 !== 0) continue;
  const p = roadPts[i];
  const next = roadPts[i+1];
  const dir = new THREE.Vector3().subVectors(next,p);
  const len = Math.min(dir.length(), 2.6);
  if (len < 0.1) continue;
  dir.normalize();
  const dash = new THREE.Mesh(new THREE.PlaneGeometry(0.18, len), dashMat);
  dash.position.copy(p).addScaledVector(dir, len/2);
  dash.position.y += 0.04;
  dash.rotation.x = -Math.PI/2;
  dash.rotation.z = -Math.atan2(dir.x, dir.z);
  scene.add(dash);
}

// guardrails (simple posts) on outer edges where elevated
const railMat = new THREE.MeshStandardMaterial({ color: 0x999999, roughness: 0.4, metalness: 0.6 });
for (let i = 0; i < RM; i += 3) {
  const p = roadPts[i];
  const next = roadPts[Math.min(i+1,RM-1)];
  const dir = new THREE.Vector3().subVectors(next,p); if(dir.length()<1e-6) dir.set(1,0,0); dir.normalize();
  const right = new THREE.Vector3().crossVectors(dir, new THREE.Vector3(0,1,0)); if(right.length()<1e-6) right.set(1,0,0); right.normalize();
  for (const side of [-1, 1]) {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 0.9, 6), railMat);
    const base = p.clone().addScaledVector(right, side*(roadW/2 + 0.3));
    post.position.set(base.x, base.y + 0.45, base.z);
    post.castShadow = true;
    scene.add(post);
  }
}

