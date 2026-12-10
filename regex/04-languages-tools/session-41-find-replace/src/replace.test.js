'use strict';

const test = require('node:test');
const assert = require('node:assert');

const { replaceAll, replaceInFiles, preview, template, replaceMultiline, countMatches } = require('./replace');

test('replaceAll با گروه شماره', () => {
  assert.strictEqual(replaceAll('a1b22', '(\\d+)', '[$1]'), 'a[1]b[22]');
});

test('replaceAll با گروه نام‌دار', () => {
  assert.strictEqual(replaceAll('ab 12', '(?<w>[a-z]+)', '<$<w>>'), '<ab> 12');
});

test('replaceAll با flag i', () => {
  assert.strictEqual(replaceAll('Cat cat', 'cat', 'dog', 'gi'), 'dog dog');
});

test('replaceInFiles', () => {
  const files = { 'a.txt': 'v1', 'b.txt': 'v2', 'c.txt': 'none' };
  const result = replaceInFiles(files, 'v(\\d)', 'V$1');
  assert.deepStrictEqual(result.files, { 'a.txt': 'V1', 'b.txt': 'V2', 'c.txt': 'none' });
  assert.strictEqual(result.changed, 2);
  assert.strictEqual(result.matches, 2);
});

test('preview خط تغییر', () => {
  const diff = preview('a\nb', 'a\nB');
  assert.strictEqual(diff, '  a\n- b\n+ B');
});

test('template با نام', () => {
  assert.strictEqual(template('w'), '[$<w>]');
  assert.strictEqual(template(), '[$1]');
});

test('replaceMultiline', () => {
  assert.strictEqual(replaceMultiline('a\nb', 'a\\nb', 'AB'), 'AB');
  assert.strictEqual(replaceAll('a\nb', 'a.b', 'AB'), 'a\nb');
});

test('countMatches', () => {
  assert.strictEqual(countMatches('a1b22', '\\d'), 3);
  assert.strictEqual(countMatches('abc', '\\d'), 0);
});
