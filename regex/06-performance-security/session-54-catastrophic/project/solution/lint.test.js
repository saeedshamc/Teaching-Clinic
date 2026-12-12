'use strict';

const test = require('node:test');
const assert = require('node:assert');

const { audit, countRisky, suggest, compare } = require('../../solutions/solutions');

test('گزارش بازرس', () => {
  const rows = audit(['^(a+)+$', 'a.*b.*c', '^\\d{3}-\\d{4}$']);
  assert.deepStrictEqual(rows.map((row) => row.risky), [true, true, false]);
});

test('پیشنهاد برای هر دلیل', () => {
  for (const row of audit(['^(a+)+$', '^(a|aa)+$', 'a.*b.*c'])) {
    assert.strictEqual(row.suggestions.length, 1);
  }
});

test('شمار خطرها', () => {
  assert.strictEqual(countRisky(['^(a+)+$', '^a+$']), 1);
});

test('مقایسهٔ امن', () => {
  const rows = compare(/^(a+)+$/, /^a+$/, ['aaaa', `aaaa${'b'}`]);
  assert.ok(rows.every((row) => row.same));
});

test('الگوی امن بدون پیشنهاد', () => {
  assert.deepStrictEqual(suggest('^[a-z]+$'), []);
});

test('الگوی واقعی', () => {
  assert.strictEqual(audit(['^\\d{4}-\\d{2}-\\d{2}$'])[0].risky, false);
});
