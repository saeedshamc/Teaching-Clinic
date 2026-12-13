'use strict';

const test = require('node:test');
const assert = require('node:assert');

const { translate, compileRules, matches, filterPaths } = require('./globstar');

const one = (pattern, path, isDir = false) => matches(compileRules([pattern]), path, isDir);

test('ستاره در هر عمق', () => {
  assert.strictEqual(one('*.log', 'a.log'), true);
  assert.strictEqual(one('*.log', 'x/y/a.log'), true);
  assert.strictEqual(one('*.log', 'a.log.txt'), false);
});

test('ستاره از اسلش نمی‌گذرد', () => {
  assert.strictEqual(one('src/*.js', 'src/a.js'), true);
  assert.strictEqual(one('src/*.js', 'src/x/a.js'), false);
});

test('دو ستاره از اسلش می‌گذرد', () => {
  assert.strictEqual(one('src/**/*.js', 'src/a.js'), true);
  assert.strictEqual(one('src/**/*.js', 'src/x/y/a.js'), true);
  assert.strictEqual(one('src/**/*.js', 'a.js'), false);
  assert.strictEqual(one('a/**', 'a/x/y'), true);
});

test('پوشه با اسلش پایانی', () => {
  assert.strictEqual(one('build/', 'build', true), true);
  assert.strictEqual(one('build/', 'build', false), false);
  assert.strictEqual(one('build/', 'a/build', true), true);
});

test('اسلش آغازین از ریشه لنگر می‌کند', () => {
  assert.strictEqual(one('/dist', 'dist'), true);
  assert.strictEqual(one('/dist', 'src/dist'), false);
  assert.strictEqual(one('src/dist', 'src/dist'), true);
});

test('علامت سؤال یک نویسه', () => {
  assert.strictEqual(one('file?.txt', 'file1.txt'), true);
  assert.strictEqual(one('file?.txt', 'file12.txt'), false);
  assert.strictEqual(one('file?.txt', 'file/.txt'), false);
});

test('کلاس نویسه', () => {
  assert.strictEqual(one('file[0-9].txt', 'file7.txt'), true);
  assert.strictEqual(one('file[0-9].txt', 'filex.txt'), false);
  assert.strictEqual(one('file[!0-9].txt', 'filex.txt'), true);
  assert.strictEqual(one('file[!0-9].txt', 'file7.txt'), false);
});

test('کلاس بسته‌نشده خطا می‌دهد', () => {
  assert.throws(() => translate('a[b'), /unclosed class/);
});

test('نفی و ترتیب قاعده‌ها', () => {
  const rules = compileRules(['*.log', '!keep.log']);
  assert.strictEqual(matches(rules, 'a.log'), true);
  assert.strictEqual(matches(rules, 'keep.log'), false);

  const reversed = compileRules(['!keep.log', '*.log']);
  assert.strictEqual(matches(reversed, 'keep.log'), true);
});

test('کامنت و خط خالی رد می‌شوند', () => {
  const rules = compileRules(['# note', '', '   ', '*.tmp']);
  assert.strictEqual(rules.length, 1);
  assert.strictEqual(matches(rules, 'a.tmp'), true);
});

test('نقطهٔ آغازین مسیر', () => {
  assert.strictEqual(one('src/*.js', './src/a.js'), true);
});

test('filterPaths', () => {
  const rules = compileRules(['*.log', '!keep.log', 'build/']);
  const paths = ['a.log', 'keep.log', 'src/main.js', { path: 'build', dir: true }];
  assert.deepStrictEqual(filterPaths(rules, paths), ['keep.log', 'src/main.js']);
});

test('نویسهٔ ویژه در نام فایل escape می‌شود', () => {
  assert.strictEqual(one('a.b', 'a.b'), true);
  assert.strictEqual(one('a.b', 'axb'), false);
});
