'use strict';

/** الگوهای جلسهٔ ۵: کلاس‌های کوتاه \d \D \w \W \s \S. */
const CASES = [
  {
    name: '\\d رقم اسکی',
    pattern: '\\d',
    positives: ['a1', '2026'],
    negatives: ['abc', 'یک'],
    note: '\\d در JavaScript دقیقاً معادل [0-9] است.',
  },
  {
    name: '\\D هر چیزی جز رقم',
    pattern: '\\D',
    positives: ['abc', 'a1'],
    negatives: ['123'],
    note: '\\D یعنی [^0-9]؛ فاصله و خط جدید هم می‌گیرد.',
  },
  {
    name: '\\w حرف واژه',
    pattern: '\\w',
    positives: ['a', 'Z', '7', '_'],
    negatives: ['-', ' ', 'پ'],
    note: '\\w معادل [A-Za-z0-9_] است؛ حروف فارسی را نمی‌گیرد.',
  },
  {
    name: '\\W غیرواژه',
    pattern: '\\W',
    positives: ['-', ' '],
    negatives: ['a', '_'],
    note: '\\W نقطهٔ مقابل \\w است.',
  },
  {
    name: '\\s فاصله',
    pattern: '\\s',
    positives: ['a b', 'a\tb', 'a\nb'],
    negatives: ['ab', 'a-b'],
    note: '\\s شامل فاصله، tab، خط جدید، \\r، \\f و \\v است.',
  },
  {
    name: '\\S غیرفاصله',
    pattern: '\\S',
    positives: ['ab', 'a-b'],
    negatives: ['   ', '\t'],
    note: '\\S هر کاراکتری جز \\s.',
  },
  {
    name: 'کلاس کوتاه داخل براکت',
    pattern: '[\\d\\s]',
    positives: ['a1', 'a b'],
    negatives: ['abc'],
    note: 'داخل براکت، \\d و \\s همان معنا را دارند و با هم جمع می‌شوند.',
  },
  {
    name: 'نقیض ترکیبی',
    pattern: '[^\\d\\s]',
    positives: ['ab'],
    negatives: ['12', '  '],
    note: 'هر چیزی که نه رقم باشد نه فاصله.',
  },
  {
    name: 'تاریخ ماه-روز',
    pattern: '\\d\\d-\\d\\d',
    positives: ['12-07', 'در 01-31'],
    negatives: ['1-7', '12/07'],
    note: 'کوتاه‌تر از نوشتن \\d\\d با بازه.',
  },
  {
    name: 'دو کاراکتر واژه',
    pattern: '\\w\\w',
    positives: ['ab', 'a_', '42'],
    negatives: ['a-', 'a b'],
    note: '\\w\\w یعنی دقیقاً دو کاراکتر واژه.',
  },
];

function matches(testCase, text) {
  return new RegExp(testCase.pattern, testCase.flags || '').test(text);
}

/** گزارش اینکه یک کاراکتر عضو کدام کلاس‌های کوتاه است. */
function shorthandOf(ch) {
  const tests = { d: '\\d', w: '\\w', s: '\\s' };
  const out = {};
  for (const [key, source] of Object.entries(tests)) {
    out[key] = new RegExp(`^${source}$`).test(ch);
  }
  return out;
}

module.exports = { CASES, matches, shorthandOf };
