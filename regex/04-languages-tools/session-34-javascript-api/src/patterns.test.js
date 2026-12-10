'use strict';

const test = require('node:test');
const assert = require('node:assert');

const {
  CASES,
  searchIndex,
  positions,
  namedGroups,
  doubleDigits,
  splitLimit,
  escapeLiteral,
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

test('search جایگاه می‌دهد', () => {
  assert.strictEqual(searchIndex('ab12', '\\d+'), 2);
  assert.strictEqual(searchIndex('ab', '\\d'), null);
});

test('positions با matchAll', () => {
  assert.deepStrictEqual(positions('ab 12 cd', '[A-Za-z]+'), [
    { text: 'ab', index: 0 },
    { text: 'cd', index: 6 },
  ]);
});

test('namedGroups', () => {
  assert.deepStrictEqual(namedGroups('021-1234', '^(?<area>\\d{3})-(?<num>\\d{4})$'), {
    area: '021',
    num: '1234',
  });
  assert.deepStrictEqual(namedGroups('1', '^(?<a>\\d)$'), { a: '1' });
  assert.strictEqual(namedGroups('ab', '^(?<a>\\d)$'), null);
});

test('doubleDigits', () => {
  assert.strictEqual(doubleDigits('a1b2'), 'a2b4');
  assert.strictEqual(doubleDigits('abc'), 'abc');
});

test('splitLimit نگه داشتن بقیه', () => {
  assert.deepStrictEqual(splitLimit('a,b,c', 2), ['a', 'b,c']);
  assert.deepStrictEqual(splitLimit('a,b,c', 1), ['a,b,c']);
  assert.deepStrictEqual(splitLimit('a,b,c', 3), ['a,b,c']);
  assert.deepStrictEqual(splitLimit('a', 3), ['a']);
});

test('escapeLiteral با RegExp.escape', () => {
  const escaped = escapeLiteral('a.b');
  assert.strictEqual(new RegExp(`^${escaped}$`).test('a.b'), true);
  assert.strictEqual(new RegExp(`^${escaped}$`).test('axb'), false);
  assert.strictEqual(typeof RegExp.escape, 'function');
});

test('d flag جایگاه گروه را می‌دهد', () => {
  const m = /(?<w>\w+)-(?<n>\d+)/d.exec('ab-12');
  assert.deepStrictEqual({ ...m.indices.groups }, { w: [0, 2], n: [3, 5] });
  assert.strictEqual(m.indices[0][1], 5);
});

test('replaceAll با regex سراسری', () => {
  assert.strictEqual('aa'.replaceAll(/a/g, 'b'), 'bb');
  assert.throws(() => 'aa'.replaceAll(/a/, 'b'), TypeError);
});

test('replace با $<name>', () => {
  assert.strictEqual('ab'.replace(/(?<x>a)/, '<$<x>>'), '<a>b');
});
