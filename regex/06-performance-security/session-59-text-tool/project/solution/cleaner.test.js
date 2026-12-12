'use strict';

const test = require('node:test');
const assert = require('node:assert');

const { analyze, pipeline, redactEmails, topWords, excerpt } = require('../../solutions/solutions');

const RAW = '<h2> يك عنوان </h2>\n<p>متن  اصلي با a@b.co و https://a.com/x.</p>\n<p>متن دوم #تست</p>';

test('تحلیل کامل', () => {
  const result = analyze(RAW);
  assert.strictEqual(result.entities.emails[0], 'a@b.co');
  // نقطهٔ پایان جمله به نشانی می‌چسبد؛ الگو آن را از عنوان جدا نمی‌کند.
  assert.strictEqual(result.entities.urls[0], 'https://a.com/x.');
  assert.strictEqual(result.entities.hashtags[0], 'تست');
});

test('نسخهٔ ایمن', () => {
  const result = analyze(RAW);
  assert.ok(!result.safe.includes('a@b.co'));
  assert.ok(result.safe.includes('[ایمیل]'));
  assert.ok(result.safe.includes('[نشانی]'));
});

test('پاک‌سازی حروف عربی', () => {
  assert.ok(!analyze('<p>يك كتاب</p>').clean.includes('ي'));
  assert.ok(analyze('<p>يك كتاب</p>').clean.includes('یک'));
});

test('آمار مثبت', () => {
  const numbers = analyze(RAW).stats;
  assert.ok(numbers.words > 0);
  assert.ok(numbers.chars > numbers.words);
});

test('پیش‌نمایش', () => {
  assert.ok(excerpt(RAW, 10).endsWith('…'));
});

test('مرحله‌ها و واژه‌ها', () => {
  assert.strictEqual(pipeline('<b>الف</b>'), 'الف');
  assert.deepStrictEqual(topWords('تست تست'), [{ word: 'تست', count: 2 }]);
  assert.strictEqual(redactEmails('a@b.co'), '[ایمیل]');
});
