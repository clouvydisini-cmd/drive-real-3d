// ---------- Helpers ----------
function rotXZ(lx, lz, heading) {
  // local (lx,0,lz) -> world offset
  const c = Math.cos(heading), s = Math.sin(heading);
  return { x: lx*c + lz*s, z: -lx*s + lz*c };
}

