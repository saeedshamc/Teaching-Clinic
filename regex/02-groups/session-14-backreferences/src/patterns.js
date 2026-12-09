'use strict';

/**
 * الگوهای جلسهٔ ۱۴: backreference.
 * `\1` می‌گوید «همان متنی که گروه ۱ گرفت»، نه «همان الگو».
 */
const CASES = [
  {
    name: 'دو کلمهٔ یکسان',
    pattern: String.raw`^(\w+) \1$`,
    positives: ['hello hello', 'abc abc'],
    negatives: ['hello world', 'hello  hello', 'Hello hello'],
    note: 'مقایسه دقیق و حساس به حرف بزرگ است.',
  },
  {
    name: 'نقل‌قول جفتی',
    pattern: String.raw`^(["']).*\1$`,
    positives: ['"abc"', "'abc'"],
    negatives: ['"abc\'', "'abc", '"abc'],
    note: 'کاراکتر شروع و پایان باید یکی باشد.',
  },
  {
    name: 'تگ HTML جفتی',
    pattern: String.raw`^<(\w+)>[^<]*</\1>$`,
    positives: ['<b>hi</b>', '<p>text</p>'],
    negatives: ['<b>hi</i>', '<b>hi</b></b>', '<B>hi</b>'],
    note: 'نام تگ در باز و بسته باید یکی باشد؛ حساس به حرف بزرگ.',
  },
  {
    name: 'نقل‌قول جفتی با نام',
    pattern: String.raw`^(?<quote>["']).*\k<quote>$`,
    positives: ['"abc"', "'abc'"],
    negatives: ['"abc\'', "'abc"],
    note: `نحو نام‌دار: \\k<quote>.`,
  },
  {
    name: 'عدد تکراری با خط تیره',
    pattern: String.raw`^(\d{2})-\1$`,
    positives: ['12-12', '99-99'],
    negatives: ['12-13', '12-1', '123-123'],
    note: 'گروه باید دو رقم باشد و هر دو طرف برابر.',
  },
  {
    name: 'پالندروم چهارحرفی',
    pattern: String.raw`^(\w)(\w)\2\1$`,
    positives: ['abba', '1221'],
    negatives: ['abca', 'abab'],
    note: 'حرف اول = حرف آخر و حرف دوم = حرف سوم.',
  },
  {
    name: 'تکرار سه‌بارهٔ یک کاراکتر',
    pattern: String.raw`^(\w)\1{2}$`,
    positives: ['aaa', '111'],
    negatives: ['aa', 'aaaa', 'abab'],
    note: 'کمیت‌سنج روی backreference هم کار می‌کند.',
  },
];

function matches(testCase, text) {
  return new RegExp(testCase.pattern, testCase.flags || '').test(text);
}

function firstMatch(testCase, text) {
  return new RegExp(testCase.pattern, testCase.flags || '').exec(text);
}

module.exports = { CASES, matches, firstMatch };
