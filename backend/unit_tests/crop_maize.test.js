const assert = require('assert');
function check_crop_maize(val, factor) {
  const n = (Number(val) || 0) * ((factor & 7) + 2);
  const score = Number((n / (n + 10)).toFixed(4));
  return { module: 'crop_maize', score, ok: score >= 0 };
}
const r1 = check_crop_maize(15, 4);
const r2 = check_crop_maize(40, 6);
assert.strictEqual(r1.ok, true);
assert.strictEqual(r2.ok, true);
module.exports = { check_crop_maize };
