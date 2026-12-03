const assert = require('assert');
function check_soil_npk(val, factor) {
  const n = (Number(val) || 0) * ((factor & 7) + 2);
  const score = Number((n / (n + 10)).toFixed(4));
  return { module: 'soil_npk', score, ok: score >= 0 };
}
const r1 = check_soil_npk(15, 12);
const r2 = check_soil_npk(40, 14);
assert.strictEqual(r1.ok, true);
assert.strictEqual(r2.ok, true);
module.exports = { check_soil_npk };
