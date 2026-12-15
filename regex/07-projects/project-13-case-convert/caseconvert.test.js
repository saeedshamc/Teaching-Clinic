'use strict';

const test = require('node:test');
const assert = require('node:assert');

const { splitWords, toCamel, toPascal, toSnake, toKebab, toConstant, convert } = require('./caseconvert');

test('کلمه‌ها از camel جدا می‌شوند', () => {
  assert.deepStrictEqual(splitWords('userName'), ['user', 'name']);
});

test('مخفف بزرگ', () => {
  assert.deepStrictEqual(splitWords('HTTPServer'), ['http', 'server']);
});

test('حرف آخر بزرگ', () => {
  assert.deepStrictEqual(splitWords('userID'), ['user', 'id']);
});

test('مخفف در میانه', () => {
  assert.deepStrictEqual(splitWords('getHTTPResponseCode'), ['get', 'http', 'response', 'code']);
});

test('جداکننده‌ها', () => {
  assert.deepStrictEqual(splitWords('parse_html5_document'), ['parse', 'html5', 'document']);
  assert.deepStrictEqual(splitWords('background-color'), ['background', 'color']);
  assert.deepStrictEqual(splitWords('some.value'), ['some', 'value']);
});

test('ثابت بزرگ', () => {
  assert.deepStrictEqual(splitWords('API_KEY'), ['api', 'key']);
});

test('فاصلهٔ اضافه و مخلوط', () => {
  assert.deepStrictEqual(splitWords('  my  mixed-Name '), ['my', 'mixed', 'name']);
});

test('رشتهٔ خالی', () => {
  assert.deepStrictEqual(splitWords(''), []);
  assert.strictEqual(toCamel(''), '');
});

test('camel', () => {
  assert.strictEqual(toCamel('user_name'), 'userName');
  assert.strictEqual(toCamel('HTTPServer'), 'httpServer');
});

test('Pascal', () => {
  assert.strictEqual(toPascal('user_name'), 'UserName');
  assert.strictEqual(toPascal('getHTTPResponseCode'), 'GetHttpResponseCode');
});

test('snake', () => {
  assert.strictEqual(toSnake('userName'), 'user_name');
  assert.strictEqual(toSnake('getHTTPResponseCode'), 'get_http_response_code');
});

test('kebab', () => {
  assert.strictEqual(toKebab('backgroundColor'), 'background-color');
});

test('constant', () => {
  assert.strictEqual(toConstant('maxRetryCount'), 'MAX_RETRY_COUNT');
});

test('convert با نام سبک', () => {
  assert.strictEqual(convert('getHTTPResponseCode', 'snake'), 'get_http_response_code');
  assert.strictEqual(convert('getHTTPResponseCode', 'KEBAB'), 'get-http-response-code');
});

test('سبک ناشناس خطا می‌دهد', () => {
  assert.throws(() => convert('x', 'title'), /unknown style: title/);
});

test('نام‌های تک‌کلمه', () => {
  assert.strictEqual(toSnake('name'), 'name');
  assert.strictEqual(toPascal('name'), 'Name');
  assert.strictEqual(toConstant('name'), 'NAME');
});

test('اعداد در کلمه می‌مانند', () => {
  assert.strictEqual(toSnake('parseHTML5Document'), 'parse_html5_document');
  assert.strictEqual(toCamel('v2_api'), 'v2Api');
});

test('تبدیل دوطرفه camel و snake', () => {
  const original = 'maxRetryCount';
  assert.strictEqual(toCamel(toSnake(original)), original);
});
