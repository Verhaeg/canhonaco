// Projectile physics shared by the game, the CPU aim search and the node test.
// Units: pixels and seconds. Screen coordinates: +y points down.
const Physics = (() => {
  const G = 260;          // gravity, px/s²
  const DRAG = 0.0006;    // quadratic drag coefficient, 1/px (terminal speed = sqrt(G/DRAG) ≈ 658 px/s)
  const MAX_SPEED = 760;  // muzzle speed at 100% power, px/s
  const DT = 1 / 120;     // fixed timestep, s

  // Semi-implicit Euler. Wind is the air's horizontal velocity: drag acts on the
  // velocity relative to the air, so wind pushes harder on slow projectiles.
  function step(p, wind, dt = DT) {
    const rvx = p.vx - wind;
    const rvy = p.vy;
    const sp = Math.hypot(rvx, rvy);
    p.vx += -DRAG * sp * rvx * dt;
    p.vy += (G - DRAG * sp * rvy) * dt;
    p.x += p.vx * dt;
    p.y += p.vy * dt;
  }

  // angle in degrees, 0 = right, 90 = straight up. power 0..100.
  function launch(x, y, angle, power) {
    const a = (angle * Math.PI) / 180;
    const v = (MAX_SPEED * power) / 100;
    return { x, y, vx: Math.cos(a) * v, vy: -Math.sin(a) * v };
  }

  // Advance one step and test the swept segment pixel by pixel so fast shots
  // can't tunnel through thin terrain. Returns the impact point or null.
  function advance(p, wind, solid) {
    const x0 = p.x, y0 = p.y;
    step(p, wind);
    const n = Math.max(1, Math.ceil(Math.hypot(p.x - x0, p.y - y0)));
    for (let i = 1; i <= n; i++) {
      const x = x0 + ((p.x - x0) * i) / n;
      const y = y0 + ((p.y - y0) * i) / n;
      if (solid(x, y)) return { x, y };
    }
    return null;
  }

  // Run a shot to completion. solid(x,y) -> bool; out(x,y) -> bool ends the shot.
  function simulate(p, wind, solid, out, maxT = 30) {
    p = { ...p };
    for (let t = 0; t < maxT; t += DT) {
      const hit = advance(p, wind, solid);
      if (hit) return { ...hit, t, hit: true };
      if (out(p.x, p.y)) return { x: p.x, y: p.y, t, hit: false };
    }
    return { x: p.x, y: p.y, t: maxT, hit: false };
  }

  return { G, DRAG, MAX_SPEED, DT, step, launch, advance, simulate };
})();

if (typeof module !== "undefined") module.exports = Physics;
