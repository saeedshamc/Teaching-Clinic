'use strict';

const assert = require('node:assert');
const test = require('node:test');
const { ANSWERS, filterLines } = require('./solutions');

test('پاسخ الگوها درست است', () => {
  for (const a of ANSWERS) {
    const re = new RegExp(a.pattern, a.flags || '');
    for (const text of a.positives) {
      assert.strictEqual(re.test(text), true, `تمرین ${a.id}: «${text}»`);
    }
    for (const text of a.negatives) {
      assert.strictEqual(re.test(text), false, `تمرین ${a.id}: «${text}»`);
    }
  }
});

test('تمرین ۵: دو خط خالی، دو match', () => {
  const re = /^$/gm;
  assert.deepStrictEqual([...'a\n\nb\n\nc'.matchAll(re)].map((m) => m.index), [2, 5]);
});

test('تمرین ۸: فیلتر خطوط با پیشوند و پسوند', () => {
  const text = ['GET /a 200', 'GET /b 500', 'POST /c 200', 'GET /d 200;'].join('\n');
  assert.deepStrictEqual(filterLines(text, { prefix: 'GET ', suffix: '200' }), [
    { line: 1, text: 'GET /a 200' },
  ]);
  assert.deepStrictEqual(filterLines(text, { prefix: 'GET ', suffix: '200;' }), [
    { line: 4, text: 'GET /d 200;' },
  ]);
  assert.deepStrictEqual(filterLines(text, { prefix: 'POST' }), [
    { line: 3, text: 'POST /c 200' },
  ]);
});

test('تمرین ۸: پیشوند با متاکاراکتر به‌صورت متن رفتار می‌کند', () => {
  const text = 'a.b 1\naxb 2';
  assert.deepStrictEqual(filterLines(text, { prefix: 'a.b' }), [{ line: 1, text: 'a.b 1' }]);
});
