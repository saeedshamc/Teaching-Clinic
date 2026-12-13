'use strict';

/** جلسهٔ ۶۰ — پاسخ تمرین‌ها: گسترش کتابخانهٔ الگو. */

function isValidEntry(entry) {
  return Boolean(
    entry &&
      typeof entry.id === 'string' &&
      entry.id.length > 0 &&
      entry.pattern instanceof RegExp &&
      Array.isArray(entry.good) &&
      Array.isArray(entry.bad) &&
      entry.good.length > 0 &&
      entry.bad.length > 0 &&
      typeof entry.description === 'string' &&
      entry.description.length > 0,
  );
}

function addPattern(library, entry) {
  if (!isValidEntry(entry)) return { ok: false, reason: 'invalid-entry' };
  if (library.some((item) => item.id === entry.id)) return { ok: false, reason: 'duplicate-id' };
  const failures = [];
  for (const value of entry.good) if (!entry.pattern.test(value)) failures.push(`good:${value}`);
  for (const value of entry.bad) if (entry.pattern.test(value)) failures.push(`bad:${value}`);
  if (failures.length) return { ok: false, reason: 'examples-fail', failures };
  return { ok: true, library: [...library, entry] };
}

function removePattern(library, id) {
  return library.filter((entry) => entry.id !== id);
}

function checkHealth(library) {
  const failing = [];
  for (const entry of library) {
    if (!isValidEntry(entry)) {
      failing.push(entry?.id ?? 'unknown');
      continue;
    }
    const broken =
      entry.good.some((value) => !entry.pattern.test(value)) ||
      entry.bad.some((value) => entry.pattern.test(value));
    if (broken) failing.push(entry.id);
  }
  return { total: library.length, ok: failing.length === 0, failing };
}

function toMarkdown(library) {
  const lines = ['| id | description | pattern |', '| --- | --- | --- |'];
  for (const entry of library) {
    const source = entry.pattern.source.replace(/\|/g, '\\|');
    lines.push(`| \`${entry.id}\` | ${entry.description} | \`${source}\` |`);
  }
  return lines.join('\n');
}

function validateWith(library, id, value) {
  const entry = library.find((item) => item.id === id);
  if (!entry) return { ok: false, reason: 'unknown-pattern' };
  const raw = String(value ?? '');
  if (raw.length > 1024) return { ok: false, reason: 'too-long' };
  const ok = entry.pattern.test(raw);
  return { ok, reason: ok ? '' : 'format' };
}

module.exports = { isValidEntry, addPattern, removePattern, checkHealth, toMarkdown, validateWith };
