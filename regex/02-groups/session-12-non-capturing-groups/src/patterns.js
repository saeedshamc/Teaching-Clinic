'use strict';

/**
 * الگوهای جلسهٔ ۱۲: گروه‌های non-capturing.
 * `(?:...)` گروه‌بندی می‌کند ولی شماره نمی‌گیرد.
 */
const CASES = [
  {
    name: 'تکرار «ab»',
    pattern: String.raw`^(?:ab)+$`,
    positives: ['ab', 'abab', 'ababab'],
    negatives: ['aba', 'aab', ''],
    note: 'گروه بدون شماره، فقط برای تکرار.',
  },
  {
    name: 'تاریخ با بخش تکراری',
    pattern: String.raw`^\d{4}(?:-\d{2}){2}$`,
    positives: ['2024-07-15', '1999-01-01'],
    negatives: ['2024-7-15', '2024-07', '2024-07-15-01'],
    note: 'هیچ گروهی لازم نیست؛ فقط شکل را می‌سنجیم.',
  },
  {
    name: 'تاریخ با فقط گروه سال',
    pattern: String.raw`^(\d{4})(?:-\d{2}){2}$`,
    positives: ['2024-07-15'],
    negatives: ['2024-7-15', '2024'],
    note: 'تنها گروه، سال است.',
  },
  {
    name: 'کد تکراری دو‌حرفی و سه‌رقمی',
    pattern: String.raw`^(?:[A-Z]{2}\d{3})+$`,
    positives: ['AB123', 'AB123CD456'],
    negatives: ['AB12', 'ab123', 'AB123-C', 'AB123 CD456'],
    note: 'هر بلوک دو حرف بزرگ و سه رقم؛ بلوک‌ها پشت هم.',
  },
  {
    name: 'گروه بیرونی با بخش non-capturing',
    pattern: String.raw`^((?:\d{2})-(\d{2}))$`,
    positives: ['12-34'],
    negatives: ['1234', '12-3', '12-345'],
    note: 'گروه ۱ هر دو بخش است؛ گروه ۲ بخش دوم؛ بخش اول شماره نمی‌گیرد.',
  },
  {
    name: 'نسخه با بخش تکراری',
    pattern: String.raw`^v\d+(?:\.\d+){2}$`,
    positives: ['v1.2.3', 'v10.0.42'],
    negatives: ['v1.2', '1.2.3', 'v1.2.x', 'v1.2.3.4'],
    note: 'دو بخش «.عدد» بعد از نسخهٔ اصلی.',
  },
  {
    name: 'مدت زمان با واحدهای اختیاری',
    pattern: String.raw`^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?$`,
    positives: ['1h30m', '45s', '2h15m10s', '1h'],
    negatives: ['1x', '30m1h', 'h30m', '1h 30m'],
    note: 'هر واحد گروه خودش را دارد؛ رشتهٔ خالی هم match می‌شود (تله).',
  },
];

function matches(testCase, text) {
  return new RegExp(testCase.pattern, testCase.flags || '').test(text);
}

/** محتوای گروه‌ها به‌ترتیب شماره؛ گروه دست‌نخورده undefined می‌ماند. */
function groups(testCase, text) {
  const m = new RegExp(testCase.pattern, testCase.flags || '').exec(text);
  return m ? m.slice(1) : null;
}

module.exports = { CASES, matches, groups };
