'use strict';

const test = require('node:test');
const assert = require('node:assert');

const { CASES, findAll, doubleDigits, bracketWords, splitLimit } = require('./patterns');

test('شش الگو', () => {
  assert.strictEqual(CASES.length, 6);
});

test('الگوها', () => {
  for (const c of CASES) {
    for (const value of c.positives) {
      assert.strictEqual(new RegExp(c.pattern, c.flags).test(value), true, `مثبت: ${value}`);
    }
    for (const value of c.negatives) {
      assert.strictEqual(new RegExp(c.pattern, c.flags).test(value), false, `منفی: ${value}`);
    }
  }
});

test('findAll', () => {
  assert.deepStrictEqual(findAll('ab 12 cd', '[a-z]+'), ['ab', 'cd']);
  assert.deepStrictEqual(findAll('12', '[a-z]+'), []);
});

test('doubleDigits', () => {
  assert.strictEqual(doubleDigits('a1b2'), 'a11b22');
});

test('bracketWords', () => {
  assert.strictEqual(bracketWords('ab 12 cd'), '[ab] 12 [cd]');
});

test('splitLimit', () => {
  assert.deepStrictEqual(splitLimit('a,b,c', 2), ['a', 'b,c']);
});

test('\\d روی رقم فارسی در JS نه', () => {
  assert.strictEqual(/\d/.test('۱۲۳'), false);
});

test('lookahead و backreference در JS هستند', () => {
  assert.strictEqual(/a(?=b)/.test('ab'), true);
  assert.strictEqual(/(a)\1/.test('aa'), true);
});
