'use strict';

/**
 * الگوهای جلسهٔ ۱۶: تله‌های alternation.
 * بیشتر تله‌ها از «کوتاه‌ترین شاخهٔ موفق» و «چسبیدن لنگر» می‌آیند.
 */
const CASES = [
  {
    name: 'عدد صحیح یا اعشاری (بدون لنگر)',
    pattern: String.raw`\d+|\d+\.\d+`,
    positives: ['3.14', '42'],
    negatives: ['abc'],
    note: 'روی 3.14 فقط «3» را می‌گیرد؛ شاخهٔ اول زودتر موفق می‌شود.',
  },
  {
    name: 'عدد صحیح یا اعشاری (لنگر‌دار)',
    pattern: String.raw`^(?:\d+|\d+\.\d+)$`,
    positives: ['3.14', '42'],
    negatives: ['3.', '.5', 'abc'],
    note: 'با $، موتور مجبور می‌شود شاخهٔ دوم را هم امتحان کند.',
  },
  {
    name: 'مرز واژه دور گروه',
    pattern: String.raw`\b(?:cat|dog)\b`,
    positives: ['cat', 'a dog.', 'hot dog'],
    negatives: ['hotdog', 'catalog', 'cats'],
    note: 'مرز واژه بیرون گروه، برای هر دو شاخه کار می‌کند.',
  },
  {
    name: 'مرز واژه فقط روی یک شاخه (تله)',
    pattern: String.raw`\bcat|dog\b`,
    positives: ['hotdog', 'catalog', 'cat'],
    negatives: ['hotdogx', 'dogcat'],
    note: 'یعنی (\\bcat)|(dog\\b)؛ پس hotdog و catalog هم قبول می‌شوند.',
  },
  {
    name: 'یک یا ده',
    pattern: String.raw`^(?:1|10)$`,
    positives: ['1', '10'],
    negatives: ['0', '11', '100'],
    note: 'با لنگر، شاخهٔ 1 برای 10 هم امتحان می‌شود و شکست می‌خورد.',
  },
  {
    name: 'تکرار شاخه با +',
    pattern: String.raw`^(?:a|b)+$`,
    positives: ['a', 'abba', 'b'],
    negatives: ['', 'abc', 'ab '],
    note: 'یک یا چند بار؛ رشتهٔ خالی رد می‌شود.',
  },
  {
    name: 'تکرار شاخه با *',
    pattern: String.raw`^(?:a|b)*$`,
    positives: ['', 'ab', 'aabb'],
    negatives: ['c', 'ab c'],
    note: 'صفر بار هم مجاز است، پس رشتهٔ خالی قبول می‌شود.',
  },
];

function matches(testCase, text) {
  return new RegExp(testCase.pattern, testCase.flags || '').test(text);
}

function firstMatch(testCase, text) {
  return new RegExp(testCase.pattern, testCase.flags || '').exec(text);
}

module.exports = { CASES, matches, firstMatch };
