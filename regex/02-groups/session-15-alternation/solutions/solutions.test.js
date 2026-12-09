'use strict';

const assert = require('node:assert');
const test = require('node:test');
const { isAnimal, isFixedWords, isColor, matchExtent, ANIMAL } = require('./solutions');

test('حیوان', () => {
  assert.strictEqual(isAnimal('cat'), true);
  assert.strictEqual(isAnimal('dog'), true);
  assert.strictEqual(isAnimal('cats'), false);
  assert.strictEqual(isAnimal('hotdog'), false);
  assert.deepStrictEqual('dog'.match(ANIMAL).slice(1), ['dog']);
});

test('لنگر به کل گروه می‌چسبد', () => {
  assert.strictEqual(isFixedWords('abc'), true);
  assert.strictEqual(isFixedWords('def'), true);
  assert.strictEqual(isFixedWords('abcdef'), false);
  assert.strictEqual(isFixedWords('xxdef'), false);
});

test('رنگ‌ها بدون حساسیت به حرف بزرگ', () => {
  assert.strictEqual(isColor('red'), true);
  assert.strictEqual(isColor('Green'), true);
  assert.strictEqual(isColor('gray'), false);
  assert.strictEqual(isColor('greenn'), false);
});

test('با لنگر هر دو ترتیب قبول می‌شوند', () => {
  assert.strictEqual(/^(a|ab)$/.test('ab'), true);
  assert.strictEqual(/^(ab|a)$/.test('ab'), true);
});

test('بدون لنگر ترتیب روی متن match اثر دارد', () => {
  assert.deepStrictEqual(matchExtent('ab'), { shortFirst: 'a', longFirst: 'ab' });
});
