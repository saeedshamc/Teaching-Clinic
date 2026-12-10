'use strict';

const test = require('node:test');
const assert = require('node:assert');

const { explain, summary, features, supportTable } = require('../../solutions/solutions');

test('توکن‌های ایمیل ساده', () => {
  const tokens = explain('(\\w+)@(\\w+)');
  assert.deepStrictEqual(tokens.map((t) => t.type), [
    'group',
    'class',
    'quantifier',
    'group-close',
    'literal',
    'group',
    'class',
    'quantifier',
    'group-close',
  ]);
});

test('summary خالی', () => {
  assert.deepStrictEqual(summary(''), { tokens: 0, counts: {} });
});

test('features', () => {
  assert.deepStrictEqual(features('a|b'), ['alternation', 'literal']);
});

test('supportTable', () => {
  const table = supportTable({ lookbehind: '(?<=a)b', verbose: '(?x) a' });
  assert.deepStrictEqual(table, { lookbehind: true, verbose: false });
});
