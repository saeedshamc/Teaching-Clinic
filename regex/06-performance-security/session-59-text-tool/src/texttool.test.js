'use strict';

const test = require('node:test');
const assert = require('node:assert');

const { stripTags, stripDiacritics, toPersian, clean, entities, words, sentences, stats, summary, report } = require('./texttool');

test('stripTags', () => {
  assert.strictEqual(stripTags('<p>متن</p>'), ' متن ');
  assert.strictEqual(stripTags('<a title="1 > 0">x</a>'), ' x ');
});

test('نرمال‌سازی حرف و اعراب', () => {
  assert.strictEqual(stripDiacritics('كِتَابٌ'), 'كتاب');
  assert.strictEqual(toPersian('يك'), 'یک');
});

test('clean', () => {
  assert.strictEqual(clean('<p>  سلام   دنيا ، </p>\n\n\n'), 'سلام دنیا،');
});

test('entities', () => {
  const found = entities('ایمیل a@b.co و https://a.com/x و ۰۹۱۲۳۴۵۶۷۸۹ و 2024-01-31 و #تست و @Sara');
  assert.deepStrictEqual(found.emails, ['a@b.co']);
  assert.deepStrictEqual(found.urls, ['https://a.com/x']);
  assert.deepStrictEqual(found.dates, ['2024-01-31']);
  assert.deepStrictEqual(found.hashtags, ['تست']);
  assert.deepStrictEqual(found.mentions, ['sara']);
});

test('words و sentences', () => {
  assert.deepStrictEqual(words('سلام دنیا، چطوری؟'), ['سلام', 'دنیا', 'چطوری']);
  assert.deepStrictEqual(sentences('یک. دو؟ سه'), ['یک.', 'دو؟', 'سه']);
});

test('stats', () => {
  const numbers = stats('سلام دنیا.\n\nبند دوم.');
  assert.strictEqual(numbers.paragraphs, 2);
  assert.strictEqual(numbers.sentences, 2);
  assert.ok(numbers.words >= 4);
});

test('summary و report', () => {
  assert.strictEqual(summary('یک. دو. سه', 1), 'یک.');
  const body = report('<p>سلام</p> a@b.co');
  assert.ok(body.includes('ایمیل: 1'));
  assert.ok(body.includes('واژه:'));
});
