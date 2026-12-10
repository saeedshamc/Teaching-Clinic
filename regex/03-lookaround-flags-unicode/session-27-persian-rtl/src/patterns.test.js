'use strict';

const test = require('node:test');
const assert = require('node:assert');

const {
  CASES,
  hasZwnj,
  stripDiacritics,
  removeBidiMarks,
  countWords,
  hasTatweel,
} = require('./patterns');

test('شش الگو تعریف شده است', () => {
  assert.strictEqual(CASES.length, 6);
});

CASES.forEach((c, i) => {
  test(`الگوی ${i + 1}: ${c.name}`, () => {
    for (const text of c.positives) {
      assert.strictEqual(new RegExp(c.pattern, c.flags).test(text), true, `مثبت: ${text}`);
    }
    for (const text of c.negatives) {
      assert.strictEqual(new RegExp(c.pattern, c.flags).test(text), false, `منفی: ${text}`);
    }
  });
});

test('نیم‌فاصله کاراکتر جدا است', () => {
  assert.strictEqual('می\u200cخواهم'.length, 8);
  assert.strictEqual('می\u200cخواهم'.indexOf('\u200c'), 2);
  assert.strictEqual(hasZwnj('می\u200cخواهم'), true);
  assert.strictEqual(hasZwnj('می خواهم'), false);
});

test('حذف اعراب', () => {
  assert.strictEqual(stripDiacritics('مُحَمَّد'), 'محمد');
  assert.strictEqual(stripDiacritics('بَ'), 'ب');
  assert.strictEqual(stripDiacritics(''), '');
});

test('حذف نشانه‌های جهت', () => {
  assert.strictEqual(removeBidiMarks('\u200Fمتن\u200E'), 'متن');
  assert.strictEqual(removeBidiMarks('\u202Bمتن'), 'متن');
  assert.strictEqual(removeBidiMarks('متن'), 'متن');
});

test('شمارش واژه با نیم‌فاصله', () => {
  assert.strictEqual(countWords('می\u200cخواهم بروم'), 2);
  assert.strictEqual(countWords('  '), 0);
  assert.strictEqual(countWords(''), 0);
});

test('کشیده', () => {
  assert.strictEqual(hasTatweel('ســـلام'), true);
  assert.strictEqual(hasTatweel('سلام'), false);
});

test('ی و ک فارسی با عربی یکی نیستند', () => {
  assert.strictEqual(/^[یک]+$/.test('یکی'), true);
  assert.strictEqual(/^[یک]+$/.test('يكي'), false);
});
