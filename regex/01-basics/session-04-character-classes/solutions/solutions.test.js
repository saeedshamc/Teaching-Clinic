'use strict';

const assert = require('node:assert');
const test = require('node:test');
const { ANSWERS, buildClass } = require('./solutions');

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

test('ساخت کلاس از بازه و عضو', () => {
  assert.strictEqual(buildClass({ ranges: ['a-z'] }), '[a-z]');
  assert.strictEqual(buildClass({ ranges: ['a-z'], literals: ['_'] }), '[a-z_]');
  assert.strictEqual(buildClass({ literals: ['_'], negate: true }), '[^_]');
});

test('اعضای خطرناک escape می‌شوند', () => {
  assert.strictEqual(buildClass({ literals: [']'] }), '[\\]]');
  assert.strictEqual(buildClass({ literals: ['-'] }), '[\\-]');
  assert.strictEqual(buildClass({ literals: ['^'] }), '[\\^]');
  assert.strictEqual(buildClass({ literals: ['\\'] }), '[\\\\]');
});

test('کلاس ساخته‌شده درست match می‌کند', () => {
  const re = new RegExp(buildClass({ ranges: ['a-z'], literals: ['_', '-'] }));
  assert.strictEqual(re.test('m'), true);
  assert.strictEqual(re.test('_'), true);
  assert.strictEqual(re.test('-'), true);
  assert.strictEqual(re.test('A'), false);
  assert.strictEqual(re.test('5'), false);
});

test('کلاس نقیض‌شده کار می‌کند', () => {
  const re = new RegExp(`^${buildClass({ ranges: ['0-9'], negate: true })}$`);
  assert.strictEqual(re.test('a'), true);
  assert.strictEqual(re.test('7'), false);
});

test('ورودی نامعتبر خطا می‌دهد', () => {
  assert.throws(() => buildClass({}), /کلاس خالی/);
  assert.throws(() => buildClass({ ranges: ['a-'] }), /بازهٔ نامعتبر/);
  assert.throws(() => buildClass({ literals: ['ab'] }), /یک کاراکتر/);
});
