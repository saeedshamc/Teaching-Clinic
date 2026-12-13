'use strict';

/** کتابخانهٔ الگو با API کوچک — پاسخ پروژهٔ جلسهٔ ۶۰. */

const EMAIL = /^[A-Za-z0-9._%+-]+@(?:[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?\.)+[A-Za-z]{2,}$/;
const OCTET = '(?:25[0-5]|2[0-4]\\d|1\\d{2}|[1-9]?\\d)';

const DEFAULTS = [
  {
    id: 'email',
    pattern: EMAIL,
    description: 'ایمیل',
    good: ['a@b.co', 'x.y+z@sub.example.com'],
    bad: ['a@b', 'a@b..com', '@b.co'],
  },
  {
    id: 'slug',
    pattern: /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
    description: 'نامک',
    good: ['regex-course', 'a1'],
    bad: ['Regex-Course', '-a', 'a--b'],
  },
  {
    id: 'ipv4',
    pattern: new RegExp(`^${OCTET}(?:\\.${OCTET}){3}$`),
    description: 'IPv4',
    good: ['192.168.1.1', '0.0.0.0'],
    bad: ['256.1.1.1', '1.2.3'],
  },
  {
    id: 'pin',
    pattern: /^\d{4}$/,
    description: 'چهار رقم',
    good: ['1234'],
    bad: ['123', '12a4'],
  },
];

const MAX_LENGTH = 1024;

function checkEntry(entry) {
  if (!entry || typeof entry !== 'object') return 'invalid-entry';
  if (typeof entry.id !== 'string' || !entry.id) return 'invalid-entry';
  if (!(entry.pattern instanceof RegExp)) return 'invalid-entry';
  if (typeof entry.description !== 'string' || !entry.description) return 'invalid-entry';
  if (!Array.isArray(entry.good) || !entry.good.length) return 'invalid-entry';
  if (!Array.isArray(entry.bad) || !entry.bad.length) return 'invalid-entry';
  if (entry.good.some((value) => !entry.pattern.test(value))) return 'examples-fail';
  if (entry.bad.some((value) => entry.pattern.test(value))) return 'examples-fail';
  return '';
}

function createBook(seed = DEFAULTS) {
  let entries = seed.map((entry) => ({ ...entry }));

  function find(id) {
    return entries.find((entry) => entry.id === id) || null;
  }

  function add(entry) {
    const problem = checkEntry(entry);
    if (problem) return { ok: false, reason: problem };
    if (find(entry.id)) return { ok: false, reason: 'duplicate-id' };
    entries = [...entries, { ...entry }];
    return { ok: true };
  }

  function remove(id) {
    const before = entries.length;
    entries = entries.filter((entry) => entry.id !== id);
    return before !== entries.length;
  }

  function has(id) {
    return find(id) !== null;
  }

  function ids() {
    return entries.map((entry) => entry.id);
  }

  function validate(id, value) {
    const entry = find(id);
    if (!entry) return { ok: false, reason: 'unknown-pattern' };
    const raw = String(value ?? '');
    if (raw.length > MAX_LENGTH) return { ok: false, reason: 'too-long' };
    const ok = entry.pattern.test(raw);
    return { ok, reason: ok ? '' : 'format' };
  }

  function validateMany(values) {
    return Object.fromEntries(Object.entries(values).map(([id, value]) => [id, validate(id, value)]));
  }

  function health() {
    const failing = entries.filter((entry) => checkEntry(entry) !== '').map((entry) => entry.id);
    return { total: entries.length, ok: failing.length === 0, failing };
  }

  function docs() {
    const lines = ['| id | description | pattern | sample |', '| --- | --- | --- | --- |'];
    for (const entry of entries) {
      if (checkEntry(entry)) continue;
      const source = entry.pattern.source.replace(/\|/g, '\\|');
      lines.push(`| \`${entry.id}\` | ${entry.description} | \`${source}\` | \`${entry.good[0]}\` |`);
    }
    return lines.join('\n');
  }

  return { add, remove, has, ids, validate, validateMany, health, docs, find };
}

module.exports = { createBook, DEFAULTS, MAX_LENGTH };
