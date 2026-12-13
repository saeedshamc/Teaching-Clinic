'use strict';

const test = require('node:test');
const assert = require('node:assert');

const { render } = require('./template');

const data = {
  name: 'sara',
  user: { city: 'tehran', tags: ['a'] },
  admin: true,
  note: '  hi  ',
  html: '<b>&"</b>',
  zero: 0,
};

test('متغیر ساده', () => {
  assert.strictEqual(render('سلام {{name}}', data), 'سلام sara');
  assert.strictEqual(render('{{name}}{{name}}', data), 'sarasara');
});

test('فاصلهٔ داخل آکولاد', () => {
  assert.strictEqual(render('{{ name }}', data), 'sara');
  assert.strictEqual(render('{{name | upper }}', data), 'SARA');
});

test('مسیر نقطه‌دار', () => {
  assert.strictEqual(render('{{user.city}}', data), 'tehran');
});

test('فیلترها', () => {
  assert.strictEqual(render('{{name|upper}}', data), 'SARA');
  assert.strictEqual(render('{{name|upper|lower}}', data), 'sara');
  assert.strictEqual(render('{{note|trim|len}}', data), '2');
  assert.strictEqual(render('{{html|esc}}', data), '&lt;b&gt;&amp;&quot;&lt;/b&gt;');
});

test('شرط درست و نادرست', () => {
  assert.strictEqual(render('{{#if admin}}yes{{/if}}', data), 'yes');
  assert.strictEqual(render('{{#if missing}}yes{{/if}}', data), '');
});

test('شرط با else', () => {
  assert.strictEqual(render('{{#if admin}}yes{{else}}no{{/if}}', data), 'yes');
  assert.strictEqual(render('{{#if zero}}yes{{else}}no{{/if}}', data), 'no');
});

test('شرط تودرتو', () => {
  const tpl = '{{#if admin}}{{#if user}}inner{{else}}outer{{/if}}{{/if}}';
  assert.strictEqual(render(tpl, data), 'inner');
  assert.strictEqual(render(tpl, { admin: true, user: false }), 'outer');
  assert.strictEqual(render(tpl, { admin: false, user: true }), '');
});

test('کامنت چاپ نمی‌شود', () => {
  assert.strictEqual(render('a{{! note }}b', data), 'ab');
  assert.strictEqual(render('a{{! {{name}} }}b', data), 'ab');
});

test('کامنت بسته‌نشده خطا می‌دهد', () => {
  assert.throws(() => render('a{{! note', data), /unclosed comment/);
});

test('متغیر نبود خطا می‌دهد', () => {
  assert.throws(() => render('{{nope}}', data), /missing-variable: nope/);
  assert.throws(() => render('{{user.zip}}', data), /missing-variable/);
});

test('فیلتر ناشناخته خطا می‌دهد', () => {
  assert.throws(() => render('{{name|bogus}}', data), /unknown filter: bogus/);
});

test('بلوک بسته‌نشده خطا می‌دهد', () => {
  assert.throws(() => render('{{#if admin}}x', data), /unclosed if block/);
});

test('متن بدون تگ دست نمی‌خورد', () => {
  assert.strictEqual(render('a { b } c', data), 'a { b } c');
  assert.strictEqual(render('', data), '');
});

test('تکرار برای چند بلوک', () => {
  assert.strictEqual(render('{{#if admin}}1{{/if}}{{#if admin}}2{{/if}}', data), '12');
});
