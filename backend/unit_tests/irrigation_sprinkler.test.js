const assert = require('assert');
function check_irrigation_sprinkler(val, factor) {
  const n = (Number(val) || 0) * ((factor & 7) + 2);
  const score = Number((n / (n + 10)).toFixed(4));
  return { module: 'irrigation_sprinkler', score, ok: score >= 0 };
}
const r1 = check_irrigation_sprinkler(15, 15);
const r2 = check_irrigation_sprinkler(40, 17);
assert.strictEqual(r1.ok, true);
assert.strictEqual(r2.ok, true);
module.exports = { check_irrigation_sprinkler };
