'use strict';

const assert = require('node:assert');
const test = require('node:test');
const { parseVersion, versionAtLeast, buildReport, FIRST_PATTERN } = require('./toolchain');

test('نسخه را به عدد می‌شکند', () => {
  assert.deepStrictEqual(parseVersion('v24.20.0'), [24, 20, 0]);
  assert.deepStrictEqual(parseVersion('3.14.2'), [3, 14, 2]);
  assert.deepStrictEqual(parseVersion('git version 2.47.1.windows.1'), [2, 47, 1]);
  assert.deepStrictEqual(parseVersion('نامعتبر'), []);
});

test('مقایسهٔ نسخه درست است', () => {
  assert.strictEqual(versionAtLeast('v24.20.0', '18.0.0'), true);
  assert.strictEqual(versionAtLeast('v16.20.2', '18.0.0'), false);
  assert.strictEqual(versionAtLeast('3.14.2', '3.8.0'), true);
  assert.strictEqual(versionAtLeast('3.7.9', '3.8.0'), false);
  assert.strictEqual(versionAtLeast('2.47.1', '2.30.0'), true);
  assert.strictEqual(versionAtLeast('1.9.0', '2.0.0'), false);
  assert.strictEqual(versionAtLeast('18.0.0', '18.0.0'), true);
});

test('هر سه ابزار آماده: گزارش موفق است', () => {
  const { text, failed } = buildReport({
    node: 'v24.20.0',
    python: '3.14.2',
    git: 'git version 2.47.1',
  });
  assert.strictEqual(failed, 0);
  assert.match(text, /node: v24\.20\.0 ✓/);
  assert.match(text, /python: 3\.14\.2 ✓/);
  assert.match(text, /git: git version 2\.47\.1 ✓/);
  assert.match(text, /همه‌چیز آماده است/);
});

test('ابزار نصب‌نشده در گزارش مشخص می‌شود', () => {
  const { text, failed } = buildReport({ node: 'v24.20.0', git: 'git version 2.47.1' });
  assert.strictEqual(failed, 1);
  assert.match(text, /python: نصب نشده یا در PATH نیست ✗/);
});

test('نسخهٔ قدیمی رد می‌شود', () => {
  const { text, failed } = buildReport({
    node: 'v14.0.0',
    python: '3.14.2',
    git: 'git version 2.47.1',
  });
  assert.strictEqual(failed, 1);
  assert.match(text, /حداقل 18\.0\.0/);
});

test('اولین الگو تاریخ ISO را می‌گیرد', () => {
  const re = new RegExp(FIRST_PATTERN);
  assert.strictEqual(re.test('2026-12-07'), true);
  assert.strictEqual(re.test('2026/12/07'), false);
});
