'use strict';

const test = require('node:test');
const assert = require('node:assert');

const {
  CASES,
  matches,
  firstMatch,
  countNonEmptyLines,
  sameIgnoreCase,
  isSingleCodePoint,
} = require('./patterns');

test('شش الگو تعریف شده است', () => {
  assert.strictEqual(CASES.length, 6);
});

CASES.forEach((c, i) => {
  test(`الگوی ${i + 1}: ${c.name}`, () => {
    for (const text of c.positives) {
      assert.strictEqual(matches(c, text), true, `مثبت: ${text}`);
    }
    for (const text of c.negatives) {
      assert.strictEqual(matches(c, text), false, `منفی: ${text}`);
    }
  });
});

test('flag i بزرگی و کوچکی را نادیده می‌گیرد', () => {
  assert.strictEqual(firstMatch('^hello$', 'i', 'HeLLo').match, 'HeLLo');
  assert.strictEqual(firstMatch('^hello$', '', 'HeLLo'), null);
});

test('flag m لنگر را به هر خط می‌برد', () => {
  assert.deepStrictEqual('a\nb'.match(/^./g), ['a']);
  assert.deepStrictEqual('a\nb'.match(/^./gm), ['a', 'b']);
});

test('flag s نقطه را روی خط جدید باز می‌کند', () => {
  assert.strictEqual(/^a.b$/.test('a\nb'), false);
  assert.strictEqual(/^a.b$/s.test('a\nb'), true);
});

test('flag u یک ایموجی را یک کاراکتر می‌شمارد', () => {
  assert.strictEqual(/^.$/u.test('😀'), true);
  assert.strictEqual(/^.$/.test('😀'), false);
  assert.strictEqual('😀'.length, 2);
});

test('flag ناشناخته خطا می‌دهد', () => {
  assert.throws(() => new RegExp('a', 'x'), SyntaxError);
  assert.throws(() => new RegExp('a', 'gg'), SyntaxError);
});

test('شمارش خط‌های غیرخالی', () => {
  assert.strictEqual(countNonEmptyLines('a\n\nb\n'), 2);
  assert.strictEqual(countNonEmptyLines(''), 0);
  assert.strictEqual(countNonEmptyLines('\n\n'), 0);
});

test('مقایسهٔ بدون توجه به بزرگی و کوچکی', () => {
  assert.strictEqual(sameIgnoreCase('Hello', 'hELLo'), true);
  assert.strictEqual(sameIgnoreCase('Hello', 'Hello!'), false);
  assert.strictEqual(sameIgnoreCase('a.b', 'A.B'), true);
  assert.strictEqual(sameIgnoreCase('a.b', 'axb'), false);
});

test('یک code point', () => {
  assert.strictEqual(isSingleCodePoint('a'), true);
  assert.strictEqual(isSingleCodePoint('😀'), true);
  assert.strictEqual(isSingleCodePoint('ab'), false);
  assert.strictEqual(isSingleCodePoint(''), false);
});
