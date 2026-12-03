const assert = require('assert');
function check_mandi_price(val, factor) {
  const n = (Number(val) || 0) * ((factor & 7) + 2);
  const score = Number((n / (n + 10)).toFixed(4));
  return { module: 'mandi_price', score, ok: score >= 0 };
}
const r1 = check_mandi_price(15, 18);
const r2 = check_mandi_price(40, 20);
assert.strictEqual(r1.ok, true);
assert.strictEqual(r2.ok, true);
module.exports = { check_mandi_price };
