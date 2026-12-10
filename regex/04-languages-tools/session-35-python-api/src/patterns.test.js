'use strict';

const test = require('node:test');
const assert = require('node:assert');

const { CASES, numbered, expand, splitKeep, spans } = require('./patterns');

test('شش الگو', () => {
  assert.strictEqual(CASES.length, 6);
});

CASES.forEach((c, i) => {
  test(`الگوی ${i + 1}: ${c.name}`, () => {
    for (const value of c.positives) {
      assert.strictEqual(new RegExp(c.pattern, c.flags).test(value), true, `مثبت: ${value}`);
    }
    for (const value of c.negatives) {
      assert.strictEqual(new RegExp(c.pattern, c.flags).test(value), false, `منفی: ${value}`);
    }
  });
});

test('numbered', () => {
  assert.deepStrictEqual(numbered('a1b22'), { text: 'a#b#', count: 2 });
  assert.deepStrictEqual(numbered('abc'), { text: 'abc', count: 0 });
});

test('expand', () => {
  assert.strictEqual(expand('ab 12'), '[ab] 12');
  assert.strictEqual(expand('12'), '12');
});

test('splitKeep', () => {
  assert.deepStrictEqual(splitKeep('a1b22c'), ['a', '1', 'b', '22', 'c']);
});

test('spans', () => {
  assert.deepStrictEqual(spans('ab 12 cd'), [['ab', [0, 2]], ['cd', [6, 8]]]);
});

test('verbose در JS نیست', () => {
  assert.throws(() => new RegExp('(?x) a'), SyntaxError);
});
