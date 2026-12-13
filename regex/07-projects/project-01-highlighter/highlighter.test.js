'use strict';

const test = require('node:test');
const assert = require('node:assert');

const { tokenize, highlight, summary } = require('./highlighter');

const kinds = (code) => tokenize(code).filter((t) => t.type !== 'space').map((t) => `${t.type}:${t.value}`);

test('توالی توکن‌ها', () => {
  assert.deepStrictEqual(kinds('let x = 42 # note'), [
    'keyword:let',
    'identifier:x',
    'operator:=' ,
    'number:42',
    'comment:# note',
  ]);
});

test('کلمهٔ کلیدی فقط با مرز کامل', () => {
  const first = kinds('iffy')[0];
  assert.strictEqual(first, 'identifier:iffy');
  assert.strictEqual(kinds('if (x)')[0], 'keyword:if');
});

test('رشتهٔ فرار‌دار یک توکن است', () => {
  const tokens = tokenize('"a \\"b\\" c"');
  assert.deepStrictEqual(tokens, [{ type: 'string', value: '"a \\"b\\" c"', start: 0 }]);
});

test('رشتهٔ بسته‌نشده خطا می‌دهد', () => {
  assert.throws(() => tokenize('x = "abc'), SyntaxError);
});

test('نویسهٔ ناشناخته خطا می‌دهد', () => {
  assert.throws(() => tokenize('x @ y'), /unexpected character/);
});

test('موقعیت‌ها پیوسته‌اند', () => {
  const code = 'fn add(a, b) { return a + b }';
  let expected = 0;
  for (const token of tokenize(code)) {
    assert.strictEqual(token.start, expected);
    expected += token.value.length;
  }
  assert.strictEqual(expected, code.length);
});

test('رنگ در حالت بی‌رنگ چیزی اضافه نمی‌کند', () => {
  const code = 'let n = 1';
  assert.strictEqual(highlight(code), code);
});

test('رنگ با کد ANSI می‌آید', () => {
  assert.strictEqual(highlight('let', { color: true }), '\x1b[36mlet\x1b[0m');
});

test('شمارش', () => {
  assert.deepStrictEqual(summary('let a = 1 + 2'), { keyword: 1, identifier: 1, operator: 2, number: 2 });
});
