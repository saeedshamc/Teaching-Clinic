'use strict';

const assert = require('node:assert');
const test = require('node:test');
const { CASES, matches, firstMatch, peekGroups, passwordOk } = require('./patterns');

test('مثال‌های مثبت', () => {
  for (const c of CASES) {
    for (const text of c.positives) {
      assert.strictEqual(matches(c, text), true, `${c.pattern} باید «${text}» را بگیرد`);
    }
  }
});

test('مثال‌های منفی', () => {
  for (const c of CASES) {
    for (const text of c.negatives) {
      assert.strictEqual(matches(c, text), false, `${c.pattern} نباید «${text}» را بگیرد`);
    }
  }
});

test('lookahead چیزی مصرف نمی‌کند', () => {
  assert.strictEqual(firstMatch(/\d+(?=px)/.source, '12px 34em'), '12');
  assert.strictEqual(firstMatch(/foo(?=bar)/.source, 'foobar'), 'foo');
  assert.strictEqual('abcabc'.replace(/(?=abc)/g, '-'), '-abc-abc');
});

test('lookahead منفی به رقم قبل برمی‌گردد', () => {
  assert.strictEqual(firstMatch(/\d+(?!px)/.source, '12px 34em'), '1');
  assert.strictEqual(firstMatch(/\d+(?![\dpx])/.source, '12px 34em'), '34');
});

test('گروه داخل lookahead پر می‌شود', () => {
  assert.deepStrictEqual(peekGroups(/(?=(\d+))\d/.source, '123'), { match: '1', groups: ['123'] });
});

test('چند lookahead یعنی AND', () => {
  assert.strictEqual(passwordOk('abc12345'), true);
  assert.strictEqual(passwordOk('abcdefgh'), false);
  assert.strictEqual(passwordOk('12345678'), false);
  assert.strictEqual(/^(?=.*a)(?=.*b).*$/.test('ba'), true);
});

test('نقطه و خط جدید در رمز', () => {
  assert.strictEqual(/^(?=.*[a-z])(?=.*\d).{8,}$/.test('abc12345\n'), false);
  assert.strictEqual(/^(?=.*[a-z])(?=.*\d)[\s\S]{8,}$/.test('abc12345\n'), true);
});

test('lookahead در انتهای رشته', () => {
  assert.strictEqual(/bar(?=$)/.test('bar'), true);
  assert.strictEqual(/bar(?=$)/.test('barx'), false);
});

test('lookahead بی‌مصرف در replace', () => {
  assert.strictEqual('aaa'.replace(/a(?=a)/g, '-'), '--a');
});
