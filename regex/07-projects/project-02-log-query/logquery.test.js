'use strict';

const test = require('node:test');
const assert = require('node:assert');

const { parseLine, parseLog, compileQuery, search } = require('./logquery');

const LOG = [
  '2024-05-01T10:00:00Z level=info status=200 msg="started ok"',
  '2024-05-01T10:00:01Z level=error status=500 msg="db timeout after 3s"',
  '2024-05-01T10:00:02Z level=warn status=429 msg="rate limit, retry"',
  '2024-05-01T10:00:03Z level=error status=503 msg="cache miss timeout"',
].join('\n');

test('parseLine', () => {
  assert.deepStrictEqual(parseLine('2024-05-01T10:00:01Z level=error status=500 msg="db timeout"'), {
    time: '2024-05-01T10:00:01Z',
    level: 'error',
    status: 500,
    msg: 'db timeout',
  });
});

test('پیام با نقل‌قول فرار', () => {
  const record = parseLine('2024-05-01T10:00:00Z level=info status=200 msg="say \\"hi\\" now"');
  assert.strictEqual(record.msg, 'say "hi" now');
});

test('خط بد خطا می‌دهد', () => {
  assert.throws(() => parseLine('level=error status=500 msg="x"'), /bad log line/);
  assert.throws(() => parseLine('t level=error status=50 msg="x"'), /bad log line/);
});

test('parseLog خط خالی و کامنت را رد می‌کند', () => {
  const records = parseLog(`# note\n\n${LOG.split('\n')[0]}\n`);
  assert.strictEqual(records.length, 1);
});

test('پرس‌وجوی برابر', () => {
  assert.strictEqual(search(parseLog(LOG), 'level=error').length, 2);
  assert.strictEqual(search(parseLog(LOG), 'level=ERROR').length, 2);
});

test('پرس‌وجوی regex', () => {
  const hits = search(parseLog(LOG), 'msg~timeout');
  assert.deepStrictEqual(hits.map((r) => r.status), [500, 503]);
});

test('پرس‌وجوی عددی', () => {
  assert.deepStrictEqual(search(parseLog(LOG), 'status>=500').map((r) => r.status), [500, 503]);
  assert.deepStrictEqual(search(parseLog(LOG), 'status<429').map((r) => r.status), [200]);
});

test('نفی با خط تیره', () => {
  const hits = search(parseLog(LOG), 'level=error -msg~cache');
  assert.deepStrictEqual(hits.map((r) => r.status), [500]);
});

test('چند شرط با هم', () => {
  assert.strictEqual(search(parseLog(LOG), 'level~err status>501').length, 1);
});

test('خطای پرس‌وجو', () => {
  assert.throws(() => compileQuery(''), /empty query/);
  assert.throws(() => compileQuery('color=red'), /unknown field/);
  assert.throws(() => compileQuery('level'), /bad term/);
  assert.throws(() => compileQuery('status>=abc'), /bad number/);
  assert.throws(() => compileQuery('msg~['), /bad pattern/);
});

test('terms فهرست شرط‌ها را می‌دهد', () => {
  assert.deepStrictEqual(compileQuery('level=error status>500').terms, ['level=error', 'status>500']);
});
