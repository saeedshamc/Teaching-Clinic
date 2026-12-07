'use strict';

const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const { toLiteralPattern, literalSearch, highlightLines } = require('./literal-search');

const text = fs.readFileSync(path.join(__dirname, 'sample.txt'), 'utf8');

test('متاکاراکترها escape می‌شوند', () => {
  assert.strictEqual(toLiteralPattern('a.b'), 'a\\.b');
  assert.strictEqual(toLiteralPattern('1+1'), '1\\+1');
  assert.strictEqual(toLiteralPattern('[x]'), '\\[x\\]');
});

test('جستجوی 1+1 فقط خودش را پیدا می‌کند', () => {
  const { count, hits } = literalSearch(text, '1+1');
  assert.strictEqual(count, 2);
  assert.deepStrictEqual(hits.map((h) => h.line), [3, 3]);
});

test('a.b نباید axb را پیدا کند', () => {
  assert.strictEqual(literalSearch('a.b و axb', 'a.b').count, 1);
  assert.strictEqual(literalSearch('فقط axb', 'a.b').count, 0);
});

test('براکت و پرانتز خطا نمی‌دهند', () => {
  assert.strictEqual(literalSearch(text, '[x]').count, 1);
  assert.strictEqual(literalSearch(text, '(a+b)').count, 1);
  // خود بک‌اسلش هم متن است؛ در نمونه دو مسیر با بک‌اسلش داریم
  assert.strictEqual(literalSearch(text, '\\').count, 2);
});

test('عبارت خالی هیچ match ندارد', () => {
  assert.deepStrictEqual(literalSearch(text, ''), { count: 0, hits: [] });
  assert.deepStrictEqual(highlightLines(text, ''), []);
});

test('شمارهٔ خط و برجسته‌سازی', () => {
  const rows = highlightLines(text, '$9.99');
  assert.strictEqual(rows.length, 1);
  assert.strictEqual(rows[0].line, 2);
  assert.match(rows[0].text, /\[\$9\.99\]/);
});

test('مسیر ویندوزی به‌صورت متن جستجو می‌شود', () => {
  assert.strictEqual(literalSearch(text, 'C:\\temp\\new.txt').count, 1);
});
