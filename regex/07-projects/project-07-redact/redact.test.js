'use strict';

const test = require('node:test');
const assert = require('node:assert');

const { redact, audit } = require('./redact');

test('پنهان‌سازی ایمیل', () => {
  assert.strictEqual(redact('mail ali.reza@gmail.com now'), 'mail [EMAIL] now');
});

test('ایمیل با زیردامنه', () => {
  assert.strictEqual(redact('a@mail.corp.example'), '[EMAIL]');
});

test('متن بی‌ایمیل دست نمی‌خورد', () => {
  assert.strictEqual(redact('no at sign here'), 'no at sign here');
  assert.strictEqual(redact('bad@ host'), 'bad@ host');
});

test('موبایل با صفر اول', () => {
  assert.strictEqual(redact('call 09121234567 now'), 'call [PHONE] now');
});

test('موبایل با کد کشور', () => {
  assert.strictEqual(redact('call +989121234567 now'), 'call [PHONE] now');
});

test('شمارهٔ بلندتر موبایل نیست', () => {
  assert.strictEqual(redact('code 99121234567'), 'code 99121234567');
});

test('کارت با خط تیره', () => {
  assert.strictEqual(redact('card 6037-9911-2345-6789 paid'), 'card [CARD] paid');
});

test('کارت با فاصله', () => {
  assert.strictEqual(redact('card 6037 9911 2345 6789 paid'), 'card [CARD] paid');
});

test('کارت بدون جداکننده', () => {
  assert.strictEqual(redact('card 6037991123456789 paid'), 'card [CARD] paid');
});

test('عدد بلندتر کارت نیست', () => {
  assert.strictEqual(redact('order 12345678901234567890'), 'order 12345678901234567890');
});

test('چند مورد در یک متن', () => {
  const input = 'a@b.co 09121234567 6037-9911-2345-6789';
  assert.strictEqual(redact(input), '[EMAIL] [PHONE] [CARD]');
});

test('جایگزین سفارشی', () => {
  assert.strictEqual(redact('a@b.co', { placeholder: '***' }), '***');
});

test('audit شمارش می‌کند', () => {
  const input = 'a@b.co c@d.co 09121234567 6037-9911-2345-6789';
  const result = audit(input);
  assert.deepStrictEqual(result.counts, { email: 2, phone: 1, card: 1 });
  assert.deepStrictEqual(result.found.email, ['a@b.co', 'c@d.co']);
});

test('audit روی متن تمیز صفر می‌دهد', () => {
  const result = audit('nothing sensitive');
  assert.deepStrictEqual(result.counts, { email: 0, phone: 0, card: 0 });
});

test('ورودی غیررشته‌ای تبدیل می‌شود', () => {
  assert.strictEqual(redact(12345), '12345');
});
