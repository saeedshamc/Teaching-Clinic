'use strict';

const assert = require('node:assert');
const test = require('node:test');
const { ISO, STYLES, convert, convertAll } = require('./date-converter');

test('سه قالب درست تبدیل می‌شوند', () => {
  assert.strictEqual(convert('2024-07-15', 'iso'), '2024-07-15');
  assert.strictEqual(convert('2024-07-15', 'dmy'), '15/07/2024');
  assert.strictEqual(convert('2024-07-15', 'mdy'), '07/15/2024');
});

test('قالب پیش‌فرض iso است', () => {
  assert.strictEqual(convert('2024-07-15'), '2024-07-15');
});

test('ورودی trim می‌شود', () => {
  assert.strictEqual(convert('  2024-07-15  ', 'dmy'), '15/07/2024');
});

test('تاریخ نامعتبر null می‌دهد', () => {
  assert.strictEqual(convert('2024-7-15', 'dmy'), null);
  assert.strictEqual(convert('2024/07/15', 'dmy'), null);
  assert.strictEqual(convert(null, 'dmy'), null);
});

test('قالب ناشناخته استثنا می‌دهد', () => {
  assert.throws(() => convert('2024-07-15', 'ymd'), /شناخته نشده/);
});

test('پردازش گروهی شمارش می‌دهد', () => {
  const report = convertAll({ a: '2024-07-15', b: '2024-7-15' }, 'dmy');
  assert.deepStrictEqual(report.converted, { a: '15/07/2024' });
  assert.deepStrictEqual(report.errors, { b: 'تاریخ نامعتبر: 2024-7-15' });
  assert.strictEqual(report.succeeded, 1);
  assert.strictEqual(report.failed, 1);
  assert.strictEqual(report.ok, false);
});

test('پردازش گروهی کامل', () => {
  const report = convertAll({ a: '2024-07-15', b: '1999-01-01' }, 'mdy');
  assert.strictEqual(report.ok, true);
  assert.strictEqual(report.succeeded, 2);
});

test('هر قالب سه گروه را جایگزین می‌کند', () => {
  for (const [style, template] of Object.entries(STYLES)) {
    for (const ref of ['$1', '$2', '$3']) {
      assert.ok(template.includes(ref), `قالب ${style} به ${ref} نیاز دارد`);
    }
  }
  assert.strictEqual(ISO.source, '^(\\d{4})-(\\d{2})-(\\d{2})$');
});
