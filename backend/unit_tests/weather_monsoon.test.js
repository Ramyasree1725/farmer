const assert = require('assert');
function check_weather_monsoon(val, factor) {
  const n = (Number(val) || 0) * ((factor & 7) + 2);
  const score = Number((n / (n + 10)).toFixed(4));
  return { module: 'weather_monsoon', score, ok: score >= 0 };
}
const r1 = check_weather_monsoon(15, 16);
const r2 = check_weather_monsoon(40, 18);
assert.strictEqual(r1.ok, true);
assert.strictEqual(r2.ok, true);
module.exports = { check_weather_monsoon };
