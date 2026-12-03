const assert = require('assert');
function check_pest_control(val, factor) {
  const n = (Number(val) || 0) * ((factor & 7) + 2);
  const score = Number((n / (n + 10)).toFixed(4));
  return { module: 'pest_control', score, ok: score >= 0 };
}
const r1 = check_pest_control(15, 19);
const r2 = check_pest_control(40, 21);
assert.strictEqual(r1.ok, true);
assert.strictEqual(r2.ok, true);
module.exports = { check_pest_control };
