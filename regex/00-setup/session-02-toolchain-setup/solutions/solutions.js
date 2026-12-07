'use strict';

/** پاسخ‌های کدمحور تمرین‌های جلسهٔ ۲ (تمرین ۴ و ۸). */

function parseVersion(text) {
  const numbers = String(text).match(/\d+/g) || [];
  return numbers.slice(0, 3).map(Number);
}

function versionAtLeast(current, minimum) {
  const a = parseVersion(current);
  const b = parseVersion(minimum);
  for (let i = 0; i < Math.max(a.length, b.length); i += 1) {
    const x = a[i] || 0;
    const y = b[i] || 0;
    if (x !== y) return x > y;
  }
  return true;
}

/** پاسخ تمرین ۴ */
function isNodeNewEnough(version, minimum = '18.0.0') {
  if (parseVersion(version).length === 0) {
    return { ok: false, reason: 'نسخه قابل خواندن نیست' };
  }
  if (!versionAtLeast(version, minimum)) {
    return { ok: false, reason: `حداقل ${minimum} لازم است` };
  }
  return { ok: true, reason: '' };
}

/** پاسخ تمرین ۸ */
function checkEnvironment(versions) {
  const problems = [];
  for (const tool of ['node', 'python', 'git']) {
    if (!versions[tool]) problems.push(`${tool} نصب نیست`);
  }
  return problems;
}

/** پاسخ تمرین ۳ */
const DATE_PATTERN = '\\d\\d\\d\\d-\\d\\d-\\d\\d';
const DATE_PATTERN_PLUS = '\\d+-\\d+-\\d+';

module.exports = {
  parseVersion,
  versionAtLeast,
  isNodeNewEnough,
  checkEnvironment,
  DATE_PATTERN,
  DATE_PATTERN_PLUS,
};
