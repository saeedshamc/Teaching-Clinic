'use strict';

const base = require('../src/optimize');

const { measure, sameResult } = base;

// بدون پرچم `g`: با `g` متد test آخرین موقعیت را نگه می‌دارد و آزمون بعدی خراب می‌شود.
const SINGLE_ALT_RE = /\((?:[a-z](\|[a-z])+)\)/;
const CAPTURE_RE = /\((?!\?)/;

function suggestions(source) {
  const raw = String(source);
  const notes = [];
  if (SINGLE_ALT_RE.test(raw)) notes.push('alternation تک‌نویسه را با کلاس کاراکتر بنویس');
  if (CAPTURE_RE.test(raw)) notes.push('گروه بی‌نام را اگر لازم نیست non-capturing کن');
  if (raw.includes('(?<')) notes.push('گروه نام‌دار هزینهٔ نام دارد؛ فقط اگر لازم است');
  if (/\.\*\?/.test(raw)) notes.push('نقطه‌ستارهٔ تنبل را با کلاس محدود جایگزین کن');
  if (!raw.startsWith('^')) notes.push('برای اعتبارسنجی، لنگر ابتدا بگذار');
  return notes;
}

function speedup(slow, fast, input, iterations = 2000) {
  const slowMs = measure(slow, input, iterations);
  const fastMs = measure(fast, input, iterations);
  return {
    same: sameResult(slow, fast, [input]),
    slowMs,
    fastMs,
    ratio: fastMs === 0 ? Infinity : Number((slowMs / fastMs).toFixed(2)),
  };
}

function fastest(candidates, input) {
  let best = null;
  for (const pattern of candidates) {
    const ms = measure(pattern, input, 500);
    if (!best || ms < best.ms) best = { pattern, ms };
  }
  return best;
}

function anchoredValidation(source) {
  const raw = String(source);
  if (raw.startsWith('^')) return raw;
  return `^(?:${raw})$`;
}

module.exports = { ...base, suggestions, speedup, fastest, anchoredValidation };
