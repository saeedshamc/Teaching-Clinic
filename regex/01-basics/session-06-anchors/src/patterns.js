'use strict';

/** الگوهای جلسهٔ ۶: لنگرها. */
const CASES = [
  {
    name: '^ ابتدای رشته',
    pattern: '^hello',
    positives: ['hello world'],
    negatives: ['say hello', ' hello'],
    note: 'بدون فلگ m، ^ فقط موقعیت ۰ کل رشته است.',
  },
  {
    name: '$ انتهای رشته',
    pattern: 'world$',
    positives: ['hello world'],
    negatives: ['world peace'],
    note: '$ انتهای رشته یا (در بعضی موتورها) قبل از خط جدید پایانی.',
  },
  {
    name: '$ فقط انتهای مطلق رشته (JavaScript)',
    pattern: 'end$',
    positives: ['end'],
    negatives: ['the end\nmore', 'end\n'],
    note: 'در JS، $ فقط انتهای مطلق است؛ «end\\n» match نمی‌شود (برخلاف Python).',
  },
  {
    name: '^abc$ با فلگ m',
    pattern: '^abc$',
    flags: 'm',
    positives: ['abc', 'x\nabc\ny'],
    negatives: ['abcd', 'xabc'],
    note: 'با m، ^ و $ به مرزهای هر خط می‌چسبند.',
  },
  {
    name: 'خط خالی',
    pattern: '^$',
    flags: 'm',
    positives: ['a\n\nb'],
    negatives: ['ab', 'a\nb'],
    note: '^$ با m دقیقاً خط خالی را پیدا می‌کند.',
  },
  {
    name: 'رقم در انتهای خط',
    pattern: '\\d$',
    flags: 'm',
    positives: ['خط 7\n', 'a1'],
    negatives: ['7 خط'],
    note: 'با m، $ انتهای هر خط است؛ بدون m فقط انتهای رشته.',
  },
  {
    name: 'شروع خط با ERROR',
    pattern: '^ERROR',
    flags: 'm',
    positives: ['ERROR: x', 'ok\nERROR: y'],
    negatives: ['INFO ERROR', ' error'],
    note: 'این الگو در فایل لاگ کاربردی است.',
  },
  {
    name: 'هم‌خوانی کل رشته با لنگر',
    pattern: '^\\d\\d\\d$',
    positives: ['123'],
    negatives: ['1234', 'a123', '12'],
    note: 'ترکیب ^ و $ یعنی «کل رشته باید همین باشد».',
  },
];

function matches(testCase, text) {
  return new RegExp(testCase.pattern, testCase.flags || '').test(text);
}

/** در JavaScript، \A و \z لنگر نیستند؛ به حرف A و Z تبدیل می‌شوند. */
function showJsAnchors() {
  return {
    backslashAMatchesLetterA: /^\A$/.test('A'),
    backslashZMatchesLetterZ: /^\Z$/.test('Z'),
    backslashAWithDigitsOnly: /^\A\d+$/.test('123'),
    letterAWithDigits: /^A\d+$/.test('A123'),
  };
}

module.exports = { CASES, matches, showJsAnchors };
