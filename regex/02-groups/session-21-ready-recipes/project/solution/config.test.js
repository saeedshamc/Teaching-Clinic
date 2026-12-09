'use strict';

const assert = require('node:assert');
const test = require('node:test');
const { parseConfig, serializeConfig, getValue } = require('./config');

const SAMPLE = [
  '# top comment',
  'host = localhost',
  'port = 8080',
  'name = "my app"   # نام',
  '',
  'broken line',
].join('\n');

test('خواندن نمونه', () => {
  assert.deepStrictEqual(parseConfig(SAMPLE), {
    config: { host: 'localhost', port: '8080', name: '"my app"' },
    invalid: ['broken line'],
  });
});

test('کلید تکراری: آخرین برنده', () => {
  const { config } = parseConfig('a = 1\na = 2');
  assert.strictEqual(config.a, '2');
});

test('مساوی داخل مقدار', () => {
  const { config } = parseConfig('expr = a=b');
  assert.strictEqual(config.expr, 'a=b');
});

test('خط خالی و کامنت تنها', () => {
  assert.deepStrictEqual(parseConfig('# x\n\n   \n'), { config: {}, invalid: [] });
});

test('مقدار خالی', () => {
  assert.deepStrictEqual(parseConfig('k ='), { config: { k: '' }, invalid: [] });
});

test('نوشتن دوباره', () => {
  const { config } = parseConfig(SAMPLE);
  assert.strictEqual(serializeConfig(config), 'host = localhost\nport = 8080\nname = "my app"');
});

test('نوشتن کلید نادرست را رد می‌کند', () => {
  assert.strictEqual(serializeConfig({ 'bad key': '1', ok: '2' }), 'ok = 2');
});

test('خواندن مقدار', () => {
  assert.strictEqual(getValue(SAMPLE, 'host'), 'localhost');
  assert.strictEqual(getValue(SAMPLE, 'missing', 'none'), 'none');
});

test('رفت و برگشت', () => {
  const text = 'a = 1\nb = "x"';
  assert.strictEqual(serializeConfig(parseConfig(text).config), text);
});
