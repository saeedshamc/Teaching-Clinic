'use strict';

const assert = require('node:assert');
const test = require('node:test');
const { ANSWERS, findWholeWord } = require('./solutions');

test('پاسخ الگوها درست است', () => {
  for (const a of ANSWERS) {
    const re = new RegExp(a.pattern);
    for (const text of a.positives) {
      assert.strictEqual(re.test(text), true, `تمرین ${a.id}: «${text}»`);
    }
    for (const text of a.negatives) {
      assert.strictEqual(re.test(text), false, `تمرین ${a.id}: «${text}»`);
    }
  }
});

test('تمرین ۶: TODO فقط در ابتدای خط یا بعد از فاصله', () => {
  const re = /(^| )TODO\b/;
  assert.strictEqual(re.test('TODO: first'), true);
  assert.strictEqual(re.test('todo TODO: later'), true);
  assert.strictEqual(re.test('myTODO'), false);
});

test('پاسخ ۸: کلمهٔ لاتین', () => {
  const result = findWholeWord('a cat and concatenate', 'cat');
  assert.strictEqual(result.supported, true);
  assert.deepStrictEqual(result.hits, [{ index: 2, value: 'cat' }]);
});

test('پاسخ ۸: کلمهٔ فارسی در JS پشتیبانی نمی‌شود', () => {
  const result = findWholeWord('سلام دنیا', 'سلام');
  assert.strictEqual(result.supported, false);
  assert.deepStrictEqual(result.hits, []);
  assert.match(result.reason, /\\b/);
});

test('پاسخ ۸: کلمهٔ خالی', () => {
  assert.deepStrictEqual(findWholeWord('هر متنی', ''), { supported: true, hits: [], reason: '' });
});
