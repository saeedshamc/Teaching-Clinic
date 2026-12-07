'use strict';

const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const { textToPattern, findBlocks, formatReport } = require('./block-finder');

const text = fs.readFileSync(path.join(__dirname, 'sample.txt'), 'utf8');

test('بلوک چندخطی دو بار پیدا می‌شود', () => {
  const block = 'BEGIN\nمحتوا (نسخهٔ 1)\nEND';
  const result = findBlocks(text, block);
  assert.strictEqual(result.hits.length, 2);
  assert.deepStrictEqual(result.hits.map((h) => h.line), [2, 6]);
});

test('کاراکترهای خاص بدون خطا متنی می‌شوند', () => {
  const pattern = textToPattern('[x] (y) * .');
  assert.strictEqual(new RegExp(pattern).test('[x] (y) * .'), true);
  assert.strictEqual(new RegExp(pattern).test('x y z'), false);
});

test('بلوک یک‌خطی هم پشتیبانی می‌شود', () => {
  const result = findBlocks('a\nچیز دیگری [x]\nb', '[x]');
  assert.strictEqual(result.hits.length, 1);
  assert.strictEqual(result.hits[0].line, 2);
});

test('بلوک ناموجود و بلوک خالی', () => {
  assert.strictEqual(findBlocks(text, 'ناموجود').hits.length, 0);
  assert.deepStrictEqual(findBlocks(text, ''), { pattern: '', hits: [] });
});

test('گزارش خوانا', () => {
  const block = '[x]';
  assert.match(formatReport(block, findBlocks(text, block)), /تعداد رخداد: 1/);
});
