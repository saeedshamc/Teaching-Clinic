'use strict';

/**
 * الگوهای جلسهٔ ۲۱: دستورهای آماده و تله‌های حریصی.
 * هر الگو با لنگر است تا true/false روشن باشد.
 */
const CASES = [
  {
    name: 'یک خط کامل',
    pattern: String.raw`^.*$`,
    positives: ['abc', ''],
    negatives: ['a\nb'],
    note: 'نقطه با \\n تطابق ندارد؛ برای چندخطی flag m لازم است.',
  },
  {
    name: 'تگ حریص',
    pattern: String.raw`^<b>.*</b>$`,
    positives: ['<b>x</b><b>y</b>'],
    negatives: ['<b>x'],
    note: 'حریص تا آخرین </b> می‌رود؛ دو تگ را یکی می‌بیند.',
  },
  {
    name: 'خط تهی',
    pattern: String.raw`^\s*$`,
    positives: ['', '   ', '\t'],
    negatives: [' a '],
    note: 'برای رد کردن خط‌های خالی در خواندن فایل.',
  },
  {
    name: 'کلید و مقدار',
    pattern: String.raw`^(\w+)\s*=\s*(.*)$`,
    positives: ['key = value  ', 'a=1'],
    negatives: ['=1', 'key'],
    note: 'گروه دوم فاصلهٔ آخر را نگه می‌دارد؛ trim لازم است.',
  },
  {
    name: 'فقط رقم',
    pattern: String.raw`^\d+$`,
    positives: ['123'],
    negatives: ['12a', ''],
    note: 'در JS روی «123\\n» رد می‌شود؛ در Python قبول. تفاوت واقعی.',
  },
  {
    name: 'رشتهٔ نقل‌قولی',
    pattern: String.raw`^"[^"]*"$`,
    positives: ['"hi"', '""'],
    negatives: ['"hi', 'hi"'],
    note: 'کلاس نقیض از حریصی جلوگیری می‌کند.',
  },
];

function matches(testCase, text) {
  return new RegExp(testCase.pattern, testCase.flags || '').test(text);
}

/** همهٔ تطابق‌ها به‌صورت رشته. */
function allMatches(pattern, text) {
  const flags = `${(pattern.flags || '').replace('g', '')}g`;
  const re = new RegExp(pattern.source, flags);
  return String(text ?? '').match(re) || [];
}

/** حذف فاصلهٔ دو سر. */
function trim(text) {
  return String(text ?? '').replace(/^\s+|\s+$/g, '');
}

/** جدا کردن با کاما و فاصله‌های اختیاری. */
function splitCsv(text) {
  return String(text ?? '').split(/\s*,\s*/);
}

/** جدا کردن خط‌ها با CRLF یا LF. */
function splitLines(text) {
  return String(text ?? '').split(/\r?\n/);
}

/** خواندن key = value؛ اگر الگو نخورد null. */
function parseKeyValue(text) {
  const m = /^(\w+)\s*=\s*(.*)$/.exec(trim(text));
  return m ? { key: m[1], value: m[2].replace(/\s+$/, '') } : null;
}

/** همهٔ رشته‌های داخل نقل‌قول. */
function findQuoted(text) {
  return allMatches(/"[^"]*"/, text).map((s) => s.slice(1, -1));
}

/** حذف کامنت‌های # تا پایان خط. */
function stripComments(text) {
  return String(text ?? '')
    .split(/\r?\n/)
    .map((line) => line.replace(/\s*#.*$/, '').replace(/\s+$/, ''))
    .filter((line) => line !== '');
}

module.exports = {
  CASES,
  matches,
  allMatches,
  trim,
  splitCsv,
  splitLines,
  parseKeyValue,
  findQuoted,
  stripComments,
};
