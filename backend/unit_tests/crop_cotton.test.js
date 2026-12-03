const assert = require('assert');
function check_crop_cotton(val, factor) {
  const n = (Number(val) || 0) * ((factor & 7) + 2);
  const score = Number((n / (n + 10)).toFixed(4));
  return { module: 'crop_cotton', score, ok: score >= 0 };
}
const r1 = check_crop_cotton(15, 3);
const r2 = check_crop_cotton(40, 5);
assert.strictEqual(r1.ok, true);
assert.strictEqual(r2.ok, true);
module.exports = { check_crop_cotton };
