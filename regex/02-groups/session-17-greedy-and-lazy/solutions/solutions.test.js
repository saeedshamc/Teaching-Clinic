'use strict';

const assert = require('node:assert');
const test = require('node:test');
const { matchExtent, firstQuote, firstDigit, lazyRange } = require('./solutions');

test('حریص و تنبل کنار هم', () => {
  assert.deepStrictEqual(matchExtent('<b>a</b><b>b</b>'), {
    greedy: '<b>a</b><b>b</b>',
    lazy: '<b>a</b>',
  });
});

test('اولین نقل‌قول', () => {
  assert.strictEqual(firstQuote('"a" and "b"'), '"a"');
  assert.strictEqual(firstQuote('no quotes'), null);
});

test('تنبل یک رقم می‌دهد', () => {
  assert.strictEqual(firstDigit('12345'), '1');
  assert.strictEqual(firstDigit('abc'), null);
});

test('بازهٔ تنبل حداقل را می‌گیرد', () => {
  assert.strictEqual(lazyRange('aaaaa'), 'aa');
  assert.strictEqual(lazyRange('a'), null);
});

test('تنبل با لنگر همه را می‌خورد', () => {
  assert.strictEqual(/^\d+?$/.exec('12345')[0], '12345');
});
