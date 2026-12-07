'use strict';

const assert = require('node:assert');
const test = require('node:test');
const { classify, hazards, formatReport } = require('./shorthand-audit');

test('شمارش در موتور جاوااسکریپت', () => {
  // در JS حرف فارسی و رقم فارسی نه \w هستند نه \d
  assert.deepStrictEqual(classify('a1 ب ۱ 2'), { digit: 2, word: 3, space: 3, other: 2 });
});

test('متن اسکی بدون خطر', () => {
  assert.deepStrictEqual(hazards('a1 b2'), []);
  assert.match(formatReport('a1 b2'), /خطرها: هیچ/);
});

test('رقم فارسی و حرف فارسی خطر گزارش می‌شوند', () => {
  const rows = hazards('a1 ب ۱ 2');
  assert.strictEqual(rows.length, 2);
  assert.ok(rows.some((r) => r.startsWith('۱:') && r.includes('\\d')));
  assert.ok(rows.some((r) => r.startsWith('ب:') && r.includes('\\w')));
});

test('هر کاراکتر یک بار گزارش می‌شود، نه به تعداد تکرار', () => {
  // ۱۱ یک رقم یکسان است، ی و ب دو حرف متفاوت
  assert.strictEqual(hazards('۱۱یب').length, 3);
});

test('گزارش ترمینال', () => {
  const report = formatReport('123');
  assert.match(report, /ارقام \(\\d\): 3/);
  assert.match(report, /سایر: 0/);
});
