'use strict';

const assert = require('node:assert');
const test = require('node:test');
const { ANSWERS, compatibilityHazards } = require('./solutions');

test('پاسخ الگوها درست است', () => {
  for (const a of ANSWERS.filter((item) => item.positives)) {
    const re = new RegExp(a.pattern);
    for (const text of a.positives) {
      assert.strictEqual(re.test(text), true, `تمرین ${a.id}: «${text}»`);
    }
    for (const text of a.negatives) {
      assert.strictEqual(re.test(text), false, `تمرین ${a.id}: «${text}»`);
    }
  }
});

test('پاسخ تمرین ۱ نسخهٔ نقیض هم دارد', () => {
  const alternate = ANSWERS.find((a) => a.alternate);
  assert.ok(alternate);
  const re = new RegExp(alternate.alternate);
  for (const text of alternate.alternatePositives) assert.strictEqual(re.test(text), true);
  for (const text of alternate.alternateNegatives) assert.strictEqual(re.test(text), false);
});

test('پاسخ ۴: کلاس حروف عربی/فارسی در JS', () => {
  assert.strictEqual(/[\u0600-\u06FF]/.test('پ'), true);
  assert.strictEqual(/[\u0600-\u06FF]/.test('a'), false);
});

test('پاسخ ۸: خطر ارقام و حروف غیراسکی', () => {
  const hazards = compatibilityHazards('a1 ۱ ب');
  assert.ok(hazards.some((h) => h.includes('۱') && h.includes('\\d')));
  assert.ok(hazards.some((h) => h.includes('ب') && h.includes('\\w')));
  assert.strictEqual(compatibilityHazards('a1 b2').length, 0);
});
