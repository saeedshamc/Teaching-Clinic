'use strict';

const assert = require('node:assert');
const test = require('node:test');
const {
  optionalDigits,
  atLeastTwo,
  repeatAbGroup,
  emptyLoopOk,
  errorKind,
  greedyVsLazy,
  validPrice,
  validPriceLoose,
} = require('./solutions');

test('صفر تا دو رقم', () => {
  assert.strictEqual(optionalDigits(''), true);
  assert.strictEqual(optionalDigits('42'), true);
  assert.strictEqual(optionalDigits('123'), false);
});

test('دست‌کم دو a', () => {
  assert.strictEqual(atLeastTwo('aa'), true);
  assert.strictEqual(atLeastTwo('a'), false);
});

test('گروه ab صفر تا دو بار', () => {
  assert.strictEqual(repeatAbGroup(''), true);
  assert.strictEqual(repeatAbGroup('abab'), true);
  assert.strictEqual(repeatAbGroup('ababab'), false);
});

test('حلقهٔ تهی‌پذیر امن است', () => {
  assert.strictEqual(emptyLoopOk('aaa'), true);
  assert.strictEqual(emptyLoopOk('b'), false);
});

test('دستهٔ خطا', () => {
  assert.strictEqual(errorKind('a{2,1}'), 'order');
  assert.strictEqual(errorKind('a**'), 'repeat');
  assert.strictEqual(errorKind('a{1,2}{3}'), 'repeat');
  assert.strictEqual(errorKind('a{1,2}'), null);
});

test('حریص و تنبل', () => {
  assert.deepStrictEqual(greedyVsLazy('aaaa'), { greedy: 'aaa', lazy: 'aa' });
  assert.deepStrictEqual(greedyVsLazy('aa'), { greedy: 'aa', lazy: 'aa' });
});

test('قیمت با یک یا دو رقم اعشار', () => {
  assert.strictEqual(validPrice('1.5'), true);
  assert.strictEqual(validPrice('1.25'), true);
  assert.strictEqual(validPrice('7'), true);
  assert.strictEqual(validPrice('1.'), false);
  assert.strictEqual(validPrice('1.234'), false);
});

test('{0,2} نقطهٔ تنها را قبول می‌کند', () => {
  assert.strictEqual(validPriceLoose('1.'), true);
  assert.strictEqual(validPrice('1.'), false);
});
