'use strict';

const test = require('node:test');
const assert = require('node:assert');

const { tokenize, buildIndex, search } = require('./searchindex');

const DOCS = [
  { id: 'd1', text: 'Regex is a powerful pattern language for text.' },
  { id: 'd2', text: 'Python and JavaScript both support regex patterns.' },
  { id: 'd3', text: 'A pattern language can match text fast.' },
];

test('توکنایزر نقطه و ویرگول را جدا می‌کند', () => {
  assert.deepStrictEqual(tokenize('Hello, world!'), ['hello', 'world']);
});

test('توکنایزر حرف فارسی و عدد را نگه می‌دارد', () => {
  assert.deepStrictEqual(tokenize('متن ۱۲ sample_text'), ['متن', '۱۲', 'sample_text']);
});

test('توکنایزر رشتهٔ بی‌کلمه', () => {
  assert.deepStrictEqual(tokenize('... !!!'), []);
});

test('نمایه موقعیت کلمه را دارد', () => {
  const index = buildIndex(DOCS);
  assert.deepStrictEqual(index.postings.regex, { d1: [0], d2: [5] });
});

test('کلمهٔ تکراری چند موقعیت دارد', () => {
  const index = buildIndex([{ id: 'x', text: 'go go go' }]);
  assert.deepStrictEqual(index.postings.go.x, [0, 1, 2]);
});

test('جست‌وجوی یک کلمه', () => {
  const index = buildIndex(DOCS);
  assert.deepStrictEqual(search(index, 'regex'), ['d1', 'd2']);
});

test('بزرگی حرف مهم نیست', () => {
  const index = buildIndex(DOCS);
  assert.deepStrictEqual(search(index, 'REGEX'), ['d1', 'd2']);
});

test('دو کلمه با AND', () => {
  const index = buildIndex(DOCS);
  assert.deepStrictEqual(search(index, 'regex python'), ['d2']);
});

test('کلمهٔ نبوده نتیجهٔ خالی', () => {
  const index = buildIndex(DOCS);
  assert.deepStrictEqual(search(index, 'regex cobol'), []);
});

test('نفی کلمه', () => {
  const index = buildIndex(DOCS);
  assert.deepStrictEqual(search(index, 'regex -python'), ['d1']);
});

test('نفی تنها همه را حذف‌شده نگه می‌دارد', () => {
  const index = buildIndex(DOCS);
  assert.deepStrictEqual(search(index, '-python'), ['d1', 'd3']);
});

test('عبارت دقیق', () => {
  const index = buildIndex(DOCS);
  assert.deepStrictEqual(search(index, '"pattern language"'), ['d1', 'd3']);
});

test('ترتیب برعکس عبارت تطابق ندارد', () => {
  const index = buildIndex(DOCS);
  assert.deepStrictEqual(search(index, '"language pattern"'), []);
});

test('عبارت با کلمه ترکیب می‌شود', () => {
  const index = buildIndex(DOCS);
  assert.deepStrictEqual(search(index, '"pattern language" fast'), ['d3']);
});

test('عبارت منفی', () => {
  const index = buildIndex(DOCS);
  assert.deepStrictEqual(search(index, 'regex -"pattern language"'), ['d2']);
});

test('عبارت با علائم نگارشی', () => {
  const index = buildIndex(DOCS);
  assert.deepStrictEqual(search(index, '"pattern language, fast"'), []);
  assert.deepStrictEqual(search(index, '"language for"'), ['d1']);
});

test('جست‌وجوی متن فارسی', () => {
  const index = buildIndex([{ id: 'p1', text: 'سلام دنیا' }, { id: 'p2', text: 'دنیای قشنگ' }]);
  assert.deepStrictEqual(search(index, 'سلام'), ['p1']);
  assert.deepStrictEqual(search(index, 'دنیا'), ['p1']);
});

test('پرس‌وجوی خالی همه را برمی‌گرداند', () => {
  const index = buildIndex(DOCS);
  assert.deepStrictEqual(search(index, ''), ['d1', 'd2', 'd3']);
});

test('نتیجه ترتیب سندها را نگه می‌دارد', () => {
  const index = buildIndex([{ id: 'b', text: 'same' }, { id: 'a', text: 'same' }]);
  assert.deepStrictEqual(search(index, 'same'), ['b', 'a']);
});
