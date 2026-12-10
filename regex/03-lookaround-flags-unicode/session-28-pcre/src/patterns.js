'use strict';

/**
 * الگوهای جلسهٔ ۲۸: PCRE.
 * قابلیت‌هایی که PCRE/Perl ساخت و امروز در چند موتور هست.
 * هر جا JavaScript آن قابلیت را ندارد، معادل یا رفتار واقعی نشان داده می‌شود.
 */
const CASES = [
  {
    name: 'flag محدود',
    pattern: '(?i:abc)',
    flags: '',
    positives: ['ABC', 'xABCy'],
    negatives: ['abd', ''],
    note: 'flag داخل گروه فقط تا پایان همان گروه اثر دارد.',
  },
  {
    name: 'اتمیک با lookahead',
    pattern: '^(?=(\\d+))\\1px$',
    flags: '',
    positives: ['12px', '1px'],
    negatives: ['12em', 'px'],
    note: 'lookahead حریص می‌گیرد و بک‌رفرنس بدون backtrack مصرف می‌کند.',
  },
  {
    name: 'گروه نام‌دار',
    pattern: '^(?<word>\\w+)$',
    flags: '',
    positives: ['abc', 'a1'],
    negatives: ['ab-', ''],
    note: 'JavaScript و PCRE با (?<name>) می‌نویسند.',
  },
  {
    name: 'بک‌رفرنس نام‌دار',
    pattern: '^(?<q>[\'"]).*\\k<q>$',
    flags: '',
    positives: ['"hi"', "'hi'"],
    negatives: ['"hi\'', 'hi'],
    note: 'کوتیشن باز و بسته باید یکی باشد.',
  },
  {
    name: 'گروه بدون گرفتن',
    pattern: '^(?:ab)+$',
    flags: '',
    positives: ['ab', 'abab'],
    negatives: ['aba', ''],
    note: '??: گروه می‌سازد ولی گروه شماره نمی‌گیرد.',
  },
  {
    name: 'واژهٔ تکراری',
    pattern: '^(\\w+)\\s\\1$',
    flags: '',
    positives: ['ab ab', 'x1 x1'],
    negatives: ['ab ac', 'ab'],
    note: 'بک‌رفرنس عددی، همان متن گروه را می‌خواهد.',
  },
];

function text(value) {
  return String(value ?? '');
}

function firstMatch(pattern, flags, value) {
  const m = new RegExp(pattern, flags || '').exec(text(value));
  return m ? { match: m[0], index: m.index } : null;
}

/** flag فقط داخل گروه. */
function scopedIgnoreCase(value) {
  return /(?i:abc)/.test(text(value));
}

/** تاریخ با گروه‌های نام‌دار. */
function parseDate(value) {
  const m = /(?<year>\d{4})-(?<month>\d{2})-(?<day>\d{2})/.exec(text(value));
  return m ? { year: m.groups.year, month: m.groups.month, day: m.groups.day } : null;
}

/** واژهٔ تکراری پشت سر هم. */
function duplicateWord(value) {
  const m = /^(\w+)\s\1$/.exec(text(value));
  return m ? m[1] : null;
}

/** اتمیک با lookahead: عدد را بدون backtrack بگیر. */
function atomicNumberBeforePx(value) {
  const m = /^(?=(\d+))\1px$/.exec(text(value));
  return m ? m[1] : null;
}

module.exports = {
  CASES,
  firstMatch,
  scopedIgnoreCase,
  parseDate,
  duplicateWord,
  atomicNumberBeforePx,
};
