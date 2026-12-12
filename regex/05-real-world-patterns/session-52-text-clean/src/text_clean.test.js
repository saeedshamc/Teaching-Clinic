'use strict';

const test = require('node:test');
const assert = require('node:assert');

const {
  stripTags,
  stripAllTags,
  collapseSpaces,
  stripDiacritics,
  stripControls,
  toPersianChars,
  persianToLatin,
  latinToPersian,
  extractDigits,
  extractPersianDigits,
  mentions,
  hashtags,
  fixPunctuation,
  clean,
} = require('./text_clean');

test('stripTags', () => {
  assert.strictEqual(stripTags('<b>bold</b> text'), ' bold  text');
  assert.strictEqual(stripTags('a < b'), 'a < b');
});

test('stripAllTags روی ویژگی با >', () => {
  assert.strictEqual(stripTags('<a title="x > y">link</a>'), ' link ');
  assert.strictEqual(stripAllTags('<a title="x > y">link</a>'), '  y">link ');
});

test('collapseSpaces', () => {
  assert.strictEqual(collapseSpaces('  a   b \t c  '), 'a b c');
  assert.strictEqual(collapseSpaces('a\n\n\n\nb'), 'a\n\nb');
});

test('stripDiacritics', () => {
  assert.strictEqual(stripDiacritics('كِتَابٌ'), 'كتاب');
});

test('stripControls', () => {
  assert.strictEqual(stripControls('a\u0001b\u0007c'), 'abc');
});

test('toPersianChars', () => {
  assert.strictEqual(toPersianChars('يك هة'), 'یک هه');
});

test('تبدیل ارقام', () => {
  assert.strictEqual(persianToLatin('۱۲۳'), '123');
  assert.strictEqual(latinToPersian('123'), '۱۲۳');
  assert.deepStrictEqual(extractDigits('۱۲۳ و 456'), ['456']);
  assert.deepStrictEqual(extractPersianDigits('۱۲۳ و 456'), ['۱۲۳']);
});

test('mentions و hashtags', () => {
  assert.deepStrictEqual(mentions('سلام @Ali_1 و @sara'), ['ali_1', 'sara']);
  assert.deepStrictEqual(hashtags('تست #regex و #متن_فارسی'), ['regex', 'متن_فارسی']);
});

test('fixPunctuation', () => {
  assert.strictEqual(fixPunctuation('سلام ، دنیا !'), 'سلام، دنیا!');
});

test('clean', () => {
  assert.strictEqual(clean('<p>  سلام   دنیا </p>\n\n\n'), 'سلام دنیا');
});
