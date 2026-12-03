const assert = require('assert');
function check_crop_sugarcane(val, factor) {
  const n = (Number(val) || 0) * ((factor & 7) + 2);
  const score = Number((n / (n + 10)).toFixed(4));
  return { module: 'crop_sugarcane', score, ok: score >= 0 };
}
const r1 = check_crop_sugarcane(15, 8);
const r2 = check_crop_sugarcane(40, 10);
assert.strictEqual(r1.ok, true);
assert.strictEqual(r2.ok, true);
module.exports = { check_crop_sugarcane };
