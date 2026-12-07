'use strict';

const assert = require('node:assert');
const test = require('node:test');
const {
  parseVersion,
  versionAtLeast,
  isNodeNewEnough,
  checkEnvironment,
  DATE_PATTERN,
  DATE_PATTERN_PLUS,
} = require('./solutions');

test('تمرین ۳: الگوی دقیق تاریخ ISO', () => {
  const re = new RegExp(DATE_PATTERN);
  assert.strictEqual(re.test('2026-12-07'), true);
  assert.strictEqual(re.test('26-1-7'), false);
  // الگوی سخاوتمندانه چیزی را می‌گیرد که تاریخ نیست:
  assert.strictEqual(new RegExp(DATE_PATTERN_PLUS).test('123-4-56'), true);
  assert.strictEqual(re.test('123-4-56'), false);
});

test('تمرین ۴: نسخهٔ کافی', () => {
  assert.deepStrictEqual(isNodeNewEnough('v20.11.1'), { ok: true, reason: '' });
  assert.deepStrictEqual(isNodeNewEnough('18.0.0'), { ok: true, reason: '' });
  assert.strictEqual(isNodeNewEnough('v16.20.2').ok, false);
  assert.strictEqual(isNodeNewEnough('v16.20.2').reason, 'حداقل 18.0.0 لازم است');
});

test('تمرین ۴: ورودی نامعتبر', () => {
  assert.deepStrictEqual(isNodeNewEnough('نامعتبر'), {
    ok: false,
    reason: 'نسخه قابل خواندن نیست',
  });
});

test('تمرین ۴: مقایسه بدون خطای نسخهٔ کوتاه', () => {
  assert.strictEqual(versionAtLeast('18', '18.0.0'), true);
  assert.strictEqual(versionAtLeast('17.99.99', '18.0.0'), false);
  assert.deepStrictEqual(parseVersion('v1.2'), [1, 2]);
});

test('تمرین ۸: ابزارهای گم‌شده گزارش می‌شوند', () => {
  assert.deepStrictEqual(checkEnvironment({ node: 'x', python: 'y', git: 'z' }), []);
  assert.deepStrictEqual(checkEnvironment({ node: 'x' }), ['python نصب نیست', 'git نصب نیست']);
});
