'use strict';

/**
 * الگوهای جلسهٔ ۳۳: POSIX BRE و ERE.
 * ERE همان چیزی است که grep -E و awk می‌فهمند.
 */
const CASES = [
  {
    name: 'رقم با کلاس POSIX',
    pattern: '^[0-9]+$',
    flags: '',
    positives: ['123'],
    negatives: ['12a', ''],
    note: 'در POSIX کلاس [0-9] پرکاربردترین است.',
  },
  {
    name: 'شناسه',
    pattern: '^[A-Za-z_][A-Za-z0-9_]*$',
    positives: ['_x1', 'abc'],
    negatives: ['1ab', 'a-b'],
    note: 'ERE برای \\w معادل ندارد؛ بازه بنویس.',
  },
  {
    name: 'alternation',
    pattern: '^(cat|dog)$',
    flags: '',
    positives: ['cat', 'dog'],
    negatives: ['cow', ''],
    note: 'در BRE باید \\| بنویسی.',
  },
  {
    name: 'گروه تکرارشده',
    pattern: '^(ab)+$',
    flags: '',
    positives: ['ab', 'abab'],
    negatives: ['aba', ''],
    note: 'BRE پرانتز را با \\ ( \\) می‌نویسد.',
  },
  {
    name: 'حرف اختیاری',
    pattern: '^colou?r$',
    flags: '',
    positives: ['color', 'colour'],
    negatives: ['colr', 'colorr'],
    note: '؟ در BRE معنی \\? دارد.',
  },
  {
    name: 'بازهٔ رقم',
    pattern: '^[0-9]{2,4}$',
    flags: '',
    positives: ['12', '1234'],
    negatives: ['1', '12345'],
    note: 'BRE با \\{2,4\\} می‌نویسد.',
  },
];

function text(value) {
  return String(value ?? '');
}

function isDigits(value) {
  return /^[0-9]+$/.test(text(value));
}

function isIdentifier(value) {
  return /^[A-Za-z_][A-Za-z0-9_]*$/.test(text(value));
}

function isPet(value) {
  return /^(cat|dog)$/.test(text(value));
}

function isRange(value) {
  return /^[0-9]{2,4}$/.test(text(value));
}

/** حذف رقم‌ها، معادل sed 's/[0-9]//g'. */
function stripDigits(value) {
  return text(value).replace(/[0-9]/g, '');
}

module.exports = { CASES, isDigits, isIdentifier, isPet, isRange, stripDigits };
