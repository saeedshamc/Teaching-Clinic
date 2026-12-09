'use strict';

/**
 * الگوهای جلسهٔ ۲۰: حالت‌های حدی کمیت‌سنج.
 * هر الگو با لنگر است تا نتیجهٔ true/false قابل پیش‌بینی باشد.
 */
const CASES = [
  {
    name: 'صفر تکرار',
    pattern: String.raw`^a{0}$`,
    positives: [''],
    negatives: ['a'],
    note: 'a{0} یعنی «هیچ‌وقت a»؛ فقط رشتهٔ خالی را می‌گیرد.',
  },
  {
    name: 'صفر تا دو رقم',
    pattern: String.raw`^\d{0,2}$`,
    positives: ['', '7', '42'],
    negatives: ['123', '4a'],
    note: 'حد پایین صفر یعنی بخش اختیاری؛ سه رقم رد می‌شود.',
  },
  {
    name: 'دست‌کم دو',
    pattern: String.raw`^a{2,}$`,
    positives: ['aa', 'aaaa'],
    negatives: ['a', ''],
    note: 'حد بالا حذف شده است؛ بالا بی‌نهایت است.',
  },
  {
    name: 'گروه صفر تا دو بار',
    pattern: String.raw`^(?:ab){0,2}$`,
    positives: ['', 'ab', 'abab'],
    negatives: ['ababab', 'aba'],
    note: 'کمیت روی کل گروه کار می‌کند، نه روی یک کاراکتر.',
  },
  {
    name: 'تکرار تودرتو با تهی',
    pattern: String.raw`^(?:a?)*$`,
    positives: ['', 'a', 'aaa'],
    negatives: ['b'],
    note: 'گروه می‌تواند تهی باشد؛ موتور از حلقهٔ تهی جلوگیری می‌کند.',
  },
  {
    name: 'تکرار lookahead',
    pattern: String.raw`^(?:(?=a))*a$`,
    positives: ['a'],
    negatives: ['', 'aa'],
    note: '(?=a) عرض صفر دارد؛ تکرارش رشته را جلو نمی‌برد.',
  },
  {
    name: 'تنبل با لنگر',
    pattern: String.raw`^a{0,2}?$`,
    positives: ['', 'a', 'aa'],
    negatives: ['aaa'],
    note: 'با ^ و $ تنبلی تفاوتی در نتیجه ندارد؛ فقط ترتیب تلاش عوض می‌شود.',
  },
];

function matches(testCase, text) {
  return new RegExp(testCase.pattern, testCase.flags || '').test(text);
}

/** اولین تطابق را برمی‌گرداند؛ برای دیدن تفاوت حریص و تنبل. */
function firstMatch(pattern, text) {
  const m = new RegExp(pattern).exec(text);
  return m ? m[0] : null;
}

/** پیام خطای ساخت الگو را برمی‌گرداند؛ اگر الگو معتبر بود null. */
function compileError(pattern) {
  try {
    new RegExp(pattern);
    return null;
  } catch (error) {
    return error.message;
  }
}

module.exports = { CASES, matches, firstMatch, compileError };
