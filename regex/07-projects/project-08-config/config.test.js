'use strict';

const test = require('node:test');
const assert = require('node:assert');

const { parseConfig, cleanValue } = require('./config');

test('کلید-مقدار ساده', () => {
  const { data, errors } = parseConfig('name = demo\nport: 5432');
  assert.deepStrictEqual(data, { default: { name: 'demo', port: '5432' } });
  assert.deepStrictEqual(errors, []);
});

test('بخش‌ها', () => {
  const { data } = parseConfig('[db]\nhost = localhost\n[app]\nmode = fast');
  assert.deepStrictEqual(data, {
    default: {},
    db: { host: 'localhost' },
    app: { mode: 'fast' },
  });
});

test('کامنت کامل و خالی نادیده گرفته می‌شود', () => {
  const { data, errors } = parseConfig('; note\n# other\n\nkey = 1');
  assert.deepStrictEqual(data.default, { key: '1' });
  assert.deepStrictEqual(errors, []);
});

test('کامنت درون‌خطی از مقدار بی‌نقل‌قول حذف می‌شود', () => {
  assert.deepStrictEqual(cleanValue('demo ; inline'), { value: 'demo' });
  assert.deepStrictEqual(cleanValue('demo # hash'), { value: 'demo' });
});

test('کاراکتر # داخل نقل‌قول می‌ماند', () => {
  assert.deepStrictEqual(cleanValue('"a # b"'), { value: 'a # b' });
});

test('escape در نقل‌قول دوگانه', () => {
  assert.deepStrictEqual(cleanValue('"hello\\nworld\\t!"'), { value: 'hello\nworld\t!' });
  assert.deepStrictEqual(cleanValue('"say \\"hi\\""'), { value: 'say "hi"' });
});

test('نقل‌قول تک بسته متن خام است', () => {
  assert.deepStrictEqual(cleanValue("'a\\nb'"), { value: 'a\\nb' });
});

test('نقل‌قول باز خطا می‌دهد', () => {
  assert.deepStrictEqual(cleanValue('"open'), { error: 'unterminated quote' });
  assert.deepStrictEqual(cleanValue("'open"), { error: 'unterminated quote' });
});

test('خطای خط شماره دارد', () => {
  const { errors } = parseConfig('a = 1\nnot a pair\n[broken\nb = "open');
  assert.deepStrictEqual(errors, [
    { line: 2, message: 'bad line' },
    { line: 3, message: 'bad section header' },
    { line: 4, message: 'unterminated quote' },
  ]);
});

test('خط بد بخش را خراب نمی‌کند', () => {
  const { data } = parseConfig('[db]\nhost = x\nbad line\nport = 5');
  assert.deepStrictEqual(data.db, { host: 'x', port: '5' });
});

test('کلید تکراری مقدار آخر را می‌گیرد', () => {
  const { data } = parseConfig('mode = a\nmode = b');
  assert.strictEqual(data.default.mode, 'b');
});

test('درج از همان بخش', () => {
  const { data } = parseConfig('[db]\nhost = localhost\nport = 5432\ndsn = ${host}:${port}');
  assert.strictEqual(data.db.dsn, 'localhost:5432');
});

test('درج از بخش default', () => {
  const { data } = parseConfig('name = demo\n[db]\ndsn = app_${name}');
  assert.strictEqual(data.db.dsn, 'app_demo');
});

test('متغیر ناشناس دست‌نخورده می‌ماند', () => {
  const { data } = parseConfig('[db]\ndsn = ${missing}/x');
  assert.strictEqual(data.db.dsn, '${missing}/x');
});

test('درج را می‌توان خاموش کرد', () => {
  const { data } = parseConfig('[db]\nhost = h\ndsn = ${host}', { interpolate: false });
  assert.strictEqual(data.db.dsn, '${host}');
});

test('ارزش بخش داخل نقل‌قول درج می‌شود', () => {
  const { data } = parseConfig('name = demo\n[db]\nhost = localhost\nurl = "pg://${host}/${name}"');
  assert.strictEqual(data.db.url, 'pg://localhost/demo');
});
