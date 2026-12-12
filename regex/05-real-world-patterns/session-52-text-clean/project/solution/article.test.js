'use strict';

const test = require('node:test');
const assert = require('node:assert');

const { clean, canonical, topWords, sentences, summary, searchKey, extractAll } = require('../../solutions/solutions');

test('پاک‌سازی مقاله', () => {
  assert.strictEqual(clean('<h1>  عنوان   مقاله </h1>'), 'عنوان مقاله');
});

test('یکسان‌سازی حروف عربی', () => {
  assert.strictEqual(canonical('كتاب يك'), 'کتاب یک');
});

test('پرتکرارترین واژه', () => {
  assert.deepStrictEqual(topWords('متن متن دیگر', 1), [{ word: 'متن', count: 2 }]);
});

test('جمله‌ها', () => {
  assert.strictEqual(sentences('سلام. حالت چطور است؟').length, 2);
});

test('خلاصه', () => {
  assert.strictEqual(summary('یک. دو. سه', 1), 'یک.');
});

test('کلید جست‌وجو و استخراج', () => {
  assert.strictEqual(searchKey('سلام، دنیا!'), searchKey(' سلام دنیا '));
  assert.deepStrictEqual(extractAll('@sara #تست ۱۲').persianDigits, ['12']);
});
