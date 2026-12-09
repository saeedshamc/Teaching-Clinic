'use strict';

/**
 * الگوهای جلسهٔ ۱۷: حریص و تنبل.
 * `*` تا جای ممکن می‌خورد؛ `*?` کم‌ترین مقدار لازم.
 */
const CASES = [
  {
    name: 'تگ حریص',
    pattern: String.raw`^<b>.*</b>$`,
    positives: ['<b>a</b>', '<b>a</b><b>b</b>'],
    negatives: ['<b>a</i>', '<b>a</b> '],
    note: 'روی دو تگ، همه را یک match می‌بیند.',
  },
  {
    name: 'تگ تنبل',
    pattern: String.raw`^<b>.*?</b>$`,
    positives: ['<b>a</b>'],
    negatives: ['<b>a</i>', '<b>a</b> '],
    note: 'بدون $ تنبل در اولین </b> می‌ایستد؛ با $ مجبور به گسترش است.',
  },
  {
    name: 'نقل‌قول حریص',
    pattern: String.raw`".*"`,
    positives: ['"a" and "b"'],
    negatives: ['no quotes'],
    note: 'کل «"a" and "b"» یک match است.',
  },
  {
    name: 'نقل‌قول تنبل',
    pattern: String.raw`".*?"`,
    positives: ['"a" and "b"'],
    negatives: ['no quotes'],
    note: 'فقط «"a"» را می‌گیرد.',
  },
  {
    name: 'تنبل با لنگر',
    pattern: String.raw`^\d+?$`,
    positives: ['12345'],
    negatives: ['12a', ''],
    note: 'با $، تنبل هم مجبور است همهٔ رقم‌ها را بخورد.',
  },
  {
    name: 'بازهٔ تنبل',
    pattern: String.raw`^a{2,4}?$`,
    positives: ['aa', 'aaa', 'aaaa'],
    negatives: ['a', 'aaaaa'],
    note: 'حداقل بازه را می‌گیرد؛ با $ فقط طول‌های مجاز قبول می‌شوند.',
  },
  {
    name: 'رقم تنبل بدون لنگر',
    pattern: String.raw`\d+?`,
    positives: ['12345', '7'],
    negatives: ['abc'],
    note: 'فقط یک رقم match می‌شود.',
  },
];

function matches(testCase, text) {
  return new RegExp(testCase.pattern, testCase.flags || '').test(text);
}

function firstMatch(testCase, text) {
  return new RegExp(testCase.pattern, testCase.flags || '').exec(text);
}

module.exports = { CASES, matches, firstMatch };
