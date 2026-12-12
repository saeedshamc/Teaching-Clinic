'use strict';

const test = require('node:test');
const assert = require('node:assert');

const { parseNginx, parseSyslog, levelOf, summarize } = require('./log_parse');

const COMBINED =
  '127.0.0.1 - - [10/Oct/2024:13:55:36 +0330] "GET /index.html HTTP/1.1" 200 1043 "-" "Mozilla/5.0"';
const COMMON = '10.0.0.5 - - [10/Oct/2024:13:55:36 +0330] "POST /api/login HTTP/1.1" 401 -';

test('خط combined', () => {
  const entry = parseNginx(COMBINED);
  assert.strictEqual(entry.ip, '127.0.0.1');
  assert.strictEqual(entry.method, 'GET');
  assert.strictEqual(entry.path, '/index.html');
  assert.strictEqual(entry.version, '1.1');
  assert.strictEqual(entry.status, 200);
  assert.strictEqual(entry.bytes, 1043);
  assert.strictEqual(entry.agent, 'Mozilla/5.0');
  assert.strictEqual(entry.ok, true);
});

test('خط بدون referer و agent', () => {
  const entry = parseNginx(COMMON);
  assert.strictEqual(entry.status, 401);
  assert.strictEqual(entry.bytes, 0);
  assert.strictEqual(entry.agent, '');
  assert.strictEqual(entry.ok, false);
});

test('خط نامعتبر', () => {
  for (const line of ['', 'hello world', '1.2.3.4 - - "GET / HTTP/1.1" 200 1']) {
    assert.strictEqual(parseNginx(line), null, line);
  }
});

test('خط بدون بخش نسخه', () => {
  const entry = parseNginx('1.2.3.4 - - [x] "GET /a" 200 5');
  assert.strictEqual(entry.version, '');
  assert.strictEqual(entry.path, '/a');
});

test('HTTP بدون شمارهٔ نسخه رد می‌شود', () => {
  assert.strictEqual(parseNginx('1.2.3.4 - - [x] "GET /a HTTP" 200 5'), null);
});

test('path با فاصله رد می‌شود', () => {
  assert.strictEqual(parseNginx('1.2.3.4 - - [x] "GET /a b HTTP/1.1" 200 5'), null);
});

test('syslog', () => {
  const entry = parseSyslog('Oct 10 13:55:36 web1 nginx[1234]: ERROR upstream timeout');
  assert.strictEqual(entry.host, 'web1');
  assert.strictEqual(entry.program, 'nginx');
  assert.strictEqual(entry.pid, 1234);
  assert.strictEqual(entry.level, 'ERROR');
  assert.strictEqual(entry.message, 'ERROR upstream timeout');
});

test('syslog بدون pid', () => {
  const entry = parseSyslog('Oct 10 13:55:36 web1 cron: INFO job done');
  assert.strictEqual(entry.pid, null);
  assert.strictEqual(entry.program, 'cron');
  assert.strictEqual(entry.level, 'INFO');
});

test('levelOf', () => {
  assert.strictEqual(levelOf('WARN disk almost full'), 'WARN');
  assert.strictEqual(levelOf('all good'), '');
});

test('summarize', () => {
  assert.deepStrictEqual(
    summarize([COMBINED, COMMON, 'garbage', '10.0.0.6 - - [x] "GET / HTTP/1.1" 500 0']),
    { total: 4, ok: 1, clientError: 1, serverError: 1, unparsed: 1 },
  );
});
