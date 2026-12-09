'use strict';

const assert = require('node:assert');
const test = require('node:test');
const { escapeLiteral, buildAlternation, replaceTokens } = require('./token-replacer');

const MAP = { file: 'پرونده', filename: 'نام‌پرونده' };

test('ترتیب ساده کلمهٔ بلند را می‌شکند', () => {
  const naive = replaceTokens('filename and file', MAP, { longestFirst: false });
  assert.strictEqual(naive.text, 'پروندهname and پرونده');
});

test('ترتیب بلندترین اول درست است', () => {
  const safe = replaceTokens('filename and file', MAP);
  assert.strictEqual(safe.text, 'نام‌پرونده and پرونده');
  assert.deepStrictEqual(safe.counts, { filename: 1, file: 1 });
});

test('ساخت alternation از بلندترین', () => {
  assert.strictEqual(buildAlternation(['a', 'abc', 'ab']), 'abc|ab|a');
  assert.strictEqual(buildAlternation(['a', 'abc'], { longestFirst: false }), 'a|abc');
});

test('متاکاراکترها escape می‌شوند', () => {
  assert.strictEqual(escapeLiteral('a.b'), 'a\\.b');
  const result = replaceTokens('a.b', { 'a.b': 'X' });
  assert.strictEqual(result.text, 'X');
  assert.strictEqual(result.counts['a.b'], 1);
});

test('مرز واژه اختیاری', () => {
  const onlyFile = { file: 'X' };
  assert.strictEqual(replaceTokens('filename', onlyFile).text, 'Xname');
  assert.strictEqual(replaceTokens('filename', onlyFile, { wordBoundary: true }).text, 'filename');
  assert.strictEqual(replaceTokens('a file here', onlyFile, { wordBoundary: true }).text, 'a X here');
});

test('نقشهٔ خالی', () => {
  const result = replaceTokens('text', {});
  assert.strictEqual(result.text, 'text');
  assert.deepStrictEqual(result.counts, {});
});
