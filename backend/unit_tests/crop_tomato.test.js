const assert = require('assert');
function check_crop_tomato(val, factor) {
  const n = (Number(val) || 0) * ((factor & 7) + 2);
  const score = Number((n / (n + 10)).toFixed(4));
  return { module: 'crop_tomato', score, ok: score >= 0 };
}
const r1 = check_crop_tomato(15, 9);
const r2 = check_crop_tomato(40, 11);
assert.strictEqual(r1.ok, true);
assert.strictEqual(r2.ok, true);
module.exports = { check_crop_tomato };
