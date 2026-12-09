'use strict';

/**
 * الگوهای جلسهٔ ۱۳: گروه‌های نام‌دار.
 * نام، خواندنِ گروه را از شماره جدا می‌کند.
 */
const CASES = [
  {
    name: 'تاریخ با نام (year/month/day)',
    pattern: String.raw`^(?<year>\d{4})-(?<month>\d{2})-(?<day>\d{2})$`,
    positives: ['2024-07-15', '1999-01-01'],
    negatives: ['2024-7-15', '2024/07/15', '2024-07'],
    note: 'نام‌ها در m.groups هستند و شماره‌ها هم می‌مانند.',
  },
  {
    name: 'میزبان و پورت با نام',
    pattern: String.raw`^(?<host>[a-z0-9.-]+):(?<port>\d{2,5})$`,
    positives: ['api.example.com:8080', 'localhost:3000'],
    negatives: ['api.example.com', 'localhost:8', ':8080'],
    note: 'نام‌ها کد خواننده را از ترتیب گروه‌ها جدا می‌کنند.',
  },
  {
    name: 'نسخهٔ سه‌بخشی با نام',
    pattern: String.raw`^v(?<major>\d+)\.(?<minor>\d+)\.(?<patch>\d+)$`,
    positives: ['v1.2.3', 'v10.0.42'],
    negatives: ['v1.2', '1.2.3', 'v1.2.x'],
    note: 'نام‌ها همان مفهوم نسخهٔ معنایی را می‌سازند.',
  },
  {
    name: 'گروه نام‌دار تودرتو',
    pattern: String.raw`^(?<year>\d{4})-(?<rest>(?<month>\d{2})-(?<day>\d{2}))$`,
    positives: ['2024-07-15'],
    negatives: ['2024-07', '2024-7-15'],
    note: 'rest شامل month و day است؛ شماره‌ها هنوز از بیرون به داخل‌اند.',
  },
  {
    name: 'گروه نام‌دار اختیاری',
    pattern: String.raw`^(?<phone>\d{11})(?: ext (?<ext>\d{1,4}))?$`,
    positives: ['09121234567', '09121234567 ext 22'],
    negatives: ['0912123456', '09121234567 ext', '09121234567 ext 12345'],
    note: 'ext برای شمارهٔ بدون داخلی undefined است (در Python: None).',
  },
  {
    name: 'نام و نام خانوادگی با نام',
    pattern: String.raw`^(?<first>[A-Z][a-z]+) (?<last>[A-Z][a-z]+)$`,
    positives: ['Ali Rezaei', 'Sara Ahmadi'],
    negatives: ['ali rezaei', 'Ali  Rezaei', 'Ali'],
    note: 'نام انگلیسی، نه فارسی؛ کلیدهای شیء باید ASCII باشند.',
  },
  {
    name: 'نسخه با پیش‌انتشار',
    pattern: String.raw`^v(?<major>\d+)\.(?<minor>\d+)\.(?<patch>\d+)(?:-(?<prerelease>[0-9A-Za-z.-]+))?$`,
    positives: ['v1.2.3', 'v1.2.3-beta.4', 'v2.0.0-rc.1'],
    negatives: ['v1.2', 'v1.2.3-', 'v1.2.3 beta'],
    note: 'prerelease اختیاری است؛ خط تیره بدون مقدار معتبر نیست.',
  },
];

function matches(testCase, text) {
  return new RegExp(testCase.pattern, testCase.flags || '').test(text);
}

/** شیء گروه‌های نام‌دار، یا null اگر match نشود. */
function named(testCase, text) {
  const m = new RegExp(testCase.pattern, testCase.flags || '').exec(text);
  return m ? m.groups : null;
}

module.exports = { CASES, matches, named };
