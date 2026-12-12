'use strict';

const test = require('node:test');
const assert = require('node:assert');

const { plan, migrate, canRunOnRe2, emailPatternSafe, passwordPatternLinear } = require('../../solutions/solutions');

const LIB = ['^\\d{3}-\\d{4}$', '(?<year>\\d{4})', '(?=.*[A-Z]).+', '(a)\\1', '^[a-z]+$'];

test('تقسیم الگوها', () => {
  const result = plan(LIB);
  assert.strictEqual(result.re2.length, 3);
  assert.strictEqual(result.pcre.length, 2);
});

test('علت رد', () => {
  const result = plan(LIB);
  const reasons = result.pcre.flatMap((item) => item.unsupported);
  assert.ok(reasons.includes('lookahead'));
  assert.ok(reasons.includes('backreference'));
});

test('تبدیل نام گروه', () => {
  const rows = migrate(LIB);
  assert.ok(rows.some((row) => row.goSource === '(?P<year>\\d{4})'));
});

test('الگوهای آماده', () => {
  assert.strictEqual(canRunOnRe2(emailPatternSafe()), true);
  assert.strictEqual(canRunOnRe2(passwordPatternLinear()), true);
});

test('الگوی خطی با Go سازگار است', () => {
  const rows = migrate(['^[a-z]+$']);
  assert.strictEqual(rows[0].goSource, '^[a-z]+$');
});

test('فهرست خالی', () => {
  assert.deepStrictEqual(plan([]), { re2: [], pcre: [] });
});
