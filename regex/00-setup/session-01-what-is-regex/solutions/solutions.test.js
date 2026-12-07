'use strict';

const assert = require('node:assert');
const test = require('node:test');
const { SOLVED } = require('./solutions');

test('همهٔ پاسخ‌ها مثال مثبت را match می‌کنند', () => {
  for (const s of SOLVED) {
    for (const text of s.positives) {
      assert.strictEqual(
        new RegExp(s.pattern, s.flags).test(text),
        true,
        `تمرین ${s.id}: «${s.pattern}» باید «${text}» را بگیرد`,
      );
    }
  }
});

test('همهٔ پاسخ‌ها مثال منفی را رد می‌کنند', () => {
  for (const s of SOLVED) {
    for (const text of s.negatives) {
      assert.strictEqual(
        new RegExp(s.pattern, s.flags).test(text),
        false,
        `تمرین ${s.id}: «${s.pattern}» نباید «${text}» را بگیرد`,
      );
    }
  }
});

test('هر پاسخ توضیح دارد', () => {
  for (const s of SOLVED) {
    assert.ok(s.answer && s.answer.length > 10, `تمرین ${s.id} توضیح کافی ندارد`);
  }
});

test('پاسخ مسیر ویندوزی فقط با بک‌اسلش واقعی کار می‌کند', () => {
  const re = new RegExp(SOLVED[7].pattern);
  assert.strictEqual(re.test('C:\\temp\\new.txt'), true);
  assert.strictEqual(re.test('C:/temp/new.txt'), false);
});
