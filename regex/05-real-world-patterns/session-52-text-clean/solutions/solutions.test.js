'use strict';

const test = require('node:test');
const assert = require('node:assert');

const { canonical, words, topWords, sentences, summary, searchKey, extractAll } = require('./solutions');

test('canonical', () => {
  assert.strictEqual(canonical('  كِتَابٌ   خوب '), 'کتاب خوب');
});

test('words', () => {
  assert.deepStrictEqual(words('سلام دنیا، چطوری؟'), ['سلام', 'دنیا', 'چطوری']);
});

test('topWords', () => {
  assert.deepStrictEqual(topWords('a b a a یک یک', 2), [{ word: 'یک', count: 2 }]);
  assert.deepStrictEqual(topWords('متن متن دیگر', 1), [{ word: 'متن', count: 2 }]);
});

test('sentences و summary', () => {
  assert.deepStrictEqual(sentences('یک. دو؟ سه'), ['یک.', 'دو؟', 'سه']);
  assert.strictEqual(summary('یک. دو. سه', 2), 'یک. دو.');
});

test('searchKey', () => {
  assert.strictEqual(searchKey('  سلام،   دنیا! '), 'سلام دنیا');
});

test('extractAll', () => {
  const r = extractAll('@ali #تست ۱۲۳ و 456');
  assert.deepStrictEqual(r.mentions, ['ali']);
  assert.deepStrictEqual(r.hashtags, ['تست']);
  assert.deepStrictEqual(r.latinDigits, ['456']);
  assert.deepStrictEqual(r.persianDigits, ['123', '456']);
});
