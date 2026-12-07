'use strict';

const assert = require('node:assert');
const test = require('node:test');
const { ANSWERS, digitRuns } = require('./solutions');

test('پاسخ الگوها درست است', () => {
  for (const a of ANSWERS) {
    const re = new RegExp(a.pattern);
    for (const text of a.positives) {
      assert.strictEqual(re.test(text), true, `تمرین ${a.id}: «${text}»`);
    }
    for (const text of a.negatives) {
      assert.strictEqual(re.test(text), false, `تمرین ${a.id}: «${text}»`);
    }
  }
});

test('تمرین ۵: سه رقم یا بیشتر، بدون سقف', () => {
  assert.strictEqual(/^\d{3,}$/.test('1234567890'), true);
  assert.strictEqual(/^\d{3,}$/.test('99'), false);
});

test('پاسخ ۸: دنباله‌های رقم', () => {
  assert.deepStrictEqual(digitRuns('a1 bb22 c333'), [
    { value: '1', length: 1, index: 1 },
    { value: '22', length: 2, index: 5 },
    { value: '333', length: 3, index: 9 },
  ]);
  assert.deepStrictEqual(digitRuns('بدون رقم'), []);
});

test('پاسخ ۸: رقم فارسی در JS جزو \\d نیست', () => {
  assert.deepStrictEqual(digitRuns('عدد ۱۲۳'), []);
});
