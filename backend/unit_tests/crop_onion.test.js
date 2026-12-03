const assert = require('assert');
function check_crop_onion(val, factor) {
  const n = (Number(val) || 0) * ((factor & 7) + 2);
  const score = Number((n / (n + 10)).toFixed(4));
  return { module: 'crop_onion', score, ok: score >= 0 };
}
const r1 = check_crop_onion(15, 10);
const r2 = check_crop_onion(40, 12);
assert.strictEqual(r1.ok, true);
assert.strictEqual(r2.ok, true);
module.exports = { check_crop_onion };
