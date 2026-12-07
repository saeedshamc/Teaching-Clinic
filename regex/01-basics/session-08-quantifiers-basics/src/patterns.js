'use strict';

/** الگوهای جلسهٔ ۸: کمیت‌سنج‌های پایه. */
const CASES = [
  {
    name: '* صفر یا بیشتر',
    pattern: 'ab*c',
    positives: ['ac', 'abc', 'abbbc'],
    negatives: ['adc', 'abb'],
    note: 'b* می‌تواند صفر بار تکرار شود؛ به همین دلیل ac هم می‌گیرد.',
  },
  {
    name: '+ یک یا بیشتر',
    pattern: 'ab+c',
    positives: ['abc', 'abbbc'],
    negatives: ['ac'],
    note: '+ حداقل یک تکرار می‌خواهد.',
  },
  {
    name: '? صفر یا یک',
    pattern: 'colou?r',
    positives: ['color', 'colour'],
    negatives: ['colouur', 'colr'],
    note: '? کاراکتر قبلی را اختیاری می‌کند (نه کل کلمه را).',
  },
  {
    name: '{n} دقیقاً n بار',
    pattern: '\\d{4}',
    positives: ['2026', 'سال 1403'],
    negatives: ['26'],
    note: 'دقیقاً چهار رقم پشت‌سرهم.',
  },
  {
    name: '{n,m} بین n و m',
    pattern: '\\d{2,4}',
    positives: ['12', '1234'],
    negatives: ['1'],
    note: 'حداقل دو و حداکثر چهار رقم.',
  },
  {
    name: '{n,} n یا بیشتر',
    pattern: '\\d{3,}',
    positives: ['123', '12345'],
    negatives: ['12'],
    note: 'حداقل سه رقم، بدون سقف.',
  },
  {
    name: 'کمیت روی کاراکتر خاص',
    pattern: 'a{2,3}',
    positives: ['aa', 'aaa'],
    negatives: ['a', 'b'],
    note: 'فقط a تکراری؛ کمیت به کاراکتر قبل از خودش می‌چسبد.',
  },
  {
    name: '{0} صفر بار = حذف',
    pattern: 'xy{0}z',
    positives: ['xz'],
    negatives: ['xyz', 'xyyz'],
    note: 'y{0} یعنی y اختیاری نیست، بلکه «هیچ‌وقت»؛ الگو معادل xz می‌شود.',
  },
  {
    name: 'کمیت روی کلاس',
    pattern: '[0-9a-f]{6}',
    positives: ['a1b2c3', '1a2b3c'],
    negatives: ['abc', 'ABCDEF'],
    note: 'کلاس یک واحد است؛ کمیت تعداد تکرار همان واحد را می‌گوید.',
  },
];

function matches(testCase, text) {
  return new RegExp(testCase.pattern, testCase.flags || '').test(text);
}

/** بخش match‌شده و طولش؛ برای دیدن «حریص بودن». */
function matchInfo(pattern, text) {
  const m = new RegExp(pattern).exec(text);
  return m ? { value: m[0], length: m[0].length, index: m.index } : null;
}

module.exports = { CASES, matches, matchInfo };
