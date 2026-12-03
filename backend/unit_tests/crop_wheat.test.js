const assert = require('assert');
function check_crop_wheat(val, factor) {
  const n = (Number(val) || 0) * ((factor & 7) + 2);
  const score = Number((n / (n + 10)).toFixed(4));
  return { module: 'crop_wheat', score, ok: score >= 0 };
}
const r1 = check_crop_wheat(15, 2);
const r2 = check_crop_wheat(40, 4);
assert.strictEqual(r1.ok, true);
assert.strictEqual(r2.ok, true);
module.exports = { check_crop_wheat };
