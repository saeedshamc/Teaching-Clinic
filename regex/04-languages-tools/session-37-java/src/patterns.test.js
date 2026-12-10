'use strict';

const test = require('node:test');
const assert = require('node:assert');

const { CASES, replaceWords, splitLimit, quoteLiteral } = require('./patterns');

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

test('replaceWords', () => {
  assert.strictEqual(replaceWords('ab 12 cd'), '[ab] 12 [cd]');
});

test('splitLimit', () => {
  assert.deepStrictEqual(splitLimit('a,b,c', 2), ['a', 'b,c']);
  assert.deepStrictEqual(splitLimit('a', 2), ['a']);
});

test('quoteLiteral', () => {
  const p = quoteLiteral('a.b');
  assert.strictEqual(new RegExp(`^${p}$`).test('a.b'), true);
  assert.strictEqual(new RegExp(`^${p}$`).test('axb'), false);
});

test('تملک در JS نیست', () => {
  assert.throws(() => new RegExp('a++b'), SyntaxError);
});

test('lookbehind متغیر در JS هست', () => {
  assert.strictEqual(/(?<=a+)b/.test('aab'), true);
});

test('backreference $1 و $&', () => {
  assert.strictEqual('ab'.replace(/(a)/, '[$1]'), '[a]b');
  assert.strictEqual('ab'.replace(/a/, '[$&]'), '[a]b');
});
