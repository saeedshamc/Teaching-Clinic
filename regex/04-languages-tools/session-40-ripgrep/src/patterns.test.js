'use strict';

const test = require('node:test');
const assert = require('node:assert');

const { CASES, countMatches, filesWith, firstMatchLine } = require('./patterns');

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

test('countMatches', () => {
  assert.strictEqual(countMatches(['a1b22', 'x'], '[0-9]'), 3);
  assert.strictEqual(countMatches(['abc'], '[0-9]'), 0);
});

test('filesWith', () => {
  const files = { 'a.txt': 'cat', 'b.md': 'dog', 'c.js': 'concat' };
  assert.deepStrictEqual(filesWith(files, '\\bcat\\b'), ['a.txt']);
});

test('firstMatchLine', () => {
  assert.strictEqual(firstMatchLine(['no', 'cat', 'cat'], '\\bcat\\b'), 2);
  assert.strictEqual(firstMatchLine(['no'], '\\bcat\\b'), null);
});

test('-F و -P در JS نیست', () => {
  assert.strictEqual(/a.b/.test('axb'), true);
  assert.strictEqual(/a\.b/.test('axb'), false);
});
