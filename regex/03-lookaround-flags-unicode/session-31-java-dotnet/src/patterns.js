'use strict';

/**
 * الگوهای جلسهٔ ۳۱: مقایسه با Java و .NET.
 * سینتکس گروه نام‌دار Java مثل JS است؛ Python با ?P می‌نویسد.
 */
const CASES = [
  {
    name: 'گروه نام‌دار',
    pattern: '^(?<year>\\d{4})-(?<month>\\d{2})$',
    flags: '',
    positives: ['2026-12'],
    negatives: ['2026-1', ''],
    note: 'Java هم (?<name>) دارد؛ .NET همین شکل و یک شکل قدیمی‌تر دارد.',
  },
  {
    name: 'lookbehind ثابت',
    pattern: '(?<=\\$)\\d+',
    flags: '',
    positives: ['$12'],
    negatives: ['12$'],
    note: 'Java پیش از ۹ فقط طول ثابت را می‌پذیرفت.',
  },
  {
    name: 'حرف یونیکد',
    pattern: '^\\p{L}+$',
    flags: 'u',
    positives: ['سلام'],
    negatives: ['12'],
    note: 'Java و .NET هر دو \\p{L} دارند.',
  },
  {
    name: 'flag محدود',
    pattern: '^(?i:ab)c$',
    flags: '',
    positives: ['ABc'],
    negatives: ['ABC'],
    note: '.NET گزینهٔ RegexOptions.IgnoreCase دارد؛ Java با (?i).',
  },
  {
    name: 'متن نقل‌شده',
    pattern: '^3\\.14$',
    flags: '',
    positives: ['3.14'],
    negatives: ['3x14'],
    note: 'Java \\Q3.14\\E دارد؛ JS و Python باید escape کنند.',
  },
  {
    name: 'بدون atomic',
    pattern: '^<[^>]+>',
    flags: '',
    positives: ['<a><b>'],
    negatives: ['ab'],
    note: 'Java (?>...) دارد؛ JS ندارد؛ کلاس نقیض معادل ساده است.',
  },
];

function text(value) {
  return String(value ?? '');
}

function parseMonth(value) {
  const m = /^(?<year>\d{4})-(?<month>\d{2})$/.exec(text(value));
  return m ? { year: m.groups.year, month: m.groups.month } : null;
}

function dollars(value) {
  return text(value).match(/(?<=\$)\d+/g) || [];
}

function letters(value) {
  return text(value).match(/^\p{L}+$/u) ? true : false;
}

function scopedCase(value) {
  return /^(?i:ab)c$/.test(text(value));
}

function firstTag(value) {
  return (text(value).match(/^<[^>]+>/) || [null])[0];
}

module.exports = { CASES, parseMonth, dollars, letters, scopedCase, firstTag };
