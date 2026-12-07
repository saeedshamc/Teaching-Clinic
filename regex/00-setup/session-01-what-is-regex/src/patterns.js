'use strict';

/**
 * الگوهای معرفی‌شده در جلسهٔ ۱.
 *
 * هر مورد شامل:
 *   name      : عنوان خوانا
 *   pattern   : الگوی regex
 *   flags     : فلگ‌ها (رشتهٔ خالی یعنی بدون فلگ)
 *   positives : ورودی‌هایی که الگو باید پیدا کند
 *   negatives : ورودی‌هایی که الگو نباید پیدا کند
 *   note      : توضیح یک‌خطی
 */
const CASES = [
  {
    name: 'متن ثابت (literal)',
    pattern: 'cat',
    flags: '',
    positives: ['cat', 'concatenate', 'the cat sat'],
    negatives: ['dog', 'CAT', 'c a t'],
    note: 'وقتی هیچ متاکاراکتری در الگو نیست، موتور دنبال همان رشتهٔ متنی می‌گردد.',
  },
  {
    name: 'نقطه: هر کاراکتر (به‌جز خط جدید)',
    pattern: 'c.t',
    flags: '',
    positives: ['cat', 'cut', 'c9t', 'cآt'],
    negatives: ['ct', 'coat'],
    note: 'نقطه دقیقاً یک کاراکتر مصرف می‌کند.',
  },
  {
    name: 'رقم با \\d',
    pattern: '\\d',
    flags: '',
    positives: ['a1', '2026'],
    negatives: ['abc', 'یک'],
    note: '\\d در حالت پیش‌فرض فقط ارقام اسکی ۰ تا ۹ را می‌گیرد.',
  },
  {
    name: 'تاریخ میلادی ساده',
    pattern: '\\d\\d\\d\\d-\\d\\d-\\d\\d',
    flags: '',
    positives: ['2026-12-07', 'در تاریخ 1999-01-31 ثبت شد'],
    negatives: ['2026/12/07', '2026-12-7'],
    note: 'خط تیره متاکاراکتر نیست، ولی برای خوانایی می‌توان آن را escape کرد.',
  },
  {
    name: 'جستجوی متنی «1+1»',
    pattern: '1\\+1',
    flags: '',
    positives: ['1+1=2'],
    negatives: ['111', '2+2=4'],
    note: 'بدون escape، علامت + یک کمیت‌سنج است و معنای الگو عوض می‌شود.',
  },
  {
    name: 'خطی که با ERROR شروع می‌شود',
    pattern: '^ERROR',
    flags: 'm',
    positives: ['ERROR: disk full', 'ok\nERROR: timeout'],
    negatives: ['INFO: ERROR: retry', 'error: disk full'],
    note: 'با فلگ m، علامت ^ ابتدای هر خط را هم می‌گیرد، نه فقط ابتدای کل متن.',
  },
];

/** آیا الگو در متن match دارد؟ */
function matches(testCase, text) {
  return new RegExp(testCase.pattern, testCase.flags).test(text);
}

module.exports = { CASES, matches };
