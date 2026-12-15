'use strict';

const test = require('node:test');
const assert = require('node:assert');

const { splitSql } = require('./sqlsplit');

test('دو دستور ساده', () => {
  assert.deepStrictEqual(splitSql('SELECT 1; SELECT 2;'), ['SELECT 1', 'SELECT 2']);
});

test('دستور بی‌سمی‌کالن آخر', () => {
  assert.deepStrictEqual(splitSql('SELECT 1; SELECT 2'), ['SELECT 1', 'SELECT 2']);
});

test('سمی‌کالن داخل رشته', () => {
  assert.deepStrictEqual(splitSql("SELECT 'a;b'; SELECT 2"), ["SELECT 'a;b'", 'SELECT 2']);
});

test('نقل‌قول تکراری در رشته', () => {
  assert.deepStrictEqual(splitSql("SELECT 'it''s; ok'; SELECT 2"), ["SELECT 'it''s; ok'", 'SELECT 2']);
});

test('سمی‌کالن داخل شناسهٔ نقل‌قول‌دار', () => {
  assert.deepStrictEqual(splitSql('SELECT "a;b" FROM t; SELECT 2'), ['SELECT "a;b" FROM t', 'SELECT 2']);
});

test('کامنت خطی با سمی‌کالن', () => {
  assert.deepStrictEqual(splitSql('-- a;b\nSELECT 1; SELECT 2'), ['-- a;b\nSELECT 1', 'SELECT 2']);
});

test('کامنت بلوکی با سمی‌کالن', () => {
  assert.deepStrictEqual(splitSql('/* a;b */ SELECT 1; SELECT 2'), ['/* a;b */ SELECT 1', 'SELECT 2']);
});

test('دلار تک‌تگ', () => {
  const sql = 'SELECT $$a;b$$; SELECT 2';
  assert.deepStrictEqual(splitSql(sql), ['SELECT $$a;b$$', 'SELECT 2']);
});

test('دلار با تگ نام‌دار', () => {
  const sql = 'CREATE FUNCTION f() AS $fn$ BEGIN PERFORM 1; END; $fn$; SELECT 2';
  assert.deepStrictEqual(splitSql(sql), ['CREATE FUNCTION f() AS $fn$ BEGIN PERFORM 1; END; $fn$', 'SELECT 2']);
});

test('تگ دلار متفاوت بسته نمی‌شود', () => {
  const sql = 'SELECT $a$x;y$a$; SELECT 2';
  assert.deepStrictEqual(splitSql(sql), ['SELECT $a$x;y$a$', 'SELECT 2']);
});

test('سمی‌کالن تنها و خالی نادیده گرفته می‌شود', () => {
  assert.deepStrictEqual(splitSql(';;  ;\n; SELECT 1;; '), ['SELECT 1']);
});

test('ورودی خالی', () => {
  assert.deepStrictEqual(splitSql(''), []);
  assert.deepStrictEqual(splitSql('   \n-- only comment'), ['-- only comment']);
});

test('فاصلهٔ دور دستور حذف می‌شود', () => {
  assert.deepStrictEqual(splitSql('  SELECT 1  ;\n  SELECT 2  '), ['SELECT 1', 'SELECT 2']);
});

test('دلار بدون جفت بسته', () => {
  assert.deepStrictEqual(splitSql('SELECT $x$ a; b'), ['SELECT $x$ a', 'b']);
});

test('نام ستون با $', () => {
  assert.deepStrictEqual(splitSql('SELECT a$b FROM t; SELECT 2'), ['SELECT a$b FROM t', 'SELECT 2']);
});

test('چند دستور در چند خط', () => {
  const sql = 'BEGIN;\nUPDATE t SET a = 1;\nCOMMIT;';
  assert.deepStrictEqual(splitSql(sql), ['BEGIN', 'UPDATE t SET a = 1', 'COMMIT']);
});
