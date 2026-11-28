// Run: node test.js
const assert = require("assert");
const P = require("./physics.js");

const ground = 500;
const solid = (x, y) => y >= ground;
const out = (x) => x < -2000 || x > 4000;
const range = (angle, power, wind = 0) =>
  P.simulate(P.launch(0, ground - 1, angle, power), wind, solid, out).x;

// Full power must cross a 960px field with margin; low power must not.
assert(range(45, 100) > 1000, `max range too short: ${range(45, 100)}`);
assert(range(45, 30) < 400, `low power too far: ${range(45, 30)}`);

// Tailwind carries further, headwind shorter.
assert(range(45, 70, 80) > range(45, 70) && range(45, 70) > range(45, 70, -80));

// Drag: optimal angle is below 45° (it is exactly 45° in vacuum).
const best = [30, 35, 40, 45, 50].reduce((a, b) => (range(b, 100) > range(a, 100) ? b : a));
assert(best < 45, `best angle ${best}`);

// Mirror symmetry with no wind.
assert(Math.abs(range(60, 80) + range(120, 80)) < 1e-6);

// No tunneling: a 1px wall is hit at full speed.
const wall = P.simulate(P.launch(0, 100, 0, 100), 0, (x) => Math.floor(x) === 300, out);
assert(wall.hit && Math.abs(wall.x - 300) < 1);

console.log("ok", { max45: Math.round(range(45, 100)), best });
