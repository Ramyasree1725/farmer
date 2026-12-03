const assert = require('assert');
function check_crop_turmeric(val, factor) {
  const n = (Number(val) || 0) * ((factor & 7) + 2);
  const score = Number((n / (n + 10)).toFixed(4));
  return { module: 'crop_turmeric', score, ok: score >= 0 };
}
const r1 = check_crop_turmeric(15, 6);
const r2 = check_crop_turmeric(40, 8);
assert.strictEqual(r1.ok, true);
assert.strictEqual(r2.ok, true);
module.exports = { check_crop_turmeric };
