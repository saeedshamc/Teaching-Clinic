'use strict';

const test = require('node:test');
const assert = require('node:assert');

const { CASES, matchAll, doubleDigits, bracketWord, splitLimit } = require('./patterns');

test('شش الگو', () => {
  assert.strictEqual(CASES.length, 6);
});

test('الگوهای پشتیبانی‌شده', () => {
  for (const c of CASES) {
    if (c.positives.length === 0) continue;
    for (const value of c.positives) {
      assert.strictEqual(new RegExp(c.pattern, c.flags).test(value), true, `مثبت: ${value}`);
    }
    for (const value of c.negatives) {
      assert.strictEqual(new RegExp(c.pattern, c.flags).test(value), false, `منفی: ${value}`);
    }
  }
});

test('جایگزین‌ها', () => {
  assert.deepStrictEqual(matchAll('a1b22', '\\d+'), ['1', '22']);
  assert.strictEqual(doubleDigits('a1b2'), 'a2b4');
  assert.strictEqual(bracketWord('ab 12'), '[ab] 12');
  assert.deepStrictEqual(splitLimit('a,b,c', 2), ['a', 'b,c']);
});

test('تملک در JS نیست', () => {
  assert.throws(() => new RegExp('^a++b$'), SyntaxError);
});

test('flag x در JS نیست', () => {
  assert.throws(() => new RegExp('(?x) a'), SyntaxError);
});

test('lookbehind متغیر در JS هست', () => {
  assert.strictEqual(/(?<=a+)b/.test('aab'), true);
});

test('\\d در JS با u رقم فارسی را نمی‌گیرد', () => {
  assert.strictEqual(/^\d+$/u.test('۱۲۳'), false);
  assert.strictEqual(/^\p{Nd}+$/u.test('۱۲۳'), true);
});
