const assert = require('assert');
function check_weather_heatwave(val, factor) {
  const n = (Number(val) || 0) * ((factor & 7) + 2);
  const score = Number((n / (n + 10)).toFixed(4));
  return { module: 'weather_heatwave', score, ok: score >= 0 };
}
const r1 = check_weather_heatwave(15, 17);
const r2 = check_weather_heatwave(40, 19);
assert.strictEqual(r1.ok, true);
assert.strictEqual(r2.ok, true);
module.exports = { check_weather_heatwave };
