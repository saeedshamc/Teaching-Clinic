'use strict';

/**
 * الگوهای جلسهٔ ۱۵: alternation.
 * `|` یعنی «یا»، و کم‌ترین اولویت را دارد.
 */
const CASES = [
  {
    name: 'دو حیوان',
    pattern: String.raw`^(cat|dog)$`,
    positives: ['cat', 'dog'],
    negatives: ['cats', 'CAT', 'hotdog', 'cat dog'],
    note: 'پرانتز لازم است؛ بدون آن لنگرها به شاخه‌ها می‌چسبند.',
  },
  {
    name: 'حیوان با جمع اختیاری',
    pattern: String.raw`^(cat|dog)s?$`,
    positives: ['cat', 'dogs'],
    negatives: ['dogss', 'catz'],
    note: 'کمیت‌سنج بیرون از گروه شاخه‌ها را تکرار می‌کند.',
  },
  {
    name: 'لنگر بدون گروه (تله)',
    pattern: String.raw`^abc|def$`,
    positives: ['abcdef', 'xxdef', 'abcx', 'abc def'],
    negatives: ['xabc', 'XXX'],
    note: 'یعنی (^abc)|(def$)، نه ^(abc|def)$؛ پس abcx هم قبول می‌شود.',
  },
  {
    name: 'ترتیب شاخه‌ها با لنگر',
    pattern: String.raw`^(a|ab)$`,
    positives: ['a', 'ab'],
    negatives: ['abc', 'b'],
    note: 'شاخهٔ کوتاه اول است، ولی backtracking شاخهٔ بلند را هم امتحان می‌کند.',
  },
  {
    name: 'اولویت شاخه بدون لنگر',
    pattern: String.raw`cat|dog`,
    positives: ['cat', 'dog', 'hotdog'],
    negatives: ['CAT', 'cow'],
    note: 'بدون لنگر، شاخه هر جایی از متن match می‌شود.',
  },
  {
    name: 'سه رنگ',
    pattern: String.raw`^(?:red|green|blue)$`,
    positives: ['red', 'green', 'blue'],
    negatives: ['Red', 'gray', 'greenn'],
    note: 'گروه بدون شماره، چون فقط اولویت می‌خواهیم.',
  },
  {
    name: 'دو قالب تاریخ با گروه جداگانه',
    pattern: String.raw`^(\d{4}-\d{2}|\d{2}\/\d{2}\/\d{4})$`,
    positives: ['2024-07', '07/15/2024'],
    negatives: ['2024/07', '07-15-2024'],
    note: 'شاخهٔ اول با خط تیره، شاخهٔ دوم با اسلش.',
  },
];

function matches(testCase, text) {
  return new RegExp(testCase.pattern, testCase.flags || '').test(text);
}

function firstMatch(testCase, text) {
  return new RegExp(testCase.pattern, testCase.flags || '').exec(text);
}

module.exports = { CASES, matches, firstMatch };
