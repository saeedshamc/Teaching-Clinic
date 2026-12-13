'use strict';

/** پروژهٔ ۰۲: پارس خط لاگ و پرس‌وجوی کوچک روی آن. */

const LINE = /^(\S+)\s+level=(\w+)\s+status=(\d{3})\s+msg="((?:\\.|[^"\\])*)"$/;
const TERM = /^(-)?([a-z][a-z0-9_]*)(~|>=|<=|=|>|<)(.+)$/;
const FIELDS = ['time', 'level', 'status', 'msg'];
const OPS = new Set(['~', '>=', '<=', '=', '>', '<']);

function parseLine(line) {
  const m = LINE.exec(String(line).trim());
  if (!m) throw new SyntaxError(`bad log line: ${line}`);
  return {
    time: m[1],
    level: m[2],
    status: Number(m[3]),
    msg: m[4].replace(/\\(["\\])/g, '$1'),
  };
}

function parseLog(text) {
  return String(text)
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.length > 0 && !line.startsWith('#'))
    .map(parseLine);
}

function compileTerm(text) {
  const m = TERM.exec(text);
  if (!m) throw new SyntaxError(`bad term: ${text}`);
  const [, negated, field, op, raw] = m;
  if (!FIELDS.includes(field)) throw new SyntaxError(`unknown field: ${field}`);
  if (!OPS.has(op)) throw new SyntaxError(`unknown operator: ${op}`);

  let check;
  if (op === '~') {
    let re;
    try {
      re = new RegExp(raw, 'i');
    } catch {
      throw new SyntaxError(`bad pattern: ${raw}`);
    }
    check = (value) => re.test(String(value));
  } else if (op === '=') {
    const want = raw.toLowerCase();
    check = (value) => String(value).toLowerCase() === want;
  } else {
    const want = Number(raw);
    if (!Number.isFinite(want)) throw new SyntaxError(`bad number: ${raw}`);
    check = (value) => {
      const got = Number(value);
      if (op === '>') return got > want;
      if (op === '<') return got < want;
      if (op === '>=') return got >= want;
      return got <= want;
    };
  }
  return negated ? (record) => !check(record[field]) : (record) => check(record[field]);
}

function compileQuery(query) {
  const terms = String(query).trim().split(/\s+/).filter(Boolean);
  if (terms.length === 0) throw new SyntaxError('empty query');
  const tests = terms.map(compileTerm);
  const fn = (record) => tests.every((test) => test(record));
  fn.terms = terms;
  return fn;
}

function search(records, query) {
  return records.filter(compileQuery(query));
}

if (require.main === module) {
  const log = [
    '2024-05-01T10:00:00Z level=info status=200 msg="started ok"',
    '2024-05-01T10:00:01Z level=error status=500 msg="db timeout after 3s"',
    '2024-05-01T10:00:02Z level=warn status=429 msg="rate limit, retry"',
    '2024-05-01T10:00:03Z level=error status=503 msg="cache miss timeout"',
  ].join('\n');
  const records = parseLog(log);
  console.log(`records=${records.length}`);
  for (const query of ['level=error', 'msg~timeout', 'status>=500', 'level=error -msg~cache', 'status<500']) {
    const hits = search(records, query);
    console.log(`${query.padEnd(24)} ${hits.length}  ${hits.map((r) => r.status).join(',')}`);
  }
  try {
    compileQuery('color=red');
  } catch (err) {
    console.log(`error → ${err.message}`);
  }
}

module.exports = { parseLine, parseLog, compileTerm, compileQuery, search, FIELDS };
