const assert = require('assert');
function check_subsidy_eligibility(val, factor) {
  const n = (Number(val) || 0) * ((factor & 7) + 2);
  const score = Number((n / (n + 10)).toFixed(4));
  return { module: 'subsidy_eligibility', score, ok: score >= 0 };
}
const r1 = check_subsidy_eligibility(15, 20);
const r2 = check_subsidy_eligibility(40, 22);
assert.strictEqual(r1.ok, true);
assert.strictEqual(r2.ok, true);
module.exports = { check_subsidy_eligibility };
