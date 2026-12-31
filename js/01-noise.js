// ---------- Noise ----------
function hash(x,z){ return (Math.sin(x*12.9898 + z*78.233)*43758.5453) % 1; }
function noise2d(x,z){
  const ix=Math.floor(x), iz=Math.floor(z);
  const fx=x-ix, fz=z-iz;
  const a=hash(ix,iz), b=hash(ix+1,iz), c=hash(ix,iz+1), d=hash(ix+1,iz+1);
  const ux=fx*fx*(3-2*fx), uz=fz*fz*(3-2*fz);
  return a*(1-ux)*(1-uz)+b*ux*(1-uz)+c*(1-ux)*uz+d*ux*uz;
}
function fbm(x,z){
  let v=0,amp=1,freq=1,max=0;
  for(let i=0;i<6;i++){ v+=noise2d(x*freq,z*freq)*amp; max+=amp; amp*=0.5; freq*=2.1; }
  return v/max;
}
const WATER_LEVEL = -3;
function heightAt(x,z){
  let h = fbm(x*0.0035, z*0.0035)*14;
  // mountain range 1
  const md = Math.hypot(x-160, z+90);
  h += Math.max(0, 95 - md*0.6);
  // mountain range 2
  const md2 = Math.hypot(x+120, z-220);
  h += Math.max(0, 70 - md2*0.7);
  // ridge
  const md3 = Math.hypot(x-40, z-300);
  h += Math.max(0, 50 - md3*0.8);
  // valley/lake basin
  const vd = Math.hypot(x+230, z-60);
  h -= Math.max(0, 28 - vd*0.4);
  // secondary valley
  const vd2 = Math.hypot(x-200, z+200);
  h -= Math.max(0, 18 - vd2*0.5);
  return h;
}

