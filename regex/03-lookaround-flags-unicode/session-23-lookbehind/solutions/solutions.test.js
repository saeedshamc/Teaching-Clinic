'use strict';

const test = require('node:test');
const assert = require('node:assert');

const {
  afterPx,
  notAfterPx,
  amountAfterSign,
  dashBetweenDigits,
  positionBetween,
  thousands,
  wordsAfterSpace,
  versionAfterAt,
} = require('./solutions');

test('afterPx', () => {
  assert.strictEqual(afterPx('12px34'), '34');
  assert.strictEqual(afterPx('34px'), null);
});

test('notAfterPx', () => {
  assert.strictEqual(notAfterPx('12px34'), '12');
  // تله: موتور به عقب می‌رود، پس '3' قبل '4' نیست.
  assert.strictEqual(notAfterPx('px34'), '4');
  assert.strictEqual(notAfterPx('px'), null);
});

test('amountAfterSign', () => {
  assert.strictEqual(amountAfterSign('$12.50'), '12.50');
  assert.strictEqual(amountAfterSign('€7'), '7');
  assert.strictEqual(amountAfterSign('12.50$'), null);
});

test('dashBetweenDigits', () => {
  assert.strictEqual(dashBetweenDigits('2024-01-02'), true);
  assert.strictEqual(dashBetweenDigits('2024- 01'), false);
  assert.strictEqual(dashBetweenDigits('-01'), false);
});

test('positionBetween', () => {
  assert.deepStrictEqual(positionBetween('a1'), { index: 1, length: 0 });
  assert.strictEqual(positionBetween('ab'), null);
});

test('thousands', () => {
  assert.strictEqual(thousands('1234567'), '1,234,567');
  assert.strictEqual(thousands('123'), '123');
  assert.strictEqual(thousands(''), '');
});

test('wordsAfterSpace', () => {
  assert.deepStrictEqual(wordsAfterSpace('ab cd ef'), ['cd', 'ef']);
  assert.deepStrictEqual(wordsAfterSpace('ab'), []);
});

test('versionAfterAt', () => {
  assert.strictEqual(versionAfterAt('pkg@1.2.3'), '1.2.3');
  assert.strictEqual(versionAfterAt('pkg@1.2'), null);
});
