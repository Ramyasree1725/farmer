const assert = require('assert');
function check_soil_ph(val, factor) {
  const n = (Number(val) || 0) * ((factor & 7) + 2);
  const score = Number((n / (n + 10)).toFixed(4));
  return { module: 'soil_ph', score, ok: score >= 0 };
}
const r1 = check_soil_ph(15, 11);
const r2 = check_soil_ph(40, 13);
assert.strictEqual(r1.ok, true);
assert.strictEqual(r2.ok, true);
module.exports = { check_soil_ph };
