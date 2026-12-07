'use strict';

const assert = require('node:assert');
const test = require('node:test');
const { versionAtLeast, buildReport, parseVersion } = require('./setup-check');

test('مقایسهٔ نسخه', () => {
  assert.strictEqual(versionAtLeast('v24.20.0', '18.0.0'), true);
  assert.strictEqual(versionAtLeast('v16.0.0', '18.0.0'), false);
  assert.deepStrictEqual(parseVersion('Python 3.14.2'), [3, 14, 2]);
});

test('گزارش موفق', () => {
  const { text, failed } = buildReport({
    node: 'v24.20.0',
    python: 'Python 3.14.2',
    git: 'git version 2.47.0.windows.2',
  });
  assert.strictEqual(failed, 0);
  assert.match(text, /همه‌چیز آماده است/);
});

test('گزارش با ابزار گم‌شده', () => {
  const { text, failed } = buildReport({ node: 'v24.20.0', python: null, git: null });
  assert.strictEqual(failed, 2);
  assert.match(text, /python: نصب نشده یا در PATH نیست ✗/);
});

test('گزارش با نسخهٔ قدیمی', () => {
  const { text, failed } = buildReport({
    node: 'v12.22.0',
    python: 'Python 3.14.2',
    git: 'git version 2.47.0',
  });
  assert.strictEqual(failed, 1);
  assert.match(text, /✗ \(حداقل 18\.0\.0\)/);
});
