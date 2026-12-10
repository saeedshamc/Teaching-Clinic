'use strict';

const test = require('node:test');
const assert = require('node:assert');

const {
  CASES,
  allMatches,
  numbers,
  headings,
  pairs,
  replaceA,
  doubled,
} = require('./patterns');

test('شش الگو تعریف شده است', () => {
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

test('exec با g حالت دارد', () => {
  const re = /\d+/g;
  assert.deepStrictEqual(re.exec('a1 b2')[0], '1');
  assert.strictEqual(re.lastIndex, 2);
  assert.deepStrictEqual(re.exec('a1 b2')[0], '2');
  assert.strictEqual(re.lastIndex, 5);
  assert.strictEqual(re.exec('a1 b2'), null);
  assert.strictEqual(re.lastIndex, 0);
});

test('match با g همه را می‌دهد، بدون گروه', () => {
  assert.deepStrictEqual('a1b2'.match(/\d+/g), ['1', '2']);
  assert.deepStrictEqual('a1b2'.match(/(\d)(\w)/g), ['1b']);
});

test('matchAll بدون g خطا می‌دهد', () => {
  assert.throws(() => 'a1'.matchAll(/\d+/), TypeError);
  assert.deepStrictEqual(Array.from('a1b2'.matchAll(/\d+/g), (m) => m[0]), ['1', '2']);
});

test('allMatches و اعداد', () => {
  assert.deepStrictEqual(allMatches('\\d+', 'g', 'a1b22'), ['1', '22']);
  assert.deepStrictEqual(numbers('a1b22'), ['1', '22']);
  assert.deepStrictEqual(numbers('abc'), []);
});

test('سرخط با گروه نام‌دار', () => {
  assert.deepStrictEqual(headings('# Title\ntext\n## Sub'), ['Title', 'Sub']);
  assert.deepStrictEqual(headings('text'), []);
});

test('جفت‌ها', () => {
  assert.deepStrictEqual(pairs('a=1 x=2'), [
    { key: 'a', value: '1' },
    { key: 'x', value: '2' },
  ]);
  assert.deepStrictEqual(pairs('a='), []);
});

test('replace بدون g فقط اولی را عوض می‌کند', () => {
  assert.deepStrictEqual(replaceA('banana'), { first: 'b-nana', all: 'b-n-n-' });
  assert.deepStrictEqual(replaceA('xyz'), { first: 'xyz', all: 'xyz' });
});

test('replace با تابع و $&', () => {
  assert.strictEqual('a1b2'.replace(/\d/g, (d) => String(Number(d) * 2)), 'a2b4');
  assert.strictEqual('a1b2'.replace(/\d/, '<$&>'), 'a<1>b2');
});

test('split با گروه، جداکننده را نگه می‌دارد', () => {
  assert.deepStrictEqual('a1b2c'.split(/(\d)/), ['a', '1', 'b', '2', 'c']);
  assert.deepStrictEqual('a1b2c'.split(/\d/), ['a', 'b', 'c']);
});

test('sticky با y', () => {
  const re = /\d+/y;
  re.lastIndex = 1;
  assert.strictEqual(re.exec('a12b')[0], '12');
  re.lastIndex = 0;
  assert.strictEqual(re.exec('a12b'), null);
});

test('حرف تکراری', () => {
  assert.deepStrictEqual(doubled('summer'), ['mm']);
  assert.deepStrictEqual(doubled('a11b'), ['11']);
  assert.deepStrictEqual(doubled('sumer'), []);
});
