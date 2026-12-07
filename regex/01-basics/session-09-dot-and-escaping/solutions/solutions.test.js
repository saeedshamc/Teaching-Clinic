'use strict';

const assert = require('node:assert');
const test = require('node:test');
const { ANSWERS, findBlocks, textToPattern } = require('./solutions');

test('پاسخ الگوها درست است', () => {
  for (const a of ANSWERS) {
    const re = new RegExp(a.pattern);
    for (const text of a.positives) {
      assert.strictEqual(re.test(text), true, `تمرین ${a.id}: ${JSON.stringify(text)}`);
    }
    for (const text of a.negatives) {
      assert.strictEqual(re.test(text), false, `تمرین ${a.id}: ${JSON.stringify(text)}`);
    }
  }
});

test('پاسخ ۷: متن چندخطی متنی می‌شود', () => {
  const text = 'خط اول [x]\nخط دوم (y)';
  const pattern = textToPattern(text);
  assert.strictEqual(new RegExp(pattern).test(text), true);
  assert.strictEqual(new RegExp(pattern).test('خط اول [x]\nخط دوم (z)'), false);
});

test('پاسخ ۸: بلوک چندخطی و شمارهٔ خط', () => {
  const text = 'مقدمه\nBEGIN\nمحتوا\nEND\nمیان\nBEGIN\nمحتوا\nEND';
  assert.deepStrictEqual(findBlocks(text, 'BEGIN\nمحتوا\nEND'), [
    { index: 6, line: 2 },
    { index: 27, line: 6 },
  ]);
});

test('پاسخ ۸: بلوک ناموجود و بلوک خالی', () => {
  assert.deepStrictEqual(findBlocks('متن ساده', 'BEGIN\nEND'), []);
  assert.deepStrictEqual(findBlocks('هر متن', ''), []);
});
