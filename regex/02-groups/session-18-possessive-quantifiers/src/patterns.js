'use strict';

/**
 * الگوهای جلسهٔ ۱۸: کمیت‌سنج possessive.
 * JavaScript possessive ندارد (`a*+` خطای ساخت است)؛
 * این‌جا معادل اتمیک با lookahead نوشته شده است.
 */
const CASES = [
  {
    name: 'رشتهٔ داخل نقل‌قول',
    pattern: String.raw`^"[^"]*"$`,
    positives: ['"abc"', '""'],
    negatives: ['"a"b"', 'abc'],
    note: 'در Python همان الگو با [^"]*+ نوشته می‌شود.',
  },
  {
    name: 'فقط رقم',
    pattern: String.raw`^\d+$`,
    positives: ['123', '0'],
    negatives: ['12a', ''],
    note: 'معادل Python: ^\\d++$.',
  },
  {
    name: 'aها و بعد b',
    pattern: String.raw`^a*b$`,
    positives: ['aaab', 'b'],
    negatives: ['aaac', ''],
    note: 'معادل Python: ^a*+b$.',
  },
  {
    name: 'ایمیل ساده',
    pattern: String.raw`^\w+@\w+\.\w+$`,
    positives: ['a@b.co'],
    negatives: ['a@@b.co', 'a@b', '@b.co'],
    note: 'معادل Python: ^\\w++@\\w++\\.\\w++$.',
  },
  {
    name: 'تکرار بلوک ab',
    pattern: String.raw`^(?:ab)+$`,
    positives: ['abab'],
    negatives: ['aba', 'abababx'],
    note: 'معادل Python: ^(?:ab)++$.',
  },
  {
    name: 'هر خط',
    pattern: String.raw`^.*$`,
    positives: ['abc', ''],
    negatives: ['a\nb'],
    note: 'معادل Python: ^.*+$؛ نقطه خط جدید را نمی‌گیرد.',
  },
];

function matches(testCase, text) {
  return new RegExp(testCase.pattern, testCase.flags || '').test(text);
}

/** معادل اتمیک: lookahead همه را می‌گیرد و backreference آن را می‌خورد. */
function atomicQuoted(text) {
  return /^"(?=(.*))\1"$/.test(String(text ?? ''));
}

module.exports = { CASES, matches, atomicQuoted };
