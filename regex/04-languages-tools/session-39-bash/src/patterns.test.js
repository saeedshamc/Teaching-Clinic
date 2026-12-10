'use strict';

const test = require('node:test');
const assert = require('node:assert');

const { CASES, numbers, countMatches, swapPair, substituteAll } = require('./patterns');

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

test('numbers', () => {
  assert.deepStrictEqual(numbers('a1b22'), ['1', '22']);
  assert.deepStrictEqual(numbers('abc'), []);
});

test('countMatches', () => {
  assert.strictEqual(countMatches('a1b22', '[0-9]'), 3);
});

test('swapPair', () => {
  assert.strictEqual(swapPair('ab-12'), '12-ab');
  assert.strictEqual(swapPair('nope'), 'nope');
});

test('substituteAll', () => {
  assert.strictEqual(substituteAll('a1b22', '([0-9]+)', '[$1]'), 'a[1]b[22]');
});
