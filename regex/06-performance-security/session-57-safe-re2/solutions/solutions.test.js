'use strict';

const test = require('node:test');
const assert = require('node:assert');

const {
  plan,
  emailPatternSafe,
  passwordPatternUnsafe,
  passwordPatternLinear,
  canRunOnRe2,
  migrate,
} = require('./solutions');

test('plan', () => {
  const result = plan(['^a+$', '(?=x)y', '(?<y>\\d)']);
  assert.strictEqual(result.re2.length, 2);
  assert.strictEqual(result.pcre.length, 1);
  assert.strictEqual(result.pcre[0].unsupported[0], 'lookahead');
});

test('الگوی ایمیل خطی است', () => {
  assert.strictEqual(canRunOnRe2(emailPatternSafe()), true);
  assert.strictEqual(/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test('a@b.co'), true);
});

test('الگوی رمز با lookahead خطی نیست', () => {
  assert.strictEqual(canRunOnRe2(passwordPatternUnsafe()), false);
  assert.strictEqual(canRunOnRe2(passwordPatternLinear()), true);
});

test('goSource برای الگوی خطی', () => {
  const rows = migrate(['(?<year>\\d{4})', '(?=a)b']);
  assert.strictEqual(rows[0].goSource, '(?P<year>\\d{4})');
  assert.strictEqual(rows[1].goSource, null);
});

test('migrate فهرست خالی', () => {
  assert.deepStrictEqual(migrate([]), []);
});

test('plan روی الگوی تکراری', () => {
  const result = plan(['^a+$', '^a+$']);
  assert.strictEqual(result.re2.length, 2);
});
