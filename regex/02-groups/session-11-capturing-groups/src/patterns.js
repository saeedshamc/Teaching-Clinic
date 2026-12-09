'use strict';

/**
 * الگوهای جلسهٔ ۱۱: گروه‌های capturing.
 * هر گروه با پرانتز ساخته می‌شود و محتوایش جدا برگردانده می‌شود.
 */
const CASES = [
  {
    name: 'تاریخ ISO (سال-ماه-روز)',
    pattern: String.raw`^(\d{4})-(\d{2})-(\d{2})$`,
    positives: ['2024-07-15', '1999-01-01'],
    negatives: ['2024-7-15', '2024/07/15', '2024-07-15T10:00', '2024-07'],
    note: 'سه گروه: سال، ماه، روز.',
  },
  {
    name: 'میزبان و پورت',
    pattern: String.raw`^([a-z0-9.-]+):(\d{2,5})$`,
    positives: ['api.example.com:8080', 'localhost:3000'],
    negatives: ['api.example.com', 'API.example.com:8080', 'localhost:8', ':8080'],
    note: 'گروه اول میزبان، گروه دوم پورت.',
  },
  {
    name: 'نام و نام خانوادگی',
    pattern: String.raw`^([A-Z][a-z]+) ([A-Z][a-z]+)$`,
    positives: ['Ali Rezaei', 'Sara Ahmadi'],
    negatives: ['ali rezaei', 'Ali', 'Ali  Rezaei', 'Ali Rezaei '],
    note: 'یک فاصلهٔ دقیق بین دو گروه؛ فاصلهٔ دوگانه رد می‌شود.',
  },
  {
    name: 'گروه تودرتو (سال-ماه و روز)',
    pattern: String.raw`^((\d{4})-(\d{2}))-(\d{2})$`,
    positives: ['2024-07-15'],
    negatives: ['2024-07', '2024-07-15-00'],
    note: 'گروه ۱ کل «سال-ماه» است؛ گروه‌های ۲ و ۳ داخل آن.',
  },
  {
    name: 'قیمت با دو رقم اعشار',
    pattern: String.raw`^(\d+)\.(\d{2})$`,
    positives: ['1200.50', '0.99'],
    negatives: ['1200.5', '1200', '.99', '1200.500'],
    note: 'گروه اول قسمت صحیح، گروه دوم اعشار.',
  },
  {
    name: 'کلید=مقدار',
    pattern: String.raw`^([a-z_]+)=(.+)$`,
    positives: ['user=ali', 'port=8080', 'path=/a/b'],
    negatives: ['user=', 'User=ali', 'user ali'],
    note: 'مقدار می‌تواند مساوی داشته باشد؛ گروه دوم همهٔ آن را می‌گیرد.',
  },
  {
    name: 'تکرار گروه سه‌رقمی',
    pattern: String.raw`^(\d{3})+$`,
    positives: ['123', '123456', '123456789'],
    negatives: ['12', '1234', '123 456'],
    note: 'گروه داخل تکرار فقط آخرین تکرار را نگه می‌دارد: 123456789 → 789.',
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
