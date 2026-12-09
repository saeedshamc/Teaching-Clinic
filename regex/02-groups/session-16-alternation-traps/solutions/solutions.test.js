'use strict';

const assert = require('node:assert');
const test = require('node:test');
const { matchExtent, isWordOnly, escapeLiteral, replaceLongestFirst } = require('./solutions');

test('متن match بدون لنگر', () => {
  assert.deepStrictEqual(matchExtent('ab'), { shortFirst: 'a', longFirst: 'ab' });
});

test('مرز واژه دور گروه', () => {
  assert.strictEqual(isWordOnly('cat'), true);
  assert.strictEqual(isWordOnly('dog'), true);
  assert.strictEqual(isWordOnly('hotdog'), false);
  assert.strictEqual(isWordOnly('catalog'), false);
});

test('escape کلیدها', () => {
  assert.strictEqual(escapeLiteral('a.b'), 'a\\.b');
  assert.strictEqual(escapeLiteral('(x)'), '\\(x\\)');
});

test('جایگزینی از بلندترین', () => {
  const map = { file: 'F', filename: 'FN' };
  assert.strictEqual(replaceLongestFirst('filename and file', map), 'FN and F');
});

test('نقشهٔ خالی متن را دست‌نخورده می‌گذارد', () => {
  assert.strictEqual(replaceLongestFirst('text', {}), 'text');
});
