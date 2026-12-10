'use strict';

const test = require('node:test');
const assert = require('node:assert');

const { replaceAll, replaceInFiles, preview, template, replaceMultiline } = require('./solutions');

test('replaceAll', () => {
  assert.strictEqual(replaceAll('a1b22', '(\\d+)', '[$1]'), 'a[1]b[22]');
  assert.strictEqual(replaceAll('12', '(\\d+)', '[$1]'), '[12]');
});

test('replaceAll named', () => {
  assert.strictEqual(replaceAll('ab 12', '(?<w>[a-z]+)', '<$<w>>'), '<ab> 12');
});

test('replaceAll case insensitive', () => {
  assert.strictEqual(replaceAll('Cat cat', 'cat', 'dog', 'gi'), 'dog dog');
});

test('replaceInFiles', () => {
  const result = replaceInFiles({ 'a': 'v1', 'b': 'x' }, 'v(\\d)', 'V$1');
  assert.deepStrictEqual(result, { files: { a: 'V1', b: 'x' }, changed: 1, matches: 1 });
});

test('preview', () => {
  assert.strictEqual(preview('a\nb', 'a\nB'), '  a\n- b\n+ B');
});

test('template', () => {
  assert.strictEqual(template('w'), '[$<w>]');
  assert.strictEqual(template(), '[$1]');
});

test('replaceMultiline', () => {
  assert.strictEqual(replaceMultiline('a\nb', 'a\\nb', 'AB'), 'AB');
});
