'use strict';

const assert = require('node:assert');
const test = require('node:test');
const { parseVersion, compare, sortVersions } = require('./semver');

test('تجزیه با نام‌ها', () => {
  assert.deepStrictEqual(parseVersion('v1.2.3'), {
    major: 1,
    minor: 2,
    patch: 3,
    prerelease: null,
  });
  assert.deepStrictEqual(parseVersion('v1.2.3-beta.4'), {
    major: 1,
    minor: 2,
    patch: 3,
    prerelease: 'beta.4',
  });
});

test('نسخهٔ نامعتبر', () => {
  assert.strictEqual(parseVersion('1.2.3'), null);
  assert.strictEqual(parseVersion('v1.2'), null);
  assert.strictEqual(parseVersion('v1.2.3-'), null);
});

test('مقایسهٔ عددی است، نه متنی', () => {
  assert.strictEqual(compare('v1.2.3', 'v1.10.0'), -1);
  assert.strictEqual(compare('v1.10.0', 'v1.2.3'), 1);
  assert.strictEqual(compare('v2.0.0', 'v2.0.0'), 0);
});

test('پیش‌انتشار کوچک‌تر از نسخهٔ نهایی است', () => {
  assert.strictEqual(compare('v1.2.3-beta.4', 'v1.2.3'), -1);
  assert.strictEqual(compare('v1.2.3', 'v1.2.3-beta.4'), 1);
  assert.strictEqual(compare('v1.2.3-beta.4', 'v1.2.3-beta.4'), 0);
});

test('مقایسه با ورودی نامعتبر خطا می‌دهد', () => {
  assert.throws(() => compare('v1.2.3', 'bad'), /نامعتبر/);
});

test('مرتب‌سازی و گزارش نامعتبر', () => {
  const report = sortVersions(['v1.10.0', 'v1.2.3', 'v1.2.3-beta.4', 'bad']);
  assert.deepStrictEqual(report.sorted, ['v1.2.3-beta.4', 'v1.2.3', 'v1.10.0']);
  assert.deepStrictEqual(report.invalid, ['bad']);
  assert.strictEqual(report.ok, false);
});
