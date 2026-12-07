'use strict';

const assert = require('node:assert');
const test = require('node:test');
const { classOf, classify, formatReport } = require('./char-classes');

test('classOf برای کاراکترهای نمونه', () => {
  assert.deepStrictEqual(classOf('a'), ['lower', 'letter', 'vowel', 'hex', 'word']);
  assert.deepStrictEqual(classOf('F'), ['upper', 'letter', 'hex', 'word']);
  assert.deepStrictEqual(classOf('7'), ['digit', 'hex', 'word']);
  assert.deepStrictEqual(classOf('#'), []);
  assert.deepStrictEqual(classOf('پ'), []);
});

test('classOf فقط یک کاراکتر می‌پذیرد', () => {
  assert.throws(() => classOf('ab'), /فقط یک کاراکتر/);
  assert.throws(() => classOf(''), /فقط یک کاراکتر/);
});

test('شمارش کلاس‌ها در متن', () => {
  const { counts, other } = classify('Hello 123 #tag!');
  assert.strictEqual(counts.digit, 3);
  assert.strictEqual(counts.upper, 1);
  assert.strictEqual(counts.vowel, 3);
  assert.strictEqual(other, 2);
  assert.strictEqual(counts.space, 2);
});

test('گزارش خوانا ساخته می‌شود', () => {
  const report = formatReport('a1');
  assert.match(report, /متن: a1/);
  assert.match(report, /ارقام: 1/);
});

test('واژه‌های یونیکد عضو کلاس ascii نیستند', () => {
  assert.deepStrictEqual(classOf('ب'), []);
  assert.strictEqual(classify('سلام').other, 4);
});
