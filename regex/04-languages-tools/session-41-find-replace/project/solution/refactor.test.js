'use strict';

const test = require('node:test');
const assert = require('node:assert');

const { replaceInFiles, preview } = require('../../solutions/solutions');

test('تغییر نام با مرز واژه', () => {
  const files = { 'a.js': 'cat concat', 'b.js': 'dog' };
  const result = replaceInFiles(files, '\\bcat\\b', 'kitten');
  assert.deepStrictEqual(result.files, { 'a.js': 'kitten concat', 'b.js': 'dog' });
  assert.strictEqual(result.changed, 1);
  assert.strictEqual(result.matches, 1);
});

test('پیش‌نمایش فقط فایل تغییریافته', () => {
  const before = 'cat';
  const after = 'kitten';
  assert.strictEqual(preview(before, after), '- cat\n+ kitten');
});

test('بدون تطابق تغییری نیست', () => {
  const result = replaceInFiles({ 'a': 'x' }, 'zzz', 'y');
  assert.strictEqual(result.changed, 0);
  assert.strictEqual(result.matches, 0);
});
